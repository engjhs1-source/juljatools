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
function nameLike(s){return /^[가-힣]{2,4}$/.test(s.trim())}
// 저장된 선택이 있으면 그것, 없으면 페이지 기본값
function initMode(stored,def){return stored==='name'||stored==='text'?stored:(def==='name'?'name':'text')}
// 다른 방식으로 읽은 결과 한 줄: 이름 모드면 낱말 읽기, 일반 모드면 (성씨 표에 있을 때) 이름 읽기
function crossHint(text,mode){var t=text.trim();if(!nameLike(t)||t.indexOf('\n')>=0)return null;
 if(mode==='name')return {kind:'word',rom:romanize(t),kana:katakana(t)};
 return null} // 일반 문장 모드에서는 이름 힌트를 내지 않는다(서울 → Seo Ul 같은 엉뚱한 줄 방지)
var F={decompose:decompose,pron:pron,romWord:romWord,romanize:romanize,kanaWord:kanaWord,katakana:katakana,splitName:splitName,romanizeName:romanizeName,nameLike:nameLike,initMode:initMode,crossHint:crossHint,SUR:SUR};
if(typeof module!=='undefined'){module.exports=F;return}
if(!document.body)return;
// ---- 화면 ----
var JT=window.JT,T=window.T.hr,$=function(i){return document.getElementById(i)},inp=$('hr-input'),chosen={},SK='jt-hr-mode-'+document.documentElement.lang,cur=initMode(JT.store.get(SK,''),T.defaultMode);
function mode(){return cur}
function setMode(m){cur=m;JT.store.set(SK,m);run()}
function opt(){return {hyphen:$('hr-hyph').checked,givenFirst:document.querySelector('input[name=hr-order]:checked').value==='gs',caps:$('hr-caps').checked}}
function run(){var m=mode(),v=inp.value;
 document.querySelectorAll('input[name=hr-mode]').forEach(function(r){r.checked=r.value===m});
 $('hr-gopts').hidden=m!=='text';$('hr-nopts').hidden=m!=='name';
 $('hr-l-std').textContent=m==='name'?T.std_name:T.std_text;
 var std=[],com=[],kn=[],anyCom=false,surs=[];
 if(m==='text'){std.push(romanize(v,{cap:$('hr-cap').checked}));kn.push(katakana(v))}
 else v.split('\n').forEach(function(line){var o=opt(),p=splitName(line);
  if(p&&SUR[p.sur])o.surname=chosen[p.sur];
  var r=romanizeName(line,o);
  if(!r){var g=romanize(line);std.push(g);com.push(g);kn.push(katakana(line));return}
  std.push(r.std);com.push(r.common||r.std);kn.push(r.kana);
  if(r.options){anyCom=true;if(surs.indexOf(r.sur)<0)surs.push(r.sur)}});
 $('hr-std').textContent=std.join('\n');$('hr-kana').textContent=kn.join('\n');
 $('hr-b-com').hidden=!(m==='name'&&anyCom);$('hr-com').textContent=com.join('\n');
 chips(m==='name'?surs:[]);
 var h=crossHint(v,m),he=$('hr-hint');he.hidden=!h;he.textContent=h?T['hint_'+h.kind]+': '+h.rom+' · '+h.kana:''}
function chips(surs){var w=$('hr-sur'),key=surs.join(',')+'|'+surs.map(function(s){return chosen[s]||''}).join(',');
 $('hr-surw').hidden=!surs.length;if(w.getAttribute('data-k')===key)return;w.setAttribute('data-k',key);
 var had=w.contains(document.activeElement)?document.activeElement.textContent:null;w.textContent='';
 surs.forEach(function(s){var opts=surnames(s),cur=chosen[s]||opts[0],g=document.createElement('div');g.className='chips';g.setAttribute('role','group');g.setAttribute('aria-label',T.sur_for.replace('{s}',s));g.style.marginTop='6px';
  var lab=document.createElement('span');lab.className='meta';lab.style.margin='0 4px 0 0';lab.style.alignSelf='center';lab.textContent=s;g.appendChild(lab);
  opts.forEach(function(o){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=o;b.setAttribute('aria-pressed',o===cur);
   b.addEventListener('click',function(){chosen[s]=o;run()});g.appendChild(b);if(had===o)setTimeout(function(){b.focus()})});
  w.appendChild(g)})}
T.examples.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=x[0];
 b.addEventListener('click',function(){inp.value=x[0];setMode(x[1])});$('hr-ex').appendChild(b)});
document.querySelectorAll('input[name=hr-mode]').forEach(function(r){r.addEventListener('change',function(){setMode(r.value)})});
['hr-cap','hr-hyph','hr-caps'].forEach(function(i){$(i).addEventListener('change',run)});
document.querySelectorAll('input[name=hr-order]').forEach(function(r){r.addEventListener('change',run)});
inp.addEventListener('input',run);
run();
})();
