(function(){
// 순수 함수 (node 테스트용으로도 내보낸다)
function mm2px(mm,dpi){return Math.round(mm/25.4*(dpi||300))}
// 각도 a(라디안)로 돌린 사진이 fw×fh 틀을 빈틈없이 덮는 최소 배율 (사진 중심 = 틀 중심)
function minCover(iw,ih,fw,fh,a){var c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));return Math.max((fw*c+fh*s)/iw,(fw*s+fh*c)/ih)}
// 사진 중심 이동량(cx,cy)을 틀 안에 빈틈이 생기지 않는 범위로 제한
function clampPan(cx,cy,sc,a,iw,ih,fw,fh){
 var c=Math.cos(a),s=Math.sin(a),ac=Math.abs(c),as=Math.abs(s),bw=fw*ac+fh*as,bh=fw*as+fh*ac;
 var dx=c*cx+s*cy,dy=-s*cx+c*cy,mx=Math.max(0,(sc*iw-bw)/2),my=Math.max(0,(sc*ih-bh)/2);
 dx=Math.max(-mx,Math.min(mx,dx));dy=Math.max(-my,Math.min(my,dy));
 return [c*dx-s*dy,s*dx+c*dy];
}
// 인화지 배치: 세로·가로 방향 중 더 많이 들어가는 쪽
function layout(PW,PH,pw,ph,gap,margin){
 function fit(W,H){var cols=Math.max(0,Math.floor((W-2*margin+gap)/(pw+gap))),rows=Math.max(0,Math.floor((H-2*margin+gap)/(ph+gap)));return {w:W,h:H,cols:cols,rows:rows,count:cols*rows}}
 var p=fit(PW,PH),l=fit(PH,PW),r=l.count>p.count?l:p;r.pos=[];
 if(!r.count)return r;
 var gw=r.cols*pw+(r.cols-1)*gap,gh=r.rows*ph+(r.rows-1)*gap,x0=Math.round((r.w-gw)/2),y0=Math.round((r.h-gh)/2);
 for(var y=0;y<r.rows;y++)for(var x=0;x<r.cols;x++)r.pos.push([x0+x*(pw+gap),y0+y*(ph+gap)]);
 return r;
}
// 밝기·대비 (CSS brightness() contrast() 와 같은 식)
function adjust(d,b,c){for(var i=0;i<d.length;i+=4)for(var k=0;k<3;k++){var v=(d[i+k]*b-127.5)*c+127.5;d[i+k]=v<0?0:v>255?255:v}return d}
function mmName(v){return String(Math.round(v*10)/10)}
var PAPERS={'4x6':[1200,1800],'a4':[mm2px(210),mm2px(297)]};
var API={mm2px:mm2px,minCover:minCover,clampPan:clampPan,layout:layout,adjust:adjust,mmName:mmName,PAPERS:PAPERS};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

var JT=window.JT,T=window.T.ip,$=function(i){return document.getElementById(i)};
var MAXSRC=16e6,MAXPREV=2.4e6,GAP=mm2px(2),MARGIN=mm2px(3);
var img=null,full=null,prev=null,iw=0,ih=0,P=null,z=1,a=0,cx=0,cy=0,guide=true,paper='4x6',outUrl=null,view={k:1,dpr:1,ox:0,oy:0},raf=0;
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function kb(n){return n<1024*1024?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB'}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function capped(im,max){var w=im.naturalWidth,h=im.naturalHeight,s=Math.min(1,Math.sqrt(max/(w*h)));if(s>=1)return im;
 var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));var x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);return c}
function dims(){return [mm2px(P.w),mm2px(P.h)]}
function scale(){var d=dims();return z*minCover(iw,ih,d[0],d[1],a)*1.002}
function clamp(){var d=dims(),r=clampPan(cx,cy,scale(),a,iw,ih,d[0],d[1]);cx=r[0];cy=r[1]}
function drawPhoto(x,src,k,ox,oy){var s=scale();x.save();x.translate(ox+cx*k,oy+cy*k);x.rotate(a);x.scale(s*k,s*k);x.imageSmoothingQuality='high';x.drawImage(src,-iw/2,-ih/2,iw,ih);x.restore()}

