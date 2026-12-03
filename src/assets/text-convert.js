(function(){
// ---- 한영타 변환 ----
var KEY={q:'ㅂ',w:'ㅈ',e:'ㄷ',r:'ㄱ',t:'ㅅ',y:'ㅛ',u:'ㅕ',i:'ㅑ',o:'ㅐ',p:'ㅔ',a:'ㅁ',s:'ㄴ',d:'ㅇ',f:'ㄹ',g:'ㅎ',h:'ㅗ',j:'ㅓ',k:'ㅏ',l:'ㅣ',z:'ㅋ',x:'ㅌ',c:'ㅊ',v:'ㅍ',b:'ㅠ',n:'ㅜ',m:'ㅡ',Q:'ㅃ',W:'ㅉ',E:'ㄸ',R:'ㄲ',T:'ㅆ',O:'ㅒ',P:'ㅖ'};
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
var JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
var VV={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'};
var CC={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
var REV={},SPLIT={},k;
for(k in KEY)REV[KEY[k]]=k;
for(k in VV)SPLIT[VV[k]]=k;
for(k in CC)SPLIT[CC[k]]=k;
function isV(c){return !!c&&c.length===1&&JUNG.indexOf(c)>=0}
function isC(c){return !!c&&c.length===1&&CHO.indexOf(c)>=0}
function compose(a){var o='',i=0;
 while(i<a.length){var c=a[i];
  if(isC(c)&&isV(a[i+1])){var cho=CHO.indexOf(c),v=a[i+1];i+=2;
   if(VV[v+a[i]]){v=VV[v+a[i]];i++}
   var jong=0,j=a[i];
   if(j&&j.length===1&&JONG.indexOf(j)>0&&!isV(a[i+1])){
    if(CC[j+a[i+1]]&&!isV(a[i+2])){jong=JONG.indexOf(CC[j+a[i+1]]);i+=2}else{jong=JONG.indexOf(j);i++}}
   o+=String.fromCharCode(0xAC00+(cho*21+JUNG.indexOf(v))*28+jong);
  }else if(isV(c)&&VV[c+a[i+1]]){o+=VV[c+a[i+1]];i+=2}
  else{o+=c;i++}}
 return o}
function en2ko(s){return compose(Array.from(s).map(function(ch){return KEY[ch]||KEY[ch.toLowerCase()]||ch}))}
function jamoKeys(j){if(!j)return '';if(REV[j])return REV[j];if(SPLIT[j])return Array.from(SPLIT[j]).map(function(x){return REV[x]}).join('');return j}
function ko2en(s){var o='';for(var ch of s){var code=ch.charCodeAt(0);
  if(code>=0xAC00&&code<=0xD7A3){var n=code-0xAC00;o+=jamoKeys(CHO[Math.floor(n/588)])+jamoKeys(JUNG[Math.floor(n%588/28)])+jamoKeys(JONG[n%28])}
  else o+=jamoKeys(ch)}
 return o}
// ---- 全角・半角 ----
var Z2H_KANA={};(function(){for(var c=0xFF61;c<=0xFF9F;c++){var h=String.fromCharCode(c);Z2H_KANA[h.normalize('NFKC')]=h}})();
function z2h(s){return s.replace(/[！-～]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/　/g,' ')}
function h2z(s){return s.replace(/[!-~]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0xFEE0)}).replace(/ /g,'　')}
function hk2zk(s){return s.replace(/[｡-ﾟ]+/g,function(m){return m.normalize('NFKC')})}
function zk2hk(s){return s.replace(/[ァ-ー、。「」]/g,function(c){
  if(Z2H_KANA[c])return Z2H_KANA[c];var d=c.normalize('NFD'),b=Z2H_KANA[d[0]];if(!b||d.length<2)return c;
  return b+(d[1]==='゙'?'ﾞ':d[1]==='゚'?'ﾟ':'')})}
function hira2kata(s){return s.replace(/[ぁ-ゖ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)+0x60)})}
function kata2hira(s){return s.replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x60)})}
// ---- English case ----
function words(l){return l.replace(/([a-z0-9])([A-Z])/g,'$1 $2').match(/[A-Za-z0-9]+/g)||[]}
function perLine(s,f){return s.split('\n').map(f).join('\n')}
// ---- 한글 도구 ----
function detect(s){var lat=(s.match(/[A-Za-z]/g)||[]).length,ko=(s.match(/[\uAC00-\uD7A3\u3131-\u318E]/g)||[]).length;
 if(!lat&&!ko)return null;return lat>ko?'en2ko':'ko2en'}
