(function(){
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
// k개 팀으로 고르게 나누기 (팀 크기 차이는 최대 1)
function split(names,k){var teams=[];for(var i=0;i<k;i++)teams.push([]);shuffle(names.slice()).forEach(function(n,i){teams[i%k].push(n)});return teams}
// mode: 'teams' = 팀 수, 'size' = 팀당 인원
function teamCount(n,mode,v){return mode==='size'?Math.ceil(n/Math.max(1,v)):v}
function teamName(style,i,T){var l=style==='color'?T.colors:style==='animal'?T.animals:null;return l&&i<l.length?l[i]:T.team.replace('{n}',i+1)}
window.__split=split;
window.__teams={split:split,count:teamCount,name:teamName};
if(!document.body)return;

var JT=window.JT,T=window.T.ts,$=function(i){return document.getElementById(i)},timers=[],last=null;
var COLORS=['#e4572e','#1e88e5','#2e9e5b','#f2b705','#8e44ad','#ef6c00','#d81b60','#29b6f6','#78909c','#8d6e63'];
var STAR='M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z';
function ppl(n){var p=T.people;return (Array.isArray(p)?p[n===1?0:1]:p).replace('{n}',n)}
function parse(v){return v.split(/[\n,]/).map(function(s){return s.trim()}).filter(Boolean)}
function mode(){return document.querySelector('input[name=ts-mode]:checked').value}
function accent(i){return $('ts-style').value==='color'&&i<T.colors.length?COLORS[i]:''}
function star(){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
 var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',STAR);s.appendChild(p);return s}
T.styleLabels.forEach(function(o){var e=document.createElement('option');e.value=o[0];e.textContent=o[1];$('ts-style').appendChild(e)});
function syncMode(){var m=mode(),c=$('ts-count');$('ts-count-l').textContent=m==='size'?T.sizeLabel:T.countLabel;c.min=m==='size'?1:2;
 if(m==='size'&&+c.value<1)c.value=1;if(m==='teams'&&+c.value<2)c.value=2}
document.querySelectorAll('input[name=ts-mode]').forEach(function(r){r.addEventListener('change',syncMode)});
var box=$('ts-names');box.value=JT.store.get('ts-names','');
box.addEventListener('input',function(){JT.store.set('ts-names',box.value)});
$('ts-clear').addEventListener('click',function(){box.value='';JT.store.set('ts-names','');box.focus()});
function go(){
 timers.forEach(clearTimeout);timers=[];
 var names=parse(box.value),v=parseInt($('ts-count').value,10)||0,m=mode(),msg=$('ts-msg'),out=$('ts-out');
 msg.textContent='';
 if(m==='teams'&&v<2){msg.textContent=T.minTeams;return}
 if(m==='size'&&v<1){msg.textContent=T.minSize;return}
 var k=teamCount(names.length,m,v);
 if(m==='teams'&&names.length<k){msg.textContent=T.tooFew;return}
 if(k<2){msg.textContent=T.oneTeam;return}
 out.textContent='';
 var teams=split(names,k),style=$('ts-style').value,lead=$('ts-leader').checked,cards=[];
 var leaders=teams.map(function(t){return lead?Math.floor(Math.random()*t.length):-1});
 last={teams:teams,leaders:leaders,names:teams.map(function(_,i){return teamName(style,i,T)}),acc:teams.map(function(_,i){return accent(i)})};
 teams.forEach(function(t,i){
  var d=document.createElement('div');d.className='team';if(last.acc[i])d.style.setProperty('--acc',last.acc[i]);
  var h=document.createElement('h3'),nm=document.createElement('span'),sm=document.createElement('small');nm.textContent=last.names[i];sm.textContent=ppl(0);
  h.appendChild(nm);h.appendChild(sm);d.appendChild(h);var ul=document.createElement('ul');d.appendChild(ul);out.appendChild(d);cards.push({ul:ul,sm:sm,c:0});
 });
 $('ts-sum').textContent=T.summary.replace('{n}',names.length).replace('{k}',k);
 // 카드 돌리듯 한 명씩
 var seq=[],max=Math.max.apply(null,teams.map(function(t){return t.length}));
 for(var j=0;j<max;j++)teams.forEach(function(t,i){if(j<t.length)seq.push([i,j])});
 var red=JT.reduce(),gap=red?0:Math.min(90,2500/seq.length);
 function deal(q,n){var i=q[0],j=q[1],li=document.createElement('li');li.textContent=teams[i][j];li.setAttribute('data-i',j);if(!red)li.className='pop';
  cards[i].ul.appendChild(li);cards[i].sm.textContent=ppl(++cards[i].c);if(!red&&n%3===0)JT.sound.pop()}
 function finish(){
  if(lead){cards.forEach(function(c,i){var li=c.ul.children[leaders[i]];if(!li)return;li.classList.remove('pop');void li.offsetWidth;li.classList.add('lead');if(!red)li.classList.add('pop');li.insertBefore(star(),li.firstChild);li.title=T.leader});JT.sound.win()}
  else JT.sound.pop();
  $('ts-text').value=last.teams.map(function(t,i){return last.names[i]+' ('+ppl(t.length)+'): '+t.map(function(n,j){return j===leaders[i]?n+' ('+T.leader+')':n}).join(', ')}).join('\n');
  ['ts-copy','ts-save','ts-again'].forEach(function(id){$(id).hidden=false});
 }
 if(red){seq.forEach(deal);finish();return}
 seq.forEach(function(q,n){timers.push(setTimeout(function(){deal(q,n)},n*gap))});
 timers.push(setTimeout(finish,seq.length*gap+60));
}
$('ts-go').addEventListener('click',go);
$('ts-again').addEventListener('click',go);
$('ts-save').addEventListener('click',function(){
 if(!last)return;var k=last.teams.length,cols=k<=3?k:(k===4?2:3),W=900,pad=28,gap=16,cw=(W-pad*2-gap*(cols-1))/cols;
 var rows=Math.ceil(k/cols),max=Math.max.apply(null,last.teams.map(function(t){return t.length})),ch=58+max*28,H=pad+40+rows*(ch+gap)-gap+pad;
 var c=document.createElement('canvas'),sc=2,x=c.getContext('2d');c.width=W*sc;c.height=H*sc;x.scale(sc,sc);
 x.fillStyle='#ffffff';x.fillRect(0,0,W,H);x.fillStyle='#14213d';x.font='800 20px system-ui,sans-serif';x.fillText($('ts-sum').textContent,pad,pad+18);
 last.teams.forEach(function(t,i){var X=pad+(i%cols)*(cw+gap),Y=pad+40+Math.floor(i/cols)*(ch+gap);
  x.fillStyle='#f3f5f8';x.fillRect(X,Y,cw,ch);x.strokeStyle='#c5ccd8';x.lineWidth=1;x.strokeRect(X+.5,Y+.5,cw-1,ch-1);
  x.fillStyle=last.acc[i]||'#ffd21f';x.fillRect(X,Y,cw,6);
  x.fillStyle='#14213d';x.font='800 17px system-ui,sans-serif';x.fillText(last.names[i],X+14,Y+34);
  x.fillStyle='#5b6578';x.font='600 13px system-ui,sans-serif';x.textAlign='right';x.fillText(ppl(t.length),X+cw-14,Y+34);x.textAlign='left';
  t.forEach(function(n,j){var L=j===last.leaders[i];x.fillStyle='#14213d';x.font=(L?'800 ':'500 ')+'15px system-ui,sans-serif';x.fillText((L?'★ ':'')+n,X+14,Y+64+j*28,cw-28)});
 });
 JT.download(c,'team-result.png')});
syncMode();
})();
