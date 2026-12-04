(function(){
// ---- 단어 기억 게임 / 単語記憶ゲーム / Word memory game ----
// 낱말이 하나씩 나온다. 이번 게임에서 이미 나온 낱말이면 '본 단어', 처음 나온 낱말이면 '새 단어'.
// 목숨 3개, 점수 = 맞힌 개수. 본 낱말이 늘어날수록 어려워진다.
// 낱말 목록은 word-quiz.js 의 것을 그대로 복사했다 (이 파일만으로 동작하도록. 갈래 정보는 쓰지 않는다)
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
 var p=x.split(':'),o={w:p[0]};if(l==='ja')o.d=p[1];WORDS[l].push(o)})})});

// 화면에 보이는 꼴. ja 는 쓰는 꼴 뒤에 괄호로 읽기 (가타카나·히라가나로만 된 말은 읽기를 붙이지 않는다)
function kata2hira(s){return String(s).replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x60)})}
function parts(lang,i){var L=WORDS[lang]?lang:'en',o=WORDS[L][i];if(!o)return {m:'',r:''};
 if(L==='ja')return {m:o.d,r:kata2hira(o.d)===o.w?'':o.w};
 if(L==='en')return {m:o.w.charAt(0).toUpperCase()+o.w.slice(1),r:''};
 return {m:o.w,r:''}}
function label(lang,i){var p=parts(lang,i);return p.r?p.m+'('+p.r+')':p.m}

// ---- 날짜 (rps-brain 과 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}

// ---- 낱말 순서 ----
// k 번째(0부터)에 다시 나온 낱말을 고를 확률
function pRep(k){return k<6?0.25:k<20?0.4:0.5}
var GAP=3,SEQN=400,LIVES=3;
// 한 단계씩: 0번째는 언제나 새 낱말. 그 뒤로는 pRep(k) 확률로 '다시 나오는 낱말'(마지막으로 나온 지 GAP 단계 이상 지난 것 중 고르게),
// 아니면 아직 안 나온 낱말 중 고르게. 안 나온 낱말이 없으면 다시 나오는 낱말로.
function makeSeq(lang,seed,n){n=n==null?SEQN:n;
 var W=(WORDS[lang]||WORDS.en).length,r=rng(seed),last={},unseen=[],seen=[],out=[],k,i;
 for(i=0;i<W;i++)unseen.push(i);
 for(k=0;k<n;k++){var elig=[],pick;
  for(i=0;i<seen.length;i++)if(k-last[seen[i]]>=GAP)elig.push(seen[i]);
  var x=r();
  if(k>0&&elig.length&&(x<pRep(k)||!unseen.length))pick=elig[Math.floor(r()*elig.length)];
  else if(unseen.length){var j=Math.floor(r()*unseen.length);pick=unseen[j];unseen[j]=unseen[unseen.length-1];unseen.pop();seen.push(pick)}
  else{pick=seen[0];for(i=1;i<seen.length;i++)if(last[seen[i]]<last[pick])pick=seen[i]} // 낱말이 3개도 안 될 때만
  last[pick]=k;out.push(pick)}
 return out}
function truth(seq,k){for(var j=0;j<k;j++)if(seq[j]===seq[k])return 'seen';return 'new'}
function truths(seq){var s={},out=[];for(var k=0;k<seq.length;k++){out.push(s[seq[k]]?'seen':'new');s[seq[k]]=1}return out}
function dailySeq(lang,day){return makeSeq(lang,hash('wm:'+lang+':'+day))}

// ---- 점수와 공유 ----
// 칭호. 글은 content JSON 의 ranks
function rank(score){return score>=60?0:score>=40?1:score>=25?2:score>=12?3:4}
var NAME={ko:'단어 기억 게임',en:'Word memory game',ja:'単語記憶ゲーム'};
var SHARE={ko:{c:function(n){return n+'개 맞힘'},f:'자유 모드'},en:{c:function(n){return n+' correct'},f:'free play'},ja:{c:function(n){return n+'問正解'},f:'フリーモード'}};
function shareText(lang,day,score,url){var S=SHARE[lang]||SHARE.en,dd=dayDate(day);
 return (NAME[lang]||NAME.en)+' '+dd.m+'/'+dd.d+'\n'+S.c(+score||0)+(url?'\n'+url:'')}
function shareFree(lang,score,url){var S=SHARE[lang]||SHARE.en;return (NAME[lang]||NAME.en)+' '+S.f+': '+S.c(+score||0)+(url?' '+url:'')}
function updateStats(stats,day,score){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,bestScore:typeof s.bestScore==='number'?s.bestScore:null,days:days};
 if(o.last===day)return o; // 같은 날 다시 하면 아무것도 바뀌지 않는다
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 var v=Math.max(0,Math.round(+score||0));
 if(o.bestScore===null||v>o.bestScore)o.bestScore=v;
 days[day]=v;
 var keys=Object.keys(days).map(Number).sort(function(a,b){return b-a});
 keys.forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

