(function(){
// ---- 뒤늦은 가위바위보 / 後出しジャンケン / Reverse rock paper scissors ----
// 상대의 손과 지시(이기세요 / 지세요 / 비기세요)가 먼저 나온다. 지시대로 되는 손을 빨리 낸다.
// 손: 0 = 가위, 1 = 바위, 2 = 보. 지시: 'w' 이기기, 'l' 지기, 'd' 비기기

// ---- 날짜 (time-sense 와 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
// 2026-01-01 부터 며칠째인지 (그 Date 의 현지 달력 날짜 기준)
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}

// ---- 규칙 ----
var EMO=['✌️','✊','🖐️'];
// a 가 b 를 이기면 true (바위 > 가위, 가위 > 보, 보 > 바위)
function beats(a,b){return ((a-b+3)%3)===1}
// 내야 하는 손: 이기기 = opp 를 이기는 손, 지기 = opp 에게 지는 손, 비기기 = opp 그대로
function answer(opp,cmd){return cmd==='w'?(opp+1)%3:cmd==='l'?(opp+2)%3:opp}

// ---- 오늘의 20문제 ----
var N=20;
function cmdsOk(c){if(c[0]!=='w')return false;
 for(var i=2;i<c.length;i++)if(c[i]===c[i-1]&&c[i]===c[i-2])return false;return true}
// 이기기 8, 지기 8, 비기기 4. 첫 문제는 언제나 이기기, 같은 지시는 세 번 연달아 나오지 않는다.
// 바로 앞 문제와 똑같은 문제는 없고, 정답 손이 세 번 연달아 같지도 않다
function dailySeq(day){var r=rng(hash('rp:seq:'+day)),base=[],i,c;
 for(i=0;i<8;i++){base.push('w');base.push('l')}for(i=0;i<4;i++)base.push('d');
 do{c=shuffle(base.slice(),r)}while(!cmdsOk(c));
 var out=[],p=null,a1=-1,a2=-2;
 for(i=0;i<N;i++){var o,tries=0;
  do{o=Math.floor(r()*3);tries++}while(tries<50&&((p&&p.cmd===c[i]&&p.opp===o)||(a1===a2&&answer(o,c[i])===a1)));
  p={opp:o,cmd:c[i]};out.push(p);a2=a1;a1=answer(o,c[i])}
 return out}

// ---- 30초 모드 ----
// 맞힌 개수 k 에 따라 나오는 지시: 처음에는 이기기만, 4개부터 지기, 10개부터 비기기
function cmdPool(k){return k<4?['w']:k<10?['w','l']:['w','l','d']}
function nextRound(rand,k,prev){var pool=cmdPool(k),r,n=0;
 do{r={opp:Math.floor(rand()*3)%3,cmd:pool[Math.floor(rand()*pool.length)%pool.length]};n++}
 while(prev&&r.opp===prev.opp&&r.cmd===prev.cmd&&n<30);
 if(prev&&r.opp===prev.opp&&r.cmd===prev.cmd)r.opp=(r.opp+1)%3;
 return r}

// ---- 시간과 점수 ----
var PENALTY=2000;
function total(ms,miss){return Math.round(+ms||0)+PENALTY*(+miss||0)}
function pad(n){return (n<10?'0':'')+n}
// 초, 소수 둘째 자리까지 (10ms 단위 반올림, 반은 올림)
function fmt(ms){var cs=Math.floor((+ms+5)/10),neg=cs<0;cs=Math.abs(cs);return (neg?'-':'')+Math.floor(cs/100)+'.'+pad(cs%100)}
// 칭호 (최종 기록 기준). 글은 content JSON 의 ranks
function rank(t){return t<=12000?0:t<=16000?1:t<=22000?2:t<=30000?3:4}

// ---- 공유와 기록 ----
var NAME={ko:'뒤늦은 가위바위보',en:'Reverse rock paper scissors',ja:'後出しジャンケン'};
var SHARE={ko:{n:'20문제',u:function(s){return s+'초'},m:function(n){return n?'실수 '+n+'번':'실수 없음'},t:function(p){return '30초: '+p+'개'}},
 en:{n:'20 rounds',u:function(s){return s+' s'},m:function(n){return n?n+(n===1?' mistake':' mistakes'):'no mistakes'},t:function(p){return '30 seconds: '+p+' correct'}},
 ja:{n:'20問',u:function(s){return s+'秒'},m:function(n){return n?'ミス'+n+'回':'ミスなし'},t:function(p){return '30秒: '+p+'問正解'}}};
function shareText(lang,day,ms,miss,url){var S=SHARE[lang]||SHARE.en,dd=dayDate(day);
 return (NAME[lang]||NAME.en)+' '+dd.m+'/'+dd.d+'\n'+S.n+' '+S.u(fmt(total(ms,miss)))+' ('+S.m(+miss||0)+')'+(url?'\n'+url:'')}
function shareTimed(lang,pts,url){var S=SHARE[lang]||SHARE.en;return (NAME[lang]||NAME.en)+' '+S.t(pts)+(url?' '+url:'')}
function updateStats(stats,day,totalMs){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,bestMs:typeof s.bestMs==='number'?s.bestMs:null,days:days};
 if(o.last===day)return o; // 같은 날 다시 하면 아무것도 바뀌지 않는다
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 var t=Math.round(+totalMs||0);
 if(o.bestMs===null||t<o.bestMs)o.bestMs=t;
 days[day]=t;
 var keys=Object.keys(days).map(Number).sort(function(a,b){return b-a});
 keys.forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

var API={rng:rng,dayNumber:dayNumber,EMO:EMO,beats:beats,answer:answer,dailySeq:dailySeq,cmdPool:cmdPool,nextRound:nextRound,PENALTY:PENALTY,total:total,fmt:fmt,rank:rank,shareText:shareText,shareTimed:shareTimed,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.rp,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var KEY='rp',LOCK=400,TLEN=30000,CDT=1800,CDR=600,ICON={w:'▲',l:'▼',d:'='};
var store=load(),mode='d',D=null;
// 진행 중인 한 판
var G={phase:'idle',i:0,round:null,miss:0,pts:0,combo:0,t0:0,locked:false,retry:false,rand:null,timers:[],tick:0,ans:-1};
var clock=0;
var cmdEl=$('rp-cmd'),oppEl=$('rp-opp'),fbEl=$('rp-fb'),overEl=$('rp-over'),cdEl=$('rp-cd'),startBtn=$('rp-start'),playEl=$('rp-play');
var HB=[$('rp-h0'),$('rp-h1'),$('rp-h2')];
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function reduce(){return JT.reduce()}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function show(id,on){$(id).hidden=!on}
function focusEl(el){if(!el||el.hidden)return;try{el.focus({preventScroll:true})}catch(_){el.focus()}}
function today(){return dayNumber(new Date())}
function sec(ms){return fill(T.sec,{s:fmt(ms)})}
function later(fn,ms){var id=setTimeout(fn,ms);G.timers.push(id);return id}
function clearAll(){G.timers.forEach(clearTimeout);G.timers=[];clearInterval(G.tick);G.tick=0}

// ---- 그리기 ----
function paintRound(r){
 cmdEl.setAttribute('data-c',r?r.cmd:'');
 cmdEl.querySelector('.rp-ci').textContent=r?ICON[r.cmd]:'';
 cmdEl.querySelector('.rp-ct').textContent=r?T.cmds[r.cmd]:'';
 oppEl.setAttribute('data-h',r?String(r.opp):'');
 oppEl.querySelector('.rp-oe').textContent=r?EMO[r.opp]:'';
 oppEl.querySelector('.rp-on').textContent=r?T.hands[r.opp]:'';
 $('rp-say').textContent=r?fill(T.say,{o:T.hl[r.opp],c:T.cmds[r.cmd]}):''}
function paintBars(){
 if(mode==='d'){$('rp-prog').textContent=fill(T.prog,{i:Math.min(N,G.i+1),n:N});$('rp-missn').textContent=String(G.miss)}
 else{$('rp-pts').textContent=String(G.pts);var c=$('rp-combo');c.textContent=fill(T.combo,{n:G.combo});c.classList.toggle('off',G.combo<3)}}
function paintClock(ms){
 if(mode==='d')$('rp-clock').textContent=(Math.max(0,ms)/1000).toFixed(1);
 else $('rp-time').textContent=String(Math.max(0,Math.ceil((TLEN-ms)/1000)))}
function fb(text,cls){fbEl.className='rp-fb'+(cls?' '+cls:'');fbEl.textContent=text||''}
function lv(text){$('rp-lv').textContent=text||''}
function setHands(on){HB.forEach(function(b){b.disabled=!on;b.classList.remove('ok','no','ans','shake')})}
function flash(b,cls){HB.forEach(function(x){if(x!==b&&x.classList.contains('ok')){clearTimeout(x._ft);x.classList.remove('ok')}});b.classList.remove('ok','no','shake');void b.offsetWidth;b.classList.add(cls);
 if(cls==='no'&&!reduce())b.classList.add('shake');
 clearTimeout(b._ft);b._ft=setTimeout(function(){b.classList.remove(cls,'shake')},cls==='ok'?160:LOCK)}

// ---- 한 판 ----
function idle(){clearAll();G.phase='idle';G.locked=false;G.round=null;G.i=0;G.miss=0;G.pts=0;G.combo=0;
 show('rp-play',true);overEl.hidden=false;startBtn.hidden=false;cdEl.textContent='';
 startBtn.textContent=mode==='d'?T.start:T.start_t;
 setHands(false);paintRound(null);paintBars();paintClock(0);lv(mode==='t'?T.lv_w:'')}
function startGame(retry){if(G.phase==='count'||G.phase==='play')return;
 clearAll();G.retry=!!retry;G.i=0;G.miss=0;G.pts=0;G.combo=0;G.locked=false;G.round=null;
 G.rand=mode==='t'?Math.random:null;G.phase='count';
 show('rp-res',false);show('rp-tres',false);show('rp-play',true);
 fb('');lv(mode==='t'?T.lv_w:'');paintRound(null);paintBars();paintClock(0);setHands(false);
 overEl.hidden=false;startBtn.hidden=true;focusEl(playEl);
 try{playEl.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 var steps=reduce()?[T.go]:['3','2','1'],dt=reduce()?CDR:CDT/3;
 steps.forEach(function(s,k){later(function(){cdEl.textContent=s;snd('tick')},k*dt)});
 later(begin,steps.length*dt)}
function begin(){if(G.phase!=='count')return;
 G.phase='play';overEl.hidden=true;cdEl.textContent='';setHands(true);
 G.round=mode==='d'?D.seq[0]:nextRound(G.rand,0,null);
 paintRound(G.round);paintBars();
 G.t0=performance.now();paintClock(0); // 시계는 첫 문제가 나온 순간부터
 G.tick=setInterval(tick,100);
 if(mode==='t')later(endCheck,TLEN)}
function tick(){if(G.phase!=='play')return;var t=performance.now()-G.t0;paintClock(t);if(mode==='t'&&t>=TLEN)endTimed()}
function endCheck(){if(G.phase!=='play')return;var t=performance.now()-G.t0;if(t>=TLEN)endTimed();else later(endCheck,TLEN-t+1)}
function stopPlay(){clearAll();G.locked=false;setHands(false)}
function advance(at,prev){ // 다음 문제로 (at = 그 순간의 performance.now)
 if(mode==='d'){G.i++;if(G.i>=N){finishD(at);return false}G.round=D.seq[G.i]}
 else G.round=nextRound(G.rand,G.pts,prev);
 paintRound(G.round);paintBars();return true}
function play(h,now){
 if(G.phase!=='play'||G.locked)return;
 if(mode==='t'&&now-G.t0>=TLEN){endTimed();return}
 var r=G.round,c=answer(r.opp,r.cmd),b=HB[h];
 if(h===c){flash(b,'ok');snd('tick');
  if(mode==='t'){G.pts++;G.combo++;if(G.pts===4)lv(T.lv_l);else if(G.pts===10)lv(T.lv_d)}
  fb('');advance(now,r);return}
 // 틀림: 정답을 보여 주고 LOCK 동안 입력을 받지 않은 뒤 다음 문제로. 잠긴 시간도 시간에 들어간다
 flash(b,'no');HB[c].classList.add('ans');G.ans=c;snd('pop');
 fb(fill(T['fb_'+r.cmd],{o:T.hl[r.opp],a:EMO[c]+' '+T.hl[c]}),'no');
 G.miss++;if(mode==='t')G.combo=0;
 paintBars();G.locked=true;var at=now+LOCK;
 later(function(){HB[c].classList.remove('ans');G.ans=-1;G.locked=false;if(G.phase!=='play')return;advance(at,r)},LOCK)}
// 세지 않는 판 (다른 화면으로 넘어감 등)
function cancel(msg){if(G.phase!=='count'&&G.phase!=='play')return;stopPlay();
 show('rp-res',false);show('rp-tres',false);idle();fb(msg||'','no');focusEl(startBtn)}

// ---- 오늘의 20문제 ----
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,seq:dailySeq(day),stored:false,run:null,cur:null,rec:'',fromLoad:false};
 if(practice==null)readStored()}
function readStored(){if(store.days&&typeof store.days[D.day]==='number'){D.stored=true;D.total=store.days[D.day];
 D.run=store.run&&store.run.d===D.day?{ms:store.run.ms,miss:store.run.miss}:null;if(!D.cur)D.fromLoad=true}}
function commit(cur){store=load();var had=store.days&&typeof store.days[D.day]==='number';
 if(had){readStored();D.rec='';return} // 다른 탭에서 먼저 끝냈다
 var prev=typeof store.bestMs==='number'?store.bestMs:null,t=total(cur.ms,cur.miss),o=updateStats(store,D.day,t);
 o.tbest=store.tbest;o.run={d:D.day,ms:cur.ms,miss:cur.miss};store=o;save();
 D.stored=true;D.total=t;D.run={ms:cur.ms,miss:cur.miss};D.rec=prev===null?'first':t<prev?'new':''}
function finishD(at){var ms=Math.round(at-G.t0),cur={ms:ms,miss:G.miss},saving=practice==null&&!G.retry&&!D.stored;
 stopPlay();G.phase='done';D.cur=cur;D.curStored=saving;D.rec='';D.fromLoad=false;
 if(saving)commit(cur);
 snd('win');result()}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function result(){G.phase='done';
 show('rp-play',false);show('rp-tres',false);show('rp-res',true);
 var v=D.cur||D.run,tot=v?total(v.ms,v.miss):D.total;
 $('rp-total').textContent=tot!=null?sec(tot):'-';
 $('rp-raw').textContent=v?sec(v.ms):'-';
 $('rp-miss').textContent=v?(v.miss?fill(T.miss_n,{n:v.miss,p:sec(PENALTY*v.miss)}):T.miss_0):'-';
 $('rp-rank').textContent=tot!=null?T.ranks[rank(tot)]:'-';
 $('rp-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 $('rp-record').textContent=typeof store.bestMs==='number'?sec(store.bestMs):'-';
 var rn=$('rp-recnote'),note=$('rp-resnote');
 var mine=D.cur&&D.curStored; // 이번 판이 저장된 판인지
 rn.hidden=!(mine&&D.rec);rn.textContent=D.rec==='first'?T.first:D.rec==='new'?T.new_rec:'';
 var nt='';if(D.cur&&!D.curStored)nt=practice!=null?T.prac_res:(D.total!=null?fill(T.retry_res,{t:sec(D.total)}):T.prac_res);
 note.textContent=nt;note.hidden=!nt;
 show('rp-next-w',practice==null);
 if(mine&&!D.partied&&(D.rec==='new'||D.rec==='first')){D.partied=true;JT.confetti($('rp-total'))}
 countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000);
 if(!D.fromLoad&&D.cur)try{focusEl($('rp-share'));$('rp-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 D.fromLoad=false}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('rp-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 20문제로
 if(practice==null&&mode==='d'&&D&&G.phase!=='play'&&G.phase!=='count'&&today()!==D.day){clearInterval(clock);store=load();initDaily();enterDaily()}}
function enterDaily(){show('rp-dbar',true);show('rp-tbar',false);show('rp-lv',false);show('rp-prac',practice!=null);show('rp-tres',false);
 if(D.cur||D.stored){result();return}
 show('rp-res',false);idle()}

// ---- 30초 모드 ----
function enterTimed(){show('rp-dbar',false);show('rp-tbar',true);show('rp-lv',true);show('rp-prac',false);show('rp-res',false);show('rp-tres',false);idle()}
function endTimed(){if(G.phase!=='play')return;stopPlay();G.phase='done';
 overEl.hidden=false;startBtn.hidden=true;cdEl.textContent=T.over;paintClock(TLEN);
 store=load();var prev=typeof store.tbest==='number'?store.tbest:null,rec='';
 if(G.pts>0&&(prev===null||G.pts>prev)){store.tbest=G.pts;save();rec=prev===null?'first':'new'}
 $('rp-tpts').textContent=String(G.pts);
 $('rp-best').textContent=typeof store.tbest==='number'?String(store.tbest):'-';
 var tr=$('rp-trec');tr.hidden=!rec;tr.textContent=rec==='new'?T.new_rec:rec==='first'?T.first:'';
 show('rp-tres',true);snd('win');
 if(rec)JT.confetti($('rp-tpts'));
 try{focusEl($('rp-again'));$('rp-tres').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}}

// ---- 모드 ----
function setMode(m){if(m===mode&&D)return;
 if(G.phase==='count'||G.phase==='play')stopPlay();
 G.phase='idle';mode=m;
 $('rp-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('rp-tab-t').setAttribute('aria-pressed',m==='t'?'true':'false');
 fb('');if(m==='d')enterDaily();else enterTimed()}

// ---- 입력: pointerdown / keydown 에서 바로 처리한다 (click 은 늦게 오므로 쓰지 않는다) ----
var ptr=[false,false,false],ptrT=[0,0,0],lastKey=-1e9;
var KEYS={'1':0,'2':1,'3':2,ArrowLeft:0,ArrowDown:1,ArrowRight:2};
HB.forEach(function(b,h){
 // 두 엄지로 치는 사람을 위해 isPrimary 가 아닌 터치도 받는다 (마우스는 왼쪽 버튼만)
 b.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;
  var now=performance.now();ptr[h]=true;clearTimeout(ptrT[h]);play(h,now)});
 ['pointerup','pointercancel'].forEach(function(ev){b.addEventListener(ev,function(){clearTimeout(ptrT[h]);ptrT[h]=setTimeout(function(){ptr[h]=false},400)})});
 // click 은 위에서 이미 처리한 동작의 뒤따름이면 버리고, 그 밖(보조 기술이 보내는 click 등)일 때만 쓴다
 b.addEventListener('click',function(e){e.preventDefault();
  if(ptr[h]){ptr[h]=false;clearTimeout(ptrT[h]);return}
  var now=performance.now();if(now-lastKey<1000)return;play(h,now)});
 b.addEventListener('contextmenu',function(e){e.preventDefault()})});
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
 var t=e.target,tag=t&&t.tagName;if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(t&&t.isContentEditable))return;
 var h=KEYS[e.key];
 if(h==null){if((e.key==='Enter'||e.key===' '||e.key==='Spacebar')&&t&&t.classList&&t.classList.contains('rp-h'))h=+t.getAttribute('data-h');else return}
 if(G.phase!=='play'&&G.phase!=='count')return; // 게임 밖에서는 화살표 스크롤 등을 막지 않는다
 e.preventDefault();if(e.repeat)return;
 var now=performance.now();lastKey=now;play(h,now)});
