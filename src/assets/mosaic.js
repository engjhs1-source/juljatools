(function(){
// 순수 함수: RGBA 버퍼 처리, 좌표 변환, 되돌리기 기록
// 모자이크: 이미지 전체 격자(ox,oy 기준)에 맞춘 block×block 칸을 평균색으로 채운다
function pixelate(d,w,h,block,ox,oy){
 ox=ox||0;oy=oy||0;
 for(var by=-(oy%block);by<h;by+=block){var y0=Math.max(0,by),y1=Math.min(h,by+block);
  for(var bx=-(ox%block);bx<w;bx+=block){var x0=Math.max(0,bx),x1=Math.min(w,bx+block),r=0,g=0,b=0,al=0,n=(x1-x0)*(y1-y0),x,y,i;
   if(n<=0)continue;
   for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){i=(y*w+x)*4;r+=d[i];g+=d[i+1];b+=d[i+2];al+=d[i+3]}
   r=Math.round(r/n);g=Math.round(g/n);b=Math.round(b/n);al=Math.round(al/n);
   for(y=y0;y<y1;y++)for(x=x0;x<x1;x++){i=(y*w+x)*4;d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=al}}}
 return d;
}
// 상자 흐림 (가장자리는 끝 픽셀을 늘려 쓴다). passes번 가로·세로로 반복하면 가우시안에 가깝다
function boxBlur(d,w,h,r,passes){
 r=Math.max(0,Math.round(r));if(!r||w<1||h<1)return d;passes=passes||3;
 var t=new Uint8ClampedArray(d.length),win=2*r+1;
 function pass(src,dst,len,count,stride,step){ // count개의 줄, 각 줄은 len개 픽셀
  for(var line=0;line<count;line++){var base=line*stride;
   for(var ch=0;ch<4;ch++){var s=0,i;
    for(i=-r;i<=r;i++)s+=src[base+(i<0?0:i>=len?len-1:i)*step+ch];
    for(i=0;i<len;i++){dst[base+i*step+ch]=s/win;var o=i-r,n=i+r+1;s+=src[base+(n>=len?len-1:n)*step+ch]-src[base+(o<0?0:o)*step+ch]}}}}
 for(var p=0;p<passes;p++){pass(d,t,w,h,w*4,4);pass(t,d,h,w,4,w*4)}
 return d;
}
// 효과 세기: 이미지 짧은 변에 비례해서 해상도와 상관없이 같은 모양이 되게
function blockSize(s,m){return Math.max(2,Math.round(m*s/300))}
function blurRadius(s,m){return Math.max(1,Math.round(m*s/600))}
function brushRadius(s,m){return Math.max(1,m*s/120)}
function scaleOp(op,k){var o={};for(var key in op)o[key]=op[key];
 ['x','y','w','h','r'].forEach(function(p){if(typeof op[p]==='number')o[p]=op[p]*k});
 if(op.pts)o.pts=op.pts.map(function(q){return [q[0]*k,q[1]*k]});return o}
function toImage(clientX,clientY,rect,iw,ih){return [(clientX-rect.left)/rect.width*iw,(clientY-rect.top)/rect.height*ih]}
function bbox(op){
 if(op.pts){var x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;op.pts.forEach(function(q){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])});
  return [x0-op.r,y0-op.r,x1+op.r,y1+op.r]}
 return [Math.min(op.x,op.x+op.w),Math.min(op.y,op.y+op.h),Math.max(op.x,op.x+op.w),Math.max(op.y,op.y+op.h)]}
// 되돌리기: 작업 목록의 상태를 통째로 쌓는다 (작업 객체는 공유)
function history(limit){var past=[],cur=[],fut=[];limit=limit||100;
 return {get ops(){return cur},
  push:function(next){past.push(cur);if(past.length>limit)past.shift();cur=next;fut=[]},
  add:function(op){this.push(cur.concat([op]))},
  undo:function(){if(!past.length)return false;fut.push(cur);cur=past.pop();return true},
  redo:function(){if(!fut.length)return false;past.push(cur);cur=fut.pop();return true},
  get canUndo(){return past.length>0},get canRedo(){return fut.length>0}}}
