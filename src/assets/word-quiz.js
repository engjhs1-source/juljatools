(function(){
// ---- 단어 맞히기: 초성 퀴즈 / 母音クイズ / Missing vowels quiz ----
// 같은 엔진, 언어마다 '뼈대'만 다르다. ko 초성, ja 읽기의 모음, en 모음을 _ 로 가린 글자
var CATS=['animal','food','object','nature','job','sport','place','body'];
// 낱말 목록: 갈래마다 공백으로 나눈다. ja 는 '읽기:보통 쓰는 꼴'
var RAW={
ko:{
 animal:'강아지 고양이 토끼 호랑이 사자 코끼리 기린 원숭이 다람쥐 거북이 여우 늑대 사슴 돼지 병아리 독수리 부엉이 펭귄 돌고래 상어 개구리 나비 개미 잠자리 얼룩말 낙타 캥거루 고슴도치 비둘기 달팽이',
 food:'사과 바나나 포도 딸기 수박 참외 복숭아 감자 고구마 당근 양파 토마토 김치 라면 우유 사탕 떡볶이 김밥 만두 국수 달걀 치즈 피자 케이크 비빔밥 불고기 냉면 초콜릿 옥수수 땅콩',
 object:'의자 책상 연필 지우개 공책 가방 우산 시계 안경 거울 숟가락 젓가락 칫솔 수건 베개 이불 모자 신발 양말 장갑 열쇠 냉장고 세탁기 선풍기 자전거 풍선 인형 바구니 카메라 컴퓨터',
 nature:'하늘 구름 바다 바람 태양 무지개 번개 천둥 나무 나뭇잎 돌멩이 모래 바위 호수 폭포 파도 안개 노을 화산 사막 계곡 태풍 장미 해바라기 민들레 진달래 벚꽃 단풍 소나무 지구',
 job:'선생님 의사 간호사 경찰관 소방관 요리사 가수 배우 화가 농부 어부 집배원 미용사 조종사 과학자 작가 기자 변호사 약사 수의사 은행원 제빵사 디자이너 승무원 아나운서 건축가 발명가 마술사 음악가 운동선수',
 sport:'축구 야구 농구 배구 탁구 테니스 골프 수영 달리기 스키 태권도 유도 권투 씨름 마라톤 체조 줄넘기 스케이트 볼링 배드민턴 등산 피구 하키 럭비 핸드볼 줄다리기 서핑 요가 스노보드 높이뛰기',
 place:'학교 병원 공원 은행 도서관 우체국 경찰서 소방서 식당 빵집 약국 영화관 놀이터 운동장 수영장 백화점 편의점 미용실 정류장 기차역 공항 동물원 박물관 미술관 교실 화장실 바닷가 체육관 문구점 주차장',
 body:'머리 얼굴 눈썹 입술 이마 어깨 팔꿈치 손목 손가락 손톱 발목 발가락 발톱 무릎 다리 허리 배꼽 머리카락 치아 잇몸 손바닥 발바닥 주먹 눈동자 피부 심장 근육 보조개 속눈썹 발뒤꿈치'
},
en:{
 animal:'tiger lion zebra giraffe monkey rabbit horse sheep mouse snake frog chicken eagle parrot penguin dolphin whale shark turtle spider butterfly bear deer camel kangaroo squirrel elephant panda octopus kitten',
 food:'apple banana orange grape lemon cherry peach melon mango carrot potato tomato onion bread butter cheese pizza noodles rice salad cookie cake candy pancake sandwich yogurt juice pumpkin broccoli chocolate',
 object:'chair table pencil eraser notebook backpack umbrella clock glasses mirror spoon fork plate bowl towel pillow blanket shoes socks gloves button lamp candle basket bottle camera computer bicycle balloon ruler',
 nature:'river ocean mountain forest cloud rain snow wind storm thunder rainbow sunset island desert lake stone sand leaf tree flower grass moon star planet volcano valley waterfall lightning cave sunflower',
 job:'teacher doctor nurse farmer baker chef pilot dentist singer dancer painter writer actor artist driver lawyer judge waiter cashier plumber builder scientist mechanic engineer librarian reporter astronaut gardener magician musician',
 sport:'soccer tennis golf baseball swimming running skiing boxing judo karate hockey rugby cycling rowing diving surfing skating football badminton bowling hiking climbing wrestling jogging yoga cricket handball softball marathon triathlon',
 place:'school hospital park library museum bakery market bank airport station kitchen bedroom bathroom garden theater cinema stadium office factory farm beach hotel cafe classroom village street bridge pharmacy store aquarium',
 body:'head hand foot knee nose neck chin palm wrist elbow thumb finger tooth tongue cheek ankle shoulder eyebrow eyelash forehead stomach throat skin hair heart brain bone muscle back face'
},
ja:{
 animal:'いぬ:犬 ねこ:猫 うさぎ:ウサギ らいおん:ライオン ぞう:ゾウ きりん:キリン ぱんだ:パンダ ひつじ:ヒツジ やぎ:ヤギ ねずみ:ネズミ きつね:キツネ たぬき:タヌキ かえる:カエル ぺんぎん:ペンギン いるか:イルカ くじら:クジラ はと:ハト からす:カラス すずめ:スズメ にわとり:ニワトリ あひる:アヒル ちょう:チョウ はち:ハチ あり:アリ とんぼ:トンボ ごりら:ゴリラ かんがるー:カンガルー はむすたー:ハムスター ふくろう:フクロウ かぶとむし:カブトムシ',
 food:'りんご:りんご ばなな:バナナ みかん:みかん いちご:いちご ぶどう:ぶどう すいか:スイカ めろん:メロン れもん:レモン ごはん:ご飯 らーめん:ラーメン おにぎり:おにぎり たまご:卵 ぎゅうにゅう:牛乳 ちーず:チーズ けーき:ケーキ くっきー:クッキー ぷりん:プリン ちょこれーと:チョコレート にんじん:にんじん じゃがいも:じゃがいも たまねぎ:玉ねぎ きゅうり:きゅうり とまと:トマト かぼちゃ:かぼちゃ きゃべつ:キャベツ だいこん:大根 かれー:カレー ぎょうざ:餃子 てんぷら:天ぷら なっとう:納豆',
 object:'つくえ:机 えんぴつ:鉛筆 けしごむ:消しゴム のーと:ノート かばん:かばん とけい:時計 めがね:メガネ かがみ:鏡 すぷーん:スプーン こっぷ:コップ はぶらし:歯ブラシ たおる:タオル せっけん:石けん まくら:枕 ふとん:布団 ぼうし:帽子 くつした:靴下 てぶくろ:手袋 ぼたん:ボタン でんわ:電話 てれび:テレビ れいぞうこ:冷蔵庫 せんぷうき:扇風機 じてんしゃ:自転車 ふうせん:風船 にんぎょう:人形 かれんだー:カレンダー かめら:カメラ ふでばこ:筆箱 じょうぎ:定規',
 nature:'そら:空 うみ:海 かぜ:風 たいよう:太陽 つき:月 ほし:星 にじ:虹 かみなり:雷 あめ:雨 ゆき:雪 やま:山 かわ:川 はな:花 もり:森 はやし:林 いし:石 すな:砂 みずうみ:湖 ゆうひ:夕日 かざん:火山 さばく:砂漠 たいふう:台風 さくら:桜 ひまわり:ひまわり たんぽぽ:たんぽぽ ちゅーりっぷ:チューリップ もみじ:もみじ ちきゅう:地球 はっぱ:葉っぱ こおり:氷',
 job:'せんせい:先生 いしゃ:医者 かんごし:看護師 けいさつかん:警察官 しょうぼうし:消防士 こっく:コック かしゅ:歌手 はいゆう:俳優 のうか:農家 りょうし:漁師 ぱいろっと:パイロット べんごし:弁護士 じゅうい:獣医 だいく:大工 びようし:美容師 うんてんしゅ:運転手 かがくしゃ:科学者 さっか:作家 きしゃ:記者 さいばんかん:裁判官 はいしゃ:歯医者 えきいん:駅員 てんいん:店員 まんがか:漫画家 でざいなー:デザイナー あなうんさー:アナウンサー けんちくか:建築家 ほいくし:保育士 かいしゃいん:会社員 ぎんこういん:銀行員',
 sport:'やきゅう:野球 さっかー:サッカー てにす:テニス すいえい:水泳 じゅうどう:柔道 たっきゅう:卓球 ばれーぼーる:バレーボール ごるふ:ゴルフ まらそん:マラソン すきー:スキー すけーと:スケート ぼうりんぐ:ボウリング たいそう:体操 なわとび:なわとび ばどみんとん:バドミントン らぐびー:ラグビー ほっけー:ホッケー すのーぼーど:スノーボード ぼくしんぐ:ボクシング れすりんぐ:レスリング だんす:ダンス つなひき:綱引き かけっこ:かけっこ とざん:登山 じょぎんぐ:ジョギング はいきんぐ:ハイキング はんどぼーる:ハンドボール そふとぼーる:ソフトボール かーりんぐ:カーリング さいくりんぐ:サイクリング',
 place:'がっこう:学校 びょういん:病院 こうえん:公園 ぎんこう:銀行 としょかん:図書館 こうばん:交番 ほんや:本屋 くうこう:空港 みなと:港 どうぶつえん:動物園 すいぞくかん:水族館 はくぶつかん:博物館 びじゅつかん:美術館 ゆうえんち:遊園地 きょうしつ:教室 だいどころ:台所 おふろ:お風呂 といれ:トイレ げんかん:玄関 すーぱー:スーパー しょくどう:食堂 ほてる:ホテル やっきょく:薬局 たいいくかん:体育館 こうてい:校庭 ぷーる:プール こうじょう:工場 えいがかん:映画館 れすとらん:レストラン こんびに:コンビニ',
 body:'あたま:頭 かお:顔 みみ:耳 うで:腕 てくび:手首 つめ:爪 ひざ:ひざ あし:足 せなか:背中 こし:腰 おなか:おなか へそ:へそ かみ:髪 まゆげ:眉毛 まつげ:まつ毛 おでこ:おでこ ほっぺ:ほっぺ あご:あご のど:のど かかと:かかと あしくび:足首 てのひら:手のひら しんぞう:心臓 ほね:骨 きんにく:筋肉 くちびる:唇 おやゆび:親指 こゆび:小指 ふくらはぎ:ふくらはぎ はぐき:歯ぐき'
}};
var WORDS={};
Object.keys(RAW).forEach(function(l){WORDS[l]=[];CATS.forEach(function(c){RAW[l][c].split(' ').forEach(function(x){
 var p=x.split(':'),o={w:p[0],c:c};if(l==='ja')o.d=p[1];WORDS[l].push(o)})})});

// ---- 뼈대 ----
var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
var JV={},JROWS={'あ':'あかさたなはまやらわがざだばぱぁゃゎゕ','い':'いきしちにひみりぎじぢびぴぃゐ','う':'うくすつぬふむゆるぐずづぶぷぅゅゔ','え':'えけせてねへめれげぜでべぺぇゑゖ','お':'おこそとのほもよろをごぞどぼぽぉょ'};
Object.keys(JROWS).forEach(function(v){JROWS[v].split('').forEach(function(k){JV[k]=v})});
var SMALL='ゃゅょぁぃぅぇぉゎ';
function isSyl(ch){var c=ch.charCodeAt(0);return c>=0xAC00&&c<=0xD7A3}
// 답의 표시 단위: ko 음절, en 글자, ja 가나 (きゃ 는 하나)
function units(lang,w){var a=Array.from(String(w));if(lang!=='ja')return a;
 var out=[];a.forEach(function(ch){if(SMALL.indexOf(ch)>=0&&out.length&&SMALL.indexOf(out[out.length-1].slice(-1))<0&&JV[out[out.length-1]])out[out.length-1]+=ch;else out.push(ch)});
 return out}
function skelUnit(lang,u){
 if(lang==='ko')return isSyl(u)?CHO[((u.charCodeAt(0)-0xAC00)/588)|0]:u;
 if(lang==='en')return /^[aeiou]$/.test(u)?'_':u.toUpperCase();
 if(u.length>1)return JV[u.slice(-1)]||u; // きゃ → あ (작은 글자의 모음)
 return JV[u]||u} // ん っ ー 와 그 밖의 글자는 그대로
function skelUnits(lang,w){return units(lang,w).map(function(u){return skelUnit(lang,u)})}
function skeleton(lang,w){return skelUnits(lang,w).join('')}
// 힌트: ko·ja는 앞에서부터 n칸을 연다. en은 자음이 이미 보이므로 가려진 모음을 앞에서부터 n개 연다.
function hintUnits(lang,q,n){var a=units(lang,q.w),s=skelUnits(lang,q.w),i,k=0;
 if(lang==='en'){for(i=0;i<a.length&&k<n;i++)if(s[i]==='_'){s[i]=a[i];k++}return s}
 for(i=0;i<n&&i<a.length;i++)s[i]=a[i];return s}
// 열 수 있는 힌트 수: 마지막 한 칸(en은 마지막 모음)은 남긴다.
function hintMax(lang,q){var s=skelUnits(lang,q.w);if(lang==='en')return Math.max(0,s.filter(function(u){return u==='_'}).length-1);return Math.max(0,s.length-1)}

// ---- 입력 정리와 채점 ----
function normalize(lang,s){s=String(s==null?'':s);if(s.normalize)s=s.normalize('NFC');s=s.replace(/\s+/g,'');
 if(lang==='en')s=s.toLowerCase();
 if(lang==='ja'){s=s.replace(/[｡-ﾟ]+/g,function(m){return m.normalize?m.normalize('NFKC'):m})
  .replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x60)})}
 return s}
