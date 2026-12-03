(function(){
// ---------- 순수 함수 ----------
var MIMES=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1',
 'video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm','video/mp4'];
var PRESETS=[{id:'low',bps:2500000},{id:'mid',bps:5000000},{id:'high',bps:8000000}];
var AUDIO_BPS=128000;
function pickMime(list,ok){for(var i=0;i<list.length;i++){try{if(ok(list[i]))return list[i]}catch(_){}}return ''}
function extOf(m){return /mp4/i.test(m||'')?'mp4':'webm'}
function fmtLabel(m){return /mp4/i.test(m||'')?'MP4':'WebM'}
function pad(n){return (n<10?'0':'')+n}
function fmt(sec){sec=Math.max(0,Math.floor(sec||0));var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return (h?h+':'+pad(m):pad(m))+':'+pad(s)}
function fileName(d,mime){return 'screen-recording-'+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+pad(d.getHours())+pad(d.getMinutes())+'.'+extOf(mime)}
function estimate(bps,sec,audio){return Math.round((bps+(audio?AUDIO_BPS:0))*sec/8)}
function size(n){return n<1048576?Math.max(0,n/1024).toFixed(0)+' KB':n<1073741824?(n/1048576).toFixed(1)+' MB':(n/1073741824).toFixed(2)+' GB'}
function errKey(e){var n=e&&e.name||'';
 if(n==='NotAllowedError'||n==='SecurityError'||n==='PermissionDeniedError')return 'denied';
 if(n==='NotFoundError'||n==='OverconstrainedError'||n==='DevicesNotFoundError')return 'nodev';
 if(n==='NotReadableError'||n==='TrackStartError'||n==='AbortError')return 'busy';
 if(n==='NotSupportedError'||n==='TypeError')return 'unsupported';
 return 'fail'}
// WebM 길이 채우기: 크롬의 MediaRecorder는 Segment/Info에 Duration을 쓰지 않아 탐색이 안 된다.
// Info 요소에 Duration(float64, TimecodeScale 단위)을 넣어 고친다. 모르는 구조면 손대지 않고 null.
function vint(b,p,keep){var f=b[p];if(f===undefined)return null;var len=1,m=0x80;while(len<=8&&!(f&m)){m>>=1;len++}if(len>8||p+len>b.length)return null;
 var v=keep?f:f&(m-1),all=(f&(m-1))===m-1;for(var i=1;i<len;i++){v=v*256+b[p+i];if(b[p+i]!==255)all=false}return {v:v,len:len,unknown:!keep&&all}}
function fixWebmDuration(b,ms){
 var p=0,id=vint(b,p,1);if(!id||id.v!==0x1A45DFA3)return null;var sz=vint(b,p+id.len);if(!sz)return null;p+=id.len+sz.len+sz.v;
 id=vint(b,p,1);if(!id||id.v!==0x18538067)return null;sz=vint(b,p+id.len);if(!sz)return null;
 var segSizeAt=p+id.len,segSize=sz;p+=id.len+sz.len;
 while(p<b.length){id=vint(b,p,1);if(!id)return null;sz=vint(b,p+id.len);if(!sz||sz.unknown)return null;
  if(id.v===0x114D9B74||id.v===0x1F43B675)return null; // SeekHead(오프셋이 바뀜) 또는 Info 전에 Cluster: 포기
  if(id.v===0x1549A966){var hs=p+id.len+sz.len,end=hs+sz.v;if(end>b.length)return null;var q=hs,scale=1e6,durAt=-1,durLen=0;
   while(q<end){var cid=vint(b,q,1),cs=vint(b,q+cid.len);if(!cid||!cs)return null;var d=q+cid.len+cs.len;
    if(cid.v===0x2AD7B1){scale=0;for(var i=0;i<cs.v;i++)scale=scale*256+b[d+i]}
    if(cid.v===0x4489){durAt=d;durLen=cs.v}q=d+cs.v}
   var val=ms*1e6/(scale||1e6),out;
   if(durAt>=0){out=b.slice();var dv=new DataView(out.buffer,out.byteOffset,out.byteLength);if(durLen===8)dv.setFloat64(durAt,val);else if(durLen===4)dv.setFloat32(durAt,val);else return null;return out}
   // 새 Info = 기존 내용 + Duration(0x4489, 크기 8)
   var body=sz.v+11,head=[0x15,0x49,0xA9,0x66,0x01,0,0,0,0,0,0,0],t=body;for(i=11;i>=5;i--){head[i]=t%256;t=Math.floor(t/256)}
   var dur=new Uint8Array(11);dur.set([0x44,0x89,0x88]);new DataView(dur.buffer).setFloat64(3,val);
   if(!segSize.unknown){var ns=segSize.v-(id.len+sz.len)+12+11;if(ns>=Math.pow(2,7*segSize.len)-1)return null;
    var sb=b.slice(segSizeAt,segSizeAt+segSize.len);t=ns;for(i=segSize.len-1;i>=0;i--){sb[i]=t%256;t=Math.floor(t/256)}sb[0]|=(0x80>>(segSize.len-1));b=concat([b.slice(0,segSizeAt),sb,b.slice(segSizeAt+segSize.len)])}
   return concat([b.slice(0,p),Uint8Array.from(head),b.slice(hs,end),dur,b.slice(end)])}
  p+=id.len+sz.len+sz.v}
 return null}
function concat(parts){var n=0;parts.forEach(function(x){n+=x.length});var o=new Uint8Array(n),k=0;parts.forEach(function(x){o.set(x,k);k+=x.length});return o}
var API={MIMES:MIMES,PRESETS:PRESETS,pickMime:pickMime,extOf:extOf,fmt:fmt,fileName:fileName,estimate:estimate,size:size,errKey:errKey,fixWebmDuration:fixWebmDuration,vint:vint};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.sr,$=function(i){return document.getElementById(i)};
var md=navigator.mediaDevices,hasMR=typeof window.MediaRecorder==='function';
var canScreen=!!(md&&md.getDisplayMedia),canCam=!!(md&&md.getUserMedia);
var preset=PRESETS[1],st=null,outUrl=null,baseTitle=document.title,memShown=false;
function radio(n){var r=document.querySelector('input[name='+n+']:checked');return r?r.value:null}
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function msg(t){$('sr-msg').textContent=t||''}
function show(id){['sr-setup','sr-live','sr-done'].forEach(function(x){$(x).hidden=x!==id})}

// 기능 확인
(function(){var env=$('sr-env'),why=[];
 if(!md){env.textContent=window.isSecureContext===false?T.insecure:T.nomedia;$('sr-start').disabled=true;return}
 if(!hasMR){env.textContent=T.norec;$('sr-start').disabled=true;return}
 var sIn=document.querySelector('input[name=sr-src][value=screen]'),cIn=document.querySelector('input[name=sr-src][value=camera]');
 if(!canScreen){sIn.disabled=true;cIn.checked=true;why.push(T.no_screen)}
 if(!canCam){cIn.disabled=true;why.push(T.no_cam)}
 if(!canScreen&&!canCam){$('sr-start').disabled=true}
 $('sr-src-note').textContent=why.join(' ')})();
function syncSrc(){var s=radio('sr-src');$('sr-mic-l').lastChild.textContent=' '+(s==='camera'?T.mic_cam:T.mic);$('sr-audio-note').hidden=s!=='screen';estLine()}
function estLine(){$('sr-est').textContent=fill(T.est,{mb:(estimate(preset.bps,60,true)/1048576).toFixed(0)})}
PRESETS.forEach(function(p){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=T.q[p.id]+' · '+p.bps/1e6+' Mbps';
 b.setAttribute('aria-pressed',String(p===preset));b.addEventListener('click',function(){preset=p;Array.from($('sr-q').children).forEach(function(c,i){c.setAttribute('aria-pressed',String(PRESETS[i]===p))});estLine()});$('sr-q').appendChild(b)});
document.querySelectorAll('input[name=sr-src]').forEach(function(r){r.addEventListener('change',syncSrc)});
syncSrc();

function stopTracks(s){if(!s)return;(s.streams||[]).forEach(function(m){m.getTracks().forEach(function(t){try{t.stop()}catch(_){}})})}
function cleanup(){if(!st)return;window.__srLast=st.streams;clearInterval(st.timer);clearInterval(st.cd);stopTracks(st);
 if(st.ac){try{st.ac.close()}catch(_){}}st.ac=null;$('sr-video').srcObject=null;document.title=baseTitle;document.body.classList.remove('sr-rec')}
async function getStream(src,mic){
 var streams=[],ac=null,tracks=[];
 try{
  if(src==='screen'){
   var d=await md.getDisplayMedia({video:{frameRate:{ideal:30}},audio:true,systemAudio:'include',selfBrowserSurface:'exclude'});streams.push(d);
   var m=null;if(mic){try{m=await md.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});streams.push(m)}catch(e){msg(T.mic_fail)}}
   tracks=d.getVideoTracks().slice();var a1=d.getAudioTracks(),a2=m?m.getAudioTracks():[];
   if(a1.length&&a2.length){var A=window.AudioContext||window.webkitAudioContext;ac=new A();var dest=ac.createMediaStreamDestination();
    ac.createMediaStreamSource(new MediaStream(a1)).connect(dest);ac.createMediaStreamSource(new MediaStream(a2)).connect(dest);
    if(ac.state==='suspended')ac.resume();tracks=tracks.concat(dest.stream.getAudioTracks())}
   else tracks=tracks.concat(a1,a2);
  }else{var c=await md.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}},audio:!!mic});streams.push(c);tracks=c.getTracks().slice()}
 }catch(e){streams.forEach(function(s){s.getTracks().forEach(function(t){t.stop()})});if(ac)ac.close();throw e}
 return {stream:new MediaStream(tracks),streams:streams,ac:ac,view:streams[0]}}

