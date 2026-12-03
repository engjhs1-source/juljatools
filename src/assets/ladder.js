(function(){
var T=window.T.ld,$=function(i){return document.getElementById(i)};
var cv=$('ld-canvas'),ctx=cv.getContext('2d'),st=null,anim=null;
var COLORS=['#e4572e','#1e88e5','#2e9e5b','#8e44ad','#d81b60','#00897b','#f39c12','#5d6d7e','#c0392b','#3949ab','#7cb342','#6d4c41'];
function parse(v){return v.split(/[\n,]/).map(function(s){return s.trim()}).filter(Boolean)}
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
window.__ladder={build:build,walk:walk};
function geo(){var W=cv.clientWidth,H=Math.max(360,st.rungs.length*26+120),pad=Math.min(60,W/(st.n*2));
 return {W:W,H:H,top:46,bot:H-46,x:function(c){return st.n===1?W/2:pad+c*(W-2*pad)/(st.n-1)},y:function(r){return 46+(r+1)*(H-92)/(st.rungs.length+1)}}}
function pts(start){var g=geo(),w=walk(st.rungs,st.n,start),p=[[g.x(start),g.top]];
 w.steps.forEach(function(s){p.push([g.x(s[1]),g.y(s[0])]);p.push([g.x(s[2]),g.y(s[0])])});p.push([g.x(w.end),g.bot]);return p}
function poly(p,color,limit){var left=limit;ctx.strokeStyle=color;ctx.lineWidth=5;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);
 for(var i=1;i<p.length&&left>0;i++){var dx=p[i][0]-p[i-1][0],dy=p[i][1]-p[i-1][1],d=Math.hypot(dx,dy);
  if(d<=left){ctx.lineTo(p[i][0],p[i][1]);left-=d}else{ctx.lineTo(p[i-1][0]+dx*left/d,p[i-1][1]+dy*left/d);left=0}}
 ctx.stroke()}
function len(p){var L=0;for(var i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function draw(active,limit){
 var g=geo(),dpr=window.devicePixelRatio||1,cs=getComputedStyle(document.documentElement);
 var ink=cs.getPropertyValue('--ink').trim(),mute=cs.getPropertyValue('--mute').trim();
 cv.style.height=g.H+'px';cv.width=g.W*dpr;cv.height=g.H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,g.W,g.H);
 ctx.strokeStyle=mute;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();
 for(var c=0;c<st.n;c++){ctx.moveTo(g.x(c),g.top);ctx.lineTo(g.x(c),g.bot)}
 st.rungs.forEach(function(row,r){row.forEach(function(on,c){if(on){ctx.moveTo(g.x(c),g.y(r));ctx.lineTo(g.x(c+1),g.y(r))}})});ctx.stroke();
 st.done.forEach(function(s){if(s!==active)poly(pts(s),COLORS[s%COLORS.length],Infinity)});
 if(active!=null)poly(pts(active),COLORS[active%COLORS.length],limit);
 var maxW=Math.max(40,(g.W/st.n)-8);ctx.textAlign='center';ctx.font='600 15px system-ui,sans-serif';
 var shown={};st.done.forEach(function(s){if(s!==active||limit===Infinity)shown[walk(st.rungs,st.n,s).end]=s});
 for(c=0;c<st.n;c++){
  ctx.fillStyle=st.done.has(c)?COLORS[c%COLORS.length]:ink;ctx.fillText(st.names[c],g.x(c),28,maxW);
  var open=c in shown;ctx.fillStyle=open?COLORS[shown[c]%COLORS.length]:mute;ctx.fillText(open?st.res[c]:'?',g.x(c),g.H-16,maxW);
 }
}
function list(){var ul=$('ld-list');ul.innerHTML='';
 Array.from(st.done).sort(function(a,b){return a-b}).forEach(function(s){var li=document.createElement('li');li.textContent=st.names[s]+' → '+st.res[walk(st.rungs,st.n,s).end];ul.appendChild(li)});
 $('ld-copy').hidden=!st.done.size}
function run(s){
 if(!st||anim)return;st.done.add(s);
 var p=pts(s),L=len(p),reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce){draw(s,Infinity);list();return}
 var t0=performance.now(),dur=Math.min(2200,500+L*1.6);
 (function f(now){var k=Math.min(1,(now-t0)/dur);draw(s,k>=1?Infinity:L*k);if(k<1)anim=requestAnimationFrame(f);else{anim=null;list()}})(t0);
}
function make(){
 var names=parse($('ld-names').value),res=parse($('ld-results').value),msg=$('ld-msg');
 if(anim){cancelAnimationFrame(anim);anim=null}
 if(names.length<2){msg.textContent=T.need2;return}
 if(names.length>12){msg.textContent=T.max12;return}
 msg.textContent='';
 while(res.length<names.length)res.push(T.blank);res=res.slice(0,names.length);
 st={names:names,res:res,n:names.length,rungs:build(names.length),done:new Set()};
 $('ld-stage').hidden=false;draw(null,0);list();
 var picks=$('ld-picks');picks.innerHTML='';
 names.forEach(function(nm,i){var b=document.createElement('button');b.type='button';b.className='btn ghost';b.textContent=nm;b.addEventListener('click',function(){run(i)});picks.appendChild(b)});
}
$('ld-go').addEventListener('click',make);
$('ld-all').addEventListener('click',function(){if(!st||anim)return;for(var i=0;i<st.n;i++)st.done.add(i);draw(null,0);list()});
cv.addEventListener('click',function(e){if(!st)return;var g=geo(),x=e.offsetX,best=0;for(var c=1;c<st.n;c++)if(Math.abs(g.x(c)-x)<Math.abs(g.x(best)-x))best=c;run(best)});
window.addEventListener('resize',function(){if(st&&!anim)draw(null,0)});
})();