var API={pixelate:pixelate,boxBlur:boxBlur,scaleOp:scaleOp,toImage:toImage,bbox:bbox,history:history,blockSize:blockSize,blurRadius:blurRadius};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

var JT=window.JT,T=window.T.mz,$=function(i){return document.getElementById(i)};
var MAXSRC=16e6,VIEWMAX=1.6e6;
var src=null,iw=0,ih=0,base='image',vbase=null,vdone=null,vk=1,H=history(100),draft=null,raf=0,comparing=false,outUrl=null;
var cv=$('mz-cv'),ctx=cv.getContext('2d');
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function kb(n){return n<1024*1024?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB'}
function canvas(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function radio(n){return document.querySelector('input[name='+n+']:checked').value}
function path(x,op,dx,dy){x.beginPath();
 if(op.shape==='ellipse'){var b=bbox(op);x.ellipse((b[0]+b[2])/2-dx,(b[1]+b[3])/2-dy,Math.max(.5,(b[2]-b[0])/2),Math.max(.5,(b[3]-b[1])/2),0,0,Math.PI*2)}
 else if(op.shape==='rect'){var r=bbox(op);x.rect(r[0]-dx,r[1]-dy,r[2]-r[0],r[3]-r[1])}
 else{op.pts.forEach(function(q,i){x[i?'lineTo':'moveTo'](q[0]-dx,q[1]-dy)});if(op.pts.length===1)x.lineTo(op.pts[0][0]-dx+.01,op.pts[0][1]-dy)}}
function paintShape(x,op,dx,dy){path(x,op,dx,dy);
 if(op.pts){x.lineWidth=op.r*2;x.lineCap=x.lineJoin='round';x.stroke()}else x.fill()}
// 작업 하나를 W×H 캔버스에 적용 (영향받는 영역만 처리)
function apply(c,op){
 var W=c.width,Hh=c.height,x=c.getContext('2d'),m=Math.min(W,Hh),b=bbox(op);
 var x0=Math.max(0,Math.floor(b[0])),y0=Math.max(0,Math.floor(b[1])),x1=Math.min(W,Math.ceil(b[2])),y1=Math.min(Hh,Math.ceil(b[3]));
 if(x1-x0<1||y1-y0<1)return;
 if(op.fx==='cover'){x.save();x.fillStyle=x.strokeStyle=op.color||'#000';paintShape(x,op,0,0);x.restore();return}
 var rx0=x0,ry0=y0,rx1=x1,ry1=y1,blk=blockSize(op.s,m),rad=blurRadius(op.s,m);
 if(op.fx==='pixelate'){rx0=Math.floor(x0/blk)*blk;ry0=Math.floor(y0/blk)*blk;rx1=Math.min(W,Math.ceil(x1/blk)*blk);ry1=Math.min(Hh,Math.ceil(y1/blk)*blk)}
 else{var pad=rad*3;rx0=Math.max(0,x0-pad);ry0=Math.max(0,y0-pad);rx1=Math.min(W,x1+pad);ry1=Math.min(Hh,y1+pad)}
 var rw=rx1-rx0,rh=ry1-ry0,id=x.getImageData(rx0,ry0,rw,rh);
 if(op.fx==='pixelate')pixelate(id.data,rw,rh,blk,rx0,ry0);else boxBlur(id.data,rw,rh,rad,3);
 var t=canvas(rw,rh),tx=t.getContext('2d');tx.putImageData(id,0,0);
 tx.globalCompositeOperation='destination-in';tx.fillStyle=tx.strokeStyle='#000';paintShape(tx,op,rx0,ry0);
 x.drawImage(t,rx0,ry0);
}
function renderDone(){if(!vbase)return;var x=vdone.getContext('2d');x.clearRect(0,0,vdone.width,vdone.height);x.drawImage(vbase,0,0);
 H.ops.forEach(function(op){apply(vdone,scaleOp(op,vk))});show();sync()}
function show(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!vbase)return;
 ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(comparing?vbase:vdone,0,0);
 if(draft&&!comparing){apply(cv,scaleOp(draft,vk));
  if(!draft.pts){ctx.save();ctx.setLineDash([6,4]);ctx.lineWidth=Math.max(1,cv.width/600);ctx.strokeStyle='#ffd21f';path(ctx,scaleOp(draft,vk),0,0);ctx.stroke();ctx.restore()}}})}
