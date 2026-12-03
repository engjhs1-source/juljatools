(function(){
var JT=window.JT,T=window.T.ir,$=function(i){return document.getElementById(i)};
var items=[],rot=0,busy=false,MAX=12000;
var EXT={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
function kb(n){return n<1024*1024?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB'}
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function mode(){return document.querySelector('input[name=ir-mode]:checked').value}
function loadImg(file){return new Promise(function(ok){var u=URL.createObjectURL(file),im=new Image();
 im.onload=function(){ok({img:im,url:u})};im.onerror=function(){URL.revokeObjectURL(u);ok(null)};im.src=u})}
function clear(){items.forEach(function(it){URL.revokeObjectURL(it.url);if(it.out)URL.revokeObjectURL(it.out.url)});items=[];$('ir-list').textContent=''}
async function load(files){
 if(busy)return;files=Array.from(files||[]);if(!files.length)return;
 $('ir-msg').textContent='';clear();var bad=[];
 for(var f of files){var r=/^image\//.test(f.type)?await loadImg(f):null;
  if(!r){bad.push(f.name);continue}
  items.push({file:f,img:r.img,url:r.url,base:f.name.replace(/\.[^.]+$/,'')||'image',out:null})}
 if(bad.length)$('ir-msg').textContent=fill(T.skipped,{names:bad.join(', ')});
 items.forEach(row);
 $('ir-set').hidden=$('ir-acts').hidden=!items.length;
 var ex=$('ir-mode-exact');ex.disabled=items.length!==1;$('ir-exact-note').hidden=items.length===1;
 if(ex.disabled&&ex.checked)$('ir-mode-pct').checked=true;
 if(items.length===1){var d=dims0(items[0]);$('ir-w').value=d[0];$('ir-h').value=d[1]}
 $('ir-all').disabled=true;$('ir-prog').value=0;$('ir-ptext').textContent='';syncMode();syncType();
}
function dims0(it){var w=it.img.naturalWidth,h=it.img.naturalHeight;return rot%180?[h,w]:[w,h]}
function row(it){
 var li=el('li'),im=el('img');im.src=it.url;im.alt='';
 var d=el('div'),nm=el('div','nm',it.file.name),sz=el('div','sz',it.img.naturalWidth+' × '+it.img.naturalHeight+' px · '+kb(it.file.size));
 var bar=el('div','sbar'),bi=el('i');bar.appendChild(bi);bar.hidden=true;var pct=el('div','sz'),note=el('div','note');
 d.appendChild(nm);d.appendChild(sz);d.appendChild(bar);d.appendChild(pct);d.appendChild(note);
 var a=el('a','btn ghost',T.dl);a.hidden=true;a.href='#';
 li.appendChild(im);li.appendChild(d);li.appendChild(a);$('ir-list').appendChild(li);
 it.ui={li:li,im:im,sz:sz,bar:bar,bi:bi,pct:pct,note:note,a:a};
}
function target(it){
 var d=dims0(it),m=mode(),w,h;
 if(m==='pct'){var p=(+$('ir-pct').value||0)/100;w=Math.round(d[0]*p);h=Math.round(d[1]*p)}
 else if(m==='width'){var W=+$('ir-wv').value||0;W=Math.min(W,d[0]);w=Math.round(W);h=Math.round(W*d[1]/d[0])}
 else{w=Math.round(+$('ir-w').value||0);h=Math.round(+$('ir-h').value||0)}
 return [w,h];
}
function render(it,w,h,type){
 var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');
 if(type==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}
 x.imageSmoothingQuality='high';x.translate(w/2,h/2);x.rotate(rot*Math.PI/180);
 var dw=rot%180?h:w,dh=rot%180?w:h;x.drawImage(it.img,-dw/2,-dh/2,dw,dh);return c;
}
function enc(c,type,q){return new Promise(function(ok){c.toBlob(function(b){ok(b)},type,q)})}
// 목표 용량: JPG/WebP는 화질을 이분 탐색, 그래도 크면 크기를 10%씩 줄인다 (최대 6번)
async function fit(it,w,h,type,qMax,limit){
 var best=null,scale=1,lossy=type!=='image/png';
 for(var step=0;step<=6;step++){
  var sw=Math.max(1,Math.round(w*scale)),sh=Math.max(1,Math.round(h*scale)),c=render(it,sw,sh,type);
  var b=await enc(c,type,qMax);if(!b)return null;
  if(b.size<=limit)return {b:b,w:sw,h:sh,ok:true,scale:scale};
  if(lossy){var lo=0.3,hi=qMax,low=await enc(c,type,lo);
   if(low.size<=limit){var good=low;for(var i=0;i<7;i++){var mid=(lo+hi)/2,m=await enc(c,type,mid);if(m.size<=limit){good=m;lo=mid}else hi=mid}
    return {b:good,w:sw,h:sh,ok:true,scale:scale}}
   b=low}
  if(!best||b.size<best.b.size)best={b:b,w:sw,h:sh,ok:false,scale:scale};
  scale*=0.9;
 }
 return best;
}
async function convert(){
 if(busy||!items.length)return;
 var sel=$('ir-type').value,q=$('ir-q').value/100,useT=$('ir-tgt-on').checked,lim=(+$('ir-tgt').value||0)*1024;
 if(useT&&!(lim>0)){$('ir-msg').textContent=T.badTarget;return}
 busy=true;$('ir-go').disabled=true;$('ir-all').disabled=true;$('ir-msg').textContent='';var prog=$('ir-prog');prog.max=items.length;
 for(var i=0;i<items.length;i++){
  var it=items[i],u=it.ui;prog.value=i;$('ir-ptext').textContent=fill(T.working,{i:i+1,n:items.length});
  u.note.textContent='';
  var wh=target(it),w=wh[0],h=wh[1];
  if(!(w>=1&&h>=1)||w>MAX||h>MAX){u.note.textContent=T.badSize;continue}
  var type=sel==='keep'?(EXT[it.file.type]?it.file.type:'image/png'):sel,r;
  await new Promise(function(ok){setTimeout(ok,0)});
  if(useT)r=await fit(it,w,h,type,q,lim);
  else{var b=await enc(render(it,w,h,type),type,q);r=b&&{b:b,w:w,h:h,ok:true,scale:1}}
  if(!r||!r.b){u.note.textContent=T.failed;continue}
  if(it.out)URL.revokeObjectURL(it.out.url);
  var url=URL.createObjectURL(r.b),ext=EXT[r.b.type]||'png';it.out={url:url,blob:r.b,name:it.base+'-'+r.w+'x'+r.h+'.'+ext};
  u.im.src=url;u.a.href=url;u.a.download=it.out.name;u.a.hidden=false;
  u.sz.textContent=it.img.naturalWidth+' × '+it.img.naturalHeight+' · '+kb(it.file.size)+'  →  '+r.w+' × '+r.h+' · '+kb(r.b.size);
  var diff=1-r.b.size/it.file.size,pc=Math.floor(Math.abs(diff)*100);
  u.bar.hidden=false;u.bar.classList.toggle('up',diff<0);u.bi.style.width=Math.min(100,Math.max(2,pc))+'%';
  u.pct.textContent=fill(diff>=0?T.saved:T.grew,{p:pc});
  if(useT&&!r.ok)u.note.textContent=fill(T.notReached,{t:Math.round(lim/1024),s:kb(r.b.size)});
  else if(useT&&r.scale<1)u.pct.textContent+=' · '+fill(T.scaled,{p:Math.round(r.scale*100)});
 }
 prog.value=items.length;$('ir-ptext').textContent=T.done;busy=false;$('ir-go').disabled=false;
 $('ir-all').disabled=!items.some(function(it){return it.out});
 JT.sound.pop();
}
function syncMode(){var m=mode();$('ir-p-pct').hidden=m!=='pct';$('ir-p-width').hidden=m!=='width';$('ir-p-exact').hidden=m!=='exact';
 chips('ir-pct-chips','ir-pct');chips('ir-w-chips','ir-wv')}
function syncType(){var t=$('ir-type').value,png=t==='png'||t==='image/png',anyPng=t==='keep'&&items.some(function(it){return !/jpeg|webp/.test(it.file.type)});
 $('ir-q').disabled=png;$('ir-qnote').hidden=!(png||anyPng)}
function chips(box,inp){var v=+$(inp).value;Array.from($(box).children).forEach(function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-v')===v))})}
[['ir-pct-chips','ir-pct',[75,50,25]],['ir-w-chips','ir-wv',[1920,1280,800,400]]].forEach(function(g){
 g[2].forEach(function(v){var b=el('button','chip',g[1]==='ir-pct'?v+'%':String(v));b.type='button';b.setAttribute('data-v',v);
  b.addEventListener('click',function(){$(g[1]).value=v;chips(g[0],g[1])});$(g[0]).appendChild(b)});
 $(g[1]).addEventListener('input',function(){chips(g[0],g[1])});
});
document.querySelectorAll('input[name=ir-mode]').forEach(function(r){r.addEventListener('change',syncMode)});
$('ir-type').addEventListener('change',syncType);
$('ir-q').addEventListener('input',function(){$('ir-qv').textContent=this.value});
$('ir-tgt-on').addEventListener('change',function(){$('ir-tgt').disabled=!this.checked});
function ratio(){var it=items[0];if(!it)return 1;var d=dims0(it);return d[0]/d[1]}
$('ir-w').addEventListener('input',function(){if($('ir-lock').checked&&this.value)$('ir-h').value=Math.max(1,Math.round(this.value/ratio()))});
$('ir-h').addEventListener('input',function(){if($('ir-lock').checked&&this.value)$('ir-w').value=Math.max(1,Math.round(this.value*ratio()))});
function turn(d){rot=(rot+d+360)%360;$('ir-rot').textContent=rot+'°';
 if(items.length===1){var w=$('ir-w').value;$('ir-w').value=$('ir-h').value;$('ir-h').value=w}}
$('ir-rl').addEventListener('click',function(){turn(-90)});
$('ir-rr').addEventListener('click',function(){turn(90)});
$('ir-go').addEventListener('click',convert);
$('ir-all').addEventListener('click',function(){var list=items.filter(function(it){return it.out});
 list.forEach(function(it,i){setTimeout(function(){var a=document.createElement('a');a.href=it.out.url;a.download=it.out.name;document.body.appendChild(a);a.click();a.remove()},i*400)})});
$('ir-reset').addEventListener('click',function(){if(busy)return;clear();$('ir-set').hidden=$('ir-acts').hidden=true;$('ir-msg').textContent='';$('ir-file').value=''});
var drop=$('ir-drop'),input=$('ir-file');
drop.addEventListener('click',function(){input.click()});
drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}});
input.addEventListener('change',function(){load(input.files)});
['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over')})});
drop.addEventListener('drop',function(e){load(e.dataTransfer.files)});
$('ir-tgt').disabled=true;syncMode();
})();