var API={WORDS:WORDS,label:label,parts:parts,rng:rng,dayNumber:dayNumber,pRep:pRep,GAP:GAP,SEQN:SEQN,LIVES:LIVES,makeSeq:makeSeq,truth:truth,truths:truths,dailySeq:dailySeq,rank:rank,shareText:shareText,shareFree:shareFree,updateStats:updateStats};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.wm,$=function(i){return document.getElementById(i)};
var L=document.documentElement.lang;if(!WORDS[L])L='en';
var KEY='wm-'+L,LOCK=700;
var store=load(),mode='d',D=null,F=null;
// 진행 중인 한 판
var G={phase:'idle',seq:null,tr:null,k:0,lives:LIVES,pts:0,locked:false,retry:false,missed:[],timers:[]};
var clock=0;
var wordEl=$('wm-word'),stageEl=$('wm-stage'),fbEl=$('wm-fb'),overEl=$('wm-over'),startBtn=$('wm-start'),playEl=$('wm-play');
var BTN={seen:$('wm-seen'),'new':$('wm-new')};
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function reduce(){return JT.reduce()}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function show(id,on){$(id).hidden=!on}
function focusEl(el){if(!el||el.hidden)return;try{el.focus({preventScroll:true})}catch(_){el.focus()}}
function today(){return dayNumber(new Date())}
function pad(n){return (n<10?'0':'')+n}
function later(fn,ms){var id=setTimeout(fn,ms);G.timers.push(id);return id}
function clearAll(){G.timers.forEach(clearTimeout);G.timers=[]}

// ---- 그리기 ----
function paintWord(){var on=G.phase==='play'&&G.seq,i=on?G.seq[G.k]:null,p=on?parts(L,i):{m:'',r:''};
 wordEl.setAttribute('data-k',on?String(G.k):'');wordEl.setAttribute('data-i',on?String(i):'');
 wordEl.querySelector('.wm-wm').textContent=p.m;wordEl.querySelector('.wm-rd').textContent=p.r?'('+p.r+')':'';
 wordEl.classList.toggle('long',Array.from(p.m).length>=8);wordEl.classList.toggle('mid',Array.from(p.m).length>=6&&Array.from(p.m).length<8);
 wordEl.classList.remove('in');
 if(on){void wordEl.offsetWidth;if(!reduce())wordEl.classList.add('in')}
 $('wm-say').textContent=on?fill(T.say,{n:G.k+1,w:label(L,i)}):''}
function paintBar(){var h='';for(var j=0;j<LIVES;j++)h+=j<G.lives?'♥':'♡';
 var lv=$('wm-lives');lv.textContent=h;lv.setAttribute('aria-label',fill(T.lives,{n:G.lives}));
 $('wm-pts').textContent=String(G.pts)}
function fb(text,cls){fbEl.className='wm-fb'+(cls?' '+cls:'');fbEl.textContent=text||''}
function setBtns(on){BTN.seen.disabled=!on;BTN['new'].disabled=!on}
function flash(cls){stageEl.classList.remove('ok','no','shake');void stageEl.offsetWidth;stageEl.classList.add(cls);
 if(cls==='no'&&!reduce())stageEl.classList.add('shake');
 clearTimeout(stageEl._ft);stageEl._ft=setTimeout(function(){stageEl.classList.remove(cls,'shake')},cls==='ok'?180:LOCK)}

// ---- 한 판 ----
function idle(){clearAll();G.phase='idle';G.locked=false;G.seq=null;G.k=0;G.lives=LIVES;G.pts=0;G.missed=[];
 show('wm-play',true);show('wm-res',false);overEl.hidden=false;startBtn.hidden=false;
 startBtn.textContent=mode==='d'?(practice!=null?T.start_p:T.start):T.start_f;
 setBtns(false);paintWord();paintBar()}
function startGame(retry){if(G.phase==='play')return;
 clearAll();G.retry=!!retry;G.k=0;G.lives=LIVES;G.pts=0;G.missed=[];G.locked=false;
 G.seq=mode==='d'?D.seq:makeSeq(L,Math.floor(Math.random()*4294967296));G.tr=truths(G.seq);
 G.phase='play';
 show('wm-res',false);show('wm-play',true);overEl.hidden=true;stageEl.classList.remove('ok','no','shake');
 fb('');setBtns(true);paintBar();paintWord();focusEl(playEl);
 try{playEl.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}}