function sync(){$('mz-undo').disabled=!H.canUndo;$('mz-redo').disabled=!H.canRedo;$('mz-reset').disabled=!H.ops.length;
 $('mz-count').textContent=fill(T.count,{n:H.ops.length})}
function cur(){var s=+$('mz-str').value;return {fx:radio('mz-fx'),shape:radio('mz-shape'),s:s,color:$('mz-color').value}}
function pt(e){return toImage(e.clientX,e.clientY,cv.getBoundingClientRect(),iw,ih)}
var pid=null,start=null;
cv.addEventListener('pointerdown',function(e){if(!src||pid!==null||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();pid=e.pointerId;cv.setPointerCapture(pid);
 var p=pt(e),o=cur();start=p;o.v=1;
 if(o.shape==='brush'){o.pts=[p];o.r=brushRadius(+$('mz-size').value,Math.min(iw,ih))}else{o.x=p[0];o.y=p[1];o.w=0;o.h=0}
 draft=o;show()});
cv.addEventListener('pointermove',function(e){if(e.pointerId!==pid||!draft)return;var p=pt(e);
 if(draft.pts){var l=draft.pts[draft.pts.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])<draft.r*0.15)return;draft.pts.push(p)}
 else{draft.w=p[0]-start[0];draft.h=p[1]-start[1]}show()});
function end(e){if(e.pointerId!==pid)return;pid=null;var d=draft;draft=null;
 if(d&&(d.pts||Math.abs(d.w)*vk>=3&&Math.abs(d.h)*vk>=3)){delete d.v;H.add(d);renderDone()}else show()}
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
cv.addEventListener('keydown',function(e){if(!src||e.key!=='Enter')return;e.preventDefault();var o=cur();
 if(o.shape==='brush')o.shape='rect';o.x=iw*0.35;o.y=ih*0.35;o.w=iw*0.3;o.h=ih*0.3;H.add(o);renderDone();JT.toast(T.added)});
$('mz-undo').addEventListener('click',function(){if(H.undo())renderDone()});
$('mz-redo').addEventListener('click',function(){if(H.redo())renderDone()});
$('mz-reset').addEventListener('click',function(){if(H.ops.length){H.push([]);renderDone()}});
document.addEventListener('keydown',function(e){if(!src||!(e.ctrlKey||e.metaKey)||e.target.matches('input,textarea'))return;var k=e.key.toLowerCase();
 if(k==='z'&&!e.shiftKey){if(H.undo())renderDone();e.preventDefault()}else if(k==='y'||(k==='z'&&e.shiftKey)){if(H.redo())renderDone();e.preventDefault()}});
var cmp=$('mz-cmp');
function cmpOn(e){if(!src)return;if(e.type==='pointerdown')e.preventDefault();comparing=true;cmp.setAttribute('aria-pressed','true');show()}
function cmpOff(){if(!comparing)return;comparing=false;cmp.setAttribute('aria-pressed','false');show()}
cmp.addEventListener('pointerdown',cmpOn);['pointerup','pointerleave','pointercancel','blur'].forEach(function(t){cmp.addEventListener(t,cmpOff)});
cmp.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();cmpOn(e)}});
cmp.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')cmpOff()});
cmp.addEventListener('contextmenu',function(e){e.preventDefault()});
function label(){$('mz-sv').textContent=$('mz-str').value;$('mz-zv').textContent=$('mz-size').value;
 var fx=radio('mz-fx'),sh=radio('mz-shape');$('mz-color-w').hidden=fx!=='cover';$('mz-str-w').hidden=fx==='cover';$('mz-size-w').hidden=sh!=='brush'}
