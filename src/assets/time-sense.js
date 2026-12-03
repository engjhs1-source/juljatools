(function(){
// ---- 시간 감각 테스트 / 体内時計テスト / Internal clock test ----
// 시작을 누르면 시계가 2초 동안만 보이고 가려진다. 목표 시간이 지났다고 느낄 때 멈춘다. 점수는 오차.

// ---- 날짜 (which-right 와 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
// 2026-01-01 부터 며칠째인지 (그 Date 의 현지 달력 날짜 기준)
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}

// ---- 오늘의 목표 시간 ----
var TARGETS=[5000,6000,7000,8000,9000,10000,11000,12000,13000,15000];
// 열흘이 한 바퀴: 바퀴마다 열 개를 한 번씩 섞어 쓴다. 바퀴의 첫날이 앞 바퀴의 마지막 날과 같으면 둘째 날과 바꾼다
// (바꾸는 것은 0번과 1번뿐이라 앞 바퀴의 마지막 값은 섞은 그대로다)
function perm(c){return shuffle(TARGETS.slice(),rng(hash('ts:target:'+c)))}
function dailyTarget(day){var n=TARGETS.length,c=Math.floor(day/n),k=day-c*n,p=perm(c);
 if(p[0]===perm(c-1)[n-1]){var t=p[0];p[0]=p[1];p[1]=t}
 return p[k]}

// ---- 시간과 오차 ----
// 10ms 단위로 반올림 (반은 올림). 보이는 숫자와 채점하는 숫자는 언제나 이 값이다
function round10(ms){return Math.floor((+ms+5)/10)*10}
function pad(n){return (n<10?'0':'')+n}
// 초, 소수 둘째 자리까지
function fmt(ms){var r=round10(ms),neg=r<0;r=Math.abs(r);var cs=Math.round(r/10);return (neg?'-':'')+Math.floor(cs/100)+'.'+pad(cs%100)}
// 부호 있는 오차 (ms). 양수 = 늦음
function err(target,elapsed){return round10(elapsed)-target}
function grade(e){var a=Math.abs(e);return a<=50?0:a<=200?1:a<=500?2:3}
var EMO=['🎯','🟩','🟨','⬜'];
function best(errs){var b=null;(errs||[]).forEach(function(e){if(b===null||Math.abs(e)<Math.abs(b))b=e});return b}
function avgAbs(errs){if(!errs||!errs.length)return null;var s=0;errs.forEach(function(e){s+=Math.abs(e)});return round10(s/errs.length)}
// 칭호: 가장 작은 오차(절댓값) 기준. 글은 content JSON 의 ranks
function rank(a){a=Math.abs(+a||0);return a<=30?0:a<=100?1:a<=300?2:a<=700?3:4}

// ---- 공유와 기록 ----
var NAME={ko:'시간 감각 테스트',en:'Internal clock test',ja:'体内時計テスト'};
var SHARE={ko:{t:'목표',b:'최고 오차',u:function(s){return s+'초'}},
 en:{t:'target',b:'Best error',u:function(s){return s+' s'}},
 ja:{t:'目標',b:'最小誤差',u:function(s){return s+'秒'}}};
function shareText(lang,day,target,errs,url){var S=SHARE[lang]||SHARE.en,dd=dayDate(day),b=best(errs);
 return (NAME[lang]||NAME.en)+' '+dd.m+'/'+dd.d+' · '+S.t+' '+S.u(fmt(target))+'\n'+S.b+' '+(b===null?'-':S.u(fmt(Math.abs(b))))+'\n'
  +(errs||[]).map(function(e){return EMO[grade(e)]}).join('')+(url?'\n'+url:'')}
function updateStats(stats,day,errs){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,bestErr:typeof s.bestErr==='number'?s.bestErr:null,days:days};
 if(o.last===day)return o; // 같은 날 다시 하면 아무것도 바뀌지 않는다
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 var e=(errs||[]).slice(),b=best(e);
 if(b!==null&&(o.bestErr===null||Math.abs(b)<o.bestErr))o.bestErr=Math.abs(b);
 days[day]=e;
 var keys=Object.keys(days).map(Number).sort(function(a,b){return b-a});
 keys.forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

var API={rng:rng,dayNumber:dayNumber,TARGETS:TARGETS,dailyTarget:dailyTarget,round10:round10,fmt:fmt,err:err,grade:grade,EMO:EMO,best:best,avgAbs:avgAbs,rank:rank,shareText:shareText,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.ts,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var KEY='ts',N=5,SHOW=2000,MAXMS=60000,MINMS=300,COOL=450,FT=[3,5,10,20,30];
var store=load(),mode='d',D=null,F={t:10000,blind:true,hist:[],sbest:{}};
// 진행 중인 한 번: {state:'idle'|'run'|'done', t0, raf, timer, at}
var R={state:'idle',t0:0,raf:0,timer:0,at:-1e9},clock=0;
var btn=$('ts-btn'),clk=$('ts-clock'),fbEl=$('ts-fb');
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
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function sec(ms){return fill(T.sec,{s:fmt(ms)})}
function sgn(e){return (e>0?'+':e<0?'-':'')+sec(Math.abs(e))}
function off(e){return e===0?T.exact:fill(e>0?T.late:T.early,{d:sec(Math.abs(e))})}
function target(){return mode==='d'?D.target:F.t}
function blind(){return mode==='d'||F.blind}

// ---- 시계 ----
function paintClock(text,state){clk.textContent=text;clk.setAttribute('data-state',state);
 if(state==='run')clk.setAttribute('aria-hidden','true');else clk.removeAttribute('aria-hidden')}
function paintTarget(){var t=target(),e=$('ts-target');e.textContent=sec(t);e.setAttribute('data-ms',String(t))}
function label(){btn.textContent=R.state==='run'?T.stop:R.state==='done'?(mode==='d'&&D.errs.length>=N?T.to_res:T.again):T.start;
 btn.setAttribute('data-state',R.state)}
function frame(){if(R.state!=='run')return;var t=performance.now()-R.t0;
 if(blind()&&t>=SHOW){paintClock('?.??','run');R.raf=0;return}
 paintClock(fmt(t),'run');R.raf=requestAnimationFrame(frame)}
function halt(){if(R.raf)cancelAnimationFrame(R.raf);clearTimeout(R.timer);R.raf=0;R.timer=0}
function reset(){halt();R.state='idle';paintClock(fmt(0),'idle');label()}
// 세지 않는 시도: 시도 횟수를 쓰지 않는다
function cancel(msg){if(R.state!=='run')return;reset();R.at=-1e9;fbEl.className='ts-fb no';fbEl.textContent=msg||''}

function start(now){if(mode==='d'&&(!D||D.errs.length>=N))return;
 halt();R.state='run';R.t0=now;R.at=now;label();fbEl.className='ts-fb';fbEl.textContent='';
 paintClock(fmt(0),'run');R.raf=requestAnimationFrame(frame);
 R.timer=setTimeout(function(){cancel(T.cancel_long)},MAXMS+50);
 if(mode==='d')progress();snd('tick')}
function stop(now){var t=now-R.t0;
 if(t<MINMS)return; // 시작 직후 두 번 눌림은 무시
 if(t>MAXMS){cancel(T.cancel_long);return}
 halt();R.state='done';R.at=now;
 var tg=target(),ms=round10(t),e=err(tg,t),g=grade(e);
 paintClock(fmt(ms),'done');
 fbEl.className='ts-fb g'+g;fbEl.textContent='';
 fbEl.appendChild(el('b',null,sec(ms)));fbEl.appendChild(document.createTextNode(' · '+off(e)+' '+EMO[g]));
 if(mode==='d')stopD(e);else stopF(e,ms);
 label();snd(g===0?'win':'pop')}
// 버튼 하나: 시작 → 멈춤 → 다음 시도
function act(now){
 if(R.state==='run'){stop(now);return}
 if(now-R.at<COOL)return; // 멈춘 바로 뒤의 두 번 눌림으로 다음 시도가 시작되지 않게
 if(R.state==='done'&&mode==='d'&&D.errs.length>=N){result();return}
 start(now)}

// ---- 오늘의 도전 ----
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,target:dailyTarget(day),errs:[]};
 var done=practice==null&&store.days&&Array.isArray(store.days[day])?store.days[day]:null;
 if(done&&done.length){D.errs=done.slice(0,N);D.stored=true;D.fromLoad=true}}
