(function(){
// 사다리 생성: rungs[r][c] = r번째 줄에서 c열과 c+1열을 잇는 가로대
function build(n){
 var rows=Math.max(8,n*2+2),rungs=[],r,c;
 for(r=0;r<rows;r++){var row=[];for(c=0;c<n-1;c++)row.push(!row[c-1]&&Math.random()<0.42);rungs.push(row)}
 for(c=0;c<n-1;c++){ // 모든 칸에 가로대가 최소 하나는 있도록
  if(rungs.some(function(x){return x[c]}))continue;
  for(var t=0;t<50;t++){r=Math.floor(Math.random()*rows);if(!rungs[r][c-1]&&!rungs[r][c+1]){rungs[r][c]=true;break}}
 }
 return rungs;
}
function walk(rungs,n,start){var pos=start,steps=[];
 for(var r=0;r<rungs.length;r++){if(pos<n-1&&rungs[r][pos]){steps.push([r,pos,pos+1]);pos++}else if(pos>0&&rungs[r][pos-1]){steps.push([r,pos,pos-1]);pos--}}
 return {end:pos,steps:steps}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
// 결과 프리셋: P = {win:[이름,당첨,꽝], order:[이름,"{n}등"], penalty:[이름,벌칙,통과]}
function preset(kind,n,P){var out=[],i;
 if(kind==='order'){for(i=1;i<=n;i++)out.push(P.order[1].replace('{n}',i));return out}
 var p=P[kind];out.push(p[1]);for(i=1;i<n;i++)out.push(p[2]);return out}
function fit(ctx,text,max){if(ctx.measureText(text).width<=max)return text;var a=Array.from(text);
 while(a.length>1&&ctx.measureText(a.join('')+'…').width>max)a.pop();return a.join('')+'…'}
// 칸에 맞추기: 글자 크기를 big→small로 줄이고, 그래도 넘치면 두 줄로 나눈 뒤 말줄임
function wrapFit(x,text,max,w,big,small){var s,i;
 for(s=big;s>=small;s--){x.font=w+' '+s+'px system-ui,sans-serif';if(x.measureText(text).width<=max)return {s:s,l:[text]}}
 var a=Array.from(text),l1='';for(i=0;i<a.length;i++){if(x.measureText(l1+a[i]).width>max&&l1)break;l1+=a[i]}
 var sp=Array.from(l1).lastIndexOf(' ');if(i<a.length&&a[i]!==' '&&sp>0){i=sp+1;l1=a.slice(0,sp).join('')}
 return {s:small,l:i<a.length?[l1,fit(x,a.slice(i).join('').trim(),max)]:[l1]}}
function label(x,f,cx,cy,lh){var y0=cy-(f.l.length-1)*lh/2+f.s*.36;f.l.forEach(function(t,i){x.fillText(t,cx,y0+i*lh)})}
window.__ladder={build:build,walk:walk,preset:preset,shuffle:shuffle};
if(!document.body)return;

var JT=window.JT,T=window.T.ld,$=function(i){return document.getElementById(i)};
var cv=$('ld-canvas'),ctx=cv.getContext('2d'),st=null,raf=0,nCount=4,lastAutoNames=null,lastAutoRes=null,lastKind=null;
var COLORS=['#e4572e','#1e88e5','#2e9e5b','#8e44ad','#d81b60','#00897b','#ef6c00','#5c6bc0','#c0392b','#0277bd','#689f38','#8d6e63'];
var SPEED={slow:170,normal:340,fast:700};
var LIGHT={bg:'#ffffff',ink:'#14213d',mute:'#5b6578',line:'#c5ccd8',card:'#ffffff',tape:'#ffd21f',tink:'#14213d'};
function parse(v){return v.split(/[\n,]/).map(function(s){return s.trim()}).filter(Boolean)}
function pal(){var cs=getComputedStyle(document.documentElement),g=function(k){return cs.getPropertyValue(k).trim()};
 return {bg:g('--bg'),ink:g('--ink'),mute:g('--mute'),line:g('--line'),card:g('--card'),tape:g('--tape'),tink:g('--tape-ink')}}
function geo(W){var n=st.n,rows=st.rungs.length,pad=Math.max(16,Math.min(64,W/(n*2))),top=66,bot=top+(rows+1)*26;
 var sp=n>1?(W-2*pad)/(n-1):W;
 return {W:W,H:bot+58,top:top,bot:bot,bw:Math.min(120,Math.max(24,sp-6)),
  x:function(c){return n===1?W/2:pad+c*sp},y:function(r){return top+(r+1)*(bot-top)/(rows+1)}}}
function pts(g,start){var w=walk(st.rungs,st.n,start),p=[[g.x(start),g.top]];
 w.steps.forEach(function(s){p.push([g.x(s[1]),g.y(s[0])]);p.push([g.x(s[2]),g.y(s[0])])});p.push([g.x(w.end),g.bot]);return p}
function cum(p){var c=[0];for(var i=1;i<p.length;i++)c.push(c[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return c}
function at(p,c,d){for(var i=1;i<p.length;i++)if(c[i]>=d){var k=(d-c[i-1])/((c[i]-c[i-1])||1);return [p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]}return p[p.length-1]}
function trail(x,p,c,d,color,lw){x.strokeStyle=color;x.lineWidth=lw||5;x.lineJoin='round';x.lineCap='round';x.beginPath();x.moveTo(p[0][0],p[0][1]);
 for(var i=1;i<p.length;i++){if(c[i]<=d)x.lineTo(p[i][0],p[i][1]);else{var q=at(p,c,d);x.lineTo(q[0],q[1]);break}}x.stroke()}
function badge(x,cx,cy,s,r){x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=COLORS[s%COLORS.length];x.fill();x.lineWidth=2.5;x.strokeStyle='#fff';x.stroke();
 x.fillStyle='#fff';x.font='800 '+Math.round(r*1.05)+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(Array.from(st.names[s])[0]||'',cx,cy+1)}
function rrect(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
// 장면 그리기 (화면/저장 공용)
function scene(x,g,P,now,exp){
 var n=st.n,c,r;
 x.textBaseline='alphabetic';
 if(exp){x.fillStyle=P.bg;x.fillRect(0,0,g.W,g.H)}
 x.strokeStyle=P.mute;x.lineWidth=2;x.lineCap='round';x.beginPath();
 for(c=0;c<n;c++){x.moveTo(g.x(c),g.top);x.lineTo(g.x(c),g.bot)}
 st.rungs.forEach(function(row,r){row.forEach(function(on,c){if(on){x.moveTo(g.x(c),g.y(r));x.lineTo(g.x(c+1),g.y(r))}})});x.stroke();
 // 가림막
 var cur=exp?0:st.curtain;
 if(cur>0){var y0=g.top+14,h=(g.bot-14-y0)*cur;
  x.save();x.beginPath();x.rect(0,y0,g.W,h);x.clip();x.fillStyle=P.tape;x.fillRect(0,y0,g.W,h);
  x.strokeStyle=P.tink;x.globalAlpha=.18;x.lineWidth=12;x.beginPath();for(var s=-g.H;s<g.W+g.H;s+=34){x.moveTo(s,y0);x.lineTo(s+h,y0+h)}x.stroke();x.globalAlpha=1;
  if(h>60){x.font='700 15px system-ui,sans-serif';x.textAlign='center';var lab=fit(x,T.curtain,g.W-40),tw=x.measureText(lab).width+28,cy=y0+h/2;
   x.fillStyle=P.tink;rrect(x,g.W/2-tw/2,cy-17,tw,34,17);x.fill();x.fillStyle=P.tape;x.fillText(lab,g.W/2,cy+5)}
  x.restore()}
 // 지나간 길
 var fo=exp?null:st.focus;
 st.order.forEach(function(s){var R=st.run[s];if(exp){if(R.end){var p=pts(g,s);trail(x,p,cum(p),Infinity,COLORS[s%COLORS.length])}}
  else if(R.d>0&&s!==fo){x.globalAlpha=fo==null?1:.2;trail(x,R.p,R.c,R.d,COLORS[s%COLORS.length]);x.globalAlpha=1}});
 if(fo!=null){var F0=st.run[fo];trail(x,F0.p,F0.c,Infinity,COLORS[fo%COLORS.length],8)}
 // 이름과 출발 표시
 var cw=Math.max(24,(n>1?g.x(1)-g.x(0):g.W)-4);
 x.textAlign='center';
 for(c=0;c<n;c++){x.fillStyle=P.ink;x.globalAlpha=fo!=null&&c!==fo?.45:1;
  label(x,wrapFit(x,st.names[c],Math.min(cw,2*Math.min(g.x(c),g.W-g.x(c))-4),'700',15,11),g.x(c),24,13);x.globalAlpha=1;
  if(!st.run[c])badge(x,g.x(c),g.top,c,12)}
 // 움직이는 말
 st.order.forEach(function(s){var R=st.run[s];if(!R.end){var q=at(R.p,R.c,Math.max(0,R.d));badge(x,q[0],q[1],s,13)}});
 if(fo!=null){var E=st.run[fo].p;E=E[E.length-1];badge(x,E[0],E[1],fo,13)}
 // 아래 결과 칸 (뒤집기)
 for(c=0;c<n;c++){var who=st.endOf[c],F=who==null?null:st.run[who],k=F&&F.flip!=null?(exp?1:Math.min(1,(now-F.flip)/st.flipDur)):0;
  var sx=Math.abs(Math.cos(Math.PI*k)),open=k>=.5,bx=g.x(c),by=g.bot+12,bw=g.bw,bh=34;
  var hi=fo!=null&&open&&who===fo,dim=fo!=null&&!hi;
  x.save();x.translate(bx,by+bh/2);x.scale(Math.max(.02,sx)*(hi?1.08:1),hi?1.08:1);if(dim)x.globalAlpha=.35;
  rrect(x,-bw/2,-bh/2,bw,bh,6);
  if(open){var win=st.win[c];x.fillStyle=win?P.tape:P.card;x.fill();x.lineWidth=hi?5:3;x.strokeStyle=COLORS[who%COLORS.length];x.stroke();
   x.fillStyle=win?P.tink:P.ink;label(x,wrapFit(x,st.res[c],bw-6,'800',15,11),0,0,13)}
  else{x.fillStyle=P.card;x.fill();x.lineWidth=1.5;x.strokeStyle=P.line;x.stroke();x.fillStyle=P.mute;x.font='800 16px system-ui,sans-serif';x.fillText('?',0,6)}
  x.restore()}
}
function draw(now){var W=cv.clientWidth||320,g=geo(W),dpr=window.devicePixelRatio||1;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(g.H*dpr)){cv.style.height=g.H+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(g.H*dpr)}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,g.H);scene(ctx,g,pal(),now,false);return g}
// 한 프레임 진행
function frame(now){
 var g=geo(cv.clientWidth||320),busy=false,spd=SPEED[$('ld-speed').value]||340;if(JT.reduce())spd=1e9;
 if(st.lift!=null){var k=Math.min(1,(now-st.lift)/(JT.reduce()?1:450));st.curtain=1-k*(2-k);if(k<1)busy=true;else{st.lift=null;st.curtain=0}}
 st.order.forEach(function(s){var R=st.run[s];
  if(!R.end){R.p=pts(g,s);R.c=cum(R.p);var L=R.c[R.c.length-1];R.d=Math.min(L,(now-R.t0)*spd/1000);
   var corner=0;for(var i=1;i<R.c.length-1;i++)if(R.c[i]<=R.d)corner=i;
   if(corner>R.k){R.k=corner;JT.sound.tick()}
   if(R.d>=L){R.end=true;R.flip=now;JT.sound.pop();list()}else busy=true}
  else{R.p=pts(g,s);R.c=cum(R.p);R.d=R.c[R.c.length-1]}
  if(R.flip!=null){var fk=(now-R.flip)/st.flipDur;if(fk<1)busy=true;
   if(fk>=.5&&!R.fired){R.fired=true;var e=walk(st.rungs,st.n,s).end;
    if(st.win[e]){var rc=cv.getBoundingClientRect();JT.confetti({x:rc.left+g.x(e),y:rc.top+g.bot+28});JT.sound.win()}}}
 });
 draw(now);
 if(busy)raf=requestAnimationFrame(frame);else{raf=0;if(st.all&&st.order.length===st.n&&st.order.every(function(s){return st.run[s].end})){st.all=false;showAll()}}
}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function start(s,delay){
 if(!st||st.run[s])return;var now=performance.now(),wait=0,red=JT.reduce();
 if(st.curtain>0&&st.lift==null){st.lift=now;wait=red?0:300}else if(st.lift!=null)wait=red?0:Math.max(0,300-(now-st.lift));
 st.run[s]={t0:now+wait+(red?0:delay||0),d:0,k:0,p:null,c:null,end:false,flip:null,fired:false};
 st.endOf[walk(st.rungs,st.n,s).end]=s;st.order.push(s);
 var b=$('ld-picks').children[s];if(b)b.setAttribute('data-done','');
 kick();
}
function tap(s){if(!st)return;var R=st.run[s];
 if(!R){if(st.focus!=null){st.focus=null;syncFocus()}start(s,0);return}
 if(!R.end)return;st.focus=st.focus===s?null:s;syncFocus();if(!raf)draw(performance.now())}
function syncFocus(){$('ld-showall').hidden=st.focus==null;Array.from($('ld-picks').children).forEach(function(b,i){b.setAttribute('aria-pressed',String(i===st.focus))})}
function showAll(){var ul=$('ld-list');if(!JT.reduce()&&ul.scrollIntoView)ul.scrollIntoView({behavior:'smooth',block:'nearest'})}
function list(){var ul=$('ld-list');ul.textContent='';var any=false,txt=[];
 for(var s=0;s<st.n;s++){var R=st.run[s];if(!R||!R.end)continue;any=true;var e=walk(st.rungs,st.n,s).end;
  var li=document.createElement('li'),i=document.createElement('i'),nm=document.createElement('span'),b=document.createElement('b');
  li.style.setProperty('--c',COLORS[s%COLORS.length]);if(st.win[e])li.className='win';
  nm.textContent=st.names[s]+' →';b.textContent=st.res[e];txt.push(st.names[s]+' → '+st.res[e]);li.appendChild(i);li.appendChild(nm);li.appendChild(b);ul.appendChild(li)}
 $('ld-text').value=txt.join('\n');$('ld-copy').hidden=$('ld-save').hidden=!any}
function make(){
 var names=parse($('ld-names').value),given=parse($('ld-results').value),msg=$('ld-msg');
 if(raf){cancelAnimationFrame(raf);raf=0}
 if(!names.length){setCount(nCount);names=parse($('ld-names').value)} // 이름을 안 넣고 눌러도 기본 이름으로 바로 시작
 if(names.length<2){msg.textContent=T.need2;return}
 if(names.length>12){msg.textContent=T.max12;return}
 msg.textContent='';
 if(!given.length){lastKind='win';given=preset('win',names.length,T.presets);$('ld-results').value=lastAutoRes=given.join('\n')}
 var res=given.slice(0,names.length),win=res.map(function(_,i){return i===0});
 while(res.length<names.length){res.push(T.blank);win.push(false)}
 var idx=res.map(function(_,i){return i});if($('ld-shuffle').checked)shuffle(idx);
 st={names:names,n:names.length,res:idx.map(function(i){return res[i]}),win:idx.map(function(i){return win[i]}),rungs:build(names.length),
  run:{},order:[],endOf:{},focus:null,curtain:$('ld-hide').checked?1:0,lift:null,flipDur:JT.reduce()?1:380,all:false};
 $('ld-stage').hidden=false;
 var picks=$('ld-picks');picks.textContent='';
 names.forEach(function(nm,i){var b=document.createElement('button');b.type='button';b.className='btn ghost pick';b.style.setProperty('--c',COLORS[i%COLORS.length]);
  var dot=document.createElement('i'),t=document.createElement('span');t.textContent=nm;b.appendChild(dot);b.appendChild(t);
  b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){tap(i)});picks.appendChild(b)});
 list();syncFocus();draw(performance.now());
}
function setCount(n){nCount=Math.max(2,Math.min(12,n));$('ld-n').textContent=nCount;
 var box=$('ld-names');if(!box.value.trim()||box.value===lastAutoNames){var a=[];for(var i=1;i<=nCount;i++)a.push(T.player.replace('{n}',i));box.value=lastAutoNames=a.join('\n')}
 autoRes()}
function autoRes(){var r=$('ld-results');if(lastKind&&r.value===lastAutoRes){r.value=lastAutoRes=preset(lastKind,curN(),T.presets).join('\n')}}
function curN(){var k=parse($('ld-names').value).length;return k>=2?Math.min(12,k):nCount}
$('ld-minus').addEventListener('click',function(){setCount(curN()-1)});
$('ld-plus').addEventListener('click',function(){setCount(curN()+1)});
$('ld-names').addEventListener('input',function(){var k=parse(this.value).length;if(k>=1)$('ld-n').textContent=nCount=Math.min(12,Math.max(2,k));autoRes()});
Object.keys(T.presets).forEach(function(kind){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=T.presets[kind][0];
 b.addEventListener('click',function(){lastKind=kind;var r=$('ld-results');r.value=lastAutoRes=preset(kind,curN(),T.presets).join('\n')});$('ld-presets').appendChild(b)});
$('ld-go').addEventListener('click',make);
$('ld-showall').addEventListener('click',function(){if(!st)return;st.focus=null;syncFocus();if(!raf)draw(performance.now())});
$('ld-again').addEventListener('click',function(){make();if(st)JT.sound.pop()});
$('ld-all').addEventListener('click',function(){if(!st)return;var d=0;st.all=true;st.focus=null;syncFocus();for(var i=0;i<st.n;i++)if(!st.run[i]){start(i,d);d+=150}kick()});
$('ld-save').addEventListener('click',function(){
 if(!st)return;var W=Math.max(560,st.n*96),g=geo(W),lines=st.order.filter(function(s){return st.run[s].end}).sort(function(a,b){return a-b});
 var rowsH=Math.ceil(lines.length/2)*30,H=g.H+(lines.length?rowsH+36:0),c=document.createElement('canvas'),sc=2,x=c.getContext('2d');
 c.width=W*sc;c.height=H*sc;x.scale(sc,sc);x.fillStyle=LIGHT.bg;x.fillRect(0,0,W,H);scene(x,g,LIGHT,performance.now(),true);
 x.textAlign='left';x.font='600 15px system-ui,sans-serif';
 lines.forEach(function(s,i){var e=walk(st.rungs,st.n,s).end,cx=24+(i%2)*(W/2),cy=g.H+24+Math.floor(i/2)*30;
  x.fillStyle=COLORS[s%COLORS.length];x.beginPath();x.arc(cx+6,cy-5,6,0,7);x.fill();
  x.fillStyle=LIGHT.ink;x.font=(st.win[e]?'800 ':'600 ')+'15px system-ui,sans-serif';x.fillText(fit(x,st.names[s]+' → '+st.res[e],W/2-48),cx+20,cy)});
 JT.download(c,'ladder-result.png')});
cv.addEventListener('click',function(e){if(!st)return;var g=geo(cv.clientWidth),best=0;for(var c=1;c<st.n;c++)if(Math.abs(g.x(c)-e.offsetX)<Math.abs(g.x(best)-e.offsetX))best=c;tap(best)});
window.addEventListener('resize',function(){if(st&&!raf)draw(performance.now())});
if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(st&&!raf)draw(performance.now())});
})();