document.querySelectorAll('input[name=mz-fx],input[name=mz-shape]').forEach(function(r){r.addEventListener('change',label)});
$('mz-str').addEventListener('input',label);$('mz-size').addEventListener('input',label);
$('mz-save').addEventListener('click',async function(){if(!src)return;var btn=this;btn.disabled=true;$('mz-info').textContent=T.working;
 await new Promise(function(ok){requestAnimationFrame(function(){setTimeout(ok,0)})});
 var c=canvas(iw,ih),x=c.getContext('2d'),png=radio('mz-type')==='png';
 if(!png){x.fillStyle='#fff';x.fillRect(0,0,iw,ih)}x.drawImage(src,0,0);H.ops.forEach(function(op){apply(c,op)});
 c.toBlob(function(b){btn.disabled=false;if(!b){$('mz-info').textContent=T.failed;return}
  if(outUrl)URL.revokeObjectURL(outUrl);outUrl=URL.createObjectURL(b);var name=base+'-mosaic.'+(png?'png':'jpg'),a=$('mz-dl');a.href=outUrl;a.download=name;a.hidden=false;
  $('mz-info').textContent=name+' · '+iw+' × '+ih+' px · '+kb(b.size);a.click();JT.toast(window.T.saved)},png?'image/png':'image/jpeg',0.92)});
function load(files){var f=files&&files[0];if(!f)return;$('mz-msg').textContent='';
 if(!/^image\//.test(f.type)&&!/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name)){$('mz-msg').textContent=T.notImage;return}
 var u=URL.createObjectURL(f),im=new Image();
 im.onerror=function(){URL.revokeObjectURL(u);$('mz-msg').textContent=T.notImage};
 im.onload=function(){URL.revokeObjectURL(u);var w=im.naturalWidth,h=im.naturalHeight;if(!w){$('mz-msg').textContent=T.notImage;return}
  if(w*h>2.5e8){$('mz-msg').textContent=T.tooBig;return}
  var s=Math.min(1,Math.sqrt(MAXSRC/(w*h)));iw=Math.max(1,Math.round(w*s));ih=Math.max(1,Math.round(h*s));
  src=canvas(iw,ih);var sx=src.getContext('2d');sx.imageSmoothingQuality='high';sx.drawImage(im,0,0,iw,ih);
  vk=Math.min(1,Math.sqrt(VIEWMAX/(iw*ih)));var vw=Math.max(1,Math.round(iw*vk)),vh=Math.max(1,Math.round(ih*vk));vk=vw/iw;
  vbase=canvas(vw,vh);vbase.getContext('2d').drawImage(src,0,0,vw,vh);vdone=canvas(vw,vh);cv.width=vw;cv.height=vh;
  base=(f.name.replace(/\.[^.]+$/,'')||'image').replace(/[\\/:*?"<>|]+/g,'_');H=history(100);
  $('mz-edit').hidden=false;$('mz-dl').hidden=true;
  $('mz-info').textContent=s<1?fill(T.scaledDown,{w:iw,h:ih}):iw+' × '+ih+' px';renderDone()};
 im.src=u}
var drop=$('mz-drop'),input=$('mz-file');
drop.addEventListener('click',function(){input.click()});
drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}});
input.addEventListener('change',function(){load(input.files);input.value=''});
['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over')})});
drop.addEventListener('drop',function(e){load(e.dataTransfer.files)});
label();sync();
})();
