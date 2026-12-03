(function(){
// 순수 함수
function frameCount(start,end,fps){return Math.max(1,Math.floor((end-start)*fps+1e-6))}
// 프레임마다 지연(1/100초)을 누적 반올림해서 전체 길이가 어긋나지 않게
function delays(n,fps){var out=[];for(var i=0;i<n;i++)out.push(Math.round((i+1)*100/fps)-Math.round(i*100/fps));return out}
function outSize(sw,sh,want){var w=Math.max(1,Math.min(want,sw));return [w,Math.max(1,Math.round(w*sh/sw))]}
// 맞춤: contain(여백) / cover(잘라내기) 일 때 원본을 그릴 위치와 크기
function fitRect(sw,sh,W,H,mode){var s=mode==='cover'?Math.max(W/sw,H/sh):Math.min(W/sw,H/sh),w=sw*s,h=sh*s;return [(W-w)/2,(H-h)/2,w,h]}
function move(arr,from,to){if(to<0||to>=arr.length||from===to)return arr;var x=arr.splice(from,1)[0];arr.splice(to,0,x);return arr}
var API={frameCount:frameCount,delays:delays,outSize:outSize,fitRect:fitRect,move:move};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

var JT=window.JT,T=window.T.gf,$=function(i){return document.getElementById(i)};
var MAXF=300,WARN=30e6,HARD=90e6,MAXCLIP=15,WIDTHS=[240,320,480,640],FPS=[5,8,10,12,15];
var items=[],vid=null,width=320,fps=10,busy=false,cancelled=false,worker=null,outUrl=null,dragFrom=-1;
var WURL=$('gf').getAttribute('data-worker');
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function size(n){return n<1024*1024?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB'}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function src(){return document.querySelector('input[name=gf-src]:checked').value}
function radio(n){return document.querySelector('input[name='+n+']:checked').value}
function sec(v){return (+v).toFixed(1)+' s'}

// 출력 크기와 예상 프레임 수
function source(){if(src()==='video')return vid&&vid.vw?[vid.vw,vid.vh]:null;var f=items[0];return f?[f.w,f.h]:null}
function plan(){var s=source();if(!s)return null;var d=outSize(s[0],s[1],width),n;
 if(src()==='video'){var a=+$('gf-start').value,b=+$('gf-end').value;n=frameCount(a,b,fps)}else n=items.length;
 return {w:d[0],h:d[1],n:n,px:d[0]*d[1]*n}}
function estimate(){var p=plan(),e=$('gf-est');syncWidths();
 if(!p){e.textContent='';$('gf-go').disabled=true;return}
 var t=fill(T.est,{n:p.n,w:p.w,h:p.h});e.classList.remove('warn');
 if(p.n>MAXF||p.px>HARD){t+=' '+T.tooMany;e.classList.add('warn')}else if(p.px>WARN){t+=' '+T.slow;e.classList.add('warn')}
 e.textContent=t;$('gf-go').disabled=busy||p.n>MAXF||p.px>HARD||(src()==='images'&&!items.length)}
function chips(box,vals,fmt,get,set){vals.forEach(function(v){var b=el('button','chip',fmt(v));b.type='button';b.setAttribute('data-v',v);
 b.addEventListener('click',function(){set(v);sync(box,get());estimate()});$(box).appendChild(b)})}
function sync(box,v){Array.from($(box).children).forEach(function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-v')===v))})}
function syncWidths(){var s=source(),max=s?s[0]:Infinity;
 Array.from($('gf-widths').children).forEach(function(b){b.disabled=+b.getAttribute('data-v')>max&&+b.getAttribute('data-v')!==WIDTHS[0]})}
chips('gf-widths',WIDTHS,function(v){return v+' px'},function(){return width},function(v){width=v});
chips('gf-fps',FPS,function(v){return v+' fps'},function(){return fps},function(v){fps=v});
sync('gf-widths',width);sync('gf-fps',fps);

// 이미지 프레임 목록
function stripRender(focus){var ol=$('gf-strip');ol.textContent='';
 items.forEach(function(it,i){var li=el('li');li.draggable=true;li.setAttribute('data-i',i);
  var im=el('img');im.src=it.url;im.alt='';var n=el('span','n',String(i+1));
  var bx=el('div','gf-fb');
  [['up','↑',T.up,i===0],['down','↓',T.down,i===items.length-1],['del','×',T.del,false]].forEach(function(c){
   var b=el('button','chip',c[1]);b.type='button';b.setAttribute('data-act',c[0]);b.setAttribute('aria-label',fill(c[2],{n:i+1}));b.disabled=c[3];bx.appendChild(b)});
  li.appendChild(im);li.appendChild(n);li.appendChild(bx);ol.appendChild(li)});
 $('gf-strip-w').hidden=!items.length;$('gf-fcount').textContent=fill(T.frames,{n:items.length});
 if(focus){var t=ol.querySelector('li[data-i="'+focus[0]+'"] [data-act='+focus[1]+']');if(t&&!t.disabled)t.focus();else{t=ol.querySelector('li[data-i="'+focus[0]+'"] button:not(:disabled)');if(t)t.focus()}}
 estimate()}
$('gf-strip').addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||busy)return;var i=+b.closest('li').getAttribute('data-i'),a=b.getAttribute('data-act');
 if(a==='del'){URL.revokeObjectURL(items[i].url);items.splice(i,1);stripRender([Math.min(i,items.length-1),'del'])}
 else{var j=a==='up'?i-1:i+1;move(items,i,j);stripRender([j,a])}});
$('gf-strip').addEventListener('dragstart',function(e){var li=e.target.closest('li');if(!li)return;dragFrom=+li.getAttribute('data-i');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',String(dragFrom))}catch(_){}});
$('gf-strip').addEventListener('dragover',function(e){if(dragFrom<0)return;e.preventDefault();e.dataTransfer.dropEffect='move'});
$('gf-strip').addEventListener('drop',function(e){if(dragFrom<0)return;e.preventDefault();e.stopPropagation();var li=e.target.closest('li');
 var to=li?+li.getAttribute('data-i'):items.length-1;move(items,dragFrom,to);dragFrom=-1;stripRender()});
$('gf-strip').addEventListener('dragend',function(){dragFrom=-1});
function loadImg(f){return new Promise(function(ok){var u=URL.createObjectURL(f),im=new Image();
 im.onload=function(){ok(im.naturalWidth?{file:f,url:u,img:im,w:im.naturalWidth,h:im.naturalHeight}:(URL.revokeObjectURL(u),null))};
 im.onerror=function(){URL.revokeObjectURL(u);ok(null)};im.src=u})}
async function addImages(files){if(busy)return;files=Array.from(files||[]);if(!files.length)return;$('gf-msg').textContent='';
 var bad=[],over=false;
 files.sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true})});
 for(var f of files){if(items.length>=MAXF){over=true;break}
  var r=/^image\//.test(f.type)?await loadImg(f):null;if(!r){bad.push(f.name);continue}items.push(r)}
 var m=[];if(bad.length)m.push(fill(T.skipped,{names:bad.join(', ')}));if(over)m.push(fill(T.maxFrames,{n:MAXF}));$('gf-msg').textContent=m.join(' ');
 stripRender()}
$('gf-clear').addEventListener('click',function(){if(busy)return;items.forEach(function(it){URL.revokeObjectURL(it.url)});items=[];stripRender()});
$('gf-delay').addEventListener('input',function(){$('gf-dv').textContent=sec(this.value/10)});
document.querySelectorAll('input[name=gf-fit]').forEach(function(r){r.addEventListener('change',function(){$('gf-bg-w').hidden=radio('gf-fit')!=='contain'})});

// 동영상
var video=$('gf-video');
function clip(which){var s=$('gf-start'),e=$('gf-end'),a=+s.value,b=+e.value,d=vid?vid.dur:0;
 if(which==='start'){if(b<=a)b=Math.min(d,a+0.1);if(b-a>MAXCLIP)b=a+MAXCLIP}
 else{if(a>=b)a=Math.max(0,b-0.1);if(b-a>MAXCLIP)a=b-MAXCLIP}
 s.value=a;e.value=b;$('gf-sv').textContent=sec(a);$('gf-ev').textContent=sec(b);$('gf-len').textContent=fill(T.clipLen,{s:(b-a).toFixed(1)});estimate()}
$('gf-start').addEventListener('input',function(){clip('start')});$('gf-end').addEventListener('input',function(){clip('end')});
$('gf-setstart').addEventListener('click',function(){if(!vid)return;$('gf-start').value=video.currentTime;clip('start')});
$('gf-setend').addEventListener('click',function(){if(!vid)return;$('gf-end').value=video.currentTime;clip('end')});
function loadVideo(files){var f=files&&files[0];if(!f||busy)return;$('gf-msg').textContent='';
 if(f.type&&!/^video\//.test(f.type)){$('gf-msg').textContent=T.notVideo;return}
 if(vid)URL.revokeObjectURL(vid.url);vid=null;var u=URL.createObjectURL(f),done=false;$('gf-vbox').hidden=true;estimate();
 function bad(){if(done)return;done=true;URL.revokeObjectURL(u);video.removeAttribute('src');video.load();$('gf-msg').textContent=T.badVideo;estimate()}
 function ready(dur){if(done)return;done=true;
  if(!video.videoWidth||!(dur>0)){done=false;return bad()}
  vid={url:u,dur:dur,vw:video.videoWidth,vh:video.videoHeight,name:f.name};
  ['gf-start','gf-end'].forEach(function(id){$(id).max=dur;$(id).step=0.1});$('gf-start').value=0;$('gf-end').value=Math.min(dur,5);
  $('gf-vbox').hidden=false;$('gf-vinfo').textContent=fill(T.vinfo,{w:vid.vw,h:vid.vh,s:dur.toFixed(1)});video.currentTime=0;clip('end')}
 video.onerror=bad;
 video.onloadedmetadata=function(){var d=video.duration;
  if(isFinite(d))return ready(d);
  // MediaRecorder 로 만든 webm 등은 길이가 Infinity 로 나온다: 끝으로 이동해서 알아낸다
  video.ontimeupdate=function(){video.ontimeupdate=null;var dd=video.duration;video.currentTime=0;ready(isFinite(dd)?dd:video.currentTime)};
  video.currentTime=1e9};
 setTimeout(function(){if(!done&&!video.videoWidth)bad()},15000);
 video.src=u;video.load()}
function seek(t){return new Promise(function(ok,no){var to=setTimeout(function(){off();no(new Error('seek'))},10000);
 function off(){clearTimeout(to);video.removeEventListener('seeked',on);video.removeEventListener('error',er)}
 function on(){off();ok()}function er(){off();no(new Error('video'))}
 video.addEventListener('seeked',on);video.addEventListener('error',er);video.currentTime=t})}

// 프레임 만들기 → 인코딩
function progress(p,text){$('gf-prog').value=p;$('gf-ptext').textContent=text}
function tick(){return new Promise(function(ok){setTimeout(ok,0)})}
async function grab(p){var c=document.createElement('canvas');c.width=p.w;c.height=p.h;var x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';var out=[];
 if(src()==='images'){var fit=radio('gf-fit'),bg=$('gf-bg').value;
  for(var i=0;i<items.length;i++){if(cancelled)return null;var it=items[i],r=fitRect(it.w,it.h,p.w,p.h,fit);
   x.fillStyle=bg;x.fillRect(0,0,p.w,p.h);x.drawImage(it.img,r[0],r[1],r[2],r[3]);out.push(x.getImageData(0,0,p.w,p.h).data);
   progress(i/items.length*0.3,fill(T.reading,{i:i+1,n:items.length}));if(i%8===7)await tick()}
  return {frames:out,delays:items.map(function(){return Math.round(+$('gf-delay').value*10)})}}
 var a=+$('gf-start').value,end=Math.min(vid.dur,+$('gf-end').value);video.pause();
 for(var k=0;k<p.n;k++){if(cancelled)return null;var t=Math.min(a+k/fps,Math.max(0,vid.dur-0.001));
  await seek(t);x.drawImage(video,0,0,p.w,p.h);out.push(x.getImageData(0,0,p.w,p.h).data);progress(k/p.n*0.3,fill(T.reading,{i:k+1,n:p.n}))}
 return {frames:out,delays:delays(out.length,fps)}}
function startWorker(){return new Promise(function(ok){if(!WURL||typeof Worker==='undefined')return ok(null);var w;
 try{w=new Worker(WURL)}catch(_){return ok(null)}
 var t=setTimeout(function(){w.terminate();ok(null)},5000);
 w.onmessage=function(e){if(e.data.type==='pong'){clearTimeout(t);ok(w)}};w.onerror=function(e){if(e&&e.preventDefault)e.preventDefault();clearTimeout(t);w.terminate();ok(null)};
 w.postMessage({type:'ping'})})}
function loadEnc(){return new Promise(function(ok){if(window.GifEnc)return ok(window.GifEnc);var s=document.createElement('script');s.src=WURL;
 s.onload=function(){ok(window.GifEnc||null)};s.onerror=function(){ok(null)};document.head.appendChild(s)})}
function stage(d,n){progress(0.3+0.7*d/n,d<=1?T.palette:fill(T.encoding,{i:d-1,n:n-1}))}
async function encode(job){
 var w=await startWorker();if(cancelled){if(w)w.terminate();return null}
 if(w){worker=w;return new Promise(function(ok,no){
  w.onmessage=function(e){var m=e.data;if(m.type==='progress')stage(m.done,m.total);else if(m.type==='done'){worker=null;w.terminate();ok(new Uint8Array(m.buf))}else if(m.type==='error'){worker=null;w.terminate();no(new Error(m.message))}};
  w.onerror=function(e){worker=null;w.terminate();no(new Error(e&&e.message||'worker'))};
  job.cancel=function(){w.terminate();worker=null;ok(null)};
  w.postMessage({w:job.w,h:job.h,frames:job.frames.map(function(f){return f.buffer}),delays:job.delays,dither:job.dither},job.frames.map(function(f){return f.buffer}))})}
 var G=await loadEnc();if(!G)throw new Error('encoder');var j=G.job(job);
 while(!j.step()){if(cancelled)return null;stage(j.done,j.total);await tick()}
 return j.result()}
var current=null;
async function go(){if(busy)return;var p=plan();if(!p||p.n>MAXF||p.px>HARD)return;
 if(src()==='video'&&!vid)return;
 busy=true;cancelled=false;$('gf-go').disabled=true;$('gf-cancel').hidden=false;$('gf-msg').textContent='';$('gf-pw').hidden=false;progress(0,'');
 try{var g=await grab(p);if(!g){done(T.cancelled);return}
  current={w:p.w,h:p.h,frames:g.frames,delays:g.delays,dither:$('gf-dither').checked};
  var t0=performance.now(),bytes=await encode(current);if(!bytes){done(T.cancelled);return}
  if(outUrl)URL.revokeObjectURL(outUrl);var blob=new Blob([bytes],{type:'image/gif'});outUrl=URL.createObjectURL(blob);
  $('gf-img').src=outUrl;$('gf-img').width=p.w;$('gf-img').height=p.h;
  $('gf-info').textContent=fill(T.result,{s:size(blob.size),w:p.w,h:p.h,n:g.frames.length});
  $('gf-hint').hidden=blob.size<2*1048576;var dl=$('gf-dl');dl.href=outUrl;dl.download='animation.gif';$('gf-out').hidden=false;
  progress(1,fill(T.done,{t:((performance.now()-t0)/1000).toFixed(1)}));JT.sound.pop();done()}
 catch(err){var em=src()==='video'?T.badVideo:T.failed;$('gf-msg').textContent=em;done(em)}}
function done(msg){busy=false;current=null;$('gf-cancel').hidden=true;if(msg){$('gf-ptext').textContent=msg;$('gf-prog').value=0}estimate()}
$('gf-go').addEventListener('click',go);
$('gf-cancel').addEventListener('click',function(){cancelled=true;if(current&&current.cancel)current.cancel();else if(worker){worker.terminate();worker=null}});

// 원본 종류
function syncSrc(){var v=src()==='video';$('gf-imgs').hidden=v;$('gf-vids').hidden=!v;$('gf-dither').checked=v;$('gf-delay-w').hidden=v;estimate()}
document.querySelectorAll('input[name=gf-src]').forEach(function(r){r.addEventListener('change',function(){if(!busy)syncSrc()})});
[['gf-drop','gf-file',addImages],['gf-vdrop','gf-vfile',loadVideo]].forEach(function(g){var drop=$(g[0]),input=$(g[1]);
 drop.addEventListener('click',function(){input.click()});
 drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}});
 input.addEventListener('change',function(){g[2](input.files);input.value=''});
 ['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over')})});
 ['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over')})});
 drop.addEventListener('drop',function(e){g[2](e.dataTransfer.files)})});
$('gf-dv').textContent=sec($('gf-delay').value/10);syncSrc();
})();