// 그 언어의 낱말 꼴인가 (en 영문자만, ko 완성된 한글만, ja 히라가나와 ー)
function wellFormed(lang,s){return lang==='en'?/^[a-z]+$/.test(s):lang==='ko'?/^[가-힣]+$/.test(s):/^[ぁ-ゖー]+$/.test(s)}
var LOOK={};
function look(lang){if(LOOK[lang])return LOOK[lang];var m={};
 WORDS[lang].forEach(function(o){m[o.w]=o;if(o.d){var d=normalize(lang,o.d);if(!m[d])m[d]=o}});return LOOK[lang]=m}
// 'ok' 정답(같은 뼈대의 목록 낱말 포함, ja 는 보통 쓰는 꼴도), 'unknown' 뼈대는 맞지만 목록에 없음, 'shape' 그 밖
function judge(lang,q,input){var s=normalize(lang,input);if(!s)return 'shape';if(s===q.w)return 'ok';
 var sk=skeleton(lang,q.w),e=look(lang)[s];
 if(e&&skeleton(lang,e.w)===sk)return 'ok';
 if(wellFormed(lang,s)&&skeleton(lang,s)===sk)return 'unknown';
 return 'shape'}

// ---- 날짜와 오늘의 다섯 문제 ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
// 2026-01-01 부터 며칠째인지 (그 Date 의 현지 달력 날짜 기준)
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}
// 갈래마다 낱말을 두 무리로 나눠 짝수 날과 홀수 날이 따로 쓴다 → 이어진 이틀은 겹치지 않는다
var HALF={};
function halves(lang){if(HALF[lang])return HALF[lang];var h={};
 CATS.forEach(function(c){var ids=[];WORDS[lang].forEach(function(o,i){if(o.c===c)ids.push(i)});
  shuffle(ids,rng(hash(lang+':split:'+c)));var k=Math.ceil(ids.length/2);h[c]=[ids.slice(0,k),ids.slice(k)]});
 return HALF[lang]=h}
