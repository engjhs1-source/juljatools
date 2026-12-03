(function(){
// ---- 숫자 ↔ 말 (한국어 금액 표기 / 日本語 漢数字・大字 / English words) ----
var F={};
// 입력 정리: 전각 숫자, 쉼표, 공백, 통화 기호·단어
function fw(s){return String(s==null?'':s).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})
 .replace(/，/g,',').replace(/．/g,'.').replace(/[－−]/g,'-').replace(/　/g,' ')}
F.MAX_KO=10n**20n-1n;F.MAX_EN=10n**21n-1n;
// 반환: {neg,int(BigInt),dec(문자열)} 또는 {err:'empty'|'invalid'|'int'|'big'}
F.parse=function(s,o){o=o||{};s=fw(s).replace(/[\s,_']/g,'');
 if(!s)return {err:'empty'};
 s=s.replace(/^(금|金)/,'');var neg=false;
 if(s[0]==='-'){neg=true;s=s.slice(1)}
 s=s.replace(/^[¥￥$＄₩￦]/,'');
 if(!neg&&s[0]==='-'){neg=true;s=s.slice(1)}
 s=s.replace(/(원정|원|円也|円|圓也|圓)$/,'');
 var m=/^(\d*)(?:\.(\d*))?$/.exec(s);if(!m||!/\d/.test(s))return {err:'invalid'};
 var n=BigInt(m[1]||'0'),dec=m[2]||'';if(!o.keepZeros)dec=dec.replace(/0+$/,'');
 if(o.intOnly&&(neg||/[1-9]/.test(dec)))return {err:'int'};
 if(o.intOnly)dec='';
 if(n>(o.max||F.MAX_KO))return {err:'big'};
 if(n===0n&&!/[1-9]/.test(dec))neg=false;
 return {neg:neg,int:n,dec:dec}};
function groups(n,b){var g=[],B=BigInt(b);if(n===0n)return [0];while(n>0n){g.push(Number(n%B));n/=B}return g}
F.commas=function(n){return BigInt(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',')};
// 만 단위 묶음: 123만 4,567 / 123万4,567
F.unitGroups=function(n,units,sep){n=BigInt(n);if(n===0n)return '0';var g=groups(n,10000),out=[];
 for(var i=g.length-1;i>=0;i--)if(g[i])out.push(F.commas(g[i])+units[i]);return out.join(sep)};
var KO_BIG=['','만','억','조','경'],JA_BIG=['','万','億','兆','京'];
// 1을 늘 적는 문서식: digits(0-9), small[천,백,십], big
function explicit(n,dig,small,big){n=BigInt(n);if(n===0n)return dig[0];var g=groups(n,10000),s='';
 for(var i=g.length-1;i>=0;i--){var v=g[i];if(!v)continue;var d=[Math.floor(v/1000),Math.floor(v/100)%10,Math.floor(v/10)%10,v%10];
  for(var k=0;k<3;k++)if(d[k])s+=dig[d[k]]+small[k];if(d[3])s+=dig[d[3]];s+=big[i]}return s}
var KD='영일이삼사오육칠팔구'.split('');
F.koDoc=function(n){return explicit(n,KD,['천','백','십'],KO_BIG)};
F.koAmount=function(n,o){o=o||{};var kin=o.kin!==false,suf=o.suffix==null?'원정':o.suffix;return (kin?'금 ':'')+F.koDoc(n)+(suf?' '+suf:'')};
F.koRead=function(n){n=BigInt(n);if(n===0n)return '영';var g=groups(n,10000),out=[];
 for(var i=g.length-1;i>=0;i--){var v=g[i];if(!v)continue;
  if(i===1&&v===1&&i===g.length-1){out.push('만');continue}
  var d=[Math.floor(v/1000),Math.floor(v/100)%10,Math.floor(v/10)%10,v%10],u=['천','백','십'],s='';
  for(var k=0;k<3;k++)if(d[k])s+=(d[k]===1?'':KD[d[k]])+u[k];if(d[3])s+=KD[d[3]];out.push(s+KO_BIG[i])}
 return out.join(' ')};
var GAJI={'一':'壹','二':'貳','三':'參','十':'拾'};
F.koHanja=function(n,gaji){var s=explicit(n,'零一二三四五六七八九'.split(''),['千','百','十'],['','萬','億','兆','京']);
 return gaji?s.replace(/[一二三十]/g,function(c){return GAJI[c]}):s};
F.koMan=function(n){return F.unitGroups(n,KO_BIG,' ')};
// 日本語
var JD='〇一二三四五六七八九'.split('');
F.jaKan=function(n){n=BigInt(n);if(n===0n)return '〇';var g=groups(n,10000),s='';
 for(var i=g.length-1;i>=0;i--){var v=g[i];if(!v)continue;var d=[Math.floor(v/1000),Math.floor(v/100)%10,Math.floor(v/10)%10,v%10];
  if(d[0])s+=(d[0]===1?(v===1000&&i>0?'一':''):JD[d[0]])+'千';
  if(d[1])s+=(d[1]===1?'':JD[d[1]])+'百';if(d[2])s+=(d[2]===1?'':JD[d[2]])+'十';if(d[3])s+=JD[d[3]];s+=JA_BIG[i]}return s};
F.jaDaijiA=function(n,o){o=o||{};var suf=o.suffix==null?'円也':o.suffix;
 return (o.kin===false?'':'金')+explicit(n,'零壱弐参四五六七八九'.split(''),['千','百','拾'],JA_BIG)+suf};
F.jaDaijiB=function(n,o){o=o||{};var suf=o.suffix==null?'圓':o.suffix;
 return (o.kin===false?'':'金')+explicit(n,'零壱弐参四伍六七八九'.split(''),['阡','百','拾'],['','萬','億','兆','京'])+suf};
F.jaMan=function(n){return F.unitGroups(n,JA_BIG,'')};
// 말 → 숫자 (한글 수사, 漢数字, 대자, 숫자+단위 섞어 쓰기)
var RD={'영':0,'공':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'륙':6,'칠':7,'팔':8,'구':9,
 '〇':0,'零':0,'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9,
 '壱':1,'壹':1,'弐':2,'貳':2,'参':3,'參':3,'肆':4,'伍':5,'陸':6,'柒':7,'漆':7,'捌':8,'玖':9};
var RS={'십':10,'백':100,'천':1000,'十':10,'拾':10,'百':100,'佰':100,'陌':100,'千':1000,'阡':1000,'仟':1000};
var RB={'만':4,'억':8,'조':12,'경':16,'万':4,'萬':4,'億':8,'兆':12,'京':16};
F.parseWords=function(s,max){s=fw(s).replace(/[\s,、]/g,'').replace(/금|金|원정|원|円也|円|圓也|圓|也|[¥￥$＄₩￦]/g,'');
 if(!s)return {err:'empty'};
 var toks=[],D=0,i=0;
 while(i<s.length){var c=s[i];
  if(/[\d.]/.test(c)){var m=/^\d*\.?\d*/.exec(s.slice(i))[0];if(!/\d/.test(m))return {err:'invalid'};
   var p=m.split('.');D=Math.max(D,(p[1]||'').length);toks.push({t:'n',i:p[0]||'0',f:p[1]||''});i+=m.length;continue}
  if(c in RD)toks.push({t:'n',i:String(RD[c]),f:''});else if(c in RS)toks.push({t:'s',v:RS[c]});else if(c in RB)toks.push({t:'b',v:RB[c]});else return {err:'invalid'};
  i++}
 if(D>30)return {err:'invalid'};
 var SC=10n**BigInt(D),total=0n,sec=0n,cur=null,lastS=1e9,lastB=1e9,any=false,prev=null;
 for(var k=0;k<toks.length;k++){var x=toks[k];
  if(x.t==='n'){if(cur!==null)return {err:'invalid'};cur=BigInt(x.i)*SC+BigInt((x.f+'0'.repeat(D)).slice(0,D)||'0');any=true}
  else if(x.t==='s'){if(x.v>=lastS)return {err:'invalid'};sec+=(cur===null?SC:cur)*BigInt(x.v);cur=null;lastS=x.v;any=true}
  else{if(x.v>=lastB)return {err:'invalid'};if(cur!==null){sec+=cur;cur=null}
   if(!any){if(prev!==null)return {err:'invalid'};sec=SC}
   total+=sec*10n**BigInt(x.v);sec=0n;lastS=1e9;lastB=x.v;any=false}
  prev=x.t}
 if(cur!==null)sec+=cur;total+=sec;
 if(total%SC!==0n)return {err:'frac'};total/=SC;
 if(total>(max||F.MAX_KO))return {err:'big'};
 return {val:total}};
// English
var ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
var TENS=',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
var SCALE=['','thousand','million','billion','trillion','quadrillion','quintillion','sextillion'];
function w3(v,brit){var h=Math.floor(v/100),r=v%100,out=[];if(h)out.push(ONES[h]+' hundred');
 if(r){if(h&&brit)out.push('and');out.push(r<20?ONES[r]:TENS[Math.floor(r/10)]+(r%10?'-'+ONES[r%10]:''))}return out.join(' ')}
F.enInt=function(n,brit){n=BigInt(n);if(n===0n)return 'zero';var g=groups(n,1000),out=[];
 for(var i=g.length-1;i>=0;i--){var v=g[i];if(!v)continue;
  if(brit&&i===0&&v<100&&g.length>1)out.push('and');out.push(w3(v,brit)+(SCALE[i]?' '+SCALE[i]:''))}return out.join(' ')};
function enP(s){return typeof s==='object'?s:F.parse(s,{max:F.MAX_EN,keepZeros:true})}
F.enWords=function(s,o){o=o||{};var p=enP(s);if(p.err)return '';
 return (p.neg?'minus ':'')+F.enInt(p.int,o.british)+(p.dec?' point '+p.dec.split('').map(function(d){return ONES[+d]}).join(' '):'')};
F.caps=function(s,m){return m==='upper'?s.toUpperCase():m==='sentence'?s.charAt(0).toUpperCase()+s.slice(1):s};
F.cheque=function(s,cur){var p=enP(s);if(p.err||p.neg)return '';var d=(p.dec+'000').slice(0,3),c=+d.slice(0,2),n=p.int;
 if(+d[2]>=5)c++;if(c===100){c=0;n+=1n}
 return F.caps(F.enInt(n),'sentence')+' and '+(c<10?'0':'')+c+'/100'+(cur?' '+cur:'')};
var IRR={one:'first',two:'second',three:'third',five:'fifth',eight:'eighth',nine:'ninth',twelve:'twelfth'};
F.ordinal=function(s,o){o=o||{};var p=enP(s);if(p.err||p.neg||/[1-9]/.test(p.dec))return '';
 return F.enInt(p.int,o.british).replace(/[a-z]+$/,function(w){return IRR[w]||(/y$/.test(w)?w.slice(0,-1)+'ieth':w+'th')})};
F.ordShort=function(s){var p=enP(s);if(p.err||p.neg||/[1-9]/.test(p.dec))return '';var n=p.int,h=Number(n%100n),t=Number(n%10n);
 return F.commas(n)+((h>=11&&h<=13)?'th':t===1?'st':t===2?'nd':t===3?'rd':'th')};
if(typeof module!=='undefined'){module.exports=F;return}
if(!document.body)return;
// ---- 화면 ----
var JT=window.JT,T=window.T.nw,L=document.documentElement.lang,$=function(i){return document.getElementById(i)},inp=$('nw-input'),SK='jt-nw-'+L+'-';
function set(id,t){var el=$(id);if(el)el.textContent=t;var b=$('nw-b-'+id.slice(3));if(b)b.hidden=!t}
function radio(name){var r=document.querySelector('input[name='+name+']:checked');return r?r.value:''}
function msg(id,err){$(id).textContent=err&&err!=='empty'?(T['err_'+err]||T.err_invalid):''}
// 옵션 기억
document.querySelectorAll('#nw input[data-k]').forEach(function(el){var v=JT.store.get(SK+el.getAttribute('data-k'),null);
 if(v!=null){if(el.type==='checkbox')el.checked=v==='1';else if(el.type==='radio')el.checked=el.value===v;else el.value=v}
 el.addEventListener(el.type==='text'?'input':'change',function(){JT.store.set(SK+el.getAttribute('data-k'),el.type==='checkbox'?(el.checked?'1':'0'):el.value);run()})});
function run(){var v=inp.value,o=$('nw-outs');
 if(L==='en'){var p=F.parse(v,{max:F.MAX_EN,keepZeros:true});msg('nw-msg',p.err);o.hidden=!!p.err;if(p.err)return;
  var br=$('nw-brit').checked,cm=radio('nw-case');
  set('nw-words',F.caps(F.enWords(p,{british:br}),cm));
  var c=F.cheque(p,$('nw-cur').value.trim());set('nw-cheque',cm==='upper'?c.toUpperCase():c);
  set('nw-ord',F.caps(F.ordinal(p,{british:br}),cm));set('nw-ords',F.ordShort(p));
  $('nw-note').textContent=p.neg?T.note_neg:/[1-9]/.test(p.dec)?T.note_dec:'';return}
 var q=F.parse(v,{intOnly:true});msg('nw-msg',q.err);o.hidden=!!q.err;
 if(!q.err){var n=q.int;
  if(L==='ko'){set('nw-doc',F.koAmount(n,{kin:$('nw-kin').checked,suffix:radio('nw-suf')}));set('nw-read',F.koRead(n));
   set('nw-hanja',F.koHanja(n,$('nw-gaji').checked));set('nw-comma',F.commas(n));set('nw-man',F.koMan(n))}
  else{var kin=$('nw-kin').checked;set('nw-kan',F.jaKan(n));set('nw-da',F.jaDaijiA(n,{kin:kin,suffix:radio('nw-sufa')}));
   set('nw-db',F.jaDaijiB(n,{kin:kin,suffix:radio('nw-sufb')}));set('nw-comma',F.commas(n));set('nw-man',F.jaMan(n))}}
 rev()}
function rev(){var r=F.parseWords($('nw-rin').value);msg('nw-rmsg',r.err);$('nw-routs').hidden=!!r.err;if(r.err)return;
 set('nw-rc',F.commas(r.val));
 set('nw-rw',L==='ko'?F.koAmount(r.val,{kin:$('nw-kin').checked,suffix:radio('nw-suf')}):F.jaKan(r.val))}
function chips(box,list,target){list.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=x;
 b.addEventListener('click',function(){target.value=x;run();target.focus()});$(box).appendChild(b)})}
chips('nw-ex',T.examples,inp);
inp.addEventListener('input',run);
if($('nw-rin')){chips('nw-rex',T.rexamples,$('nw-rin'));$('nw-rin').addEventListener('input',run)}
document.querySelectorAll('#nw input[type=radio],#nw input[type=checkbox]').forEach(function(el){if(!el.hasAttribute('data-k'))el.addEventListener('change',run)});
run();
})();