async function begin(){
 if(st)return;msg('');var src=radio('sr-src'),mic=$('sr-mic').checked;$('sr-start').disabled=true;
 try{var g=await getStream(src,mic)}catch(e){$('sr-start').disabled=false;msg(T.err[errKey(e)]+(errKey(e)==='fail'&&e&&e.name?' ('+e.name+')':''));return}
 var mime=pickMime(MIMES,function(m){return MediaRecorder.isTypeSupported(m)});
 st={streams:g.streams,ac:g.ac,stream:g.stream,chunks:[],bytes:0,ms:0,t0:0,paused:false,timer:0,cd:0,mime:mime,rec:null,stopped:false,warned:false,bps:preset.bps,audio:g.stream.getAudioTracks().length>0};
 var v=$('sr-video');v.srcObject=g.view;v.muted=true;try{await v.play()}catch(_){}
 g.stream.getVideoTracks().forEach(function(t){t.addEventListener('ended',function(){if(st&&!st.stopped)stop()})});
 show('sr-live');$('sr-start').disabled=false;$('sr-pause').hidden=true;$('sr-stop').disabled=false;
 if(!memShown){memShown=true;$('sr-mem').hidden=false}
 if($('sr-cd-on').checked)countdown(3);else record()}
function countdown(n){var el=$('sr-cd');el.hidden=false;el.textContent=n;$('sr-state').textContent=T.ready;
 st.cd=setInterval(function(){n--;if(!st)return;if(n<=0){clearInterval(st.cd);el.hidden=true;record()}else el.textContent=n},1000)}
