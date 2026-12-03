(function(){
// ---------- 순수 함수 ----------
// 한글 자모: 초성 19, 중성 21, 종성 28(빈 종성 포함)
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
 JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
// 겹모음·겹받침은 두벌식에서 두 번 눌러 만든다
var SPLIT={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ',
 'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
var SHIFT='ㄲㄸㅃㅆㅉㅒㅖ'; // Shift와 함께 누르므로 2타
function syl(ch){if(!ch||ch.length!==1)return null;var c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;
 return {cho:CHO[(c/588)|0],jung:JUNG[((c%588)/28)|0],jong:JONG[c%28]}}
function isJamo(ch){if(!ch||ch.length!==1)return false;var c=ch.charCodeAt(0);return c>=0x3131&&c<=0x3163}
function split(j){return (SPLIT[j]||j).split('')}
// 글자 하나를 두벌식 입력 단위로 나눈다: 닭 → ㄷ ㅏ ㄹ ㄱ, 와 → ㅇ ㅗ ㅏ
function units(ch){var s=syl(ch);if(s)return [s.cho].concat(split(s.jung),s.jong?split(s.jong):[]);return isJamo(ch)?split(ch):[ch]}
function keysOf(ch){var n=0;units(ch).forEach(function(u){n+=SHIFT.indexOf(u)>=0?2:1});return n}
function keys(str){var n=0;for(var i=0;i<str.length;i++)n+=keysOf(str[i]);return n}
function isPre(a,b){if(a.length>=b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}
// 마지막으로 친 글자 t 가 목표 글자 g 를 향해 '조합 중'인가 (nx = 그다음 목표 글자)
// 1) t 의 입력 단위가 g 의 앞부분: ㄱ → 가 → 각, ㅗ → ㅘ
// 2) t = g + 받침 하나, 그 받침이 다음 글자의 초성 (도깨비불: 가 → 간 → 가나, 갑 → 값 → 갑시)
function koProgress(t,g,nx){
 if(!(syl(t)||isJamo(t))||!(syl(g)||isJamo(g)))return false;
 var a=units(t),b=units(g);if(isPre(a,b))return true;
 var n=syl(nx);return !!(n&&syl(t)&&a.length===b.length+1&&isPre(b,a)&&a[b.length]===n.cho)}
// 입력 비교. 상태: 0 대기, 1 맞음, 2 틀림, 3 입력 중. comp = 일본어 변환 중 시작 위치(-1 = 없음)
function score(target,typed,o){o=o||{};var lang=o.lang,comp=o.comp==null?-1:o.comp,n=target.length,st=new Array(n),c=0,w=0,k=0,prog=-1;
 for(var i=0;i<n;i++){
  if(i>=typed.length){st[i]=0;continue}
  if(lang==='ja'&&comp>=0&&i>=comp){if(i===comp){st[i]=3;prog=i}else st[i]=0;continue}
  var t=typed[i],g=target[i];
  if(t===g){st[i]=1;c++;k+=lang==='ko'?keysOf(g):1;continue}
  if(lang==='ko'&&i===typed.length-1&&koProgress(t,g,target[i+1])){st[i]=3;prog=i;continue}
  st[i]=2;w++}
 return {st:st,correct:c,wrong:w,keys:k,prog:prog,caret:prog>=0?prog:Math.min(typed.length,n)}}
// 틀린 글자를 확정할 때 한 번만 센다. rec[위치] = 그 자리에서 이미 센 틀린 글자
// skipLast: 한글 마지막 글자는 아직 조합 중이라 확정되지 않았다 (ㅎ → 하 를 두 번 세지 않게)
function mistakes(rec,st,typed,skipLast){var add=0,p,n=typed.length-(skipLast?1:0);
 for(p in rec)if(+p>=typed.length)delete rec[p];
 for(var i=0;i<st.length&&i<n;i++){if(st[i]===1)delete rec[i];else if(st[i]===2&&rec[i]!==typed[i]){rec[i]=typed[i];add++}}
 return add}
function perMin(n,ms){return ms>0?n*60000/ms:0}
function wpm(chars,ms){return perMin(chars/5,ms)}
function accuracy(c,m){return c+m?Math.floor(c*100/(c+m)):null}
// 언어별 속도: ko 타/분(+글자/분), en WPM(+raw WPM), ja 文字/分
function speed(lang,sc,ms){
 if(lang==='ko')return {main:Math.round(perMin(sc.keys,ms)),sub:Math.round(perMin(sc.correct,ms))};
 if(lang==='en')return {main:Math.round(wpm(sc.correct,ms)),sub:Math.round(wpm(sc.correct+sc.wrong,ms))};
 return {main:Math.round(perMin(sc.correct,ms)),sub:null}}
// 5초마다 모은 누적값(cum)을 구간 속도로. en은 글자 수를 WPM으로 바꾼다
function windows(cum,lang,step){step=step||5;var out=[],prev=0;cum.forEach(function(v){var d=Math.max(0,v-prev);prev=v;out.push(Math.round((lang==='en'?d/5:d)*60/step))});return out}
// 겹치지 않게 뽑기: 다 쓰면 새로 섞되 바로 앞과 같은 것이 이어지지 않게
function deck(n,rand){rand=rand||Math.random;var pool=[],last=-1;
 return function(){if(!pool.length){for(var i=0;i<n;i++)pool.push(i);
   for(i=n-1;i>0;i--){var j=Math.floor(rand()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t}
   if(n>1&&pool[n-1]===last){t=pool[n-1];pool[n-1]=pool[0];pool[0]=t}}
  return last=pool.pop()}}
function norm(s,lang){s=s.normalize?s.normalize('NFC'):s;s=s.replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[\n\r ]/g,' ');
 if(lang==='ja')s=s.replace(/!/g,'！').replace(/\?/g,'？');return s}
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
var API={syl:syl,units:units,keys:keys,keysOf:keysOf,koProgress:koProgress,score:score,mistakes:mistakes,perMin:perMin,wpm:wpm,accuracy:accuracy,speed:speed,windows:windows,deck:deck,norm:norm,fill:fill};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.ty,$=function(i){return document.getElementById(i)},LANG=document.documentElement.lang;
var box=$('ty-box'),txt=$('ty-text'),ti=$('ty-in'),echo=$('ty-echo'),hintEl=$('ty-hint');
var spans=[],prev=[],target='',sep=LANG==='ja'?'':' ',next=null,kind='sent',dur=60;
var run=null,timer=0,composing=false,compFrom=-1,lineH=0,tickOn=JT.store.get('jt-ty-tick','0')==='1',ac=null;
function radio(n){var r=document.querySelector('input[name='+n+']:checked');return r?r.value:null}
function piece(){if(kind==='words'){var w=[];for(var i=0;i<10;i++)w.push(T.words[next()]);return w.join(' ')}return T.sentences[next()]}
function addText(s){var start=target.length,frag=document.createDocumentFragment();
 if(target){s=sep+s}target+=s;
 for(var i=0;i<s.length;i++){var sp=document.createElement('span');sp.textContent=s[i];if(s[i]===' ')sp.className='sp';frag.appendChild(sp);spans.push(sp);prev.push(-1)}
 txt.appendChild(frag);return start}
function ensureText(n){while(target.length<n+160)addText(piece())}
function unit(){return T.unit}
// 소리: 이 도구 전용 (기본 꺼짐)
function tone(f,d,v,delay){if(!tickOn)return;var A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=ac||new A()}catch(_){return}
 if(ac.state==='suspended')ac.resume();var t=ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02)}
function paintSnd(){$('ty-snd').setAttribute('aria-pressed',tickOn?'true':'false')}

function reset(){
 clearInterval(timer);timer=0;
 kind=radio('ty-kind')||'sent';if(kind==='words'&&!T.words)kind='sent';dur=+radio('ty-dur')||60;
 next=deck(kind==='words'?T.words.length:T.sentences.length);
 target='';spans=[];prev=[];txt.textContent='';txt.style.transform='';
 run={t0:0,ms:0,done:false,rec:{},miss:0,cum:[],sc:null};composing=false;compFrom=-1;
 ti.value='';ti.readOnly=false;ensureText(0);
 $('ty-left').textContent=dur;$('ty-speed').textContent='0';$('ty-acc').textContent='-';$('ty-prog').style.width='0%';
 $('ty-res').hidden=true;box.classList.remove('done');echo.textContent='';hintEl.hidden=false;
 var b=best();$('ty-best').textContent=b?b.s:'-';
 update();
}
function key(){return 'jt-ty-best:'+LANG+':'+kind+':'+dur}
function best(){try{return JSON.parse(JT.store.get(key(),'null'))}catch(_){return null}}
function hist(){try{var h=JSON.parse(JT.store.get('jt-ty-hist:'+LANG,'[]'));return Array.isArray(h)?h:[]}catch(_){return []}}

function typed(){return norm(ti.value,LANG)}
function update(){
 var v=typed();ensureText(v.length);
 var sc=score(target,v,{lang:LANG,comp:composing?compFrom:-1}),st=sc.st;
 if(run&&run.t0&&!run.done)run.miss+=mistakes(run.rec,st,v,LANG==='ko'&&/[\u3131-\u318E\uAC00-\uD7A3]$/.test(v));
 run.sc=sc;
 for(var i=0;i<st.length;i++){var s=i===sc.caret?(st[i]===3?3:4):st[i];if(s!==prev[i]){prev[i]=s;spans[i].className=(target[i]===' '?'sp ':'')+['','ok','no','prog','cur'][s]}}
 // 줄 넘김: 현재 줄이 두 번째 줄에 오도록 (첫 줄일 때는 그대로)
 var c=spans[sc.caret]||spans[spans.length-1];if(!lineH)measure();
 var y=c.offsetTop-spans[0].offsetTop,top=Math.max(0,Math.round(y/lineH)-1)*lineH;txt.style.transform='translateY('+(-top)+'px)';
 ti.style.left=Math.min(c.offsetLeft,txt.clientWidth-4)+'px';ti.style.top=(y-top)+'px';
 // 입력 중인 글자 보여 주기 (입력창이 숨어 있어서 조합 중인 글자를 여기서 본다)
 var tail=v.slice(Math.max(0,v.length-24));echo.textContent='';
 if(v.length){var pre=composing&&compFrom>=0?v.slice(Math.max(0,v.length-24),Math.max(compFrom,v.length-24)):tail,cm=composing&&compFrom>=0?v.slice(Math.max(compFrom,v.length-24)):'';
  echo.appendChild(document.createTextNode(pre));if(cm){var u=document.createElement('u');u.textContent=cm;echo.appendChild(u)}}
 live();
}
// 실제 줄 간격을 재서 보이는 칸을 정확히 세 줄로 맞춘다 (글꼴이 섞이면 line-height보다 줄이 높아질 수 있다)
function measure(){var t0=spans[0].offsetTop,p=0;for(var i=1;i<spans.length;i++){if(spans[i].offsetTop>t0+2){p=spans[i].offsetTop-t0;break}}
 lineH=p||parseFloat(getComputedStyle(txt).lineHeight)||36;txt.parentNode.style.height=3*lineH+'px'}
function live(){if(!run||!run.t0)return;var ms=Math.min(dur*1000,(run.done?run.ms:performance.now()-run.t0)),sc=run.sc;
 $('ty-speed').textContent=ms<2000?'0':speed(LANG,sc,ms).main;var a=accuracy(sc.correct,run.miss);$('ty-acc').textContent=a==null?'-':a+'%'}
function start(){if(run.t0||run.done)return;run.t0=performance.now();hintEl.hidden=true;timer=setInterval(tick,100)}
function tick(){var ms=performance.now()-run.t0,left=Math.max(0,dur-Math.floor(ms/1000));
 $('ty-left').textContent=left;$('ty-prog').style.width=Math.min(100,ms/dur/10)+'%';
 while(run.cum.length<Math.floor(Math.min(ms,dur*1000)/5000))run.cum.push(LANG==='ko'?run.sc.keys:run.sc.correct);
 live();if(ms>=dur*1000)finish()}
function finish(){if(run.done)return;
 clearInterval(timer);timer=0;
 // 마지막 상태로 채점: 조합 중인 글자는 맞음도 틀림도 아니다
 run.done=true;update();run.ms=dur*1000;run.miss+=mistakes(run.rec,run.sc.st,typed(),false);ti.readOnly=true;ti.blur();box.classList.add('done');
 var sc=run.sc;while(run.cum.length<dur/5)run.cum.push(LANG==='ko'?sc.keys:sc.correct);
 var sp=speed(LANG,sc,run.ms),acc=accuracy(sc.correct,run.miss)||0;live();
 $('ty-r-speed').textContent=sp.main;$('ty-r-unit').textContent=unit();
 $('ty-r-sub').textContent=sp.sub==null?'':fill(T.sub,{n:sp.sub});
 $('ty-r-acc').textContent=acc+'%';$('ty-r-chars').textContent=sc.correct;$('ty-r-miss').textContent=run.miss;
 $('ty-r-mode').textContent=fill(T.mode,{s:dur})+(T.words?' · '+(kind==='words'?T.k_words:T.k_sent):'');
 var b=best(),rec=$('ty-r-rec');rec.hidden=true;
 if(sc.correct>0){
  if(!b||sp.main>b.s){JT.store.set(key(),JSON.stringify({s:sp.main,a:acc,t:Date.now()}));$('ty-best').textContent=sp.main;
   rec.hidden=false;rec.textContent=b?fill(T.record,{n:sp.main-b.s}):T.first;
   if(b){setTimeout(function(){JT.confetti($('ty-r-speed'));tone(523.25,.18,.05);tone(659.25,.18,.05,.09);tone(783.99,.18,.05,.18);tone(1046.5,.22,.05,.27)},120)}}
  var h=hist();h.push({s:sp.main,a:acc,d:dur,k:kind,t:Date.now()});h=h.slice(-20);JT.store.set('jt-ty-hist:'+LANG,JSON.stringify(h))}
 $('ty-share').value=fill(T.share,{s:sp.main,a:acc});
 $('ty-res').hidden=false;chart();histBars();
 var r=$('ty-res');if(r.scrollIntoView)r.scrollIntoView({behavior:JT.reduce()?'auto':'smooth',block:'nearest'});$('ty-again').focus({preventScroll:true});
}
function colors(){var cs=getComputedStyle(document.documentElement),g=function(k){return cs.getPropertyValue(k).trim()};return {ink:g('--ink'),mute:g('--mute'),line:g('--line'),tape:g('--tape')}}
function chart(){var cv=$('ty-chart');if($('ty-res').hidden)return;var data=windows(run.cum,LANG),W=cv.clientWidth||300,H=150,dpr=window.devicePixelRatio||1,P=colors();
 cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+'px';var x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
 var max=Math.max(10,Math.max.apply(null,data)),L=8,R=W-8,Tp=22,B=H-22,n=data.length,avg=speed(LANG,run.sc,run.ms).main;
 var px=function(i){return n>1?L+(R-L)*i/(n-1):(L+R)/2},py=function(v){return B-(B-Tp)*v/max};
 x.strokeStyle=P.line;x.lineWidth=1;x.beginPath();x.moveTo(L,B+.5);x.lineTo(R,B+.5);x.stroke();
 x.fillStyle=P.mute;x.font='12px system-ui,sans-serif';x.textAlign='left';x.fillText(max+' '+unit(),L,14);
 x.fillText('5s',L,H-6);x.textAlign='right';x.fillText(dur+'s',R,H-6);
 // 평균선
 x.setLineDash([4,4]);x.strokeStyle=P.mute;x.beginPath();x.moveTo(L,py(avg));x.lineTo(R,py(avg));x.stroke();x.setLineDash([]);
 x.beginPath();data.forEach(function(v,i){x[i?'lineTo':'moveTo'](px(i),py(v))});x.lineTo(px(n-1),B);x.lineTo(px(0),B);x.closePath();x.globalAlpha=.45;x.fillStyle=P.tape;x.fill();x.globalAlpha=1;
 x.beginPath();data.forEach(function(v,i){x[i?'lineTo':'moveTo'](px(i),py(v))});x.strokeStyle=P.ink;x.lineWidth=2.5;x.lineJoin='round';x.stroke();
 x.fillStyle=P.ink;data.forEach(function(v,i){x.beginPath();x.arc(px(i),py(v),2.5,0,7);x.fill()});
 cv.setAttribute('aria-label',fill(T.chart,{list:data.join(', '),u:unit()}))}
function histBars(){var h=hist(),w=$('ty-hist'),wrap=$('ty-hist-w');w.textContent='';wrap.hidden=!h.length;if(!h.length)return;
 var max=Math.max.apply(null,h.map(function(e){return e.s}))||1;
 h.forEach(function(e,i){var b=document.createElement('i'),d=new Date(e.t);b.style.height=Math.max(4,Math.round(e.s/max*100))+'%';if(i===h.length-1)b.className='last';
  b.title=fill(T.hist_item,{s:e.s,u:unit(),a:e.a,d:e.d,date:d.toLocaleDateString(LANG)});w.appendChild(b)});
 var last=h[h.length-1];w.setAttribute('aria-label',fill(T.hist_label,{n:h.length,max:max,last:last.s,u:unit()}))}

// 입력 이벤트: keydown 값에 기대지 않고 textarea 값만 읽는다
ti.addEventListener('compositionstart',function(){if(run.done)return;composing=true;compFrom=norm(ti.value,LANG).length;start()});
ti.addEventListener('compositionend',function(){composing=false;compFrom=-1;if(!run.done)update()});
ti.addEventListener('input',function(e){if(run.done)return;if(ti.value){start()}
 if(!e.isComposing&&composing&&e.inputType&&e.inputType.indexOf('Composition')<0){composing=false;compFrom=-1}
 update();if(e.inputType!=='deleteContentBackward')tone(1500,.03,.03)});
['paste','drop'].forEach(function(ev){ti.addEventListener(ev,function(e){e.preventDefault();JT.toast(T.nopaste)})});
ti.addEventListener('beforeinput',function(e){if(e.inputType==='insertFromPaste'||e.inputType==='insertFromDrop'){e.preventDefault()}});
function toEnd(){if(!composing){var n=ti.value.length;if(ti.selectionStart!==n||ti.selectionEnd!==n)try{ti.setSelectionRange(n,n)}catch(_){}}}
ti.addEventListener('keydown',function(e){
 if(e.isComposing||e.keyCode===229)return;
 if(e.key==='Escape'){e.preventDefault();reset();ti.focus();return}
 if(/^(Arrow|Home|End|Page)/.test(e.key)||((e.ctrlKey||e.metaKey)&&/^[az]$/i.test(e.key))){e.preventDefault()}});
['select','click','keyup','focus'].forEach(function(ev){ti.addEventListener(ev,toEnd)});
ti.addEventListener('focus',function(){box.classList.add('focus');setTimeout(keepVisible,300)});
ti.addEventListener('blur',function(){box.classList.remove('focus')});
box.addEventListener('click',function(){if(!run.done)ti.focus()});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'&&document.activeElement!==ti&&$('ty').contains(document.activeElement)){reset();ti.focus();return}
 var a=document.activeElement;if(run.done||a===ti||e.ctrlKey||e.metaKey||e.altKey)return;
 if((a===document.body||!a)&&e.key&&e.key.length===1)ti.focus()});
