(function(){
var T=window.T.ts,$=function(i){return document.getElementById(i)};
function parse(v){return v.split(/[\n,]/).map(function(s){return s.trim()}).filter(Boolean)}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
window.__split=function(names,k){var teams=[];for(var i=0;i<k;i++)teams.push([]);shuffle(names.slice()).forEach(function(n,i){teams[i%k].push(n)});return teams};
$('ts-go').addEventListener('click',function(){
 var names=parse($('ts-names').value),k=parseInt($('ts-count').value,10)||2,msg=$('ts-msg'),out=$('ts-out');
 msg.textContent='';out.innerHTML='';$('ts-copy').hidden=true;
 if(k<2){msg.textContent=T.minTeams;return}
 if(names.length<k){msg.textContent=T.tooFew;return}
 var teams=window.__split(names,k),lines=[];
 teams.forEach(function(t,i){
  var name=T.team.replace('{n}',i+1),d=document.createElement('div');d.className='team';
  var h=document.createElement('h3');h.textContent=name;d.appendChild(h);
  var ul=document.createElement('ul');t.forEach(function(n){var li=document.createElement('li');li.textContent=n;ul.appendChild(li)});
  d.appendChild(ul);out.appendChild(d);lines.push(name+': '+t.join(', '));
 });
 $('ts-text').value=lines.join('\n');$('ts-copy').hidden=false;
});
})();