// 크기 선택
var presets=T.presets.map(function(p){return {label:p[0],w:p[1],h:p[2],head:p[3]||0.75}});
function chipsSync(){Array.from($('ip-presets').children).forEach(function(b,i){b.setAttribute('aria-pressed',String(b.getAttribute('data-i')===String(P.i)))});$('ip-custom').hidden=P.i!=='c'}
function setPreset(p,i){var oh=P?dims()[1]:0;P={w:p.w,h:p.h,head:p.head||0.75,i:i};if(oh){var k=dims()[1]/oh;cx*=k;cy*=k}
 $('ip-size').textContent=fill(T.size,{w:mmName(P.w),h:mmName(P.h),pw:dims()[0],ph:dims()[1]});chipsSync();clamp();copies();draw()}
presets.forEach(function(p,i){var b=el('button','chip',p.label+' '+mmName(p.w)+'×'+mmName(p.h));b.type='button';b.setAttribute('data-i',i);
 b.addEventListener('click',function(){setPreset(p,i)});$('ip-presets').appendChild(b)});
var cb=el('button','chip',T.custom);cb.type='button';cb.setAttribute('data-i','c');$('ip-presets').appendChild(cb);
function custom(){var w=+$('ip-cw').value,h=+$('ip-ch').value;
 if(!(w>=10&&w<=200&&h>=10&&h<=200)){$('ip-msg').textContent=T.badCustom;return false}
 $('ip-msg').textContent='';setPreset({w:w,h:h,head:0.75},'c');return true}
cb.addEventListener('click',function(){$('ip-custom').hidden=false;custom()});
$('ip-cw').addEventListener('change',custom);$('ip-ch').addEventListener('change',custom);

// 편집 캔버스
var cv=$('ip-cv'),ctx=cv.getContext('2d');
function draw(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;paint()})}
function paint(){
 if(!img||cv.offsetParent===null)return;
 var dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(cv.clientWidth*dpr),H=Math.round(cv.clientHeight*dpr);
 if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 var d=dims(),k=Math.min(W*0.84/d[0],H*0.84/d[1]),fw=d[0]*k,fh=d[1]*k,ox=W/2,oy=H/2,fx=ox-fw/2,fy=oy-fh/2;
 view={k:k,dpr:dpr,ox:ox,oy:oy};
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#59616e';ctx.fillRect(0,0,W,H);
 drawPhoto(ctx,prev,k,ox,oy);
 ctx.fillStyle='rgba(15,22,38,.62)';ctx.beginPath();ctx.rect(0,0,W,H);ctx.rect(fx,fy,fw,fh);ctx.fill('evenodd');
 ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(1,dpr*1.5);ctx.strokeRect(fx,fy,fw,fh);
 if(guide){var hd=P.head,top=(1-hd)*0.4,cyy=fy+fh*(top+hd/2),ry=fh*hd/2,rx=ry*0.74;
  ctx.save();ctx.strokeStyle='#ffd21f';ctx.lineWidth=Math.max(1.5,dpr*1.5);ctx.setLineDash([6*dpr,5*dpr]);
  ctx.beginPath();ctx.ellipse(ox,cyy,rx,ry,0,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();[top,top+hd].forEach(function(t){var y=fy+fh*t;ctx.moveTo(fx,y);ctx.lineTo(fx+fw,y)});ctx.stroke();
  ctx.setLineDash([2*dpr,5*dpr]);ctx.beginPath();ctx.moveTo(ox,fy);ctx.lineTo(ox,fy+fh);ctx.stroke();ctx.restore()}
}
function zoomTo(nz){z=Math.max(1,Math.min(5,nz));$('ip-zoom').value=Math.round(z*100);$('ip-zv').textContent=Math.round(z*100)+'%';clamp();draw()}
var pts=new Map();
cv.addEventListener('pointerdown',function(e){if(!img)return;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY})});
cv.addEventListener('pointermove',function(e){var p=pts.get(e.pointerId);if(!p)return;var f=view.dpr/view.k;
 if(pts.size===1){cx+=(e.clientX-p.x)*f;cy+=(e.clientY-p.y)*f;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});clamp();draw();return}
 var arr=Array.from(pts.entries()),o=arr.find(function(q){return q[0]!==e.pointerId});if(!o)return;o=o[1];
 var d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);
 cx+=(e.clientX-p.x)/2*f;cy+=(e.clientY-p.y)/2*f;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(d0>4)zoomTo(z*d1/d0);else{clamp();draw()}});