// 화면 키보드에 가리지 않게
function keepVisible(){if(document.activeElement!==ti)return;var vv=window.visualViewport,h=vv?vv.height:innerHeight,r=box.getBoundingClientRect();
 if(r.bottom>h-8||r.top<0)window.scrollBy({top:r.top-12,behavior:'auto'})}
if(window.visualViewport)visualViewport.addEventListener('resize',keepVisible);
$('ty-restart').addEventListener('click',function(){reset();ti.focus()});
$('ty-again').addEventListener('click',function(){reset();ti.focus()});
$('ty-snd').addEventListener('click',function(){tickOn=!tickOn;JT.store.set('jt-ty-tick',tickOn?'1':'0');paintSnd();tone(1500,.04,.04)});
document.querySelectorAll('input[name=ty-dur],input[name=ty-kind]').forEach(function(r){r.addEventListener('change',reset)});
window.addEventListener('resize',function(){lineH=0;if(run)update();if(!$('ty-res').hidden)chart()});
if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(!$('ty-res').hidden)chart()});
if(!T.words){$('ty-kind-f').hidden=true}
paintSnd();reset();histBars();
window.__ty={state:function(){return {target:target,typed:typed(),st:run.sc&&run.sc.st,miss:run.miss,done:run.done,sc:run.sc}},finish:finish};
})();
