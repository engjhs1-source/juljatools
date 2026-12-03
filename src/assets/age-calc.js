(function(){
// ---- 나이 계산 (만 나이 / 満年齢・和暦 / exact age) ----
// 날짜는 {y,m,d} (m: 1..12). 날짜 계산은 모두 UTC 자정 기준이라 서머타임 영향이 없다.
var F={};
var DAY=864e5;
function leap(y){return (y%4===0&&y%100!==0)||y%400===0}
F.daysInMonth=function(y,m){return [31,leap(y)?29:28,31,30,31,30,31,31,30,31,30,31][m-1]};
function isInt(n){return typeof n==='number'&&isFinite(n)&&Math.floor(n)===n}
F.valid=function(y,m,d){return isInt(y)&&isInt(m)&&isInt(d)&&y>=1873&&y<=2100&&m>=1&&m<=12&&d>=1&&d<=F.daysInMonth(y,m)};
function ms(a){var t=new Date(0);t.setUTCFullYear(a.y,a.m-1,a.d);return t.getTime()}
function fromMs(v){var t=new Date(v);return {y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate()}}
F.cmp=function(a,b){return (a.y-b.y)||(a.m-b.m)||(a.d-b.d)};
F.daysBetween=function(a,b){return Math.round((ms(b)-ms(a))/DAY)};
F.addDays=function(a,n){return fromMs(ms(a)+n*DAY)};
F.weekday=function(a){return new Date(ms(a)).getUTCDay()};
// 입력 글자 → 날짜
F.parseDate=function(s){
 s=String(s==null?'':s).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})
  .replace(/[／]/g,'/').replace(/[－−‐]/g,'-').replace(/[．。]/g,'.').replace(/　/g,' ').trim();
 var m=/^(\d{4})(\d{2})(\d{2})$/.exec(s)||/^(\d{4})\s*[-./]\s*(\d{1,2})\s*[-./]\s*(\d{1,2})\s*\.?$/.exec(s)
  ||/^(\d{4})\s*[년年]\s*(\d{1,2})\s*[월月]\s*(\d{1,2})\s*[일日]?$/.exec(s);
 if(!m)return null;var y=+m[1],mo=+m[2],d=+m[3];
 return F.valid(y,mo,d)?{y:y,m:mo,d:d}:null};
// 만 나이: 생일(월,일)이 지나야 한 살 더한다
F.fullAge=function(b,t){if(F.cmp(t,b)<0)return null;
 return t.y-b.y-((t.m<b.m||(t.m===b.m&&t.d<b.d))?1:0)};
// b에 k달을 더한다. 없는 날은 그 달 마지막 날로 (1/31 + 1달 = 2/28)
function addMonths(b,k){var n=b.y*12+(b.m-1)+k,y=Math.floor(n/12),m=n-y*12+1;return {y:y,m:m,d:Math.min(b.d,F.daysInMonth(y,m))}}
// 년·개월·일 (dateutil.relativedelta 와 같은 방식, 늘 처음 b에서 더한다)
F.ymd=function(b,t){if(F.cmp(t,b)<0)return null;
 var k=(t.y-b.y)*12+(t.m-b.m);if(F.cmp(addMonths(b,k),t)>0)k--;
 return {y:Math.floor(k/12),m:k%12,d:F.daysBetween(addMonths(b,k),t)}};
F.koreanAge=function(b,t){return t.y-b.y+1};
F.yearAge=function(b,t){return t.y-b.y};
// 그해의 생일 (2/29 생은 평년에 3/1)
function bdayIn(b,y){return (b.m===2&&b.d===29&&!leap(y))?{y:y,m:3,d:1}:{y:y,m:b.m,d:b.d}}
F.nextBirthday=function(b,t){if(F.cmp(t,b)<0)return null;
 var c=bdayIn(b,t.y);if(F.cmp(c,t)<0)c=bdayIn(b,t.y+1);
 return {date:c,days:F.daysBetween(t,c),turns:c.y-b.y}};
F.animal=function(y){return ((y-4)%12+12)%12};
F.kanshi=function(y){return {stem:((y-4)%10+10)%10,branch:F.animal(y)}};
// 별자리 시작일 (0 = 양자리)
var SIGN=[[3,21],[4,20],[5,21],[6,22],[7,23],[8,23],[9,23],[10,24],[11,23],[12,22],[1,20],[2,19]];
F.starSign=function(m,d){var v=m*100+d,best=9,bv=-1;
 for(var i=0;i<12;i++){var s=SIGN[i][0]*100+SIGN[i][1];if(s<=v&&s>bv){bv=s;best=i}}return best};