function next(){G.k++;if(G.k>=G.seq.length){finish(true);return}paintWord();paintBar()}
function answer(a){
 if(G.phase!=='play'||G.locked)return;
 var t=G.tr[G.k];
 if(a===t){G.pts++;flash('ok');snd('tick');fb('');next();return}
 // 틀림: 목숨 하나를 잃고, 무엇이었는지 알려 준 뒤 LOCK 동안 입력을 받지 않고 다음 낱말로
 G.lives--;G.missed.push({k:G.k,i:G.seq[G.k],t:t});
 flash('no');snd('pop');paintBar();
 fb('');fb(fill(t==='seen'?T.fb_seen:T.fb_new,{w:label(L,G.seq[G.k])}),'no');
 G.locked=true;
 later(function(){G.locked=false;if(G.phase!=='play')return;if(G.lives<=0)finish(false);else next()},LOCK)}
function finish(win){clearAll();G.locked=false;setBtns(false);G.phase='done';
 var cur={score:G.pts,missed:G.missed.slice(),win:!!win};
 if(mode==='d'){var saving=practice==null&&!G.retry&&!D.stored;
  D.cur=cur;D.curStored=saving;D.rec='';D.fromLoad=false;if(saving)commit(cur)}
 else{store=load();var prev=typeof store.fbest==='number'?store.fbest:null,rec='';
  if(cur.score>0&&(prev===null||cur.score>prev)){store.fbest=cur.score;save();rec=prev===null?'first':'new'}
  F={cur:cur,rec:rec,partied:false}}
 snd('win');result(true)}

// ---- 오늘의 게임 ----
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,seq:dailySeq(L,day),stored:false,score:null,cur:null,curStored:false,rec:'',fromLoad:false,partied:false};
 if(practice==null)readStored()}
function readStored(){if(store.days&&typeof store.days[D.day]==='number'){D.stored=true;D.score=store.days[D.day];if(!D.cur)D.fromLoad=true}}
function commit(cur){store=load();var had=store.days&&typeof store.days[D.day]==='number';
 if(had){readStored();D.curStored=false;return} // 다른 탭에서 먼저 끝냈다
 var prev=typeof store.bestScore==='number'?store.bestScore:null,o=updateStats(store,D.day,cur.score);
 if(typeof store.fbest==='number')o.fbest=store.fbest;store=o;save();
 D.stored=true;D.score=cur.score;D.rec=prev===null?'first':cur.score>prev?'new':''}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function statOf(id){return $(id).parentNode}