function record(){if(!st||st.stopped)return;
 var o={videoBitsPerSecond:preset.bps,audioBitsPerSecond:AUDIO_BPS};if(st.mime)o.mimeType=st.mime;
 try{st.rec=new MediaRecorder(st.stream,o)}catch(e){try{st.rec=new MediaRecorder(st.stream)}catch(e2){fail(e2);return}}
 st.mime=st.rec.mimeType||st.mime||'video/webm';
 st.rec.ondataavailable=function(e){if(e.data&&e.data.size){st.chunks.push(e.data);st.bytes+=e.data.size;sizeLine()}};
 st.rec.onstop=done;st.rec.onerror=function(e){fail(e&&e.error||e)};
 try{st.rec.start(1000)}catch(e){fail(e);return}
 st.t0=performance.now();document.body.classList.add('sr-rec');$('sr-state').textContent=T.rec;
 $('sr-pause').hidden=typeof st.rec.pause!=='function';$('sr-pause').textContent=T.pause;
 st.timer=setInterval(tickRec,250);tickRec()}
function elapsed(){return st.ms+(st.paused||!st.t0?0:performance.now()-st.t0)}
// 크기: 받은 조각의 합. 브라우저가 끝날 때 한꺼번에 주면(일부 MP4) 비트레이트로 어림한다
function sizeLine(){$('sr-size').textContent=st.bytes?size(st.bytes):'≈ '+size(estimate(st.bps,elapsed()/1000,st.audio))}
function tickRec(){if(!st)return;var s=elapsed()/1000,t=fmt(s);$('sr-time').textContent=t;sizeLine();
 document.title=(st.paused?'‖ ':'● ')+t+' · '+baseTitle;
 if(s>=1800&&!st.warned){st.warned=true;$('sr-long').hidden=false}}