// 和暦: 새것부터. base = 그 연호 1년의 서기 연도 - 1
var ERAS=[{key:'R',s:{y:2019,m:5,d:1},base:2018},{key:'H',s:{y:1989,m:1,d:8},base:1988},{key:'S',s:{y:1926,m:12,d:25},base:1925},
 {key:'T',s:{y:1912,m:7,d:30},base:1911},{key:'M',s:{y:1868,m:1,d:1},base:1867}];
F.ERAS=ERAS;
F.toWareki=function(a){if(F.cmp(a,{y:1873,m:1,d:1})<0)return null;
 for(var i=0;i<ERAS.length;i++)if(F.cmp(a,ERAS[i].s)>=0)return {key:ERAS[i].key,year:a.y-ERAS[i].base};return null};
// 연호 연도의 서기 범위 [첫해, 마지막 해]
F.eraRange=function(key){for(var i=0;i<ERAS.length;i++)if(ERAS[i].key===key)return [ERAS[i].s.y,i?ERAS[i-1].s.y:2100];return null};
F.fromWareki=function(key,year,m,d){var r=F.eraRange(key);if(!r||!isInt(year)||year<1)return null;
 var y=r[0]+year-1;
 if(m==null&&d==null)return y<=r[1]?{y:y}:null;
 if(!F.valid(y,m,d))return null;var w=F.toWareki({y:y,m:m,d:d});
 return (w&&w.key===key&&w.year===year)?{y:y,m:m,d:d}:null};
// 일본 입학·졸업 (4월 2일 ~ 이듬해 4월 1일생이 한 학년)
F.jaSchool=function(b){var e=(b.m>4||(b.m===4&&b.d>=2))?b.y+7:b.y+6;
 return [['es_in',0,4],['es_out',6,3],['jh_in',6,4],['jh_out',9,3],['hs_in',9,4],['hs_out',12,3],['un_in',12,4],['un_out',16,3]]
  .map(function(x){return {key:x[0],y:e+x[1],m:x[2]}})};
F.MILES=[1000,5000,10000,15000,20000,25000,30000];
F.milestones=function(b,t){return F.MILES.map(function(n){var d=F.addDays(b,n);return {n:n,date:d,days:F.daysBetween(t,d)}})};
if(typeof module!=='undefined'){module.exports=F;return}
if(!document.body)return;
// ---- 화면 ----
var JT=window.JT,T=window.T.ag,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var yI=$('ag-y'),mS=$('ag-m'),dS=$('ag-d'),ref=$('ag-ref'),out=$('ag-out'),empty=$('ag-empty'),lastParty='';
function fmtN(n){return n.toLocaleString(L==='ko'?'ko-KR':L==='ja'?'ja-JP':'en-US')}
function fill(s,o){return s.replace(/\{(\w+)\}/g,function(_,k){return o[k]==null?'':o[k]})}
function pl(n,one,many){return fmtN(n)+' '+(n===1?one:many)}
function eraYear(w){return T.eras[w.key]+(w.year===1?'元':w.year)+'年'}
function fmtDate(a,noWd){var wd=F.weekday(a);
 if(L==='en')return (noWd?'':T.wds[wd].slice(0,3)+', ')+T.months[a.m-1]+' '+a.d+', '+a.y;
 if(L==='ja')return a.y+'年'+a.m+'月'+a.d+'日'+(noWd?'':'('+T.wds[wd]+')');
 return a.y+'년 '+a.m+'월 '+a.d+'일'+(noWd?'':' ('+T.wds[wd]+')')}
function days(n){return L==='en'?pl(n,'day','days'):fmtN(n)+T.day}
function ymdText(r){if(L==='en')return [pl(r.y,'year','years'),pl(r.m,'month','months'),pl(r.d,'day','days')].join(', ');
 return fill(T.ymd,{y:r.y,m:r.m,d:r.d})}