['pointerup','pointercancel','lostpointercapture'].forEach(function(t){cv.addEventListener(t,function(e){pts.delete(e.pointerId)})});
cv.addEventListener('wheel',function(e){if(!img)return;e.preventDefault();zoomTo(z*Math.exp(-e.deltaY*(e.deltaMode?0.05:0.0015)))},{passive:false});
cv.addEventListener('keydown',function(e){if(!img)return;var d=dims(),st=(e.shiftKey?0.05:0.01)*d[1],h=true;
 if(e.key==='ArrowLeft')cx-=st;else if(e.key==='ArrowRight')cx+=st;else if(e.key==='ArrowUp')cy-=st;else if(e.key==='ArrowDown')cy+=st;
 else if(e.key==='+'||e.key==='=')return zoomTo(z*1.05),e.preventDefault();else if(e.key==='-')return zoomTo(z/1.05),e.preventDefault();else h=false;
 if(h){e.preventDefault();clamp();draw()}});
$('ip-zoom').addEventListener('input',function(){zoomTo(this.value/100)});
$('ip-rot').addEventListener('input',function(){a=this.value*Math.PI/180;$('ip-rv').textContent=(+this.value).toFixed(1)+'°';clamp();draw()});
$('ip-fit').addEventListener('click',function(){cx=cy=0;a=0;$('ip-rot').value=0;$('ip-rv').textContent='0.0°';zoomTo(1)});
$('ip-guide').addEventListener('change',function(){guide=this.checked;draw()});
function bc(){var b=$('ip-b').value/100,c=$('ip-c').value/100;$('ip-bv').textContent=$('ip-b').value+'%';$('ip-cv2').textContent=$('ip-c').value+'%';
 cv.style.filter=(b===1&&c===1)?'':'brightness('+b+') contrast('+c+')';return [b,c]}
$('ip-b').addEventListener('input',bc);$('ip-c').addEventListener('input',bc);
window.addEventListener('resize',draw);

// 내보내기
function renderOut(){var d=dims(),c=document.createElement('canvas');c.width=d[0];c.height=d[1];var x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,d[0],d[1]);drawPhoto(x,full,1,d[0]/2,d[1]/2);var v=bc();
 if(v[0]!==1||v[1]!==1){var id=x.getImageData(0,0,d[0],d[1]);adjust(id.data,v[0],v[1]);x.putImageData(id,0,0)}return c}
function enc(c,q){return new Promise(function(ok){c.toBlob(function(b){ok(b)},'image/jpeg',q)})}
function show(blob,w,h,name,note){if(outUrl)URL.revokeObjectURL(outUrl);outUrl=URL.createObjectURL(blob);
 $('ip-img').src=outUrl;$('ip-info').textContent=w+' × '+h+' px · '+kb(blob.size);$('ip-note').textContent=note||'';
 var dl=$('ip-dl');dl.href=outUrl;dl.download=name;$('ip-out').hidden=false;JT.sound.pop()}
