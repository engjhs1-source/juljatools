(function(){
// ---- 눈대중 테스트 / 目分量テスト / Eyeball test ----
// 그림을 보고 재지 않고 값(퍼센트, 각도, 비율, 개수)을 어림한다. 가까울수록 점수가 높다 (한 문제 100점).

// ---- 날짜와 난수 (time-sense 와 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}

// ---- 문제 ----
var TYPES=['bar','pie','angle','ratio','dots'];
var RANGE={bar:[0,100],pie:[0,100],angle:[0,180],ratio:[0,200],dots:[0,99]}; // 입력할 수 있는 값
var TRUTH={bar:[3,97],pie:[3,97],angle:[5,175],ratio:[20,180],dots:[8,60]};   // 정답이 나오는 범위
var W=300,H=200;
function int(rand,lo,hi){return lo+Math.floor(rand()*(hi-lo+1))}
// 그림 하나: {type, v(정답), g(그리는 데 필요한 값)}. rand 만 쓰므로 같은 rand 면 같은 그림
function makeRound(type,rand){var tr=TRUTH[type],v=int(rand,tr[0],tr[1]),g;
 if(type==='bar'){var w=int(rand,180,260),h=int(rand,30,42),x=int(rand,20,280-w),y=int(rand,60,140-h);g={x:x,y:y,w:w,h:h}}
 else if(type==='pie'){var r=int(rand,60,85);g={cx:int(rand,120,180),cy:int(rand,95,105),r:r}}
 else if(type==='angle')g=angleGeo(v,rand);
 else if(type==='ratio')g=ratioGeo(v,rand);
 else g=dotsGeo(v,rand);
 return {type:type,v:v,g:g}}
var RAD=Math.PI/180,ARC=22;
function pt(cx,cy,len,deg){return [cx+len*Math.cos(deg*RAD),cy+len*Math.sin(deg*RAD)]}
// 각도: 첫 선의 방향 rot, 둘째 선은 rot+v (화면 기준 시계 방향). 두 선 끝과 꼭짓점 둘레의 호가 여백 6 안에 들어가게 꼭짓점을 고른다
function angleGeo(v,rand){var len=int(rand,70,90),rot=int(rand,0,359),xs=[0],ys=[0],i,p;
 p=pt(0,0,len,rot);xs.push(p[0]);ys.push(p[1]);p=pt(0,0,len,rot+v);xs.push(p[0]);ys.push(p[1]);
 for(i=0;i<=12;i++){p=pt(0,0,ARC,rot+v*i/12);xs.push(p[0]);ys.push(p[1])}
 var x0=Math.ceil(6-Math.min.apply(null,xs)),x1=Math.floor(W-6-Math.max.apply(null,xs)),
  y0=Math.ceil(6-Math.min.apply(null,ys)),y1=Math.floor(H-6-Math.max.apply(null,ys));
 return {cx:int(rand,x0,Math.max(x0,x1)),cy:int(rand,y0,Math.max(y0,y1)),len:len,rot:rot}}
// 길이 비율: A 는 가로, B 는 세로. 가로로 30~70 떨어뜨려 놓아 서로 닿지 않는다
function ratioGeo(v,rand){var al=int(rand,60,100),bl=al*v/100,gap=int(rand,30,70),bLeft=rand()<0.5,
  x0=int(rand,24,276-al-gap),ax,bx;
 if(bLeft){bx=x0;ax=x0+gap}else{ax=x0;bx=x0+al+gap}
 var by=10+Math.floor(rand()*(Math.max(0,180-bl)+1)*10)/10;if(by+bl>190)by=190-bl;
 return {ax:ax,ay:int(rand,34,170),al:al,bx:bx,by:by,bl:bl}}
// 점: 여백 10 안에, 중심끼리 13 이상. 무작위로 놓아 보고, 아주 드물게 자리가 안 나면 14 간격 격자에서 고른다 (언제나 끝난다)
function dotsGeo(v,rand){var pts=[],tries=0;
 while(pts.length<v&&tries<40000){tries++;var x=int(rand,10,W-10),y=int(rand,10,H-10),ok=true;
  for(var i=0;i<pts.length;i++){var dx=pts[i][0]-x,dy=pts[i][1]-y;if(dx*dx+dy*dy<169){ok=false;break}}
  if(ok)pts.push([x,y])}
 if(pts.length<v){var grid=[];for(var gx=10;gx<=W-10;gx+=14)for(var gy=10;gy<=H-10;gy+=14)grid.push([gx,gy]);pts=shuffle(grid,rand).slice(0,v)}
 return {r:5,pts:pts}}

// ---- 오늘의 5문제 ----
// 종류마다 따로 씨앗을 써서 정답만 빨리 뽑을 수 있다. 전날과 정답 다섯 개가 모두 같으면 다른 씨앗(salt)을 쓴다
function seedOf(day,salt,type){return hash('eb:'+day+':'+salt+':'+type)}
function truths(day,salt){return TYPES.map(function(t){return int(rng(seedOf(day,salt,t)),TRUTH[t][0],TRUTH[t][1])}).join(',')}
function saltOf(day){var prev=[0,1,2,3].map(function(s){return truths(day-1,s)});
 for(var s=0;s<4;s++)if(prev.indexOf(truths(day,s))<0)return s;return 0}
function dailyRounds(day){var salt=saltOf(day),order=shuffle(TYPES.slice(),rng(hash('eb:order:'+day)));
 return order.map(function(t){return makeRound(t,rng(seedOf(day,salt,t)))})}

// ---- 채점 ----
function clampGuess(type,x){
 if(typeof x==='string'){x=x.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).trim();if(x==='')return null;x=Number(x)}
 if(typeof x!=='number'||!isFinite(x))return null;
 var r=RANGE[type];return Math.min(r[1],Math.max(r[0],Math.round(x)))}
function points(type,truth,guess){var d=Math.abs(guess-truth),p;
 if(type==='bar'||type==='pie')p=100-5*d;
 else if(type==='angle')p=100-Math.round(d*10/3);
 else if(type==='ratio')p=100-4*d;
 else p=100-Math.round(250*d/truth);
 return Math.max(0,Math.min(100,p))}
function grade(p){return p>=90?0:p>=70?1:p>=40?2:3}
var EMO=['🎯','🟩','🟨','⬜'];
function rank(t){return t>=450?0:t>=380?1:t>=300?2:t>=200?3:4}
function sum(a){var s=0;(a||[]).forEach(function(x){s+=+x||0});return s}

// ---- 공유와 기록 ----
var NAME={ko:'눈대중 테스트',en:'Eyeball test',ja:'目分量テスト'};
function shareText(lang,day,ptsList,url){var dd=dayDate(day),p=ptsList||[];
 return (NAME[lang]||NAME.en)+' '+dd.m+'/'+dd.d+'  '+sum(p)+'/500\n'+p.map(function(x){return EMO[grade(x)]}).join('')+(url?'\n'+url:'')}
function updateStats(stats,day,ptsList){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,bestTotal:typeof s.bestTotal==='number'?s.bestTotal:null,days:days};
 if(o.last===day)return o; // 같은 날 다시 하면 아무것도 바뀌지 않는다
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 var p=(ptsList||[]).slice(),t=sum(p);
 if(o.bestTotal===null||t>o.bestTotal)o.bestTotal=t;
 days[day]=p;
 var keys=Object.keys(days).map(Number).sort(function(a,b){return b-a});
 keys.forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

var API={rng:rng,dayNumber:dayNumber,TYPES:TYPES,RANGE:RANGE,TRUTH:TRUTH,makeRound:makeRound,dailyRounds:dailyRounds,clampGuess:clampGuess,points:points,grade:grade,EMO:EMO,rank:rank,shareText:shareText,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.eb,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var KEY='eb',N=5,SHOW=3000,NS='http://www.w3.org/2000/svg';
var store=load(),mode='d',D=null,F={type:'all',n:0,sum:0};
// 지금 문제: {r:round, phase:'ask'|'shown'|'done', guess, pts}
var cur={r:null,phase:'ask'},clock=0,nxAt=0;
// 점 문제의 3초: {t0, timer, raf, state:'wait'|'on'|'gone'}
var DT={state:'',timer:0,raf:0,t0:0};
var stage=$('eb-stage'),inp=$('eb-in'),rng_=$('eb-range'),fb=$('eb-fb'),go=$('eb-go'),nx=$('eb-nx'),showBtn=$('eb-show'),dtBar=$('eb-dt');
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function reduce(){return JT.reduce()}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function show(id,on){$(id).hidden=!on}
function focusEl(e){if(!e||e.hidden)return;try{e.focus({preventScroll:true})}catch(_){e.focus()}}
function touch(){return !!(window.matchMedia&&matchMedia('(pointer: coarse)').matches)}
function today(){return dayNumber(new Date())}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function pad(n){return (n<10?'0':'')+n}
// 단위를 붙인 값: 42% / 42° / 42개
function val(type,v){return v==null?'-':type==='angle'?v+'°':type==='dots'?(v===1&&T.dots_n1?T.dots_n1:fill(T.dots_n,{n:v})):v+'%'}
function unit(type){return type==='angle'?'°':type==='dots'?T.dots_u:'%'}

// ---- 그림 (SVG, viewBox 0 0 300 200) ----
function s(tag,attrs,parent){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,String(attrs[k]));(parent||stage).appendChild(e);return e}
function n1(x){return Math.round(x*100)/100}
function sector(cx,cy,r,pct){var a1=-90+3.6*pct,p0=[cx,cy-r],p1=pt(cx,cy,r,a1);
 return 'M'+cx+' '+cy+'L'+n1(p0[0])+' '+n1(p0[1])+'A'+r+' '+r+' 0 '+(pct>50?1:0)+' 1 '+n1(p1[0])+' '+n1(p1[1])+'Z'}
function arcPath(cx,cy,r,a0,a1){var p0=pt(cx,cy,r,a0),p1=pt(cx,cy,r,a1);
 return 'M'+n1(p0[0])+' '+n1(p0[1])+'A'+r+' '+r+' 0 0 1 '+n1(p1[0])+' '+n1(p1[1])}
function clear(){while(stage.firstChild)stage.removeChild(stage.firstChild)}
function draw(){var r=cur.r,g=r.g,v=r.v;clear();stage.setAttribute('data-type',r.type);
 if(r.type==='bar'){s('rect',{id:'eb-bar-track','class':'eb-track',x:g.x,y:g.y,width:g.w,height:g.h});
  s('rect',{id:'eb-bar-fill','class':'eb-fill',x:g.x,y:g.y,width:n1(g.w*v/100),height:g.h})}
 else if(r.type==='pie'){s('circle',{id:'eb-pie-bg','class':'eb-track',cx:g.cx,cy:g.cy,r:g.r});
  s('path',{id:'eb-pie-fill','class':'eb-fill',d:sector(g.cx,g.cy,g.r,v)})}
 else if(r.type==='angle'){var e1=pt(g.cx,g.cy,g.len,g.rot),e2=pt(g.cx,g.cy,g.len,g.rot+v);
  s('path',{id:'eb-arc','class':'eb-arc',d:arcPath(g.cx,g.cy,ARC,g.rot,g.rot+v)});
  s('line',{id:'eb-ray1','class':'eb-ray',x1:g.cx,y1:g.cy,x2:n1(e1[0]),y2:n1(e1[1])});
  s('line',{id:'eb-ray2','class':'eb-ray',x1:g.cx,y1:g.cy,x2:n1(e2[0]),y2:n1(e2[1])})}
 else if(r.type==='ratio'){var bRight=g.bx>g.ax;
  s('line',{id:'eb-la','class':'eb-seg',x1:g.ax,y1:g.ay,x2:g.ax+g.al,y2:g.ay});
  s('line',{id:'eb-lb','class':'eb-seg',x1:g.bx,y1:n1(g.by),x2:g.bx,y2:n1(g.by+g.bl)});
  var ta=s('text',{'class':'eb-lab',x:g.ax+g.al/2,y:g.ay-10,'text-anchor':'middle'});ta.textContent='A';
  var tb=s('text',{'class':'eb-lab',x:bRight?g.bx+10:g.bx-10,y:n1(g.by+g.bl/2+5),'text-anchor':bRight?'start':'end'});tb.textContent='B'}
 else if(DT.state==='on'||cur.phase!=='ask')dots();
 else if(DT.state==='gone')placeholder();
}
function dots(){var g=cur.r.g;g.pts.forEach(function(p){s('circle',{'class':'eb-dot',cx:p[0],cy:p[1],r:g.r})})}
function placeholder(){var p=s('g',{id:'eb-ph'});s('rect',{'class':'eb-ph',x:20,y:20,width:260,height:160,rx:8},p);
 var t=s('text',{'class':'eb-ph-t',x:150,y:106,'text-anchor':'middle'},p);t.textContent=T.dots_gone}
// 답을 낸 뒤: 정답(실선, 초록)과 내 답(점선, 빨강)을 그림 위에 표시
function reveal(){var r=cur.r,g=r.g,v=r.v,u=cur.guess;draw();
 if(r.type==='bar'){var xt=n1(g.x+g.w*v/100),xg=n1(g.x+g.w*u/100);
  s('line',{id:'eb-mark-g','class':'eb-guess',x1:xg,y1:g.y-14,x2:xg,y2:g.y+g.h+14});
  s('line',{id:'eb-mark-t','class':'eb-truth',x1:xt,y1:g.y-14,x2:xt,y2:g.y+g.h+14})}
 else if(r.type==='pie'){
  if(u>=100)s('circle',{id:'eb-mark-g','class':'eb-guess eb-nf',cx:g.cx,cy:g.cy,r:g.r});
  else if(u<=0)s('line',{id:'eb-mark-g','class':'eb-guess',x1:g.cx,y1:g.cy,x2:g.cx,y2:g.cy-g.r});
  else s('path',{id:'eb-mark-g','class':'eb-guess eb-nf',d:sector(g.cx,g.cy,g.r,u)});
  s('path',{id:'eb-mark-t','class':'eb-truth eb-nf',d:sector(g.cx,g.cy,g.r,v)})}
 else if(r.type==='angle'){var eg=pt(g.cx,g.cy,g.len,g.rot+u);
  $('eb-arc').setAttribute('class','eb-arc eb-arc-t');$('eb-ray2').setAttribute('class','eb-ray eb-ray-t');
  s('line',{id:'eb-mark-g','class':'eb-guess',x1:g.cx,y1:g.cy,x2:n1(eg[0]),y2:n1(eg[1])})}
 else if(r.type==='ratio'){var side=g.bx>g.ax?-1:1,gx=g.bx+side*14;
  $('eb-lb').setAttribute('class','eb-seg eb-seg-t');
  s('line',{id:'eb-mark-g','class':'eb-guess',x1:gx,y1:n1(g.by),x2:gx,y2:n1(g.by+g.al*u/100)})}
}

// ---- 점 문제의 3초 ----
function dotsStop(){clearTimeout(DT.timer);if(DT.raf)cancelAnimationFrame(DT.raf);DT.timer=0;DT.raf=0;dtBar.hidden=true}
function dotsStart(){if(DT.state!=='wait')return;showBtn.hidden=true;DT.state='on';DT.t0=Date.now();
 if(mode==='d')D.seen[D.idx]=true;draw();
 var bar=dtBar.firstChild;dtBar.hidden=false;bar.style.width='100%';
 DT.timer=setTimeout(dotsTick,SHOW);
 if(!reduce())DT.raf=requestAnimationFrame(dotsTick)}
function dotsTick(){DT.raf=0;if(DT.state!=='on')return;var t=Date.now()-DT.t0;
 if(t>=SHOW){dotsGone();return}
 if(!reduce()){dtBar.firstChild.style.width=n1(100*(1-t/SHOW))+'%';DT.raf=requestAnimationFrame(dotsTick)}}
// 점을 DOM 에서 지우고 빈 자리 표시만 남긴다
function dotsGone(){dotsStop();DT.state='gone';if(cur.phase==='ask')draw()}

// ---- 한 문제 ----
function setRound(r,auto,seen){dotsStop();cur={r:r,phase:'ask',guess:null,pts:null};
 var rg=RANGE[r.type];
 $('eb-q').textContent=T.q[r.type];$('eb-unit').textContent=unit(r.type);
 inp.value='';inp.min=rg[0];inp.max=rg[1];inp.disabled=false;
 rng_.min=rg[0];rng_.max=rg[1];rng_.value=Math.round((rg[0]+rg[1])/2);rng_.disabled=false;rng_.setAttribute('aria-valuetext',T.none);
 fb.className='eb-fb';fb.textContent='';go.hidden=false;nx.hidden=true;
 DT.state=r.type==='dots'?(seen?'gone':'wait'):'';
 showBtn.hidden=DT.state!=='wait';
 draw();
 if(DT.state==='wait'&&auto)dotsStart()}
function syncFromInput(){var v=clampGuess(cur.r.type,inp.value);
 if(v==null){rng_.setAttribute('aria-valuetext',T.none);return}
 rng_.value=v;rng_.setAttribute('aria-valuetext',val(cur.r.type,v))}
function syncFromRange(){var v=+rng_.value;inp.value=v;rng_.setAttribute('aria-valuetext',val(cur.r.type,v))}
function submit(){if(cur.phase!=='ask')return;var r=cur.r,v=clampGuess(r.type,inp.value);
 if(v==null){fb.className='eb-fb no';fb.textContent=T.empty;focusEl(inp);return}
 inp.value=v;rng_.value=v;rng_.setAttribute('aria-valuetext',val(r.type,v));
 dotsStop();if(DT.state)DT.state='done';
 var p=points(r.type,r.v,v),g=grade(p);cur.guess=v;cur.pts=p;cur.phase='shown';
 inp.disabled=true;rng_.disabled=true;showBtn.hidden=true;reveal();
 fb.className='eb-fb g'+g;fb.textContent='';
 fb.appendChild(el('b',null,fill(T.fb,{t:val(r.type,r.v),g:val(r.type,v),p:p})+' '+EMO[g]));
 if(r.type!=='dots')fb.appendChild(el('span','eb-legend',T.legend));
 if(mode==='d'){D.pts.push(p);D.gs.push(v);dbar();if(D.pts.length>=N)commit()}
 else{F.n++;F.sum+=p;fbar()}
 nx.textContent=mode==='d'&&D.pts.length>=N?T.to_res:T.next;
 go.hidden=true;nx.hidden=false;nxAt=Date.now();focusEl(nx);
 snd(g===0?'win':'pop')}
function next(){if(cur.phase!=='shown'||Date.now()-nxAt<250)return;
 if(mode==='d'){if(D.pts.length>=N){result();return}D.idx=D.pts.length;setRound(D.rounds[D.idx],true);dbar()}
 else freeRound(true);
 focusEl(touch()?$('eb-q'):inp)}

// ---- 오늘의 5문제 ----
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,rounds:dailyRounds(day),idx:0,pts:[],gs:[],seen:{}};
 var done=practice==null&&store.days&&Array.isArray(store.days[day])?store.days[day]:null;
 if(done&&done.length>=N){D.pts=done.slice(0,N).map(Number);var gs=store.g&&Array.isArray(store.g[day])?store.g[day]:[];
  D.gs=D.pts.map(function(_,i){return typeof gs[i]==='number'?gs[i]:null});D.stored=true;D.fromLoad=true}}
