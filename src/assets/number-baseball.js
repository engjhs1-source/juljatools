(function(){
// ---- 숫자 야구 / ヒットアンドブロー / Bulls and Cows ----
// 숫자가 모두 다른 비밀 숫자를 맞힌다. 숫자와 자리가 같으면 s(스트라이크), 숫자만 있으면 b(볼).
// 게임 자체는 언어와 상관없어서 저장 키 하나(nb)를 세 언어 페이지가 함께 쓴다.
var MAX=10;

// ---- 난수 (idiom-tiles 와 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

// ---- 날짜 ----
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}

// ---- 규칙 ----
// 0~9 에서 서로 다른 숫자 len 개 (부분 Fisher-Yates: 모든 경우가 같은 확률)
function randomSecret(rand,len){var d=[0,1,2,3,4,5,6,7,8,9],out='';
 for(var i=0;i<len;i++){var j=i+Math.floor(rand()*(10-i)),t=d[i];d[i]=d[j];d[j]=t;out+=d[i]}
 return out}
// 가능한 모든 비밀 숫자(오름차순). 내부에서는 복사하지 않은 목록을 쓴다
var ALL={};
function list(len){if(ALL[len])return ALL[len];var a=[],n,s,max=Math.pow(10,len);
 for(n=0;n<max;n++){s=String(n);while(s.length<len)s='0'+s;if(!/(.).*\1/.test(s))a.push(s)}
 return ALL[len]=a}
function all(len){return list(len).slice()}
function validGuess(str,len){var v=str==null?'':String(str);
 if(/[^0-9]/.test(v))return 'digit';if(v.length!==len)return 'len';if(/(.).*\1/.test(v))return 'dup';return null}
function score(secret,guess){var x=String(secret),g=String(guess),s=0,b=0;
 for(var i=0;i<g.length;i++){var c=g.charAt(i);if(x.charAt(i)===c)s++;else if(x.indexOf(c)>=0)b++}
 return {s:s,b:b}}
// 지금까지의 결과와 모두 맞는 비밀 숫자의 개수
function remaining(len,history){var h=(history||[]).filter(function(x){return x&&x.g!=null}),A=list(len),n=0;
 for(var i=0;i<A.length;i++){var ok=true;
  for(var j=0;j<h.length;j++){var r=score(A[i],h[j].g);if(r.s!==+h[j].s||r.b!==+h[j].b){ok=false;break}}
  if(ok)n++}
 return n}

// ---- 오늘의 숫자 ----
// 4자리 5040개를 한 바퀴(5040일)에 한 번씩 섞어 쓴다 → 한 바퀴 안에서는 같은 숫자가 다시 나오지 않는다.
// 바퀴가 바뀌는 날 앞 바퀴 마지막 날과 같으면 새 바퀴의 첫 두 날을 맞바꾼다(마지막 날은 맞바꿈과 상관없다).
var PERM={};
function perm(c){if(PERM[c])return PERM[c];var keys=Object.keys(PERM);if(keys.length>8)PERM={};
 return PERM[c]=shuffle(list(4).slice(),rng(hash('nb:cycle:'+c)))}
function dailySecret(day){var n=list(4).length,c=Math.floor(day/n),i=day-c*n,p=perm(c);
 if(i<2&&p[0]===perm(c-1)[n-1])i=1-i;
 return p[i]}

// ---- 공유와 기록 ----
var NAME={ko:'숫자 야구',en:'Bulls and Cows',ja:'ヒットアンドブロー'};
function rep(s,n){var o='';for(var i=0;i<n;i++)o+=s;return o}
function rowEmoji(s,b,len){s=Math.max(0,+s||0);b=Math.max(0,Math.min(+b||0,len-s));return rep('🟢',s)+rep('🟡',b)+rep('⚪',Math.max(0,len-s-b))}
function shareText(lang,day,history,solved,url){var h=history||[],dd=dayDate(day);
 return (NAME[lang]||NAME.en)+' '+dd.m+'/'+dd.d+'  '+(solved?h.length:'X')+'/'+MAX
  +h.map(function(x){return '\n'+rowEmoji(x.s,x.b,x.g!=null?String(x.g).length:4)}).join('')+(url?'\n'+url:'')}
// tries: 맞힌 횟수, 못 맞히면 null
function updateStats(stats,day,tries){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,wins:+s.wins||0,
  bestTries:typeof s.bestTries==='number'&&s.bestTries>0?s.bestTries:null,days:days};
 if(o.last===day)return o;
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 var t=typeof tries==='number'&&tries>0?tries:0;days[day]=t;
 if(t){o.wins++;o.bestTries=o.bestTries==null?t:Math.min(o.bestTries,t)}
 Object.keys(days).map(Number).sort(function(a,b){return b-a}).forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

var API={MAX:MAX,rng:rng,dayNumber:dayNumber,randomSecret:randomSecret,dailySecret:dailySecret,validGuess:validGuess,score:score,
 all:all,remaining:remaining,rowEmoji:rowEmoji,shareText:shareText,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.nb,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var KEY='nb',store=load();
var mode='d',D=null,F=null,G=null,freeLen=4,FS={win:0,games:0},clock=0;
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
var rowsEl=$('nb-rows'),curEl=$('nb-cur'),cbs=curEl.querySelector('.nb-cbs'),fbEl=$('nb-fb'),remOn=$('nb-rem-on');
var KB=[],MB=[];
for(var d0=0;d0<10;d0++){KB[d0]=$('nb-k'+d0);MB[d0]=$('nb-m'+d0)}
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function focusEl(b){if(!b||b.hidden)return;try{b.focus({preventScroll:true})}catch(_){b.focus()}}
function reduce(){return JT.reduce()}
// 결과 글: short 는 화면의 줄, long 은 화면 읽기 프로그램용
function res(s,b,long){if(!s&&!b)return long?T.long_out:T.out;
 var o={s:s,b:b};if(T.bull){o.bull=T.bull[s===1?0:1];o.cow=T.cow[b===1?0:1]}
 return fill(long?T.long:T.short,o)}
function spaced(v){return String(v).split('').join(' ')}

// ---- 한 판 ----
function newGame(m,len,secret){return {mode:m,len:len,secret:secret,history:[],cur:'',phase:'play',memo:[0,0,0,0,0,0,0,0,0,0],fb:['',''],rem:null}}
function apply(g,v){var r=score(g.secret,v);g.history.push({g:v,s:r.s,b:r.b});g.rem=null;
 if(r.s===g.len)g.phase='won';else if(g.history.length>=MAX)g.phase='lost'}
function setFb(g,text,kind){g.fb=[text,kind||''];if(g===G){fbEl.textContent=text;fbEl.className='nb-fb'+(kind?' '+kind:'')}}
function press(d){var g=G;d=String(d);if(!g||g.phase!=='play'||!/^[0-9]$/.test(d))return;
 if(g.cur.indexOf(d)>=0||g.cur.length>=g.len)return;
 g.cur+=d;snd('tick');if(g.fb[1]==='info')setFb(g,'');render()}
function back(){var g=G;if(!g||g.phase!=='play'||!g.cur)return;g.cur=g.cur.slice(0,-1);if(g.fb[1]==='info')setFb(g,'');render()}
function submit(){var g=G;if(!g||g.phase!=='play')return;var v=g.cur;
 if(v.length<g.len){setFb(g,fill(T.need,{n:g.len}),'info');return}
 if(validGuess(v,g.len))return;
 if(g.history.some(function(h){return h.g===v})){g.cur='';setFb(g,fill(T.again,{g:v}),'info');render();return}  // 이미 넣은 숫자면 입력 칸을 비워 바로 다시 칠 수 있게 한다
 apply(g,v);g.cur='';
 var last=g.history[g.history.length-1],line=fill(T.result,{g:v,r:res(last.s,last.b,true)});
 if(g.phase==='won')setFb(g,(g.history.length===1&&T.win1)?T.win1:fill(T.win,{n:g.history.length}),'ok');
 else if(g.phase==='lost')setFb(g,line+T.sep+fill(T.lose,{a:g.secret}),'no');
 else setFb(g,line,'');
 if(g.mode==='d')saveDaily();
 if(g.phase!=='play'){if(g.mode==='f'){FS.games++;if(g.phase==='won')FS.win++}}
 render();
 if(g.phase==='won'){snd('win');var rows=rowsEl.children;JT.confetti(rows[rows.length-1]||rowsEl)}
 if(g.phase!=='play'){if(g.mode==='d'){g.fresh=true;focusEl($('nb-share'));try{$('nb-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}}else focusEl($('nb-new'))}}
function toggleMemo(d){var g=G;if(!g)return;g.memo[d]=(g.memo[d]+1)%3;render()}

// ---- 그리기 ----
function remCount(g){if(g.rem==null||g.rem[0]!==g.history.length)g.rem=[g.history.length,remaining(g.len,g.history)];return g.rem[1]}
function rowEl(h,i,g){var li=el('li','nb-row'),win=h.s===g.len;if(win)li.className+=' win';
 li.setAttribute('data-g',h.g);li.setAttribute('data-s',String(h.s));li.setAttribute('data-b',String(h.b));
 var vis=el('span','nb-rv');vis.setAttribute('aria-hidden','true');
 vis.appendChild(el('span','nb-n',String(i+1)));
 var ds=el('span','nb-ds');String(h.g).split('').forEach(function(c){ds.appendChild(el('i',null,c))});vis.appendChild(ds);
 vis.appendChild(el('span','nb-r',res(h.s,h.b,false)));
 var pips=el('span','nb-pips');rowEmoji(h.s,h.b,g.len).replace(/🟢/g,'s').replace(/🟡/g,'b').replace(/⚪/g,'o').split('').forEach(function(c){pips.appendChild(el('i','p-'+c))});
 vis.appendChild(pips);li.appendChild(vis);
 li.appendChild(el('span','sr',fill(T.row,{n:i+1,g:spaced(h.g),r:res(h.s,h.b,true)})));
 return li}
function render(){var g=G;if(!g)return;var play=g.phase==='play';
 rowsEl.textContent='';g.history.forEach(function(h,i){rowsEl.appendChild(rowEl(h,i,g))});
 $('nb-left').textContent=String(MAX-g.history.length);
 var on=!!remOn.checked;$('nb-rem').hidden=!on;if(on)$('nb-rem').textContent=fill(T.rem,{n:remCount(g)});
 // 입력 칸
 curEl.setAttribute('data-v',g.cur);
 if(cbs.children.length!==g.len){cbs.textContent='';for(var k=0;k<g.len;k++)cbs.appendChild(el('span','nb-cb'))}
 for(var j=0;j<g.len;j++){var c=cbs.children[j],ch=g.cur.charAt(j);c.textContent=ch;c.className='nb-cb'+(ch?' fill':'')+(j===g.cur.length&&play?' now':'')}
 $('nb-cur-sr').textContent=g.cur?fill(T.cur,{v:spaced(g.cur)}):'';
 // 키패드와 메모
 for(var d=0;d<10;d++){var used=g.cur.indexOf(String(d))>=0,m=g.memo[d],b=KB[d];
  b.className='nb-key'+(used?' used':'')+(m?' m'+m:'');b.setAttribute('aria-disabled',(!play||used)?'true':'false');
  b.setAttribute('aria-label',d+T.key_m[m]);
  var mb=MB[d];mb.setAttribute('data-m',String(m));mb.setAttribute('aria-label',fill(T.memo_lab,{d:d,m:T.memo[m]}))}
 $('nb-del').setAttribute('aria-disabled',(play&&g.cur)?'false':'true');
 $('nb-go').setAttribute('aria-disabled',play?'false':'true');
 $('nb-pad').hidden=!play;curEl.hidden=!play;
 if(!play&&$('nb-pad').contains(document.activeElement))focusEl(g.mode==='d'?$('nb-share'):$('nb-new'));
 fbEl.textContent=g.fb[0];fbEl.className='nb-fb'+(g.fb[1]?' '+g.fb[1]:'');
 if(g.mode==='d'&&!play)result();else $('nb-res').hidden=true;
 if(g.mode==='f'){$('nb-fwin').textContent=String(FS.win);$('nb-fgames').textContent=String(FS.games)}}

// ---- 오늘의 숫자 ----
function today(){return dayNumber(new Date())}
function initDaily(){var day=practice!=null?practice:today();
 D=newGame('d',4,dailySecret(day));D.day=day;D.stored=false;
 if(practice!=null)return;
 var c=store.cur,gs=c&&typeof c==='object'&&c.d===day&&Array.isArray(c.g)?c.g:[];
 gs.forEach(function(x){x=String(x);if(D.phase!=='play'||validGuess(x,4)||D.history.some(function(h){return h.g===x}))return;apply(D,x)});
 var done=store.days&&typeof store.days==='object'&&Object.prototype.hasOwnProperty.call(store.days,day);
 if(done){D.stored=true;if(D.phase==='play')D.phase=store.days[day]>0?'won':'lost'}
 else if(D.phase!=='play')saveDaily();
 if(D.phase==='won')D.fb=[(D.history.length===1&&T.win1)?T.win1:fill(T.win,{n:D.history.length}),'ok'];
 else if(D.phase==='lost')D.fb=[fill(T.lose,{a:D.secret}),'no']}
// 넣을 때마다 오늘의 입력을 저장하고, 끝나면 기록에 넣는다(같은 날 두 번 넣지 않는다)
function saveDaily(){if(practice!=null)return;
 store.cur={d:D.day,g:D.history.map(function(h){return h.g})};
 if(D.phase!=='play'&&!D.stored){var keep={cur:store.cur,rem:store.rem};
  store=updateStats(store,D.day,D.phase==='won'?D.history.length:null);store.cur=keep.cur;if(keep.rem!=null)store.rem=keep.rem;D.stored=true}
 save()}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(+store.streak||0):0}
function triesOf(){if(D.phase==='won'&&D.history.length)return D.history.length;
 var v=store.days&&store.days[D.day];return practice==null&&v>0?v:0}
function result(){var t=triesOf();$('nb-res').hidden=false;
 $('nb-ans').textContent=D.secret;
 $('nb-tries').textContent=t?t+' / '+MAX:T.tries_x;
 var mk=$('nb-marks');mk.textContent=D.history.map(function(h){return rowEmoji(h.s,h.b,4)}).join('\n');
 mk.setAttribute('aria-label',t?fill(T.marks_ok,{n:t}):T.marks_x);mk.hidden=!D.history.length;
 $('nb-streak').textContent=fill(T.streak,{n:streakNow(),b:+store.best||0});
 $('nb-record').textContent=store.bestTries?fill(T.record,{w:+store.wins||0,t:store.bestTries}):fill(T.record_none,{w:+store.wins||0});
 $('nb-next-w').hidden=practice!=null;
 countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000)}
function pad2(n){return (n<10?'0':'')+n}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('nb-next').textContent=pad2(Math.floor(s/3600))+':'+pad2(Math.floor(s/60)%60)+':'+pad2(s%60);
 // 자정이 지나면 새 숫자로 (오늘 게임을 끝낸 뒤에만)
 if(practice==null&&D&&D.phase!=='play'&&today()!==D.day){clearInterval(clock);store=load();initDaily();if(mode==='d'){G=D;render()}}}

// ---- 자유 게임 ----
function newFree(len){freeLen=len;F=newGame('f',len,randomSecret(Math.random,len));
 $('nb-len3').setAttribute('aria-pressed',len===3?'true':'false');$('nb-len4').setAttribute('aria-pressed',len===4?'true':'false');
 if(mode==='f'){G=F;render()}}

function setMode(m){if(m===mode&&G)return;mode=m;
 $('nb-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('nb-tab-f').setAttribute('aria-pressed',m==='f'?'true':'false');
 $('nb-fbar').hidden=m!=='f';$('nb-prac').hidden=!(m==='d'&&practice!=null);
 if(m==='f'){if(!F)newFree(freeLen);G=F}else{G=D;clearInterval(clock)}
 render()}

// ---- 입력 ----
KB.forEach(function(b,d){b.addEventListener('click',function(){press(d)})});
MB.forEach(function(b,d){b.addEventListener('click',function(){toggleMemo(d)})});
$('nb-del').addEventListener('click',back);
$('nb-go').addEventListener('click',submit);
$('nb-tab-d').addEventListener('click',function(){setMode('d')});
$('nb-tab-f').addEventListener('click',function(){setMode('f')});
$('nb-more').addEventListener('click',function(){setMode('f');if(F.phase!=='play')newFree(freeLen);focusEl(KB[1])});
$('nb-new').addEventListener('click',function(){newFree(freeLen)});
$('nb-len3').addEventListener('click',function(){if(freeLen!==3)newFree(3)});
$('nb-len4').addEventListener('click',function(){if(freeLen!==4)newFree(4)});
$('nb-share').addEventListener('click',function(){share(shareText(L,D.day,D.history,D.phase==='won',URL_))});
remOn.checked=store.rem===1;
remOn.addEventListener('change',function(){store.rem=remOn.checked?1:0;save();render()});
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented)return;
 var a=document.activeElement;
 if(a&&a!==document.body&&a!==document.documentElement&&!$('nb').contains(a))return;
 if(a&&(a.tagName==='TEXTAREA'||a.tagName==='SELECT'||(a.tagName==='INPUT'&&a.type!=='checkbox')))return;
 if(!G||G.phase!=='play')return;
 var k=e.key;
 if(/^[0-9]$/.test(k)){e.preventDefault();press(k);return}
 if(k==='Backspace'){e.preventDefault();back();return}
 // Enter: 숫자를 입력하는 중이거나 키패드·빈 곳에 초점이 있으면 확인. 그 밖의 버튼·체크박스에서는 그 컨트롤이 처리한다
 if(k==='Enter'){var inPad=a&&$('nb-keys').contains(a),other=a&&a!==document.body&&a!==document.documentElement&&/^(BUTTON|INPUT|A)$/.test(a.tagName);
  if(G.cur||inPad||!other){e.preventDefault();submit()}}
});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();mode='';setMode('d');
window.__nb={state:function(){var g=G;
  return {mode:mode,len:g?g.len:4,secret:g?g.secret:'',history:g?g.history.map(function(h){return {g:h.g,s:h.s,b:h.b}}):[],cur:g?g.cur:'',
   phase:g?g.phase:'play',practice:practice}},
 press:press,back:back,submit:submit,memo:toggleMemo,newGame:function(len){setMode('f');newFree(len===3?3:4)}};
})();