function auto(s){var d=detect(s);return d?F[d](s):s}
function cho(s){return s.replace(/[\uAC00-\uD7A3]/g,function(c){return CHO[Math.floor((c.charCodeAt(0)-0xAC00)/588)]})}
function jamo(s){return s.replace(/[\uAC00-\uD7A3]/g,function(c){var n=c.charCodeAt(0)-0xAC00;return CHO[Math.floor(n/588)]+JUNG[Math.floor(n%588/28)]+JONG[n%28]})}
function graphemes(s){if(typeof Intl!=='undefined'&&Intl.Segmenter)return Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s),function(x){return x.segment});return Array.from(s)}
function reverse(s){return graphemes(s).reverse().join('')}
// ---- English extras ----
function alt(s){var i=0;return s.replace(/[A-Za-z]/g,function(c){return i++%2?c.toUpperCase():c.toLowerCase()})}
function spaces(s){return s.replace(/\r\n?/g,'\n').split('\n').map(function(l){return l.replace(/[ \t\u00a0]+/g,' ').trim()}).join('\n').replace(/\n{3,}/g,'\n\n').trim()}
function slug(s){return perLine(s,function(l){return l.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')})}
// ---- まとめて整える: 英数字・記号・スペースは半角、カタカナは全角 ----
function jaTidy(s){return hk2zk(z2h(s))}
var F={detect:detect,auto:auto,cho:cho,jamo:jamo,reverse:reverse,alt:alt,spaces:spaces,slug:slug,jaTidy:jaTidy,en2ko:en2ko,ko2en:ko2en,z2h:z2h,h2z:h2z,hk2zk:hk2zk,zk2hk:zk2hk,hira2kata:hira2kata,kata2hira:kata2hira,
 upper:function(s){return s.toUpperCase()},lower:function(s){return s.toLowerCase()},
 title:function(s){return s.toLowerCase().replace(/(^|[\s\-("“])([a-z])/g,function(m,a,b){return a+b.toUpperCase()})},
 sentence:function(s){return s.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)([a-z])/g,function(m,a,b){return a+b.toUpperCase()})},
 camel:function(s){return perLine(s,function(l){return words(l).map(function(w,i){w=w.toLowerCase();return i?w[0].toUpperCase()+w.slice(1):w}).join('')})},
 snake:function(s){return perLine(s,function(l){return words(l).join('_').toLowerCase()})},
 kebab:function(s){return perLine(s,function(l){return words(l).join('-').toLowerCase()})}};
if(typeof module!=='undefined'){module.exports=F;return}
var JT=window.JT,T=window.T.tc,$=function(i){return document.getElementById(i)},inp=$('tc-input'),out=$('tc-output'),bar=$('tc-modes'),mode=T.modes[0][0];
function run(){var v=inp.value;out.value=F[mode](v);
 var d=mode==='auto'?detect(v):null;$('tc-detect').textContent=d?T.detected[d]:'';
 $('tc-count').textContent=T.count.replace('{n}',Array.from(out.value).length.toLocaleString())}
T.modes.forEach(function(m){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=m[1];b.setAttribute('aria-pressed',m[0]===mode);
 b.addEventListener('click',function(){mode=m[0];Array.from(bar.children).forEach(function(x){x.setAttribute('aria-pressed',x===b)});run()});bar.appendChild(b)});
inp.addEventListener('input',run);
$('tc-swap').addEventListener('click',function(){if(!out.value)return;inp.value=out.value;run();inp.focus()});
$('tc-example').addEventListener('click',function(){inp.value=(T.examples&&T.examples[mode])||T.example;run();inp.focus()});
run();
})();