function dailySet(lang,day){var p=((day%2)+2)%2,k=Math.floor(day/2),r=rng(hash(lang+':day:'+day)),h=halves(lang);
 return shuffle(CATS.slice(),r).slice(0,5).map(function(c){var pool=h[c][p],L=pool.length,cyc=Math.floor(k/L),pos=k-cyc*L;
  // 한 바퀴(L번) 안에서는 같은 낱말이 다시 나오지 않는다
  return shuffle(pool.slice(),rng(hash(lang+':'+c+':'+p+':'+cyc)))[pos]})}

// ---- 점수와 기록 ----
// tries: 맞힌 시도를 포함한 채점된 시도 수 ('unknown' 과 빈 입력은 세지 않는다)
function mark(tries,hinted,solved){return !solved?'x':(tries<=1&&!hinted)?'a':'b'}
var NAME={ko:'초성 퀴즈',en:'Missing vowels quiz',ja:'母音クイズ'},EMO={a:'🟩',b:'🟨',x:'⬜'};
function shareText(lang,day,marks,url){var m=Array.isArray(marks)?marks:String(marks).split(''),dd=dayDate(day),n=0;
 m.forEach(function(x){if(x!=='x')n++});
 return NAME[lang]+' '+dd.m+'/'+dd.d+'  '+n+'/'+m.length+'\n'+m.map(function(x){return EMO[x]||EMO.x}).join('')+(url?'\n'+url:'')}