function set(id,t){var el=$(id);if(el)el.textContent=t}
function todayStr(){var n=new Date(),p=function(x){return (x<10?'0':'')+x};return n.getFullYear()+'-'+p(n.getMonth()+1)+'-'+p(n.getDate())}
// 선택 목록 채우기
function opts(sel,n,lab){var o=document.createElement('option');o.value='';o.textContent=lab;sel.appendChild(o);
 for(var i=1;i<=n;i++){o=document.createElement('option');o.value=i;o.textContent=L==='en'&&sel===mS?T.months[i-1]:i;sel.appendChild(o)}}
opts(mS,12,'-');opts(dS,31,'-');
ref.value=todayStr();
// 큰 숫자: 틀 문구의 {n} 자리에 숫자 칸 (영어 1 year old 는 틀이 달라 다시 만든다)
var fullTpl='',fullN;
function fullT(n){return n===1&&T.full_one?T.full_one:T.full}
function setFull(n){var tp=fullT(n),el=$('ag-full');
 if(tp!==fullTpl){var p=tp.split('{n}'),old=fullN;el.textContent='';el.appendChild(document.createTextNode(p[0]));
  fullN=document.createElement('span');fullN.className='ag-n';if(old)fullN.setAttribute('data-v',old.getAttribute('data-v')||0);
  el.appendChild(fullN);el.appendChild(document.createTextNode(p[1]||''));fullTpl=tp}
 if(JT)JT.countTo(fullN,n);else fullN.textContent=n;
 el.setAttribute('data-txt',fill(tp,{n:n}))}
function show(on,err){$('ag-msg').textContent=err?T['err_'+err]:'';out.hidden=!on;empty.hidden=on||!!err}
function birth(){var ys=yI.value.trim().replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)});
 if(!ys&&!mS.value&&!dS.value)return {err:''};
 if(ys&&!/^\d+$/.test(ys))return {err:'invalid'};
 if(ys.length>8)return {err:'invalid'};
 if(ys.length===8)return {err:'date'};
 if(ys.length>4)return {err:''};
 var y=+ys,m=+mS.value,d=+dS.value;
 if(ys.length===4&&(y<1873||y>2100))return {err:'range'};
 if(ys.length<4||!m||!d)return {err:''};
 if(!F.valid(y,m,d))return {err:'date'};
 return {b:{y:y,m:m,d:d}}}
function run(){var r=birth(),t=F.parseDate(ref.value);
 if(r.err!=null&&!r.b){show(false,r.err);return}
 if(!t){show(false,'ref');return}
 var b=r.b;if(F.cmp(t,b)<0){show(false,'future');return}
 show(true);
 var age=F.fullAge(b,t);setFull(age);
 set('ag-ymd',ymdText(F.ymd(b,t)));
 set('ag-days',days(F.daysBetween(b,t)));
 set('ag-born',fmtDate(b));
 set('ag-wd',L==='en'?T.wds[F.weekday(b)]:T.wds[F.weekday(b)]+T.wdx);
 var nb=F.nextBirthday(b,t),key=b.y+'-'+b.m+'-'+b.d+'|'+ref.value;
 if(nb.days===0&&nb.turns>0){set('ag-next',fill(T.happy,{n:nb.turns}));$('ag-next').classList.add('ag-hb');
  if(key!==lastParty){lastParty=key;if(JT)JT.confetti($('ag-next'))}}
 else{$('ag-next').classList.remove('ag-hb');lastParty='';
  set('ag-next',nb.days===0?T.born:fill(T.next,{date:fmtDate(nb.date),days:days(nb.days),n:nb.turns}))}
 var an=F.animal(b.y),ks=F.kanshi(b.y);
 set('ag-animal',fill(T.animal,{a:T.animals[an]}));
 if($('ag-kanshi'))set('ag-kanshi',fill(T.kanshi,{s:T.stems[ks.stem],b:T.branches[ks.branch],hs:T.hstems[ks.stem],hb:T.hbranches[ks.branch]}));
 set('ag-star',T.signs[F.starSign(b.m,b.d)]);
 if($('ag-kor'))set('ag-kor',fill(T.age,{n:F.koreanAge(b,t)}));
 if($('ag-yr'))set('ag-yr',fill(T.age,{n:F.yearAge(b,t)}));
 if($('ag-kazoe'))set('ag-kazoe',fill(T.age,{n:F.koreanAge(b,t)}));
 if($('ag-wareki')){var w=F.toWareki(b);set('ag-wareki',eraYear(w)+b.m+'月'+b.d+'日')}
 if($('ag-school'))school(b);
 miles(b,t);summary()}
