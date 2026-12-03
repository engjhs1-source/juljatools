(function(){
// ---- 한글 → 로마자(국어의 로마자 표기법) / 가타카나 ----
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
var JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
var SPLIT={'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
var REDUCE={'ㄳ':'ㄱ','ㄵ':'ㄴ','ㄶ':'ㄴ','ㄺ':'ㄱ','ㄻ':'ㅁ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㄿ':'ㅂ','ㅀ':'ㄹ','ㅄ':'ㅂ'};
var ASP={'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅈ':'ㅊ'},NAS={'ㄱ':'ㅇ','ㄷ':'ㄴ','ㅂ':'ㅁ'},REP={k:'ㄱ',t:'ㄷ',p:'ㅂ'};
function cls(f){f=REDUCE[f]||f;if(!f)return '';if('ㄱㄲㅋ'.indexOf(f)>=0)return 'k';if('ㄷㅅㅆㅈㅊㅌㅎ'.indexOf(f)>=0)return 't';if('ㅂㅍ'.indexOf(f)>=0)return 'p';
 return {'ㄴ':'n','ㄹ':'l','ㅁ':'m','ㅇ':'ng'}[f]}
function neutral(f){var c=cls(f);return REP[c]||REDUCE[f]||f}
function isSyl(ch){var n=ch.charCodeAt(0);return n>=0xAC00&&n<=0xD7A3}
function decompose(w){return Array.from(w).map(function(ch){var n=ch.charCodeAt(0)-0xAC00;return {c:CHO[Math.floor(n/588)],v:JUNG[Math.floor(n%588/28)],f:JONG[n%28]}})}
// 발음 규칙 적용 (name=true 이면 음절 사이 변화 없음)
function pron(w,name){var s=typeof w==='string'?decompose(w):w.map(function(x){return {c:x.c,v:x.v,f:x.f}});
 for(var i=0;i<s.length-1&&!name;i++){var a=s[i],b=s[i+1],f=a.f,n=b.c,vI=b.v==='ㅣ';
  if(!f)continue;
  if(n==='ㅇ'){if(f==='ㅇ')continue;
   if(f==='ㅎ'){a.f='';continue}
   if(SPLIT[f]){var x=SPLIT[f][0],y=SPLIT[f][1];if(y==='ㅎ'){a.f='';b.c=x}else{a.f=x;b.c=y}}else{a.f='';b.c=f}
   if(vI&&(b.c==='ㄷ'||b.c==='ㅌ'))b.c=b.c==='ㄷ'?'ㅈ':'ㅊ';
   continue}
  if(f==='ㅎ'||f==='ㄶ'||f==='ㅀ'){var rest=f==='ㅎ'?'':REDUCE[f];
   if(ASP[n]){b.c=ASP[n];a.f=rest;continue}
   if(n==='ㅅ'){a.f=rest;continue}
   f=rest||(n==='ㄴ'?'ㄴ':'ㄷ')}
  if((f==='ㄷ'||f==='ㅌ'||f==='ㄾ')&&n==='ㅎ'&&vI){a.f=f==='ㄾ'?'ㄹ':'';b.c='ㅊ';continue}
  f=neutral(f);
  if(n==='ㄹ'){if(f==='ㄴ'||f==='ㄹ')f='ㄹ';else n='ㄴ'}
  else if(n==='ㄴ'&&f==='ㄹ')n='ㄹ';
  if((n==='ㄴ'||n==='ㅁ')&&NAS[f])f=NAS[f];
  a.f=f;b.c=n}
 s.forEach(function(x){x.f=neutral(x.f)});
 return s}
// ---- 로마자 ----
var VR={'ㅏ':'a','ㅓ':'eo','ㅗ':'o','ㅜ':'u','ㅡ':'eu','ㅣ':'i','ㅐ':'ae','ㅔ':'e','ㅚ':'oe','ㅟ':'wi','ㅑ':'ya','ㅕ':'yeo','ㅛ':'yo','ㅠ':'yu','ㅒ':'yae','ㅖ':'ye','ㅘ':'wa','ㅙ':'wae','ㅝ':'wo','ㅞ':'we','ㅢ':'ui'};
var CR={'ㄱ':'g','ㄲ':'kk','ㅋ':'k','ㄷ':'d','ㄸ':'tt','ㅌ':'t','ㅂ':'b','ㅃ':'pp','ㅍ':'p','ㅈ':'j','ㅉ':'jj','ㅊ':'ch','ㅅ':'s','ㅆ':'ss','ㅎ':'h','ㄴ':'n','ㅁ':'m','ㄹ':'r','ㅇ':''};
var FR={'':'',k:'k',n:'n',t:'t',l:'l',m:'m',p:'p',ng:'ng'};
function romSyl(s,i){var x=s[i],c=x.c==='ㄹ'&&i>0&&s[i-1].f==='ㄹ'?'l':CR[x.c];return c+VR[x.v]+FR[cls(x.f)]}
function romWord(w,name){var s=pron(w,name);return s.map(function(_,i){return romSyl(s,i)}).join('')}
function cap(w){return w.charAt(0).toUpperCase()+w.slice(1)}
// 공백이나 여는 괄호·따옴표 뒤(또는 맨 앞)에서 시작하는 낱말만 첫 글자를 대문자로: 종로3가 → Jongno3ga
function romanize(text,o){o=o||{};return text.replace(/[가-힣]+/g,function(w,at){var r=romWord(w),pv=at?text.charAt(at-1):'';return o.cap===false||(pv&&!/[\s(\[{"'“‘「『《〈<]/.test(pv))?r:cap(r)})}
// ---- 가타카나 ----
var VK={'ㅏ':'a','ㅓ':'o','ㅗ':'o','ㅜ':'u','ㅡ':'u','ㅣ':'i','ㅐ':'e','ㅔ':'e','ㅑ':'ya','ㅕ':'yo','ㅛ':'yo','ㅠ':'yu','ㅒ':'ye','ㅖ':'ye','ㅘ':'wa','ㅙ':'we','ㅚ':'we','ㅝ':'wo','ㅞ':'we','ㅟ':'wi','ㅢ':'ui'};
var ROW={'':['ア','イ','ウ','エ','オ'],k:['カ','キ','ク','ケ','コ'],g:['ガ','ギ','グ','ゲ','ゴ'],s:['サ','シ','ス','セ','ソ'],t:['タ','ティ','トゥ','テ','ト'],d:['ダ','ディ','ドゥ','デ','ド'],
 n:['ナ','ニ','ヌ','ネ','ノ'],h:['ハ','ヒ','フ','ヘ','ホ'],m:['マ','ミ','ム','メ','モ'],r:['ラ','リ','ル','レ','ロ'],p:['パ','ピ','プ','ペ','ポ'],b:['バ','ビ','ブ','ベ','ボ'],
 ch:['チャ','チ','チュ','チェ','チョ'],j:['ジャ','ジ','ジュ','ジェ','ジョ']};
var BARE={ya:'ヤ',yu:'ユ',yo:'ヨ',ye:'イェ',wa:'ワ',wi:'ウィ',we:'ウェ',wo:'ウォ',ui:'ウイ'},AIUEO='aiueo';
var SMALLY={ya:'ャ',yu:'ュ',yo:'ョ'},SMALLW={wa:'ァ',wi:'ィ',we:'ェ',wo:'ォ'};
var FK={'':'',k:'ク',n:'ン',t:'ッ',l:'ル',m:'ム',p:'プ',ng:'ン'};
var PLAIN={'ㄱ':['k','g'],'ㄷ':['t','d'],'ㅂ':['p','b'],'ㅈ':['ch','j']},TENSE={'ㄲ':'k','ㄸ':'t','ㅃ':'p','ㅆ':'s','ㅉ':'ch'};
var OTHER={'ㅋ':'k','ㅌ':'t','ㅍ':'p','ㅊ':'ch','ㅅ':'s','ㅎ':'h','ㄴ':'n','ㅁ':'m','ㄹ':'r','ㅇ':''};
function kana(key,v){
 if(!key){var q=AIUEO.indexOf(v);return q>=0?ROW[''][q]:BARE[v]}
 if(v==='ye')v='e';if(v==='ui')v='i';
 var r=ROW[key],q=AIUEO.indexOf(v);if(q>=0)return r[q];
 if(SMALLY[v]){var k2=key==='t'?'ch':key==='d'?'j':key;if(k2==='ch'||k2==='j')return ROW[k2][AIUEO.indexOf(v.charAt(1))];return r[1]+SMALLY[v]}
 if(key==='s'&&v==='wi')return 'シュィ';
 return r[2]+SMALLW[v]}
function kanaSyls(s){return s.map(function(x,i){var pc=i?cls(s[i-1].f):null,start=i===0,key,pre='';
  if(PLAIN[x.c])key=PLAIN[x.c][start||pc==='k'||pc==='t'||pc==='p'?0:1];
  else if(TENSE[x.c]){key=TENSE[x.c];if(!start&&pc!=='t')pre='ッ'}
  else key=OTHER[x.c];
  return pre+kana(key,VK[x.v])+FK[cls(x.f)]})}
function kanaWord(w,name){return kanaSyls(pron(w,name)).join('')}
function katakana(text){return text.replace(/[가-힣]+/g,function(w){return kanaWord(w)})}
// ---- 이름 ----
var DOUBLE=['남궁','황보','선우','제갈','사공','독고','서문','동방'];
var SUR={'김':'Kim/Gim','이':'Lee/Yi/I/Rhee','박':'Park/Bak','최':'Choi/Choe','정':'Jung/Jeong/Chung','강':'Kang/Gang','조':'Cho/Jo','윤':'Yoon/Yun','장':'Jang/Chang','임':'Lim/Im','한':'Han','오':'Oh/O','서':'Seo/Suh','신':'Shin/Sin','권':'Kwon/Gwon','황':'Hwang','안':'Ahn/An','송':'Song','류':'Ryu/Yoo','유':'Yoo/Yu/Ryu','전':'Jeon/Jun/Chun','홍':'Hong','고':'Ko/Go','문':'Moon/Mun','양':'Yang','손':'Son/Sohn','배':'Bae/Pae','백':'Baek/Paik','허':'Heo/Hur','남':'Nam','심':'Shim/Sim','노':'Noh/Roh/No','하':'Ha','곽':'Kwak/Gwak','성':'Sung/Seong','차':'Cha','주':'Joo/Ju','우':'Woo/U','구':'Koo/Gu','민':'Min','나':'Na/Ra','진':'Jin','지':'Ji/Jee','엄':'Um/Eom','채':'Chae','원':'Won','천':'Cheon/Chun','방':'Bang/Pang','공':'Kong/Gong','현':'Hyun/Hyeon','함':'Ham','변':'Byun/Byeon','염':'Yeom/Yum','여':'Yeo/Yuh','추':'Choo/Chu','도':'Do/Doh','소':'So','석':'Seok/Suk','선':'Sun/Seon','설':'Seol/Sul','마':'Ma','길':'Gil/Kil','연':'Yeon/Yun','위':'Wi/Wee','표':'Pyo','명':'Myung/Myeong','기':'Ki/Gi','반':'Ban','라':'Ra/La','왕':'Wang','금':'Geum/Keum','옥':'Ok/Oak','육':'Yook/Yuk','인':'In','맹':'Maeng','제':'Je/Jae','모':'Mo','탁':'Tak','국':'Kook/Guk','어':'Eo/Uh','은':'Eun','편':'Pyeon/Pyun','용':'Yong','예':'Ye','봉':'Bong','경':'Kyung/Gyeong','사':'Sa','부':'Boo/Bu','남궁':'Namgung/Namkoong','황보':'Hwangbo','선우':'Sunwoo/Seonu','제갈':'Jegal','사공':'Sagong','독고':'Dokgo','서문':'Seomun','동방':'Dongbang'};
function surnames(s){return SUR[s]?SUR[s].split('/'):null}
// 한 줄을 성과 이름으로: 띄어 쓴 경우 앞부분이 성
// 이름으로 볼 수 없는 줄(한글 외 문자, 5음절 초과, 띄어쓰기가 둘 이상, 띄어 쓴 앞부분이 3음절 이상)은 null
function splitName(line){var t=line.trim().split(/\s+/).filter(Boolean),all=t.join('');
 if(!all||!/^[가-힣]+$/.test(all)||all.length>5||t.length>2)return null;
 if(all.length===5&&DOUBLE.indexOf(t.length>1?t[0]:all.slice(0,2))<0)return null; // 5글자는 두 글자 성씨일 때만 이름으로 본다(감사합니다 → 문장)
 if(t.length>1)return t[0].length>2?null:{sur:t[0],given:t[1]};
 var n=DOUBLE.indexOf(all.slice(0,2))>=0&&all.length>2?2:1;return {sur:all.slice(0,n),given:all.slice(n)}}
// o: {hyphen, givenFirst, caps, surname(선택한 표기)}
function nameParts(p,o){o=o||{};var s=pron(p.sur+p.given,true),ns=p.sur.length,rs=s.map(function(_,i){return romSyl(s,i)}),ks=kanaSyls(s);
 var sur=cap(rs.slice(0,ns).join('')),gv=rs.slice(ns);gv=cap(gv.join(o.hyphen?'-':''));
 return {std:sur,given:gv,kana:ks.slice(0,ns).join('')+(ns<s.length?' '+ks.slice(ns).join(''):'')}}
function fmtName(sur,given,o){var r=given?(o.givenFirst?given+' '+sur:sur+' '+given):sur;return o.caps?r.toUpperCase():r}
function romanizeName(line,o){o=o||{};var p=splitName(line);if(!p)return null;var q=nameParts(p,o),c=surnames(p.sur);
 return {sur:p.sur,std:fmtName(q.std,q.given,o),common:c?fmtName(o.surname||c[0],q.given,o):null,kana:q.kana,options:c}}
// 이름 음절의 흔한 표기 (첫 번째가 기본). 표에 없는 음절은 표준 표기
var GIVEN={};'성 sung/seong,정 jung/jeong,경 kyung/gyeong,형 hyung/hyeong,명 myung/myeong,병 byung/byeong,영 young/yeong,청 chung/cheong,령 ryung/ryeong,녕 nyung/nyeong,현 hyun/hyeon,선 sun/seon,건 gun/geon,헌 hun/heon,전 jun/jeon,천 chun/cheon,연 yeon/yun,원 won,석 seok/suk,혁 hyuk/hyeok,덕 duk/deok,철 chul/cheol,열 yeol/yul,설 seol/sul,범 bum/beom,섭 sup/seop,엽 yeop/yup,수 soo/su,우 woo/u,주 joo/ju,구 koo/gu,유 yoo/yu,무 moo/mu,부 boo/bu,두 doo/du,후 hoo/hu,루 roo/ru,추 choo/chu,준 jun/joon,훈 hoon/hun,순 soon/sun,숙 sook/suk,욱 wook/uk,웅 woong/ung,윤 yoon/yun,문 moon/mun,운 woon/un,국 kook/guk,균 kyun/gyun,숭 soong/sung,룡 ryong,용 yong,규 kyu/gyu,교 kyo/gyo,광 kwang/gwang,권 kwon/gwon,관 kwan/gwan,기 ki/gi,근 geun/keun,길 gil/kil,금 geum/keum,강 kang/gang,곤 gon/kon,희 hee/hui,아 a/ah,오 o/oh,이 i/yi/ee,신 shin/sin,식 sik/shik,실 sil/shil,심 shim/sim,시 si/shi,은 eun,인 in,일 il,진 jin,지 ji,민 min,미 mi,재 jae,태 tae,대 dae,혜 hye,예 ye,세 se,호 ho,동 dong,상 sang,승 seung,중 jung/joong,종 jong,창 chang,찬 chan,한 han,하 ha,해 hae,화 hwa,환 hwan,효 hyo,흥 heung,란 ran,라 ra,리 ri/lee,린 rin/lin,나 na,남 nam,보 bo,빈 bin,박 bak,봉 bong,소 so,솔 sol,서 seo,안 an,애 ae,옥 ok,완 wan,의 ui/eui,익 ik,임 im,자 ja,채 chae,탁 tak,표 pyo,필 pil,학 hak,향 hyang,홍 hong,휘 hwi,만 man,말 mal,배 bae,복 bok,삼 sam,언 un/eon,엄 um/eom,여 yeo,온 on,요 yo,율 yul,을 eul,응 eung,장 jang,조 jo,직 jik,춘 chun/choon,충 chung/choong,치 chi,택 taek,판 pan,평 pyung/pyeong,풍 pung/poong'.split(',').forEach(function(x){var q=x.split(' ');GIVEN[q[0]]=q[1].split('/')});
// 이름 모드의 결과: main(흔히 쓰는 표기), alts(이렇게도 씀, 최대 3), std(표준), kana. ch: {sur:'Chang', given:['hyeon',...]}
function commonName(line,o,ch){o=o||{};ch=ch||{};var p=splitName(line);if(!p)return null;
 var s=pron(p.sur+p.given,true),ns=p.sur.length,rs=s.map(function(_,i){return romSyl(s,i)}),ks=kanaSyls(s);
 var so=surnames(p.sur),stdSur=cap(rs.slice(0,ns).join('')),sur=so?(so.indexOf(ch.sur)>=0?ch.sur:so[0]):stdSur;
 var gs=Array.from(p.given),go=gs.map(function(g,i){return GIVEN[g]||[rs[ns+i]]}),gc=go.map(function(op,i){var c=ch.given&&ch.given[i];return op.indexOf(c)>=0?c:op[0]});
 function gv(a,h){return cap(a.join(h?'-':''))}
 var std=fmtName(stdSur,gv(rs.slice(ns),o.hyphen),o),main=fmtName(sur,gv(gc,o.hyphen),o),c=[fmtName(sur,gv(gc,!o.hyphen),o)],j=-1;
 go.forEach(function(op,i){if(op.length>1)j=i});
 if(j>=0){var a2=gc.slice();a2[j]=go[j].filter(function(x){return x!==gc[j]})[0];c.push(fmtName(sur,gv(a2,o.hyphen),o))}
 var sa=so?so.filter(function(x){return x!==sur&&(x!==stdSur||x===so[0])})[0]:null; // 표준 성씨 표기(Gim, Bak)와 관용 이름을 섞은 조합은 쓰지 않는다
 if(sa)c.push(fmtName(sa,gv(gc,o.hyphen),o));
 var alts=[];c.forEach(function(x){if(x!==main&&x!==std&&alts.indexOf(x)<0)alts.push(x)});
 return {main:main,alts:alts.slice(0,3),std:std,kana:ks.slice(0,ns).join('')+(ns<s.length?' '+ks.slice(ns).join(''):''),
  sur:p.sur,surOpts:so,surCur:sur,given:gs.map(function(g,i){return {syl:g,opts:go[i],cur:gc[i]}})}}
function nameLike(s){return /^[가-힣]{2,4}$/.test(s.trim())}
// 저장된 선택이 있으면 그것, 없으면 페이지 기본값
function initMode(stored,def){return stored==='name'||stored==='text'?stored:(def==='name'?'name':'text')}
// 다른 방식으로 읽은 결과 한 줄: 이름 모드면 낱말 읽기, 일반 모드면 (성씨 표에 있을 때) 이름 읽기
function crossHint(text,mode){var t=text.trim();if(!nameLike(t)||t.indexOf('\n')>=0)return null;
 if(mode==='name')return {kind:'word',rom:romanize(t),kana:katakana(t)};
 return null} // 일반 문장 모드에서는 이름 힌트를 내지 않는다(서울 → Seo Ul 같은 엉뚱한 줄 방지)
var F={decompose:decompose,pron:pron,romWord:romWord,romanize:romanize,kanaWord:kanaWord,katakana:katakana,splitName:splitName,romanizeName:romanizeName,nameLike:nameLike,initMode:initMode,crossHint:crossHint,commonName:commonName,GIVEN:GIVEN,SUR:SUR};
if(typeof module!=='undefined'){module.exports=F;return}
if(!document.body)return;
// ---- 화면 ----
var JT=window.JT,T=window.T.hr,$=function(i){return document.getElementById(i)},inp=$('hr-input'),SK='jt-hr-mode-'+document.documentElement.lang,cur=initMode(JT.store.get(SK,''),T.defaultMode);
var nameKey='',ch={sur:null,given:[]};
function mode(){return cur}
function setMode(m){cur=m;JT.store.set(SK,m);run()}
function opt(){return {hyphen:$('hr-hyph').checked,givenFirst:document.querySelector('input[name=hr-order]:checked').value==='gs',caps:$('hr-caps').checked}}
function run(){var m=mode(),v=inp.value,isName=m==='name';
 document.querySelectorAll('input[name=hr-mode]').forEach(function(r){r.checked=r.value===m});
 $('hr-gopts').hidden=isName;$('hr-nopts').hidden=!isName;
 $('hr-l-std').textContent=isName?T.std_name:T.std_text;
 var std=[],com=[],kn=[],alts=[],groups=[];
 if(!isName){std.push(romanize(v,{cap:$('hr-cap').checked}));kn.push(katakana(v))}
 else{var lines=v.split('\n'),single=lines.filter(function(l){return l.trim()}).length===1,o=opt();
  lines.forEach(function(line){var p=splitName(line),use=single&&p;
   if(use){var k=p.sur+'|'+p.given;if(k!==nameKey){nameKey=k;ch={sur:null,given:[]}}}
   var r=commonName(line,o,use?ch:{});
   if(!r){var g=romanize(line);std.push(g);com.push(g);kn.push(katakana(line));return}
   com.push(r.main);std.push(r.std);kn.push(r.kana);
   if(use){alts=r.alts;
    if(r.surOpts)groups.push({label:r.sur,aria:T.sur_for.replace('{s}',r.sur),opts:r.surOpts,cur:r.surCur,show:function(x){return x},pick:function(x){ch.sur=x}});
    r.given.forEach(function(g,i){if(g.opts.length>1)groups.push({label:g.syl,aria:T.syl_for.replace('{s}',g.syl),opts:g.opts,cur:g.cur,show:cap,pick:function(x){ch.given[i]=x}})})}})}
 $('hr-std').textContent=std.join('\n');$('hr-kana').textContent=kn.join('\n');
 $('hr-b-com').hidden=!isName;$('hr-com').textContent=com.join('\n');
 var al=$('hr-alts');al.textContent='';$('hr-b-alt').hidden=!(isName&&alts.length);
 alts.forEach(function(a,i){var li=document.createElement('li'),sp=document.createElement('span'),b=document.createElement('button');
  sp.id='hr-alt-'+i;sp.textContent=a;b.type='button';b.className='btn ghost hr-copy hr-sm';b.setAttribute('data-copy',sp.id);b.textContent=T.copy;b.setAttribute('aria-label',T.copy+': '+a);
  li.appendChild(sp);li.appendChild(b);al.appendChild(li)});
 chips(isName?groups:[]);
 var h=crossHint(v,m),he=$('hr-hint');he.hidden=!h;he.textContent=h?T['hint_'+h.kind]+': '+h.rom+' · '+h.kana:''}
function chips(groups){var w=$('hr-sur'),key=JSON.stringify(groups.map(function(g){return [g.label,g.opts,g.cur]}));
 $('hr-surw').hidden=!groups.length;if(w.getAttribute('data-k')===key)return;w.setAttribute('data-k',key);
 var a=document.activeElement,had=w.contains(a)?a.getAttribute('data-f'):null;w.textContent='';
 groups.forEach(function(gr,gi){var g=document.createElement('div');g.className='chips hr-grp';g.setAttribute('role','group');g.setAttribute('aria-label',gr.aria);
  var lab=document.createElement('span');lab.className='meta hr-glab';lab.textContent=gr.label;g.appendChild(lab);
  gr.opts.forEach(function(o){var b=document.createElement('button'),f=gi+':'+o;b.type='button';b.className='chip';b.textContent=gr.show(o);b.setAttribute('aria-pressed',o===gr.cur);b.setAttribute('data-f',f);
   b.addEventListener('click',function(){gr.pick(o);run()});g.appendChild(b);if(had===f)setTimeout(function(){b.focus()})});
  w.appendChild(g)})}
T.examples.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=x[0];
 b.addEventListener('click',function(){inp.value=x[0];setMode(x[1])});$('hr-ex').appendChild(b)});
document.querySelectorAll('input[name=hr-mode]').forEach(function(r){r.addEventListener('change',function(){setMode(r.value)})});
['hr-cap','hr-hyph','hr-caps'].forEach(function(i){$(i).addEventListener('change',run)});
document.querySelectorAll('input[name=hr-order]').forEach(function(r){r.addEventListener('change',run)});
inp.addEventListener('input',run);
run();
})();