function updateStats(stats,day,marks){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,days:days};
 if(o.last===day)return o; // 같은 날 다시 하면 아무것도 바뀌지 않는다
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 days[day]=Array.isArray(marks)?marks.join(''):String(marks);
 var keys=Object.keys(days).map(Number).sort(function(a,b){return b-a});
 keys.forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

// 오늘의 문제를 다 푼 뒤의 추가 연습: 오늘(또는 연습 중인 날)의 문제를 빼고 n개를 고른다.
// 바로 앞 추가 연습의 낱말(prev)은 될 수 있는 한 피하고, 그 안에서는 갈래가 겹치지 않게 고른다. rnd 를 주면 그 난수로 (같은 rnd → 같은 결과)
function extraSet(lang,exclude,prev,rnd,n){return pickExtra(WORDS[lang].length,exclude,prev,rnd,n||5,function(i){return WORDS[lang][i].c})}
// 0..total-1 가운데 exclude 를 빼고 n개 (겹침 없이). prev 에 없는 것 → 있는 것 차례로, 각 무리 안에서 key 가 겹치지 않는 것을 먼저
function pickExtra(total,exclude,prev,rnd,n,key){var r=typeof rnd==='function'?rnd:Math.random,ex={},pv={},fresh=[],stale=[],out=[],used={},ks={},i;
 (exclude||[]).forEach(function(x){ex[x]=1});(prev||[]).forEach(function(x){pv[x]=1});
 var pool=[];for(i=0;i<total;i++)if(!ex[i])pool.push(i);shuffle(pool,r);
 pool.forEach(function(x){(pv[x]?stale:fresh).push(x)});
 [fresh,stale].forEach(function(grp){[true,false].forEach(function(uniq){grp.forEach(function(x){if(out.length>=n||used[x])return;var k=key?key(x):x;
  if(uniq&&ks[k])return;out.push(x);used[x]=1;ks[k]=1})})});
 return out}

