(function(){
var T=window.T.cc,ta=document.getElementById('cc-input'),box=document.getElementById('cc-stats');
var seg=function(s){return Array.from(s)};
var fn={
 chars:function(s){return seg(s).length},
 nospace:function(s){return seg(s.replace(/\s/g,'')).length},
 bytes:function(s){return new TextEncoder().encode(s).length},
 bytes2:function(s){var n=0;for(var ch of s){n+=ch.codePointAt(0)>0x7f?2:1}return n},
 words:function(s){return (s.trim().match(/\S+/g)||[]).length},
 lines:function(s){return s?s.split(/\r\n|\r|\n/).length:0},
 sentences:function(s){return (s.match(/[^.!?。！？\n]+[.!?。！？]*/g)||[]).filter(function(x){return x.trim()}).length},
 ms200:function(s){return Math.ceil(seg(s.replace(/[\r\n]/g,'')).length/200)},
 ms400:function(s){return Math.ceil(seg(s.replace(/[\r\n]/g,'')).length/400)},
 reading:function(s){var w=fn.words(s);return w?Math.max(1,Math.round(w/200)):0}
};
function render(){
 var s=ta.value;box.innerHTML='';
 T.stats.forEach(function(p){
  var d=document.createElement('div');d.className='stat';
  var b=document.createElement('b');b.textContent=fn[p[0]](s).toLocaleString();
  var sp=document.createElement('span');sp.textContent=p[1];
  d.appendChild(b);d.appendChild(sp);box.appendChild(d);
 });
 try{localStorage.setItem('cc-draft',s)}catch(_){}
}
try{ta.value=localStorage.getItem('cc-draft')||''}catch(_){}
ta.addEventListener('input',render);
document.getElementById('cc-clear').addEventListener('click',function(){ta.value='';render();ta.focus()});
render();
})();