function pauseResume(){if(!st||!st.rec)return;
 if(st.rec.state==='recording'){st.rec.pause();st.ms+=performance.now()-st.t0;st.paused=true;$('sr-pause').textContent=T.resume;$('sr-state').textContent=T.paused;document.body.classList.remove('sr-rec')}
 else if(st.rec.state==='paused'){st.rec.resume();st.t0=performance.now();st.paused=false;$('sr-pause').textContent=T.pause;$('sr-state').textContent=T.rec;document.body.classList.add('sr-rec')}
 $('sr-pause').setAttribute('aria-pressed',String(st.paused));tickRec()}
function stop(){if(!st||st.stopped)return;st.stopped=true;$('sr-stop').disabled=true;
 if(!st.paused&&st.t0)st.ms+=performance.now()-st.t0;st.paused=true;
 if(st.rec&&st.rec.state!=='inactive'){try{st.rec.stop()}catch(e){done()}}else{var had=!!st.rec;cleanup();st=null;show('sr-setup');if(!had)msg('')}
 if(st)stopTracks(st)}
async function done(){if(!st)return;var s=st;cleanup();st=null;
 if(!s.chunks.length){show('sr-setup');msg(T.err.empty);return}
 var blob=new Blob(s.chunks,{type:s.mime.split(';')[0]});
 if(extOf(s.mime)==='webm'){try{var head=new Uint8Array(await blob.slice(0,Math.min(blob.size,65536)).arrayBuffer()),fixed=fixWebmDuration(head,s.ms);
  if(fixed)blob=new Blob([fixed,blob.slice(head.length)],{type:blob.type})}catch(_){}}
 if(outUrl)URL.revokeObjectURL(outUrl);outUrl=URL.createObjectURL(blob);
 var v=$('sr-out');v.src=outUrl;
 // 길이가 비어 있으면(Infinity) 끝으로 한 번 이동시켜 브라우저가 길이를 계산하게 한다
 v.onloadedmetadata=function(){if(v.duration===Infinity){v.currentTime=1e101;v.ontimeupdate=function(){v.ontimeupdate=null;v.currentTime=0}}};
 var a=$('sr-dl');a.href=outUrl;a.download=fileName(new Date(),s.mime);
 $('sr-info').textContent=fill(T.info,{t:fmt(s.ms/1000),size:size(blob.size),f:fmtLabel(s.mime)});
 show('sr-done');$('sr-long').hidden=true;JT.toast(T.saved_local);a.focus({preventScroll:true})}
function fail(e){var s=st;msg(T.err.recorder+(e&&e.name?' ('+e.name+')':''));if(s){cleanup();st=null}show('sr-setup')}
function again(){if(outUrl){URL.revokeObjectURL(outUrl);outUrl=null}var v=$('sr-out');v.removeAttribute('src');v.load();msg('');show('sr-setup');$('sr-start').focus()}
$('sr-start').addEventListener('click',begin);$('sr-stop').addEventListener('click',stop);$('sr-pause').addEventListener('click',pauseResume);$('sr-again').addEventListener('click',again);
window.addEventListener('beforeunload',function(e){if(st&&st.rec&&st.rec.state!=='inactive'){e.preventDefault();e.returnValue=''}});
window.addEventListener('pagehide',function(){if(st){try{if(st.rec&&st.rec.state!=='inactive')st.rec.stop()}catch(_){}cleanup()}if(outUrl)URL.revokeObjectURL(outUrl)});
// 점검용: 녹화 상태와 마지막 녹화에 쓴 트랙 상태
function rs(list){return list?list.map(function(m){return m.getTracks().map(function(t){return t.readyState})}):null}
window.__sr={state:function(){return st?{rec:st.rec&&st.rec.state,live:rs(st.streams),mime:st.mime}:null},last:function(){return rs(window.__srLast)}};
})();