function school(b){var tb=$('ag-school').tBodies[0],lines=[];tb.textContent='';
 F.jaSchool(b).forEach(function(x){var w=F.toWareki({y:x.y,m:x.m,d:1}),tr=document.createElement('tr'),
  c=[x.y+'年('+eraYear(w)+')'+x.m+'月',T.school[x.key]];
  c.forEach(function(s){var td=document.createElement('td');td.textContent=s;tr.appendChild(td)});tb.appendChild(tr);lines.push(c.join(' '))});
 $('ag-school-text').value=lines.join('\n')}
function miles(b,t){var ul=$('ag-miles');ul.textContent='';
 F.milestones(b,t).forEach(function(x){var li=document.createElement('li'),n=document.createElement('b'),d=document.createElement('span'),s=document.createElement('em');
  n.textContent=fill(T.mile,{n:fmtN(x.n)});d.textContent=fmtDate(x.date);
  s.textContent=x.days===0?T.today:x.days>0?fill(T.in,{d:days(x.days)}):fill(T.ago,{d:days(-x.days)});
  if(x.days===0)li.className='now';else if(x.days<0)li.className='past';
  li.appendChild(n);li.appendChild(d);li.appendChild(s);ul.appendChild(li)})}
function summary(){var lines=[];
 document.querySelectorAll('#ag-out [data-l]').forEach(function(el){if(el.closest('[hidden]'))return;var v=(el.getAttribute('data-txt')||el.textContent).trim();if(v)lines.push(el.getAttribute('data-l')+': '+v)});
 var t=F.parseDate(ref.value);if(t)lines.push(T.refl+': '+fmtDate(t));
 $('ag-sum').value=lines.join('\n')}
// 생년 칸: 19900517, 1990-05-17 같은 글을 넣으면 세 칸을 채운다
function tryFull(s){var p=F.parseDate(s);if(!p)return false;yI.value=p.y;mS.value=p.m;dS.value=p.d;return true}
yI.addEventListener('input',function(){if(/\D/.test(yI.value)||yI.value.length>=8)tryFull(yI.value);run()});
yI.addEventListener('paste',function(e){var s=(e.clipboardData||window.clipboardData);s=s&&s.getData('text');if(s&&tryFull(s)){e.preventDefault();run()}});
[mS,dS].forEach(function(el){el.addEventListener('change',run)});
ref.addEventListener('input',run);ref.addEventListener('change',run);
$('ag-today').addEventListener('click',function(){ref.value=todayStr();run()});
T.examples.forEach(function(x){var p=F.parseDate(x),b=document.createElement('button');if(!p)return;b.type='button';b.className='chip';b.textContent=fmtDate(p,true);
 b.addEventListener('click',function(){tryFull(x);run();yI.focus()});$('ag-ex').appendChild(b)});
// 和暦 ↔ 西暦 변환 (일본어)
if($('ag-era')){
 var eraOut=function(){var k=$('ag-era').value,v=$('ag-eyear').value.trim().replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}),o=$('ag-e2w');
  o.classList.remove('ag-err');if(v==='')v=null;
  if(v==='元')v='1';
  if(v==null){o.textContent='';return}
  var r=/^\d+$/.test(v)?F.fromWareki(k,+v):null,rg=F.eraRange(k);
  if(r){o.textContent='西暦'+r.y+'年';return}
  o.classList.add('ag-err');var last=k==='R'?null:rg[1]-rg[0]+1;
  o.textContent=fill(last?T.e_range:T.e_range_r,{e:T.eras[k],n:last,a:rg[0],b:rg[1]})};
 var wOut=function(){var v=$('ag-wyear').value.trim().replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}),o=$('ag-w2e'),y=+v,res=[];
  o.classList.remove('ag-err');if(v===''){o.textContent='';return}
  if(/^\d+$/.test(v)&&y>=1868&&y<=2100)for(var i=ERAS.length-1;i>=0;i--){var k=ERAS[i].key,n=y-ERAS[i].base;if(F.fromWareki(k,n))res.push(eraYear({key:k,year:n}))}
  if(!res.length){o.classList.add('ag-err');o.textContent=T.w_range;return}
  o.textContent=res.join(' / ')};
 $('ag-era').addEventListener('change',eraOut);$('ag-eyear').addEventListener('input',eraOut);$('ag-wyear').addEventListener('input',wOut);
}
run();
})();