document.addEventListener('keyup',function(e){var t=e.target;if((e.key===' '||e.key==='Spacebar')&&t&&t.classList&&t.classList.contains('rp-h'))e.preventDefault()});
document.addEventListener('visibilitychange',function(){if(document.hidden)cancel(T.cancel_hide)});

startBtn.addEventListener('click',function(){startGame(false)});
$('rp-tab-d').addEventListener('click',function(){setMode('d')});
$('rp-tab-t').addEventListener('click',function(){setMode('t')});
$('rp-to-t').addEventListener('click',function(){setMode('t');focusEl(startBtn)});
$('rp-retry').addEventListener('click',function(){startGame(true)});
$('rp-again').addEventListener('click',function(){startGame(false)});
$('rp-share').addEventListener('click',function(){
 var v=practice!=null?D.cur:(D.run||D.cur);if(!v)return;share(shareText(L,D.day,v.ms,v.miss,URL_))});
$('rp-share-t').addEventListener('click',function(){share(shareTimed(L,G.pts,URL_))});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();enterDaily();
window.__rp={state:function(){var r=G.round;return {mode:mode,phase:G.phase,round:mode==='d'?G.i:G.pts+G.miss,opp:r?r.opp:null,cmd:r?r.cmd:null,
  correct:r?answer(r.opp,r.cmd):null,miss:G.miss,pts:G.pts,combo:G.combo,locked:G.locked,practice:practice!=null||(mode==='d'&&G.retry),day:D?D.day:null,
  store:JSON.parse(JSON.stringify(store))}}};
})();