function dbar(){$('eb-prog').textContent=fill(T.prog,{i:Math.min(N,D.pts.length+(cur.phase==='shown'?0:1)),n:N});$('eb-sum').textContent=sum(D.pts)}
function fbar(){$('eb-fn').textContent=F.n;$('eb-favg').textContent=F.n?Math.round(F.sum/F.n):'-'}
function commit(){if(D.stored||practice!=null)return;
 var prev=typeof store.bestTotal==='number'?store.bestTotal:null,o=updateStats(store,D.day,D.pts),gm={},k;
 var og=store.g&&typeof store.g==='object'?store.g:{};for(k in og)if(o.days[k])gm[k]=og[k];
 gm[D.day]=D.gs.slice();o.g=gm;store=o;save();D.stored=true;
 var t=sum(D.pts);D.rec=prev===null?'first':t>prev?'new':''}
function result(){commit();dotsStop();cur.phase='done';
 show('eb-play',false);show('eb-dbar',false);show('eb-res',true);
 var t=sum(D.pts);
 $('eb-total').textContent=t+' / 500';$('eb-rank').textContent=T.ranks[rank(t)];
 var mk=$('eb-marks');mk.textContent=D.pts.map(function(p){return EMO[grade(p)]}).join('');mk.setAttribute('aria-label',fill(T.marks_label,{t:t}));
 $('eb-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 $('eb-record').textContent=typeof store.bestTotal==='number'?store.bestTotal+' / 500':'-';
 var rn=$('eb-recnote');rn.hidden=!D.rec||practice!=null;rn.textContent=D.rec==='first'?T.first:D.rec==='new'?T.new_rec:'';
 var ol=$('eb-list');ol.textContent='';
 D.rounds.forEach(function(r,i){var p=D.pts[i],g=grade(p),li=el('li','g'+g);
  li.appendChild(el('span','eb-li-n',T.types[r.type]));
  li.appendChild(el('span','eb-li-v',fill(T.li,{t:val(r.type,r.v),g:val(r.type,D.gs[i])})));
  li.appendChild(el('b','eb-li-p',fill(T.pts,{p:p})));li.appendChild(el('span','eb-li-g',EMO[g]));ol.appendChild(li)});
 show('eb-next-w',practice==null);
 if(!D.fromLoad&&!D.partied){D.partied=true;if((D.rec&&practice==null)||t>=450){JT.confetti($('eb-total'));snd('win')}}
 countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000);
 if(!D.fromLoad)try{focusEl($('eb-share'));$('eb-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'start'})}catch(_){}
 D.fromLoad=false}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),sec=Math.max(0,Math.floor((mid-now)/1000));
 $('eb-next').textContent=pad(Math.floor(sec/3600))+':'+pad(Math.floor(sec/60)%60)+':'+pad(sec%60);
 // 자정이 지나면 새 5문제로
 if(practice==null&&mode==='d'&&D&&D.pts.length>=N&&today()!==D.day){clearInterval(clock);initDaily();enterDaily()}}