var API={extraSet:extraSet,WORDS:WORDS,CATS:CATS,skeleton:skeleton,units:units,skelUnits:skelUnits,normalize:normalize,judge:judge,wellFormed:wellFormed,rng:rng,
 dayNumber:dayNumber,dailySet:dailySet,hintUnits:hintUnits,hintMax:hintMax,mark:mark,shareText:shareText,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.wq,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var W=WORDS[L],inp=$('wq-in'),fbEl=$('wq-fb'),qEl=$('wq-q');
var KEY='wq-'+L,store=load();
var mode='d',cur=null,D=null,Tm=null,auto=0,clock=0,imeEnter=false;
// 추가 연습: base 오늘(또는 ?day)의 끝난 세트, D 는 추가 연습 세트 (아무것도 저장하지 않는다)
var base=null,lastExtra=null,PRAC0=$('wq-prac').textContent,RES0=document.querySelector('#wq-res .ip-h').textContent,ANS0=document.querySelector('#wq-ans').previousElementSibling.textContent;
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function reduce(){return JT.reduce()}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function show(id,on){$(id).hidden=!on}
function fb(text,kind){fbEl.textContent=text;fbEl.className='wq-fb'+(kind?' '+kind:'')}
function answerText(q){return L==='ja'&&q.d&&q.d!==q.w?q.d+'（'+q.w+'）':q.w}
function spoken(arr){return arr.map(function(u){return u==='_'?T.blank:u}).join(' ')}
function focusIn(){if(!inp.disabled&&!$('wq-play').hidden)try{inp.focus({preventScroll:true})}catch(_){inp.focus()}}
// 타일: 한 단위에 하나. st: '' 뼈대, 'h' 힌트로 연 칸, 'ok' 맞힘, 'rev' 정답 공개
function tiles(arr,st){qEl.textContent='';arr.forEach(function(u,i){var t=document.createElement('span');t.className='wq-t'+(u.length>1?' two':'')+(st[i]?' '+st[i]:'');t.textContent=u;qEl.appendChild(t)});
 qEl.setAttribute('aria-label',fill(T.q_label,{cat:T.cats[cur.q.c],s:spoken(arr)}))}
function paintQ(){var q=cur.q,n=cur.n;
 if(cur.end){var a=units(L,(cur.got||q).w);tiles(a,a.map(function(){return cur.end}));return}
 var arr=hintUnits(L,q,n),sk=skelUnits(L,q.w);tiles(arr,arr.map(function(u,i){return u!==sk[i]?'h':''}));$('wq-hint').disabled=n>=hintMax(L,q)}
function newQ(idx,m){return {idx:idx,q:W[idx],n:0,end:'',mode:m}}
// 문제 c 를 화면에 올린다 (모드를 오가도 그 문제의 상태가 그대로 남는다)
function applyQ(c){cur=c;var q=c.q;
 qEl.setAttribute('data-skel',skeleton(L,q.w));qEl.setAttribute('data-i',String(c.idx));
 $('wq-cat').textContent=T.cats[q.c];$('wq-hint').disabled=!!c.end||c.n>=units(L,q.w).length-1;paintQ()}
// 문제 사이의 '다음' 단계: 힌트·건너뛰기 자리에 '다음' 버튼 (줄 높이는 그대로)
function acts(waiting){show('wq-hint',!waiting);show('wq-skip',!waiting);show('wq-nx',waiting&&mode==='d');inp.readOnly=!!waiting}
function praise(){var p=T.praise;return p[Math.floor(Math.random()*p.length)]}

// ---- 오늘의 다섯 문제 ----
function today(){return dayNumber(new Date())}
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,set:dailySet(L,day),i:0,miss:0,tries:0,hinted:false,marks:[],wait:false};base=null;
 if(practice!=null)return;
 var done=store.days&&store.days[day],p=store.cur;
 if(done){D.marks=String(store.days[day]).split('');D.i=5;D.stored=true}
 // 풀다 만 오늘의 문제: 끝낸 문제 다음부터 이어서 (다른 날의 것은 버린다)
 else if(p&&typeof p==='object'&&p.d===day){var m=String(p.m||'').replace(/[^abx]/g,'').slice(0,5).split('').filter(Boolean);
  D.marks=m;D.i=m.length;D.resumed=m.length>0&&m.length<5;if(D.i>=5)commit();return}
 if('cur' in store){delete store.cur;save()}}
