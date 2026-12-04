// 공통 도우미: window.JT (confetti, sound, countTo, toast, store, download)
(function(){
var JT=window.JT={};
JT.reduce=function(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)};
JT.store={
 get:function(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(_){return d}},
 set:function(k,v){try{localStorage.setItem(k,v)}catch(_){}}
};

// 최근에 쓴 도구: 도구 페이지를 열면 이 브라우저에만 기록하고, 첫 화면 맨 위에 최근 순으로 보여 준다
JT.recent={
 KEY:'jt-recent',MAX:8,SHOW:4,
 read:function(){try{var o=JSON.parse(JT.store.get(this.KEY,'{}'));return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(_){return {}}},
 // 최근 순 slug 배열
 list:function(o){o=o||this.read();return Object.keys(o).filter(function(k){return typeof o[k]==='number'&&isFinite(o[k])}).sort(function(a,b){return o[b]-o[a]||(a<b?-1:1)})},
 // o 에 slug 를 시각 t 로 넣은 새 객체(가장 최근 MAX 개만 남김)
 add:function(o,slug,t){var n={},k;for(k in o)if(Object.prototype.hasOwnProperty.call(o,k))n[k]=o[k];n[slug]=t;var keep=this.list(n).slice(0,this.MAX),r={};keep.forEach(function(x){r[x]=n[x]});return r},
 // 주소 /ko/<slug>/ 에서 slug 를 뽑는다(첫 화면, 개인정보 페이지는 null)
 slugOf:function(path){var m=/^\/(?:ko|en|ja)\/([a-z0-9-]+)\/(?:index\.html)?$/.exec(path||'');return m&&m[1]!=='privacy'?m[1]:null},
 mark:function(slug){JT.store.set(this.KEY,JSON.stringify(this.add(this.read(),slug,Date.now())))}
};
if(typeof document!=='undefined'&&document.body){(function(){
 var slug=JT.recent.slugOf(location.pathname);if(slug){JT.recent.mark(slug);return}
 var box=document.getElementById('jt-recent');if(!box)return;
 var ul=box.querySelector('ul'),n=0;
 JT.recent.list().forEach(function(s){if(n>=JT.recent.SHOW)return;
  var li=document.querySelector('main ul.tools li[data-slug="'+s+'"]');if(!li||li.parentNode===ul)return;
  ul.appendChild(li.cloneNode(true));n++});
 if(n){box.hidden=false;var h=document.getElementById('jt-all-h');if(h)h.hidden=false}
})()}

// 숫자 바뀜 애니메이션
JT.countTo=function(el,value){
 var to=+value||0,from=+(el.getAttribute('data-v')||0);el.setAttribute('data-v',to);
 if(el._raf)cancelAnimationFrame(el._raf);
 if(JT.reduce()||from===to){el.textContent=to.toLocaleString();return}
 var t0=performance.now();
 (function f(now){var k=Math.min(1,(now-t0)/250),e=1-Math.pow(1-k,3);
  el.textContent=Math.round(from+(to-from)*e).toLocaleString();el._raf=k<1?requestAnimationFrame(f):0})(t0);
};

// 화면 아래 짧은 알림
var toastEl,toastTimer;
JT.toast=function(text){
 if(!toastEl){toastEl=document.createElement('div');toastEl.className='toast';toastEl.setAttribute('role','status');document.body.appendChild(toastEl)}
 toastEl.textContent=text;toastEl.classList.add('on');clearTimeout(toastTimer);
 toastTimer=setTimeout(function(){toastEl.classList.remove('on')},1600);
};

// 캔버스를 PNG로 내려받기
JT.download=function(canvas,name){
 canvas.toBlob(function(b){if(!b)return;var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;
  document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);
  if(window.T&&window.T.saved)JT.toast(window.T.saved)},'image/png');
};

// 색종이: origin = 요소 또는 {x,y} (화면 좌표)
var BRIGHT=['#ffd21f','#14213d','#ffd21f','#e4572e','#1e88e5','#2e9e5b','#d81b60','#00bcd4'];
JT.confetti=function(origin){
 if(JT.reduce())return;
 var ox=innerWidth/2,oy=innerHeight/3;
 if(origin&&origin.getBoundingClientRect){var r=origin.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2}
 else if(origin&&'x' in origin){ox=origin.x;oy=origin.y}
 var cv=document.createElement('canvas'),dpr=window.devicePixelRatio||1,W=innerWidth,H=innerHeight;
 cv.className='confetti';cv.width=W*dpr;cv.height=H*dpr;document.body.appendChild(cv);
 var x=cv.getContext('2d');x.scale(dpr,dpr);
 var P=[],n=100;
 for(var i=0;i<n;i++){var a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.1,v=5+Math.random()*7;
  P.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.3,vr:(Math.random()-.5)*.4,w:5+Math.random()*5,h:3+Math.random()*4,c:BRIGHT[i%BRIGHT.length]})}
 var t0=performance.now();
 (function f(now){var k=(now-t0)/1200;x.clearRect(0,0,W,H);
  if(k>=1){cv.remove();return}
  x.globalAlpha=k>.7?(1-k)/.3:1;
  P.forEach(function(p){p.vy+=.28;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
   x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
  requestAnimationFrame(f)})(t0);
};

// 효과음: WebAudio 합성, 첫 사용자 동작 때 만든다
var ac=null,on=JT.store.get('jt-sound','1')!=='0';
function ensure(){if(ac||!on)return ac;var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{ac=new A()}catch(_){ac=null}return ac}
['pointerdown','keydown'].forEach(function(ev){document.addEventListener(ev,function(){var c=ensure();if(c&&c.state==='suspended')c.resume()},{capture:true})});
function tone(freq,dur,type,delay,vol,to){
 if(!on||!ac||ac.state!=='running')return;
 var t=ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();
 o.type=type||'sine';o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.06,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
 o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.02);
}
var lastTick=0;
JT.sound={
 tick:function(){var n=performance.now();if(n-lastTick<45)return;lastTick=n;tone(1320,.035,'triangle',0,.035)},
 pop:function(){tone(420,.09,'sine',0,.08,900)},
 win:function(){[523.25,659.25,783.99,1046.5].forEach(function(f,i){tone(f,.18,'triangle',i*.09,.06)})},
 get on(){return on}
};
function paint(){document.querySelectorAll('.jt-sound').forEach(function(b){b.setAttribute('aria-pressed',on?'true':'false')})}
document.addEventListener('click',function(e){var b=e.target.closest('.jt-sound');if(!b)return;
 on=!on;JT.store.set('jt-sound',on?'1':'0');paint();if(on){ensure();JT.sound.pop()}});
paint();

// 복사 버튼: data-copy="대상 요소 id"
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-copy]');if(!b)return;
 var el=document.getElementById(b.getAttribute('data-copy'));if(!el)return;
 var text=('value' in el&&el.tagName!=='UL'&&el.tagName!=='OL')?el.value:el.innerText;
 var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}
});
})();