function enterDaily(){show('eb-fopts',false);show('eb-fbar',false);show('eb-dbar',true);show('eb-prac',practice!=null);
 if(D.pts.length>=N){result();return}
 show('eb-res',false);show('eb-play',true);
 D.idx=D.pts.length;setRound(D.rounds[D.idx],false,!!D.seen[D.idx]);dbar()}

// ---- 자유 연습 ----
function freeRound(auto){var t=F.type==='all'?TYPES[Math.floor(Math.random()*TYPES.length)]:F.type;
 setRound(makeRound(t,Math.random),auto)}
function paintTypes(){['all'].concat(TYPES).forEach(function(t){$('eb-t-'+t).setAttribute('aria-pressed',t===F.type?'true':'false')})}
function enterFree(){show('eb-res',false);show('eb-prac',false);show('eb-dbar',false);show('eb-fbar',true);show('eb-fopts',true);show('eb-play',true);
 paintTypes();fbar();freeRound(false)}

// ---- 모드 ----
function setMode(m){if(m===mode&&D&&cur.r)return;
 dotsStop();clearInterval(clock);mode=m;
 $('eb-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('eb-tab-f').setAttribute('aria-pressed',m==='f'?'true':'false');
 if(m==='d')enterDaily();else enterFree()}

$('eb-tab-d').addEventListener('click',function(){setMode('d')});
$('eb-tab-f').addEventListener('click',function(){setMode('f')});
$('eb-to-f').addEventListener('click',function(){setMode('f');focusEl(touch()?$('eb-q'):inp)});
['all'].concat(TYPES).forEach(function(t){$('eb-t-'+t).addEventListener('click',function(){F.type=t;paintTypes();freeRound(false)})});
inp.addEventListener('input',syncFromInput);
rng_.addEventListener('input',syncFromRange);
rng_.addEventListener('change',syncFromRange);
// Enter 로 제출. keydown 의 기본 동작을 막아 바로 초점을 받는 '다음' 버튼이 같은 Enter 로 눌리지 않게 한다
[inp,rng_].forEach(function(x){x.addEventListener('keydown',function(e){
 if(e.key!=='Enter'||e.isComposing)return;e.preventDefault();if(e.repeat)return;submit()})});
go.addEventListener('click',submit);
nx.addEventListener('click',next);
showBtn.addEventListener('click',function(){dotsStart();focusEl(inp)});
$('eb-share').addEventListener('click',function(){share(shareText(L,D.day,D.pts,URL_))});
function share(text){
 if(navigator.share&&touch()){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();enterDaily();
window.__eb={state:function(){var r=cur.r;return {mode:mode,phase:cur.phase,index:mode==='d'?(D?D.idx:0):Math.max(0,F.n-(cur.phase==='shown'?1:0)),
  type:r?r.type:null,truth:r?r.v:null,g:r?JSON.parse(JSON.stringify(r.g)):null,ptsList:mode==='d'?(D?D.pts.slice():[]):[],
  practice:practice,day:D?D.day:null,dots:DT.state,store:JSON.parse(JSON.stringify(store))}}};
})();