// 끝난 오늘의 문제를 기록한다 (이전과 같은 꼴, cur 는 updateStats 가 버린다)
function commit(){if(D.stored||D.extra||practice!=null)return;var o=updateStats(store,D.day,D.marks);o.tbest=store.tbest;store=o;save();D.stored=true}
// 문제를 하나 끝낼 때마다 오늘의 진행 상황을 남긴다
function saveProgress(){if(D.stored||D.extra||practice!=null)return;
 if(D.marks.length>=5){commit();return}
 store.cur={d:D.day,m:D.marks.join('')};save()}
function startQ(){if(D.i>=5){result();return}
 D.miss=0;D.tries=0;D.hinted=false;D.wait=false;D.cur=newQ(D.set[D.i],'d');applyQ(D.cur);inp.value='';acts(false);progress()}
function progress(){$('wq-prog').textContent=fill(T.prog,{i:Math.min(D.i+1,5),n:5})}
function endQ(solved){clearTimeout(auto);var mk=mark(D.tries,D.hinted,solved);D.marks.push(mk);D.wait=true;saveProgress();
 cur.end=solved?'ok':'rev';paintQ();acts(true);
 if(solved){fb(praise()+' '+answerText(cur.got||cur.q),'ok');snd('pop')}else fb(fill(T.reveal,{a:answerText(cur.q)}),'rev');
 auto=setTimeout(nextQ,reduce()?0:1200)}