function marks(){var m=$('ts-marks');m.textContent='';
 for(var i=0;i<N;i++){var e=D.errs[i];m.appendChild(i<D.errs.length?el('span','ts-mk',EMO[grade(e)]):el('span','ts-mk ts-slot'))}
 m.setAttribute('aria-label',fill(T.marks_label,{n:D.errs.length}))}
function progress(){var i=Math.min(N,D.errs.length+(R.state==='done'?0:1));
 $('ts-prog').textContent=fill(T.prog,{i:Math.max(1,i),n:N});marks()}
function commit(){if(D.stored||practice!=null)return;
 var prev=typeof store.bestErr==='number'?store.bestErr:null,o=updateStats(store,D.day,D.errs);
 o.fb=store.fb;store=o;save();D.stored=true;
 var b=Math.abs(best(D.errs));D.rec=prev===null?'first':b<prev?'new':''}
function stopD(e){D.errs.push(e);progress();if(D.errs.length>=N)commit()}
function result(){commit();halt();
 show('ts-play',false);show('ts-dbar',false);show('ts-res',true);
 var b=best(D.errs),a=Math.abs(b),tg=D.target;
 $('ts-best').textContent=sec(a)+' · '+(b===0?T.exact:(b>0?T.late:T.early).replace('{d}','').trim());
 $('ts-avg').textContent=sec(avgAbs(D.errs));$('ts-rank').textContent=T.ranks[rank(a)];
 $('ts-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 $('ts-record').textContent=typeof store.bestErr==='number'?sec(store.bestErr):'-';
 var rn=$('ts-recnote');rn.hidden=!D.rec||practice!=null;rn.textContent=D.rec==='first'?T.first:D.rec==='new'?T.new_rec:'';
 var rm=$('ts-rmarks');rm.textContent=D.errs.map(function(e){return EMO[grade(e)]}).join('');
 rm.setAttribute('aria-label',fill(T.marks_label,{n:D.errs.length}));
 var ol=$('ts-list');ol.textContent='';
 D.errs.forEach(function(e,i){var g=grade(e),li=el('li','g'+g);
  li.appendChild(el('span','ts-li-n',(i+1)+'.'));li.appendChild(el('b','ts-li-t',sec(tg+e)));
  li.appendChild(el('span','ts-li-e',sgn(e)));li.appendChild(el('span','ts-li-g',EMO[g]));ol.appendChild(li)});
 show('ts-next-w',practice==null);
 if(!D.fromLoad&&!D.partied){D.partied=true;if(D.rec==='new'||D.rec==='first'||D.errs.some(function(e){return grade(e)===0})){JT.confetti($('ts-rmarks'));snd('win')}}
 countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000);
 if(!D.fromLoad)try{focusEl($('ts-share'));$('ts-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 D.fromLoad=false}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('ts-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 목표로
 if(practice==null&&mode==='d'&&D&&D.errs.length>=N&&today()!==D.day){clearInterval(clock);initDaily();reset();enterDaily()}}
function enterDaily(){show('ts-fopts',false);show('ts-fw',false);show('ts-fbar',false);show('ts-dbar',true);show('ts-prac',practice!=null);
 paintTarget();
 if(D.errs.length>=N){result();return}
 show('ts-res',false);show('ts-play',true);progress()}

// ---- 자유 연습 ----
function fkey(){return String(F.t)}
function fbest(){return F.blind?(store.fb&&typeof store.fb[fkey()]==='number'?store.fb[fkey()]:null):(F.sbest[fkey()]!=null?F.sbest[fkey()]:null)}
function paintF(){FT.forEach(function(s){$('ts-t'+s).setAttribute('aria-pressed',s*1000===F.t?'true':'false')});
 var b=fbest();$('ts-fbest').textContent=b==null?'-':sec(b);
 var ol=$('ts-hist');ol.textContent='';
 F.hist.slice(-10).reverse().forEach(function(h){var g=grade(h.e),li=el('li','g'+g);
  li.appendChild(el('span','ts-li-n',fill(T.of,{t:sec(h.t)})));li.appendChild(el('b','ts-li-t',sec(h.ms)));
  li.appendChild(el('span','ts-li-e',sgn(h.e)));li.appendChild(el('span','ts-li-g',EMO[g]));
  if(!h.blind)li.appendChild(el('span','ts-li-v',T.visible));ol.appendChild(li)});
 show('ts-hist-w',F.hist.length>0)}
function stopF(e,ms){var a=Math.abs(e),k=fkey(),rec=false;
 F.hist.push({t:F.t,ms:ms,e:e,blind:F.blind});if(F.hist.length>50)F.hist.shift();
 if(F.blind){var fb=store.fb&&typeof store.fb==='object'?store.fb:{},p=fb[k];
  if(typeof p!=='number'||a<p){rec=typeof p==='number';fb[k]=a;store.fb=fb;save()}}
 else if(F.sbest[k]==null||a<F.sbest[k])F.sbest[k]=a;
 if(rec)fbEl.appendChild(el('span','ts-frec',' '+T.f_rec));
 paintF()}
function enterFree(){show('ts-res',false);show('ts-prac',false);show('ts-dbar',false);show('ts-fbar',true);show('ts-fopts',true);show('ts-fw',true);show('ts-play',true);
 paintTarget();paintF()}

// ---- 모드 ----
function setMode(m){if(m===mode&&D)return;
 if(R.state==='run')reset();
 mode=m;$('ts-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('ts-tab-f').setAttribute('aria-pressed',m==='f'?'true':'false');
 fbEl.className='ts-fb';fbEl.textContent='';reset();
 if(m==='d')enterDaily();else enterFree()}

// ---- 입력: 시간은 pointerdown / keydown 에서 잰다 (click 은 늦게 오므로 쓰지 않는다) ----
var ptr=false,ptrT=0,lastKey=-1e9;
btn.addEventListener('pointerdown',function(e){
 if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;
 var now=performance.now();ptr=true;clearTimeout(ptrT);
 act(now)});
['pointerup','pointercancel'].forEach(function(ev){btn.addEventListener(ev,function(){clearTimeout(ptrT);ptrT=setTimeout(function(){ptr=false},400)})});
btn.addEventListener('keydown',function(e){
 if(e.key!==' '&&e.key!=='Enter'&&e.key!=='Spacebar')return;
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
 e.preventDefault();if(e.repeat)return;
 var now=performance.now();lastKey=now;act(now)});
btn.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Spacebar')e.preventDefault()});
// click 은 위에서 이미 처리한 동작의 뒤따름이면 버리고, 그 밖(보조 기술이 보내는 click 등)일 때만 쓴다
btn.addEventListener('click',function(e){e.preventDefault();
 if(ptr){ptr=false;clearTimeout(ptrT);return}
 var now=performance.now();if(now-lastKey<1000)return;
 act(now)});
btn.addEventListener('contextmenu',function(e){e.preventDefault()});
document.addEventListener('visibilitychange',function(){if(document.hidden&&R.state==='run')cancel(T.cancel_hide)});

$('ts-tab-d').addEventListener('click',function(){setMode('d')});
$('ts-tab-f').addEventListener('click',function(){setMode('f')});
$('ts-to-f').addEventListener('click',function(){setMode('f');focusEl(btn)});
FT.forEach(function(s){$('ts-t'+s).addEventListener('click',function(){if(F.t===s*1000&&R.state!=='run')return;F.t=s*1000;
 fbEl.className='ts-fb';fbEl.textContent='';reset();paintTarget();paintF()})});
$('ts-blind').addEventListener('change',function(){F.blind=this.checked;if(R.state==='run'){reset();fbEl.className='ts-fb';fbEl.textContent=''}paintF()});
$('ts-share').addEventListener('click',function(){share(shareText(L,D.day,D.target,D.errs,URL_))});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

$('ts-blind').checked=true;
initDaily();reset();enterDaily();
window.__ts={state:function(){return {mode:mode,target:target(),running:R.state==='run',phase:R.state,tries:mode==='d'?(D?D.errs.slice():[]):F.hist.map(function(h){return h.e}),
  practice:practice,day:D?D.day:null,blind:blind(),store:JSON.parse(JSON.stringify(store))}}};
})();
