(function(){
var seg=function(s){return Array.from(s)};
var fn={
 chars:function(s){return seg(s).length},
 nospace:function(s){return seg(s.replace(/\s/g,'')).length},
 bytes:function(s){return new TextEncoder().encode(s).length},
 bytes2:function(s){var n=0;for(var ch of s){n+=ch.codePointAt(0)>0x7f?2:1}return n},
 words:function(s){return (s.trim().match(/\S+/g)||[]).length},
 lines:function(s){return s?s.split(/\r\n|\r|\n/).length:0},
 paras:function(s){return s.split(/(?:\r?\n[ \t　]*){2,}/).filter(function(x){return x.trim()}).length},
 sentences:function(s){return (s.match(/[^.!?。！？\n]+[.!?。！？]*/g)||[]).filter(function(x){return x.trim()}).length},
 ms200:function(s){return Math.ceil(seg(s.replace(/[\r\n]/g,'')).length/200)},
 ms400:function(s){return Math.ceil(seg(s.replace(/[\r\n]/g,'')).length/400)},
 reading:function(s){var w=fn.words(s);return w?Math.max(1,Math.round(w/200)):0}
};
// 낱말 나누기: Intl.Segmenter가 있으면 쓰고(일본어처럼 띄어쓰기 없는 글), 없으면 공백·문장부호로 나눈다
function tokens(s){
 var out=[];
 if(typeof Intl!=='undefined'&&Intl.Segmenter){
  for(var x of new Intl.Segmenter(undefined,{granularity:'word'}).segment(s))if(x.isWordLike)out.push(x.segment);
 }else out=s.split(/[\s\p{P}\p{S}]+/u);
 return out.map(function(w){return w.toLowerCase()}).filter(function(w){
  return seg(w).length>1&&!/^[\d.,]+$/.test(w)&&!/^[ぁ-ゟ]{1,2}$/.test(w)});
}
function topWords(s,n){
 var m=new Map();tokens(s).forEach(function(w){m.set(w,(m.get(w)||0)+1)});
 return Array.from(m).filter(function(e){return e[1]>1}).sort(function(a,b){return b[1]-a[1]}).slice(0,n||8);
}
// 여러 칸 공백과 3줄 이상 빈 줄을 정리
function tidy(s){
 return s.replace(/\r\n?/g,'\n').replace(/[ \t ]+$/gm,'').replace(/([^\s])[ \t 　]{2,}/g,'$1 ').replace(/\n{3,}/g,'\n\n').replace(/\s+$/,'');
}
function goal(n,target){return {pct:target>0?Math.min(100,n/target*100):0,left:target-n,over:n>target}}
var API={fn:fn,tokens:tokens,topWords:topWords,tidy:tidy,goal:goal};
if(typeof module!=='undefined'){module.exports=API;return}

var JT=window.JT,T=window.T.cc,$=function(i){return document.getElementById(i)};
var ta=$('cc-input'),box=$('cc-stats'),gIn=$('cc-goal'),gBasis=$('cc-basis'),undoV=null;
var cells=T.stats.map(function(p){
 var d=document.createElement('div');d.className='stat';
 var b=document.createElement('b');b.textContent='0';var sp=document.createElement('span');sp.textContent=p[1];
 d.appendChild(b);d.appendChild(sp);box.appendChild(d);return b;
});
T.bases.forEach(function(b){var o=document.createElement('option');o.value=b[0];o.textContent=b[1];gBasis.appendChild(o)});
T.presets.forEach(function(p){
 var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=p[2];
 b.addEventListener('click',function(){gIn.value=p[0];if(p[1])gBasis.value=p[1];saveGoal();renderGoal()});
 $('cc-presets').appendChild(b);
});
gIn.value=JT.store.get('cc-goal','');
var sb=JT.store.get('cc-basis','');if(T.bases.some(function(b){return b[0]===sb}))gBasis.value=sb;
function saveGoal(){JT.store.set('cc-goal',gIn.value);JT.store.set('cc-basis',gBasis.value)}
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function renderGoal(){
 var target=parseInt(gIn.value,10),wrap=$('cc-gwrap');
 Array.from($('cc-presets').children).forEach(function(b,i){var p=T.presets[i];b.setAttribute('aria-pressed',String(p[0]===target&&(!p[1]||p[1]===gBasis.value)))});
 if(!(target>0)){wrap.hidden=true;return}
 wrap.hidden=false;
 var n=fn[gBasis.value](ta.value),g=goal(n,target),txt=$('cc-gtext');
 $('cc-gbar').firstElementChild.style.width=g.pct+'%';
 $('cc-gbar').classList.toggle('over',g.over);txt.classList.toggle('over',g.over);
 txt.textContent=fill(g.over?T.over:T.left,{n:n.toLocaleString(),goal:target.toLocaleString(),r:Math.abs(g.left).toLocaleString()});
}
function renderWords(){
 var list=topWords(ta.value,8),ul=$('cc-words');ul.textContent='';$('cc-wwrap').hidden=!tokens(ta.value).length;
 $('cc-wnone').hidden=!!list.length;ul.hidden=!list.length;
 if(!list.length)return;var max=list[0][1];
 list.forEach(function(w){var li=document.createElement('li'),b=document.createElement('b'),i=document.createElement('i'),s=document.createElement('span');
  b.textContent=w[0];b.title=w[0];i.style.width=(w[1]/max*100)+'%';s.textContent=w[1];li.appendChild(b);var d=document.createElement('div');d.appendChild(i);li.appendChild(d);li.appendChild(s);ul.appendChild(li)});
}
var wTimer;
function render(){
 var s=ta.value;
 T.stats.forEach(function(p,i){JT.countTo(cells[i],fn[p[0]](s))});
 renderGoal();clearTimeout(wTimer);wTimer=setTimeout(renderWords,150);
 JT.store.set('cc-draft',s);
}
function change(v){undoV=ta.value;ta.value=v;$('cc-undo').hidden=false;render();ta.focus()}
ta.value=JT.store.get('cc-draft','');
ta.addEventListener('input',function(){$('cc-undo').hidden=true;undoV=null;render()});
gIn.addEventListener('input',function(){saveGoal();renderGoal()});
gBasis.addEventListener('change',function(){saveGoal();renderGoal()});
$('cc-clear').addEventListener('click',function(){if(ta.value)change('')});
$('cc-tidy').addEventListener('click',function(){var v=tidy(ta.value);if(v===ta.value){JT.toast(T.nothing);return}change(v);JT.toast(T.tidied)});
$('cc-undo').addEventListener('click',function(){if(undoV==null)return;ta.value=undoV;undoV=null;this.hidden=true;render();ta.focus()});
render();renderWords();
})();
