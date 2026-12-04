(function(){
// ---- 색깔 글자 게임 / 色と文字のゲーム / Color word game (스트룹 효과) ----
// 색 이름이 다른 색 잉크로 쓰여 나온다. 지시에 따라 글자의 색(ink) 또는 글자의 뜻(meaning)을 고른다.
// 색: 0 = 빨강, 1 = 파랑, 2 = 초록, 3 = 보라. 한 문제 = {word, ink, rule}, rule: 'i' 글자 색, 'm' 글자 뜻

// ---- 날짜 (rps-brain 과 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
// 2026-01-01 부터 며칠째인지 (그 Date 의 현지 달력 날짜 기준)
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}

// ---- 규칙 ----
// 잉크 색. 두 테마 모두 고정된 밝은 카드(#f6f7f9) 위에 쓰며, 넷 다 대비 3:1 이상
var INK=['#e03131','#1971c2','#2f9e44','#9c36b5'],NC=4;
function answer(r){return r.rule==='m'?r.word:r.ink}
function same(a,b){return !!(a&&b&&a.word===b.word&&a.ink===b.ink&&a.rule===b.rule)}

// ---- 오늘의 20문제 ----
var N=20,HALF=10;
// 뒤 10문제의 규칙: 글자 색 5, 글자 뜻 5, 같은 규칙이 세 번 연달아 나오지 않는다
function rulesOk(c){for(var i=2;i<c.length;i++)if(c[i]===c[i-1]&&c[i]===c[i-2])return false;return true}
function seqOk(s){var cnt=[0,0,0,0],inc=0,i;
 for(i=0;i<s.length;i++){var r=s[i],a=answer(r);cnt[a]++;if(r.word!==r.ink)inc++;else if(r.rule==='m')return false;
  if(i>0&&same(r,s[i-1]))return false;
  if(i>1&&a===answer(s[i-1])&&a===answer(s[i-2]))return false}
 if(inc<16||s.length-inc<2)return false;
 for(i=0;i<NC;i++)if(cnt[i]<3)return false;
 return true}
// 앞 10문제는 모두 글자 색, 뒤 10문제는 글자 색과 글자 뜻이 5개씩 섞인다.
// 글자 뜻 문제는 언제나 글자와 색이 다르고, 같은 색 문제(글자 = 색)는 글자 색 문제 중 2~4개
function dailySeq(day){var r=rng(hash('cw:seq:'+day)),i,rules,tail,out;
 do{tail=shuffle(['i','i','i','i','i','m','m','m','m','m'],r)}while(!rulesOk(tail));
 rules=[];for(i=0;i<HALF;i++)rules.push('i');rules=rules.concat(tail);
 var iIdx=[];for(i=0;i<N;i++)if(rules[i]==='i')iIdx.push(i);
 for(var tries=0;tries<1000;tries++){
  var nc=2+Math.floor(r()*3),cong={};shuffle(iIdx.slice(),r).slice(0,nc).forEach(function(k){cong[k]=true});
  out=[];
  for(i=0;i<N;i++){var w=Math.floor(r()*NC),k=cong[i]?w:(w+1+Math.floor(r()*(NC-1)))%NC;out.push({word:w,ink:k,rule:rules[i]})}
  if(seqOk(out))return out}
 return out}

// ---- 30초 모드 ----
// 맞힌 개수 k 에 따라 나오는 규칙: 처음 8개까지는 글자 색만, 그 뒤로 글자 뜻도
var MLV=8;
function rulePool(k){return k<MLV?['i']:['i','m']}
function nextRound(rand,k,prev){var pool=rulePool(k),r,n=0;
 do{var rule=pool.length>1&&rand()<0.4?'m':'i',w=Math.floor(rand()*NC)%NC,cong=rule==='i'&&rand()>=0.8;
  r={word:w,ink:cong?w:(w+1+Math.floor(rand()*(NC-1))%(NC-1))%NC,rule:rule};n++}
 while(same(r,prev)&&n<30);
 if(same(r,prev)){r.word=(r.word+1)%NC;r.ink=(r.ink+1)%NC} // 같은 색 여부는 그대로
 return r}

// ---- 시간과 점수 ----
var PENALTY=2000;
function total(ms,miss){return Math.round(+ms||0)+PENALTY*(+miss||0)}
function pad(n){return (n<10?'0':'')+n}
// 초, 소수 둘째 자리까지 (10ms 단위 반올림, 반은 올림)
function fmt(ms){var cs=Math.floor((+ms+5)/10),neg=cs<0;cs=Math.abs(cs);return (neg?'-':'')+Math.floor(cs/100)+'.'+pad(cs%100)}
// 칭호 (최종 기록 기준). 글은 content JSON 의 ranks
function rank(t){return t<=11000?0:t<=15000?1:t<=20000?2:t<=28000?3:4}

// ---- 공유와 기록 ----
var NAME={ko:'색깔 글자 게임',en:'Color word game',ja:'色と文字のゲーム'};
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

var API={rng:rng,dayNumber:dayNumber,INK:INK,answer:answer,dailySeq:dailySeq,rulePool:rulePool,nextRound:nextRound,PENALTY:PENALTY,total:total,fmt:fmt,rank:rank,shareText:shareText,shareTimed:shareTimed,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.cw,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var KEY='cw',LOCK=400,TLEN=30000,CDT=1800,CDR=600,CHG=700;
var store=load(),mode='d',D=null;
// 진행 중인 한 판
var G={phase:'idle',i:0,round:null,miss:0,pts:0,combo:0,t0:0,locked:false,retry:false,rand:null,timers:[],tick:0,ans:-1};
var clock=0,chgT=0;
var ruleEl=$('cw-rule'),wordEl=$('cw-word'),fbEl=$('cw-fb'),overEl=$('cw-over'),cdEl=$('cw-cd'),startBtn=$('cw-start'),playEl=$('cw-play');
var CB=[$('cw-c0'),$('cw-c1'),$('cw-c2'),$('cw-c3')];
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
function paintRound(r,prev){
 var rule=r?r.rule:'';
 ruleEl.setAttribute('data-r',rule);
 ruleEl.querySelector('.cw-rt').textContent=r?T.rules[rule]:'';
 // 규칙이 바뀌면 잠깐 강조 (움직임 줄이기 설정이면 애니메이션 없이 테두리만)
 clearTimeout(chgT);ruleEl.classList.remove('chg');
 if(r&&prev&&prev.rule!==r.rule){void ruleEl.offsetWidth;ruleEl.classList.add('chg');chgT=setTimeout(function(){ruleEl.classList.remove('chg')},CHG)}
 wordEl.setAttribute('data-w',r?String(r.word):'');wordEl.setAttribute('data-k',r?String(r.ink):'');
 wordEl.style.color=r?INK[r.ink]:'';
 wordEl.textContent=r?T.names[r.word]:'';
 $('cw-say').textContent=r?fill(T.say,{r:T.rules[rule],w:T.names[r.word],k:T.cl[r.ink]}):''}
function paintBars(){
 if(mode==='d'){$('cw-prog').textContent=fill(T.prog,{i:Math.min(N,G.i+1),n:N});$('cw-missn').textContent=String(G.miss)}
 else{$('cw-pts').textContent=String(G.pts);var c=$('cw-combo');c.textContent=fill(T.combo,{n:G.combo});c.classList.toggle('off',G.combo<3)}}
function paintClock(ms){
 if(mode==='d')$('cw-clock').textContent=(Math.max(0,ms)/1000).toFixed(1);
 else $('cw-time').textContent=String(Math.max(0,Math.ceil((TLEN-ms)/1000)))}
function fb(text,cls){fbEl.className='cw-fb'+(cls?' '+cls:'');fbEl.textContent=text||''}
function lv(text){$('cw-lv').textContent=text||''}
function setBtns(on){CB.forEach(function(b){b.disabled=!on;b.classList.remove('ok','no','ans','shake')})}
function flash(b,cls){CB.forEach(function(x){if(x!==b&&x.classList.contains('ok')){clearTimeout(x._ft);x.classList.remove('ok')}});b.classList.remove('ok','no','shake');void b.offsetWidth;b.classList.add(cls);
 if(cls==='no'&&!reduce())b.classList.add('shake');
 clearTimeout(b._ft);b._ft=setTimeout(function(){b.classList.remove(cls,'shake')},cls==='ok'?160:LOCK)}

// ---- 한 판 ----
function idle(){clearAll();G.phase='idle';G.locked=false;G.round=null;G.i=0;G.miss=0;G.pts=0;G.combo=0;
 show('cw-play',true);overEl.hidden=false;startBtn.hidden=false;cdEl.textContent='';
 startBtn.textContent=mode==='d'?T.start:T.start_t;
 setBtns(false);paintRound(null);paintBars();paintClock(0);lv(mode==='t'?T.lv_i:'')}
function startGame(retry){if(G.phase==='count'||G.phase==='play')return;
 clearAll();G.retry=!!retry;G.i=0;G.miss=0;G.pts=0;G.combo=0;G.locked=false;G.round=null;
 G.rand=mode==='t'?Math.random:null;G.phase='count';
 show('cw-res',false);show('cw-tres',false);show('cw-play',true);
 fb('');lv(mode==='t'?T.lv_i:'');paintRound(null);paintBars();paintClock(0);setBtns(false);
 overEl.hidden=false;startBtn.hidden=true;focusEl(playEl);
 try{playEl.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 var steps=reduce()?[T.go]:['3','2','1'],dt=reduce()?CDR:CDT/3;
 steps.forEach(function(s,k){later(function(){cdEl.textContent=s;snd('tick')},k*dt)});
 later(begin,steps.length*dt)}
function begin(){if(G.phase!=='count')return;
 G.phase='play';overEl.hidden=true;cdEl.textContent='';setBtns(true);
 G.round=mode==='d'?D.seq[0]:nextRound(G.rand,0,null);
 paintRound(G.round,null);paintBars();
 G.t0=performance.now();paintClock(0); // 시계는 첫 문제가 나온 순간부터
 G.tick=setInterval(tick,100);
 if(mode==='t')later(endCheck,TLEN)}
function tick(){if(G.phase!=='play')return;var t=performance.now()-G.t0;paintClock(t);if(mode==='t'&&t>=TLEN)endTimed()}
function endCheck(){if(G.phase!=='play')return;var t=performance.now()-G.t0;if(t>=TLEN)endTimed();else later(endCheck,TLEN-t+1)}
function stopPlay(){clearAll();G.locked=false;setBtns(false)}
function advance(at,prev){ // 다음 문제로 (at = 그 순간의 performance.now)
 if(mode==='d'){G.i++;if(G.i>=N){finishD(at);return false}G.round=D.seq[G.i]}
 else G.round=nextRound(G.rand,G.pts,prev);
 paintRound(G.round,prev);paintBars();return true}
function play(h,now){
 if(G.phase!=='play'||G.locked)return;
 if(mode==='t'&&now-G.t0>=TLEN){endTimed();return}
 var r=G.round,c=answer(r),b=CB[h];
 if(h===c){flash(b,'ok');snd('tick');
  if(mode==='t'){G.pts++;G.combo++;if(G.pts===MLV)lv(T.lv_m)}
  fb('');advance(now,r);return}
 // 틀림: 정답을 보여 주고 LOCK 동안 입력을 받지 않은 뒤 다음 문제로. 잠긴 시간도 시간에 들어간다
 flash(b,'no');CB[c].classList.add('ans');G.ans=c;snd('pop');
 fb(fill(T['fb_'+r.rule],{a:T.cl[c]}),'no');
 G.miss++;if(mode==='t')G.combo=0;
 paintBars();G.locked=true;var at=now+LOCK;
 later(function(){CB[c].classList.remove('ans');G.ans=-1;G.locked=false;if(G.phase!=='play')return;advance(at,r)},LOCK)}
// 세지 않는 판 (다른 화면으로 넘어감 등)
function cancel(msg){if(G.phase!=='count'&&G.phase!=='play')return;stopPlay();
 show('cw-res',false);show('cw-tres',false);idle();fb(msg||'','no');focusEl(startBtn)}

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
 show('cw-play',false);show('cw-tres',false);show('cw-res',true);
 var v=D.cur||D.run,tot=v?total(v.ms,v.miss):D.total;
 $('cw-total').textContent=tot!=null?sec(tot):'-';
 $('cw-raw').textContent=v?sec(v.ms):'-';
 $('cw-miss').textContent=v?(v.miss?fill(T.miss_n,{n:v.miss,p:sec(PENALTY*v.miss)}):T.miss_0):'-';
 $('cw-rank').textContent=tot!=null?T.ranks[rank(tot)]:'-';
 $('cw-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 $('cw-record').textContent=typeof store.bestMs==='number'?sec(store.bestMs):'-';
 var rn=$('cw-recnote'),note=$('cw-resnote');
 var mine=D.cur&&D.curStored; // 이번 판이 저장된 판인지
 rn.hidden=!(mine&&D.rec);rn.textContent=D.rec==='first'?T.first:D.rec==='new'?T.new_rec:'';
 var nt='';if(D.cur&&!D.curStored)nt=practice!=null?T.prac_res:(D.total!=null?fill(T.retry_res,{t:sec(D.total)}):T.prac_res);
 note.textContent=nt;note.hidden=!nt;
 show('cw-next-w',practice==null);
 if(mine&&!D.partied&&(D.rec==='new'||D.rec==='first')){D.partied=true;JT.confetti($('cw-total'))}
 countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000);
 if(!D.fromLoad&&D.cur)try{focusEl($('cw-share'));$('cw-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 D.fromLoad=false}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('cw-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 20문제로
 if(practice==null&&mode==='d'&&D&&G.phase!=='play'&&G.phase!=='count'&&today()!==D.day){clearInterval(clock);store=load();initDaily();enterDaily()}}
function enterDaily(){show('cw-dbar',true);show('cw-tbar',false);show('cw-lv',false);show('cw-prac',practice!=null);show('cw-tres',false);
 if(D.cur||D.stored){result();return}
 show('cw-res',false);idle()}

// ---- 30초 모드 ----
function enterTimed(){show('cw-dbar',false);show('cw-tbar',true);show('cw-lv',true);show('cw-prac',false);show('cw-res',false);show('cw-tres',false);idle()}
function endTimed(){if(G.phase!=='play')return;stopPlay();G.phase='done';
 overEl.hidden=false;startBtn.hidden=true;cdEl.textContent=T.over;paintClock(TLEN);
 store=load();var prev=typeof store.tbest==='number'?store.tbest:null,rec='';
 if(G.pts>0&&(prev===null||G.pts>prev)){store.tbest=G.pts;save();rec=prev===null?'first':'new'}
 $('cw-tpts').textContent=String(G.pts);
 $('cw-best').textContent=typeof store.tbest==='number'?String(store.tbest):'-';
 var tr=$('cw-trec');tr.hidden=!rec;tr.textContent=rec==='new'?T.new_rec:rec==='first'?T.first:'';
 show('cw-tres',true);snd('win');
 if(rec)JT.confetti($('cw-tpts'));
 try{focusEl($('cw-again'));$('cw-tres').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}}

// ---- 모드 ----
function setMode(m){if(m===mode&&D)return;
 if(G.phase==='count'||G.phase==='play')stopPlay();
 G.phase='idle';mode=m;
 $('cw-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('cw-tab-t').setAttribute('aria-pressed',m==='t'?'true':'false');
 fb('');if(m==='d')enterDaily();else enterTimed()}

// ---- 입력: pointerdown / keydown 에서 바로 처리한다 (click 은 늦게 오므로 쓰지 않는다) ----
var ptr=[false,false,false,false],ptrT=[0,0,0,0],lastKey=-1e9;
var KEYS={'1':0,'2':1,'3':2,'4':3};
CB.forEach(function(b,h){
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
 if(h==null){if((e.key==='Enter'||e.key===' '||e.key==='Spacebar')&&t&&t.classList&&t.classList.contains('cw-c'))h=+t.getAttribute('data-c');else return}
 if(G.phase!=='play'&&G.phase!=='count')return; // 게임 밖에서는 키를 막지 않는다
 e.preventDefault();if(e.repeat)return;
 var now=performance.now();lastKey=now;play(h,now)});
document.addEventListener('keyup',function(e){var t=e.target;if((e.key===' '||e.key==='Spacebar')&&t&&t.classList&&t.classList.contains('cw-c'))e.preventDefault()});
document.addEventListener('visibilitychange',function(){if(document.hidden)cancel(T.cancel_hide)});

startBtn.addEventListener('click',function(){startGame(false)});
$('cw-tab-d').addEventListener('click',function(){setMode('d')});
$('cw-tab-t').addEventListener('click',function(){setMode('t')});
$('cw-to-t').addEventListener('click',function(){setMode('t');focusEl(startBtn)});
$('cw-retry').addEventListener('click',function(){startGame(true)});
$('cw-again').addEventListener('click',function(){startGame(false)});
$('cw-share').addEventListener('click',function(){
 var v=practice!=null?D.cur:(D.run||D.cur);if(!v)return;share(shareText(L,D.day,v.ms,v.miss,URL_))});
$('cw-share-t').addEventListener('click',function(){share(shareTimed(L,G.pts,URL_))});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();enterDaily();
window.__cw={state:function(){var r=G.round;return {mode:mode,phase:G.phase,round:mode==='d'?G.i:G.pts+G.miss,word:r?r.word:null,ink:r?r.ink:null,rule:r?r.rule:null,
  correct:r?answer(r):null,miss:G.miss,pts:G.pts,combo:G.combo,locked:G.locked,practice:practice!=null||(mode==='d'&&G.retry),day:D?D.day:null,
  store:JSON.parse(JSON.stringify(store))}}};
})();