function result(fresh){G.phase='done';var free=mode==='f';
 show('wm-play',false);show('wm-res',true);
 $('wm-res-h').textContent=free?T.res_f:(practice!=null?T.res_p:T.res_d);
 var v=free?F.cur:D.cur,sc=v?v.score:D.score;
 $('wm-score').textContent=sc!=null?String(sc):'-';
 $('wm-rank').textContent=sc!=null?T.ranks[rank(sc)]:'-';
 show('wm-win',!!(v&&v.win));
 // 틀린 낱말 (새로고침 뒤에는 남아 있지 않다)
 var ol=$('wm-missed');ol.textContent='';
 if(v)v.missed.forEach(function(m){var li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');
  b.textContent=label(L,m.i);s.textContent=m.t==='seen'?T.was_seen:T.was_new;li.appendChild(b);li.appendChild(s);ol.appendChild(li)});
 show('wm-mw',!!(v&&v.missed.length));
 statOf('wm-streak').hidden=free;statOf('wm-record').hidden=free;statOf('wm-fbest').hidden=!free;
 show('wm-dacts',!free);show('wm-facts',free);show('wm-next-w',!free&&practice==null);
 var rn=$('wm-recnote'),note=$('wm-resnote'),nt='',rt='';
 if(free){$('wm-fbest').textContent=typeof store.fbest==='number'?String(store.fbest):'-';
  rt=F.rec==='new'?T.new_fbest:F.rec==='first'?T.first:'';
  if(F.rec&&!F.partied){F.partied=true;JT.confetti($('wm-score'))}}
 else{$('wm-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
  $('wm-record').textContent=typeof store.bestScore==='number'?String(store.bestScore):'-';
  var mine=D.cur&&D.curStored;
  if(mine)rt=D.rec==='new'?T.new_rec:D.rec==='first'?T.first:'';
  if(D.cur&&!D.curStored)nt=practice!=null?T.prac_res:(D.score!=null?fill(T.retry_res,{n:D.score}):T.prac_res);
  if(mine&&!D.partied&&(D.rec==='new'||(D.rec==='first'&&D.cur.score>0))){D.partied=true;JT.confetti($('wm-score'))}
  countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000)}
 rn.textContent=rt;rn.hidden=!rt;note.textContent=nt;note.hidden=!nt;
 if(fresh)try{focusEl($(free?'wm-again':'wm-share'));$('wm-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('wm-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 낱말 순서로
 if(practice==null&&mode==='d'&&D&&G.phase!=='play'&&today()!==D.day){clearInterval(clock);store=load();initDaily();enterDaily()}}
function enterDaily(){show('wm-prac',practice!=null);
 if(D.cur||D.stored){result(false);return}
 idle()}
function enterFree(){show('wm-prac',false);clearInterval(clock);idle()}

// ---- 모드 ----
function setMode(m){if(m===mode&&D)return;
 if(G.phase==='play'){clearAll();setBtns(false)} // 하던 판은 세지 않는다
 G.phase='idle';G.locked=false;mode=m;
 $('wm-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('wm-tab-f').setAttribute('aria-pressed',m==='f'?'true':'false');
 fb('');if(m==='d')enterDaily();else enterFree()}

// ---- 입력: pointerdown / keydown 에서 바로 처리한다 (click 은 늦게 오므로 쓰지 않는다) ----
var ptr={seen:false,'new':false},ptrT={seen:0,'new':0},lastKey=-1e9;
var KEYS={ArrowLeft:'seen',s:'seen',S:'seen','1':'seen',ArrowRight:'new',n:'new',N:'new','2':'new'};
// 한글 자판 등에서 e.key 가 다른 글자일 때를 위해 자리(code)로도 본다
var CODES={KeyS:'seen',Digit1:'seen',Numpad1:'seen',KeyN:'new',Digit2:'new',Numpad2:'new'};
['seen','new'].forEach(function(a){var b=BTN[a];
 b.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;
  ptr[a]=true;clearTimeout(ptrT[a]);answer(a)});
 ['pointerup','pointercancel'].forEach(function(ev){b.addEventListener(ev,function(){clearTimeout(ptrT[a]);ptrT[a]=setTimeout(function(){ptr[a]=false},400)})});
 // click 은 위에서 이미 처리한 동작의 뒤따름이면 버리고, 그 밖(보조 기술이 보내는 click 등)일 때만 쓴다
 b.addEventListener('click',function(e){e.preventDefault();
  if(ptr[a]){ptr[a]=false;clearTimeout(ptrT[a]);return}
  if(performance.now()-lastKey<1000)return;answer(a)});
 b.addEventListener('contextmenu',function(e){e.preventDefault()})});
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
 var t=e.target,tag=t&&t.tagName;if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(t&&t.isContentEditable))return;
 var a=KEYS[e.key]||CODES[e.code];
 if(!a){if((e.key==='Enter'||e.key===' '||e.key==='Spacebar')&&t&&t.classList&&t.classList.contains('wm-b'))a=t.getAttribute('data-a');else return}
 if(G.phase!=='play')return; // 게임 밖에서는 화살표 스크롤 등을 막지 않는다
 e.preventDefault();if(e.repeat)return;
 lastKey=performance.now();answer(a)});
document.addEventListener('keyup',function(e){var t=e.target;if((e.key===' '||e.key==='Spacebar')&&t&&t.classList&&t.classList.contains('wm-b'))e.preventDefault()});
// 시간 제한이 없으므로 다른 화면으로 넘어가도 판을 취소하지 않는다

startBtn.addEventListener('click',function(){startGame(false)});
$('wm-tab-d').addEventListener('click',function(){setMode('d')});
$('wm-tab-f').addEventListener('click',function(){setMode('f')});
$('wm-to-f').addEventListener('click',function(){setMode('f');focusEl(startBtn)});
$('wm-retry').addEventListener('click',function(){startGame(true)});
$('wm-again').addEventListener('click',function(){startGame(false)});
$('wm-share').addEventListener('click',function(){
 var sc=practice!=null?(D.cur&&D.cur.score):(D.score!=null?D.score:D.cur&&D.cur.score);if(sc==null)return;share(shareText(L,D.day,sc,URL_))});
$('wm-share-f').addEventListener('click',function(){if(F)share(shareFree(L,F.cur.score,URL_))});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();enterDaily();
window.__wm={state:function(){var on=G.phase==='play'&&G.seq;return {mode:mode,phase:G.phase,k:G.k,i:on?G.seq[G.k]:null,truth:on?G.tr[G.k]:null,
  lives:G.lives,pts:G.pts,locked:G.locked,practice:mode==='d'&&(practice!=null||G.retry),day:D?D.day:null,store:JSON.parse(JSON.stringify(store))}}};
})();