async function single(){if(!img)return;$('ip-msg').textContent='';
 var c=renderOut(),useT=$('ip-max-on').checked,lim=(+$('ip-max').value||0)*1024,b,note='';
 if(useT&&!(lim>0)){$('ip-msg').textContent=T.badMax;return}
 b=await enc(c,0.95);
 if(useT&&b.size>lim){var lo=0.4,hi=0.95,low=await enc(c,lo);
  if(low.size>lim){b=low;note=fill(T.notReached,{t:Math.round(lim/1024),s:kb(low.size)})}
  else{b=low;for(var i=0;i<7;i++){var mid=(lo+hi)/2,m=await enc(c,mid);if(m.size<=lim){b=m;lo=mid}else hi=mid}note=fill(T.reached,{q:Math.round(lo*100)})}}
 show(b,c.width,c.height,'id-photo-'+mmName(P.w)+'x'+mmName(P.h)+'mm.jpg',note)}
function sheetLayout(){var d=dims(),pp=PAPERS[paper];return layout(pp[0],pp[1],d[0],d[1],GAP,MARGIN)}
function copies(){if(!P)return;var L=sheetLayout();$('ip-sheet').disabled=!L.count||!img;
 $('ip-copies').textContent=L.count?fill(T.copies,{n:L.count,c:L.cols,r:L.rows}):T.noFit}
async function sheet(){if(!img)return;var L=sheetLayout();if(!L.count){$('ip-msg').textContent=T.noFit;return}$('ip-msg').textContent='';
 var ph=renderOut(),c=document.createElement('canvas');c.width=L.w;c.height=L.h;var x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,L.w,L.h);x.fillStyle='#c8c8c8';
 var xs={},ys={};L.pos.forEach(function(p){xs[p[0]]=xs[p[0]+ph.width-1]=1;ys[p[1]]=ys[p[1]+ph.height-1]=1});
 Object.keys(xs).forEach(function(v){x.fillRect(+v,0,1,L.h)});Object.keys(ys).forEach(function(v){x.fillRect(0,+v,L.w,1)});
 L.pos.forEach(function(p){x.drawImage(ph,p[0],p[1])});
 var b=await enc(c,0.95);show(b,L.w,L.h,'id-photo-sheet-'+paper+'.jpg',fill(T.sheetNote,{n:L.count}))}
$('ip-single').addEventListener('click',single);$('ip-sheet').addEventListener('click',sheet);
document.querySelectorAll('input[name=ip-paper]').forEach(function(r){r.addEventListener('change',function(){paper=this.value;copies()})});
$('ip-max-on').addEventListener('change',function(){$('ip-max').disabled=!this.checked});

// 사진 불러오기
function load(files){var f=files&&files[0];if(!f)return;$('ip-msg').textContent='';
 if(!/^image\//.test(f.type)&&!/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name)){$('ip-msg').textContent=T.notImage;return}
 var u=URL.createObjectURL(f),im=new Image();
 im.onload=function(){URL.revokeObjectURL(u);if(!im.naturalWidth){$('ip-msg').textContent=T.notImage;return}
  if(im.naturalWidth*im.naturalHeight>2.5e8){$('ip-msg').textContent=T.tooBig;return}
  img=im;full=capped(im,MAXSRC);prev=capped(im,MAXPREV);iw=im.naturalWidth;ih=im.naturalHeight;
  $('ip-edit').hidden=false;$('ip-name').textContent=f.name+' · '+iw+' × '+ih+' px';cx=cy=0;a=0;$('ip-rot').value=0;$('ip-rv').textContent='0.0°';zoomTo(1);copies();draw();
  $('ip-out').hidden=true};
 im.onerror=function(){URL.revokeObjectURL(u);$('ip-msg').textContent=T.notImage};im.src=u}
var drop=$('ip-drop'),input=$('ip-file');
drop.addEventListener('click',function(){input.click()});
drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}});
input.addEventListener('change',function(){load(input.files);input.value=''});
['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over')})});
drop.addEventListener('drop',function(e){load(e.dataTransfer.files)});
$('ip-max').disabled=true;setPreset(presets[0],0);
})();