function nextQ(){clearTimeout(auto);if(!D.wait)return;D.i++;D.wait=false;if(D.i>=5){result();return}startQ();focusIn()}
function result(){clearTimeout(auto);commit();var x=!!D.extra;
 show('wq-play',false);show('wq-res',true);show('wq-bar',false);
 var n=D.marks.filter(function(x){return x!=='x'}).length;
 $('wq-marks').textContent=D.marks.map(function(x){return EMO[x]}).join('');
 $('wq-marks').setAttribute('aria-label',fill(T.marks_label,{n:n}));
 $('wq-score').textContent=n+' / 5';
 var st=streakNow();$('wq-streak').textContent=fill(T.streak,{n:st,b:store.best||0});
 // 추가 연습: 기록되지 않는다는 안내, 공유·연속 기록·자정까지 시계는 숨긴다
 $('wq-prac').textContent=x?T.extra_note:PRAC0;show('wq-prac',x||practice!=null);show('wq-next-w',!x&&practice==null);
 $('wq-streak').parentNode.hidden=x;show('wq-share',!x);show('wq-today',x);
 document.querySelector('#wq-res .ip-h').textContent=x?T.extra_title:RES0;$('wq-ans').previousElementSibling.textContent=x?T.extra_list:ANS0;
 var ol=$('wq-ans');ol.textContent='';D.set.forEach(function(idx,i){var q=W[idx],li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');
  b.textContent=answerText(q);s.textContent=T.cats[q.c]+' · '+skeleton(L,q.w);li.className='m-'+(D.marks[i]||'x');
  li.appendChild(document.createTextNode((EMO[D.marks[i]]||EMO.x)+' '));li.appendChild(b);li.appendChild(s);ol.appendChild(li)});
 if(n===5&&!D.partied){D.partied=true;if(!D.fromLoad){JT.confetti($('wq-marks'));snd('win')}}
 clearInterval(clock);if(!x){countdown();if(practice==null)clock=setInterval(countdown,1000)}
 if(!D.fromLoad)try{$(x?'wq-more':'wq-share').focus({preventScroll:true});$('wq-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function pad(n){return (n<10?'0':'')+n}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('wq-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 문제로
 if(practice==null&&mode==='d'&&D&&D.i>=5&&today()!==D.day){clearInterval(clock);initDaily();enterDaily()}}
// ---- 추가 연습 ----
function startExtra(){clearTimeout(auto);clearInterval(clock);if(!D.extra)base=D;
 var prev=D.extra?D.set:lastExtra;
 D={day:base.day,set:extraSet(L,base.set,prev),i:0,miss:0,tries:0,hinted:false,marks:[],wait:false,extra:true};lastExtra=D.set;
 fb('');enterDaily();focusIn()}
function leaveExtra(){if(D&&D.extra&&base){clearTimeout(auto);D=base;base=null}}
function enterDaily(){show('wq-tstart',false);show('wq-tres',false);show('wq-tbar',false);show('wq-dbar',true);
 if(D.i>=5){D.fromLoad=D.fromLoad||D.stored;result();return}
 show('wq-res',false);show('wq-bar',true);show('wq-play',true);inp.disabled=false;
 if(D.cur&&D.cur.idx===D.set[D.i]){applyQ(D.cur);inp.value='';acts(D.wait);progress()}
 else startQ()}

// ---- 60초 ----
function enterTimed(){show('wq-res',false);show('wq-dbar',false);show('wq-tbar',true);show('wq-bar',true);
 $('wq-time').textContent='60';$('wq-pts').textContent='0';$('wq-best').textContent=store.tbest||'-';
 show('wq-play',false);show('wq-tres',false);show('wq-tstart',true);$('wq-cat').textContent=''}
function startTimed(){clearInterval(Tm&&Tm.timer);clearTimeout(auto);
 Tm={t0:Date.now(),pts:0,used:{},run:true,wait:false,timer:0};
 show('wq-tstart',false);show('wq-tres',false);show('wq-play',true);inp.disabled=false;
 $('wq-pts').textContent='0';$('wq-time').textContent='60';fb('');nextT();
 Tm.timer=setInterval(tickT,200);focusIn()}
function nextT(){clearTimeout(auto);if(!Tm||!Tm.run)return;Tm.wait=false;
 var left=[];W.forEach(function(_,i){if(!Tm.used[i])left.push(i)});if(!left.length){Tm.used={};left=W.map(function(_,i){return i})}
 var idx=left[Math.floor(Math.random()*left.length)];Tm.used[idx]=1;applyQ(newQ(idx,'t'));inp.value='';acts(false)}
function tickT(){if(!Tm||!Tm.run)return;var left=60000-(Date.now()-Tm.t0);
 $('wq-time').textContent=Math.max(0,Math.ceil(left/1000));if(left<=0)endT()}
function endT(){clearInterval(Tm.timer);clearTimeout(auto);Tm.run=false;inp.disabled=true;inp.blur();
 var prev=+store.tbest||0,rec=Tm.pts>prev;
 if(rec){store.tbest=Tm.pts;save();$('wq-best').textContent=Tm.pts}
 show('wq-play',false);show('wq-tres',true);
 $('wq-tpts').textContent=Tm.pts;$('wq-tbest').textContent=store.tbest||0;
 var r=$('wq-trec');r.hidden=!rec;if(rec){r.textContent=prev?fill(T.t_record,{n:Tm.pts-prev}):T.t_first;JT.confetti($('wq-tpts'));snd('win')}
 $('wq-again').focus()}
function stopTimed(){if(Tm){clearInterval(Tm.timer);Tm.run=false}clearTimeout(auto)}

// ---- 입력 ----
function submit(){
 if(mode==='d'&&D.wait){nextQ();return}
 if(mode==='t'&&(!Tm||!Tm.run))return;
 if(mode==='t'&&Tm.wait){nextT();focusIn();return}
 var v=inp.value,s=normalize(L,v);
 if(!s){fb(T.empty,'info');focusIn();return}
 var r=judge(L,cur.q,v);
 if(r==='ok'){var got=look(L)[s];cur.got=got&&got!==cur.q?got:null; // 같은 뼈대의 다른 낱말도 정답
  if(mode==='d'){D.tries++;endQ(true)}
  else{Tm.pts++;$('wq-pts').textContent=Tm.pts;fb(praise()+' '+answerText(cur.got||cur.q),'ok');snd('pop');nextT()}
  focusIn();return}
 if(r==='unknown'){fb(T.unknown,'info');sel();return}
 if(!wellFormed(L,s)){fb(T.form,'info');sel();return} // 다른 글자가 섞인 입력은 틀린 횟수에 넣지 않는다
 if(mode==='d'){D.tries++;D.miss++;
  if(D.miss>=3){endQ(false);focusIn();return}
  fb(fill(T.shape,{n:3-D.miss}),'no')}
 else fb(T.shape_t,'no');
 shake();sel()}
function sel(){focusIn();try{inp.select()}catch(_){}}
function shake(){if(reduce())return;qEl.classList.remove('shake');void qEl.offsetWidth;qEl.classList.add('shake')}
function hint(){if(!cur||cur.end||(mode==='d'&&D.wait)||(mode==='t'&&Tm&&Tm.wait))return;var mx=hintMax(L,cur.q);
 if(cur.n<mx){cur.n++;if(mode==='d')D.hinted=true;paintQ()}
 $('wq-hint').disabled=cur.n>=mx;focusIn()}
function skip(){if(!cur||cur.end)return;
 if(mode==='d'){if(D.wait)return;endQ(false)}
 else if(Tm&&Tm.run&&!Tm.wait){Tm.wait=true;cur.end='rev';paintQ();acts(true);fb(fill(T.reveal,{a:answerText(cur.q)}),'rev');auto=setTimeout(function(){nextT();focusIn()},800)}
 focusIn()}
$('wq-form').addEventListener('submit',function(e){e.preventDefault();if(imeEnter||inp.disabled){imeEnter=false;return}submit()});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.isComposing||e.keyCode===229)){imeEnter=true;setTimeout(function(){imeEnter=false},0)}});
$('wq-hint').addEventListener('click',hint);
$('wq-skip').addEventListener('click',skip);
$('wq-nx').addEventListener('click',function(){nextQ()});
$('wq-start').addEventListener('click',startTimed);
$('wq-again').addEventListener('click',startTimed);
$('wq-to-t').addEventListener('click',function(){setMode('t');$('wq-start').focus()});
$('wq-share').addEventListener('click',function(){if(!D.extra)share(shareText(L,D.day,D.marks,URL_))});
$('wq-more').addEventListener('click',startExtra);
$('wq-today').addEventListener('click',function(){leaveExtra();D.fromLoad=true;result();try{$('wq-more').focus({preventScroll:true})}catch(_){}});
$('wq-share-t').addEventListener('click',function(){share(fill(T.share_t,{n:Tm?Tm.pts:0,url:URL_}))});
function setMode(m){if(m===mode&&cur)return;
 if(mode==='t'&&m!=='t')stopTimed();
 if(m!==mode)leaveExtra(); // 다른 탭으로 가면 추가 연습은 버린다
 if(mode==='d')clearTimeout(auto);
 mode=m;$('wq-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('wq-tab-t').setAttribute('aria-pressed',m==='t'?'true':'false');
 fb('');if(m==='d'){if(D.wait)auto=setTimeout(nextQ,reduce()?0:1200);enterDaily()}else enterTimed()}
$('wq-tab-d').addEventListener('click',function(){setMode('d');focusIn()});
$('wq-tab-t').addEventListener('click',function(){setMode('t');$('wq-start').focus()});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}
// 휴대폰: 화면 키보드가 올라와도 문제와 입력칸이 보이게
function keepVisible(){if(document.activeElement!==inp)return;var vv=window.visualViewport,h=vv?vv.height:innerHeight,top=$('wq-bar').getBoundingClientRect().top,bot=inp.getBoundingClientRect().bottom;
 if(bot>h-8||top<0)window.scrollBy({top:top-8,behavior:'auto'})}
inp.addEventListener('focus',function(){setTimeout(keepVisible,300)});
if(window.visualViewport)visualViewport.addEventListener('resize',keepVisible);

initDaily();D.fromLoad=D.stored;enterDaily();
if(D.resumed&&D.i<5){fb(T.resumed,'info');D.resumed=false}
window.__wq={state:function(){return {mode:mode,cur:cur,D:D,Tm:Tm,store:store,extra:!!(D&&D.extra),index:D?D.i:0,marks:D?D.marks.join(''):''}},words:W,show:function(i,n){var c=newQ(i,mode);c.n=n||0;applyQ(c)}};
})();
