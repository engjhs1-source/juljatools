(function(){
// ---- 사자성어 맞추기 / 四字熟語パズル / Idiom builder ----
// 뜻을 보고 8개의 조각 가운데 맞는 조각을 순서대로 눌러 빈칸을 채운다.
// 조각 단위: ko 음절 4개, ja 한자 4개, en 낱말 3~5개
// 문항: ko '한글|漢字|뜻', ja '漢字|읽기|뜻', en '낱말들|뜻'
var RAW={
ko:[
'고진감래|苦盡甘來|고생 끝에 즐거운 날이 온다.',
'동문서답|東問西答|묻는 말에 전혀 엉뚱한 대답을 한다.',
'일석이조|一石二鳥|한 가지 일로 두 가지 이득을 본다.',
'유비무환|有備無患|미리 준비해 두면 걱정할 일이 없다.',
'다다익선|多多益善|많으면 많을수록 더 좋다.',
'새옹지마|塞翁之馬|좋은 일과 나쁜 일은 늘 바뀌어 미리 알 수 없다.',
'죽마고우|竹馬故友|어릴 때부터 함께 놀며 자란 오랜 친구.',
'금상첨화|錦上添花|좋은 일에 또 좋은 일이 더해진다.',
'설상가상|雪上加霜|어려운 일에 또 나쁜 일이 겹친다.',
'이심전심|以心傳心|말하지 않아도 마음과 마음이 서로 통한다.',
'작심삼일|作心三日|굳게 먹은 마음이 사흘을 가지 못한다.',
'우왕좌왕|右往左往|이리저리 오가며 갈피를 잡지 못한다.',
'십중팔구|十中八九|열에 여덟아홉은 틀림없이 그렇다.',
'자업자득|自業自得|자기가 한 일의 결과를 자기가 받는다.',
'동고동락|同苦同樂|괴로움과 즐거움을 함께한다.',
'대기만성|大器晩成|크게 될 사람은 늦게 이루어진다.',
'일취월장|日就月將|날마다 달마다 실력이 쑥쑥 자란다.',
'전화위복|轉禍爲福|나쁜 일이 오히려 좋은 일의 계기가 된다.',
'역지사지|易地思之|상대의 처지에서 생각해 본다.',
'온고지신|溫故知新|옛것을 익혀 새로운 것을 안다.',
'청출어람|靑出於藍|제자가 스승보다 더 나아진다.',
'형설지공|螢雪之功|어려운 형편에서도 꾸준히 공부한 보람.',
'우공이산|愚公移山|꾸준히 노력하면 큰일도 이룰 수 있다.',
'칠전팔기|七顚八起|여러 번 실패해도 굽히지 않고 다시 일어선다.',
'백발백중|百發百中|하는 일이나 예상이 모두 들어맞는다.',
'오리무중|五里霧中|일이 어떻게 되어 가는지 전혀 알 수 없다.',
'막상막하|莫上莫下|실력이 비슷해 누가 낫다고 하기 어렵다.',
'박학다식|博學多識|배운 것이 많고 아는 것이 많다.',
'사필귀정|事必歸正|모든 일은 결국 바른길로 돌아간다.',
'선견지명|先見之明|앞일을 미리 내다보는 슬기.',
'심사숙고|深思熟考|깊이 생각하고 신중하게 고민한다.',
'안하무인|眼下無人|잘난 체하며 남을 업신여긴다.',
'어부지리|漁夫之利|둘이 다투는 사이에 엉뚱한 사람이 이익을 얻는다.',
'언중유골|言中有骨|예사로운 말 속에 단단한 뜻이 숨어 있다.',
'오매불망|寤寐不忘|자나 깨나 잊지 못한다.',
'용두사미|龍頭蛇尾|처음은 거창하나 끝은 보잘것없다.',
'유유상종|類類相從|비슷한 사람끼리 서로 어울린다.',
'이구동성|異口同聲|여러 사람이 한목소리로 같은 말을 한다.',
'일편단심|一片丹心|변하지 않는 한결같은 참된 마음.',
'자화자찬|自畫自讚|자기가 한 일을 스스로 자랑한다.',
'적반하장|賊反荷杖|잘못한 사람이 도리어 큰소리를 친다.',
'조삼모사|朝三暮四|눈앞의 차이만 알고 결과가 같은 것은 모른다.',
'주객전도|主客顚倒|중요한 것과 덜 중요한 것이 뒤바뀐다.',
'천생연분|天生緣分|하늘이 정해 준 것처럼 꼭 맞는 짝.',
'천고마비|天高馬肥|하늘이 맑고 높으며 먹을 것이 풍성한 가을.',
'청천벽력|靑天霹靂|뜻밖에 갑자기 일어난 큰일.',
'표리부동|表裏不同|겉으로 드러난 것과 속마음이 다르다.',
'풍전등화|風前燈火|매우 위태로운 처지에 놓여 있다.',
'학수고대|鶴首苦待|몹시 애타게 기다린다.',
'허심탄회|虛心坦懷|속마음을 숨김없이 털어놓는다.',
'호시탐탐|虎視眈眈|기회를 노리며 가만히 지켜본다.',
'횡설수설|橫說竪說|조리 없이 이 말 저 말을 늘어놓는다.',
'희로애락|喜怒哀樂|기쁨과 노여움, 슬픔과 즐거움.',
'각양각색|各樣各色|저마다 모양과 빛깔이 다르다.',
'감언이설|甘言利說|귀가 솔깃하도록 꾀는 달콤한 말.',
'견물생심|見物生心|물건을 보면 갖고 싶은 마음이 생긴다.',
'결자해지|結者解之|일을 벌인 사람이 끝까지 해결해야 한다.',
'과유불급|過猶不及|정도를 지나치면 모자란 것과 같다.',
'군계일학|群鷄一鶴|많은 사람 가운데 유난히 뛰어난 한 사람.',
'금시초문|今始初聞|이제 처음으로 듣는 이야기.',
'기고만장|氣高萬丈|일이 잘 풀려 우쭐하며 뽐낸다.',
'노심초사|勞心焦思|몹시 마음을 쓰며 애를 태운다.',
'다재다능|多才多能|재주와 능력이 여러 가지로 많다.',
'대동소이|大同小異|큰 차이 없이 거의 비슷하다.',
'동상이몽|同床異夢|함께 지내면서도 서로 다른 생각을 한다.',
'마이동풍|馬耳東風|남의 말을 귀담아듣지 않고 흘려버린다.',
'무용지물|無用之物|아무 쓸모가 없는 물건.',
'박장대소|拍掌大笑|손뼉을 치며 크게 웃는다.',
'반신반의|半信半疑|어느 정도 믿으면서도 한편으로 의심한다.',
'비일비재|非一非再|같은 일이 한두 번이 아니고 자주 있다.',
'시시비비|是是非非|옳고 그름을 하나하나 따진다.',
'십시일반|十匙一飯|여럿이 조금씩 보태면 한 사람을 돕기 쉽다.',
'아전인수|我田引水|자기에게 이로운 쪽으로만 생각하고 행동한다.',
'애지중지|愛之重之|매우 사랑하고 소중하게 여긴다.',
'우유부단|優柔不斷|망설이기만 하고 결단을 내리지 못한다.',
'인산인해|人山人海|사람이 셀 수 없이 많이 모인 모습.',
'일사천리|一瀉千里|일이 막힘없이 빠르게 진행된다.',
'자급자족|自給自足|필요한 것을 스스로 마련하여 쓴다.',
'천진난만|天眞爛漫|꾸밈없이 순진하고 밝다.',
'팔방미인|八方美人|여러 방면에 두루 뛰어난 사람.'
],
ja:[
'一石二鳥|いっせきにちょう|一つのことをして二つの得をすること。',
'以心伝心|いしんでんしん|言葉にしなくても気持ちが通じ合うこと。',
'十人十色|じゅうにんといろ|考え方や好みは人によってそれぞれ違うこと。',
'七転八起|しちてんはっき|何度失敗してもあきらめずに立ち上がること。',
'自業自得|じごうじとく|自分のしたことの報いを自分が受けること。',
'一期一会|いちごいちえ|一生に一度の出会いを大切にすること。',
'温故知新|おんこちしん|昔のことを学んで新しい考えを得ること。',
'四面楚歌|しめんそか|周りに味方がいなくて孤立すること。',
'一生懸命|いっしょうけんめい|全力で物事に取り組むこと。',
'異口同音|いくどうおん|多くの人が口をそろえて同じことを言うこと。',
'不言実行|ふげんじっこう|あれこれ言わずにやるべきことを黙ってすること。',
'試行錯誤|しこうさくご|失敗を重ねながらよい方法を見つけていくこと。',
'臨機応変|りんきおうへん|その場の状況に合わせて適切に対応すること。',
'半信半疑|はんしんはんぎ|本当かどうか、信じきれずに迷うこと。',
'千差万別|せんさばんべつ|種類や違いがさまざまにあること。',
'大器晩成|たいきばんせい|大物は時間をかけて遅く完成すること。',
'電光石火|でんこうせっか|動きがきわめて素早いこと。',
'前代未聞|ぜんだいみもん|今までに一度も聞いたことがないこと。',
'一心同体|いっしんどうたい|二人以上が気持ちを一つにして固く結びつくこと。',
'心機一転|しんきいってん|気持ちをすっかり切りかえること。',
'用意周到|よういしゅうとう|準備が行き届いていて手抜かりがないこと。',
'意気投合|いきとうごう|互いの気持ちがぴったり合うこと。',
'天真爛漫|てんしんらんまん|飾らず無邪気で明るいこと。',
'晴耕雨読|せいこううどく|田畑で働き、天気の悪い日は書物に親しむのどかな暮らし。',
'花鳥風月|かちょうふうげつ|自然の美しい景色や、それを楽しむ風流。',
'起承転結|きしょうてんけつ|文章や話の組み立ての四つの段階。',
'喜怒哀楽|きどあいらく|うれしさや腹立ち、悲しさなど、人のさまざまな感情。',
'自画自賛|じがじさん|自分で自分のことをほめること。',
'一喜一憂|いっきいちゆう|状況が変わるたびに、うれしがったり心配したりすること。',
'右往左往|うおうさおう|あわててあちこち動き回り、まとまらないこと。',
'我田引水|がでんいんすい|自分に都合のよいように話を運ぶこと。',
'本末転倒|ほんまつてんとう|大事なこととそうでないことを取り違えること。',
'適材適所|てきざいてきしょ|その人の能力に合った役目につけること。',
'東奔西走|とうほんせいそう|目的のためにあちこち忙しくかけ回ること。',
'一進一退|いっしんいったい|よくなったり悪くなったりをくり返すこと。',
'縦横無尽|じゅうおうむじん|思う存分、好きなように振る舞うこと。',
'優柔不断|ゆうじゅうふだん|ぐずぐずして物事をなかなか決められないこと。',
'意味深長|いみしんちょう|表に出ない奥深い含みがあること。',
'公明正大|こうめいせいだい|隠しごとがなく正しく堂々としていること。',
'終始一貫|しゅうしいっかん|始めから終わりまで態度が変わらないこと。',
'初志貫徹|しょしかんてつ|最初に決めた目標を最後までやり通すこと。',
'無我夢中|むがむちゅう|ほかのことを忘れるほど一つのことに熱中すること。',
'危機一髪|ききいっぱつ|ほんの少しの差で大変なことになりそうな状態。',
'五里霧中|ごりむちゅう|手がかりがなく、どうしてよいかわからないこと。',
'大同小異|だいどうしょうい|細かな違いはあっても大体は同じであること。',
'付和雷同|ふわらいどう|自分の考えがなく、すぐ他人の意見に従うこと。',
'馬耳東風|ばじとうふう|人の意見や忠告を気にとめず聞き流すこと。',
'竜頭蛇尾|りゅうとうだび|初めは勢いがよいが終わりはふるわないこと。',
'針小棒大|しんしょうぼうだい|ささいなことを大げさに言うこと。',
'朝三暮四|ちょうさんぼし|目先の違いにこだわり、結果が同じことに気づかないこと。',
'一朝一夕|いっちょういっせき|ほんのわずかな時間や日数。',
'三寒四温|さんかんしおん|冬から春にかけて寒い日と暖かい日がくり返すこと。',
'老若男女|ろうにゃくなんにょ|年齢や性別に関係なく、あらゆる人。',
'森羅万象|しんらばんしょう|宇宙に存在するすべてのもの。',
'文武両道|ぶんぶりょうどう|勉強と運動の両方にすぐれていること。',
'切磋琢磨|せっさたくま|仲間と励まし合って互いに向上すること。',
'一部始終|いちぶしじゅう|ある出来事のはじめから終わりまでの細かないきさつ。',
'一長一短|いっちょういったん|よいところもあれば悪いところもあること。',
'十中八九|じっちゅうはっく|ほとんど確実であること。',
'千載一遇|せんざいいちぐう|めったに訪れないよい機会。',
'単純明快|たんじゅんめいかい|わかりやすく、はっきりしていること。',
'日進月歩|にっしんげっぽ|技術などが絶え間なく発展していくこと。',
'自由自在|じゆうじざい|思いのままにできること。',
'前人未到|ぜんじんみとう|まだだれも足を踏み入れていないこと。',
'誠心誠意|せいしんせいい|まごころをこめて物事にあたること。',
'一致団結|いっちだんけつ|多くの人が心を合わせてまとまること。',
'二束三文|にそくさんもん|値段がとても安いこと。',
'有名無実|ゆうめいむじつ|名ばかりで中身が伴わないこと。',
'空前絶後|くうぜんぜつご|過去にも例がなく、これからもないほど珍しいこと。',
'古今東西|ここんとうざい|いつの時代でも、どこの場所でも。',
'時期尚早|じきしょうそう|まだその時ではなく、早すぎること。',
'一目瞭然|いちもくりょうぜん|ひと目見ただけではっきりわかること。',
'理路整然|りろせいぜん|話の筋道がきちんと通っていること。',
'奇想天外|きそうてんがい|普通では思いつかないほど変わっていること。',
'和洋折衷|わようせっちゅう|日本風と西洋風をほどよく取り合わせること。',
'唯一無二|ゆいいつむに|ただ一つだけで、ほかに同じものがないこと。',
'順風満帆|じゅんぷうまんぱん|物事がすべて順調に進むこと。',
'言行一致|げんこういっち|言うこととすることが同じであること。',
'一心不乱|いっしんふらん|一つのことに集中して、ほかに気を取られないこと。',
'自問自答|じもんじとう|自分に問いかけて、その答えを自分で出すこと。'
],
en:[
'break the ice|Start a friendly conversation so that people feel relaxed.',
'piece of cake|Something that is very easy to do.',
'lend a hand|Help someone with a task.',
'once in a blue moon|Very rarely.',
'spill the beans|Reveal a secret too early.',
'call it a day|Stop working on something for now.',
'beat around the bush|Avoid saying what you mean directly.',
'the best of both worlds|The advantages of two different things at once.',
'get out of hand|Become impossible to control.',
'on the same page|In agreement and sharing an understanding.',
'back to square one|Starting again from the beginning after a setback.',
'the last straw|The final problem that makes someone lose patience.',
'add fuel to the fire|Make a bad situation even worse.',
'a dime a dozen|Very common and of little value.',
'easier said than done|Much harder to do than it sounds.',
'get the ball rolling|Start an activity or process.',
'in hot water|In trouble.',
'jump on the bandwagon|Join something because it has become popular.',
'keep an eye on|Watch something or someone carefully.',
'let sleeping dogs lie|Leave an old problem alone instead of stirring it up.',
'miss the boat|Lose a chance by acting too late.',
'on thin ice|In a risky situation where one mistake could cause trouble.',
'see eye to eye|Fully agree with someone.',
'sit on the fence|Avoid choosing a side.',
'the tip of the iceberg|A small visible part of a much bigger problem.',
'throw in the towel|Admit defeat and give up.',
'when pigs fly|Something that will never happen.',
'burn the midnight oil|Stay up very late working or studying.',
'go the extra mile|Make more effort than is expected.',
'hit the sack|Go to bed.',
'let off steam|Release strong feelings or built-up energy.',
'make ends meet|Have just enough money to pay for what you need.',
'no pain no gain|You have to work hard to achieve something.',
'steal the show|Attract the most attention at an event.',
'the elephant in the room|An obvious problem that nobody wants to talk about.',
'cut to the chase|Get straight to the point.',
'face the music|Accept the consequences of your actions.',
'actions speak louder than words|What you do matters more than what you say.',
'better late than never|Doing something after the expected time beats not doing it at all.',
'practice makes perfect|Doing something often is how you become skilled at it.',
'learn the ropes|Find out how a new job or activity works.',
'hit the road|Leave and start a journey.',
'in the same boat|Sharing a difficult situation with others.',
'on cloud nine|Extremely happy.',
'play it by ear|Decide what to do as things happen, without a plan.',
'ring a bell|Sound familiar.',
'take a rain check|Politely decline now and suggest another time.',
'through thick and thin|In good times and bad, without giving up on someone.',
'a drop in the bucket|An amount far too small to make a difference.',
'a fish out of water|Someone who feels uncomfortable in an unfamiliar place.',
'barking up the wrong tree|Pursuing a mistaken idea or blaming an innocent person.',
'bend over backwards|Try very hard to help or please someone.',
'as cool as a cucumber|Very calm, especially under pressure.',
'get cold feet|Become nervous and back out of a plan.',
'give someone the cold shoulder|Deliberately ignore a person or treat them in an unfriendly way.',
'have a change of heart|Decide differently from before.',
'hold your horses|Wait and do not rush.',
'it takes two to tango|Both people involved share the responsibility.',
'keep your chin up|Stay cheerful when times are hard.',
'leave no stone unturned|Try every possible way to find or achieve something.',
'pay through the nose|Be charged far too much for something.',
'read between the lines|Find the hidden meaning in what is said or written.',
'save for a rainy day|Put money aside for a future time of need.',
'turn over a new leaf|Start behaving in a better way.',
'let your hair down|Relax and enjoy yourself.',
'make a long story short|Skip the details and get to the point.',
'not my cup of tea|Something I do not enjoy or find interesting.',
'rule of thumb|A rough practical guide based on experience.',
'the whole nine yards|Everything, with nothing left out.',
'go with the flow|Relax and accept whatever happens.',
'a needle in a haystack|Something that is very hard to find.',
'water under the bridge|Past problems that no longer matter.',
'wild goose chase|A hopeless search for something that cannot be found.',
'food for thought|Something worth thinking about carefully.',
'the icing on the cake|An extra good thing on top of something already good.',
'keep your fingers crossed|Hope for good luck.',
'by word of mouth|Passed on by people telling each other.',
'heart of gold|A very kind and generous nature.',
'break new ground|Do something no one has done before.',
'head over heels|Completely in love.'
]};
var ITEMS={};
Object.keys(RAW).forEach(function(l){ITEMS[l]=RAW[l].map(function(s){var p=s.split('|');
 return l==='ko'?{w:p[0],h:p[1],m:p[2]}:l==='ja'?{w:p[0],y:p[1],m:p[2]}:{w:p[0],m:p[1]}})});

var NT=8,N=5;
// 답을 조각으로: ko·ja 한 글자씩, en 낱말마다
function parts(lang,i){var w=ITEMS[lang][i].w;return lang==='en'?w.split(' '):Array.from(w)}

// ---- 난수 ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}

// ---- 조각 ----
// 그 언어의 모든 조각(겹치지 않게, 문항 순서대로)
var POOL={};
function pool(lang){if(POOL[lang])return POOL[lang];var seen={},a=[];
 ITEMS[lang].forEach(function(o,i){parts(lang,i).forEach(function(u){if(!seen[u]){seen[u]=1;a.push(u)}})});return POOL[lang]=a}
// 8개 조각: 답의 조각 전부 + 다른 문항의 조각(답의 어떤 조각과도 다르고 서로 다름). 답이 원래 순서로 맨 앞에 오지 않게 섞는다.
function tiles(lang,i,seed){var p=parts(lang,i),r=rng(hash(lang+':tiles:'+i+':'+seed)),ans={};
 p.forEach(function(u){ans[u]=1});
 var cand=shuffle(pool(lang).filter(function(u){return !ans[u]}),r),out=p.concat(cand.slice(0,NT-p.length));
 do{shuffle(out,r)}while(p.every(function(u,k){return out[k]===u}));
 return out}
// 칸마다 맞았는지 (같은 조각은 서로 바꿔 놓아도 맞다)
function check(lang,i,picked){var p=parts(lang,i);return p.map(function(u,k){return !!picked&&picked[k]===u})}

// ---- 날짜와 오늘의 다섯 문제 ----
var DAY=864e5,EPOCH=Date.UTC(2026,0,1);
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}
// 문항을 두 무리로 나눠 짝수 날과 홀수 날이 따로 쓴다 → 이어진 이틀은 겹치지 않는다.
// 한 무리 안에서는 한 바퀴(무리 크기 / 5 일) 동안 같은 문항이 다시 나오지 않는다.
var HALF={};
function halves(lang){if(HALF[lang])return HALF[lang];var ids=ITEMS[lang].map(function(_,i){return i});
 shuffle(ids,rng(hash(lang+':split')));var k=Math.ceil(ids.length/2);return HALF[lang]=[ids.slice(0,k),ids.slice(k)]}
function dailySet(lang,day){var p=((day%2)+2)%2,k=Math.floor(day/2),grp=halves(lang)[p],per=Math.floor(grp.length/N),cyc=Math.floor(k/per),pos=k-cyc*per;
 return shuffle(grp.slice(),rng(hash(lang+':day:'+p+':'+cyc))).slice(pos*N,pos*N+N)}
// 자유 연습 순서: 모든 문항을 한 번씩
function practiceOrder(lang,seed){return shuffle(ITEMS[lang].map(function(_,i){return i}),rng(seed))}

// ---- 점수와 기록 (초성 퀴즈와 같은 정의) ----
// tries: 채점한 횟수(맞힌 시도 포함)
function mark(tries,hinted,solved){return !solved?'x':(tries<=1&&!hinted)?'a':'b'}
var NAME={ko:'사자성어 맞추기',en:'Idiom builder',ja:'四字熟語パズル'},EMO={a:'🟩',b:'🟨',x:'⬜'};
function shareText(lang,day,marks,url){var m=Array.isArray(marks)?marks:String(marks).split(''),dd=dayDate(day),n=0;
 m.forEach(function(x){if(x!=='x')n++});
 return NAME[lang]+' '+dd.m+'/'+dd.d+'  '+n+'/'+m.length+'\n'+m.map(function(x){return EMO[x]||EMO.x}).join('')+(url?'\n'+url:'')}
function updateStats(stats,day,marks){var s=stats&&typeof stats==='object'?stats:{},days={},k;
 for(k in (s.days||{}))days[k]=s.days[k];
 var o={last:typeof s.last==='number'?s.last:null,streak:+s.streak||0,best:+s.best||0,days:days};
 if(o.last===day)return o;
 o.streak=o.last===day-1?o.streak+1:1;o.best=Math.max(o.best,o.streak);o.last=day;
 days[day]=Array.isArray(marks)?marks.join(''):String(marks);
 var keys=Object.keys(days).map(Number).sort(function(a,b){return b-a});
 keys.forEach(function(d,i){if(i>=60||d<=day-60)delete days[d]});
 return o}

var API={ITEMS:ITEMS,rng:rng,dayNumber:dayNumber,mark:mark,updateStats:updateStats,parts:parts,tiles:tiles,check:check,
 dailySet:dailySet,shareText:shareText,practiceOrder:practiceOrder};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.ij,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var IT=ITEMS[L],MAXMISS=3,MAXHINT=2;
var KEY='ij-'+L,store=load();
var mode='d',D=null,F=null,cur=null,clock=0;
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
var slotsEl=$('ij-slots'),tilesEl=$('ij-tiles'),clueEl=$('ij-clue'),fbEl=$('ij-fb'),nx=$('ij-nx'),SB=[],TB=[];
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function reduce(){return JT.reduce()}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function show(id,on){$(id).hidden=!on}
function focusEl(b){if(!b||b.hidden)return;try{b.focus({preventScroll:true})}catch(_){b.focus()}}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
// 온전한 표기: ko 고진감래(苦盡甘來), ja 一石二鳥(いっせきにちょう), en 그대로
function full(i){var o=IT[i];return L==='ko'?o.w+'('+o.h+')':L==='ja'?o.w+'('+o.y+')':o.w}
function praise(){var p=T.praise;return p[Math.floor(Math.random()*p.length)]}

// ---- 한 문제 ----
function newRound(i,seed){var p=parts(L,i),f=function(){return p.map(function(){return false})};
 return {i:i,p:p,tiles:tiles(L,i,seed),slots:p.map(function(){return null}),locked:f(),hintK:f(),rev:f(),res:null,
  miss:0,hints:0,hinted:false,phase:'play',solved:null,fb:['',''],timer:0}}
function usedMap(c){var u={};c.slots.forEach(function(t){if(t!=null)u[t]=1});return u}
function okAt(c,k){return c.slots[k]!=null&&c.tiles[c.slots[k]]===c.p[k]}
function missing(c){var n=0;c.p.forEach(function(_,k){if(!c.locked[k]&&!okAt(c,k))n++});return n}
function canHint(c){return !!c&&c.phase==='play'&&c.hints<MAXHINT&&missing(c)>=2}
function setFb(c,text,kind){c.fb=[text,kind||''];if(c===cur){fbEl.textContent=text;fbEl.className='ij-fb'+(kind?' '+kind:'')}}

// 문제가 바뀔 때만 칸과 조각 버튼을 새로 만든다
function build(){var c=cur,en=L==='en';
 clueEl.setAttribute('data-i',String(c.i));$('ij-mt').textContent=IT[c.i].m;
 slotsEl.className='ij-slots'+(en?' en':'');tilesEl.className='ij-tiles'+(en?' en':'');
 slotsEl.textContent='';tilesEl.textContent='';SB=[];TB=[];
 c.p.forEach(function(_,k){var b=el('button','ij-slot');b.type='button';b.setAttribute('data-k',String(k));
  b.addEventListener('click',function(){unpick(k)});slotsEl.appendChild(b);SB.push(b)});
 c.tiles.forEach(function(u,j){var b=el('button','ij-tile',u);b.type='button';b.setAttribute('data-t',String(j));b.setAttribute('aria-keyshortcuts',String(j+1));
  if(!en)b.setAttribute('lang',L);b.addEventListener('click',function(){pick(j)});tilesEl.appendChild(b);TB.push(b)});
 paint()}
function paint(){var c=cur;if(!c)return;var used=usedMap(c),play=c.phase==='play';
 SB.forEach(function(b,k){var t=c.slots[k],u=t==null?'':c.tiles[t],cls='ij-slot';
  if(t!=null)cls+=' fill';
  if(c.phase==='shown'&&c.res&&t!=null)cls+=c.res[k]?' ok':' no';
  else if(c.rev[k])cls+=' rev';
  else if(c.hintK[k])cls+=' hint';
  else if(c.locked[k])cls+=' ok';
  b.className=cls;b.textContent=u;
  var lab=fill(T.slot,{k:k+1,n:c.p.length,t:u||T.blank});if(c.locked[k]&&c.phase!=='done')lab+=', '+T.locked;
  b.setAttribute('aria-label',lab);b.setAttribute('aria-disabled',(play&&t!=null&&!c.locked[k])?'false':'true')});
 TB.forEach(function(b,j){var on=!!used[j];b.className='ij-tile'+(on?' used':'');
  b.setAttribute('aria-label',c.tiles[j]+(on?', '+T.used:''));b.setAttribute('aria-disabled',(play&&!on)?'false':'true')});
 var done=c.phase==='done';
 show('ij-hint',!done);show('ij-clear',!done);show('ij-skip',!done);nx.hidden=!done;
 $('ij-hint').disabled=!canHint(c);$('ij-clear').disabled=!play||!c.slots.some(function(t,k){return t!=null&&!c.locked[k]});$('ij-skip').disabled=false;
 if(done)nx.textContent=mode==='d'&&D.marks.length>=N?T.to_res:T.next;
 $('ij-hint').textContent=fill(T.hint,{n:MAXHINT-c.hints})}

function pick(j){var c=cur;if(!c||c.phase!=='play'||usedMap(c)[j]||!(j>=0&&j<NT))return;
 var k=c.slots.indexOf(null);if(k<0)return;c.slots[k]=j;snd('tick');
 if(c.slots.indexOf(null)<0){evaluate(c);return}
 if(c.fb[1]==='no'||c.fb[1]==='info')setFb(c,'');paint()}
function unpick(k){var c=cur;if(!c||c.phase!=='play'||c.locked[k]||c.slots[k]==null)return;c.slots[k]=null;paint()}
function back(){var c=cur;if(!c||c.phase!=='play')return;for(var k=c.p.length-1;k>=0;k--)if(c.slots[k]!=null&&!c.locked[k]){unpick(k);return}}
function clearAll(){var c=cur;if(!c||c.phase!=='play')return;c.slots=c.slots.map(function(t,k){return c.locked[k]?t:null});paint()}
// 다 채우면 채점: 다 맞으면 끝, 아니면 맞은 칸·틀린 칸을 잠깐 보여 준 뒤 틀린 칸만 비운다
function evaluate(c){var r=check(L,c.i,c.slots.map(function(t){return t==null?null:c.tiles[t]}));
 if(r.every(Boolean)){finish(c,true);return}
 c.miss++;c.res=r;c.phase='shown';
 var right=r.filter(Boolean).length,left=MAXMISS-c.miss;
 setFb(c,left>0?fill(T.wrong,{r:right,n:c.p.length,left:left}):T.last,'no');
 if(c===cur){paint();shake()}
 if(reduce())settle(c);else c.timer=setTimeout(function(){settle(c)},900)}
function settle(c){clearTimeout(c.timer);if(c.phase!=='shown')return;
 c.res.forEach(function(ok,k){if(ok)c.locked[k]=true;else c.slots[k]=null});c.res=null;c.phase='play';
 if(c.miss>=MAXMISS){finish(c,false);return}
 if(c===cur)paint()}
function shake(){if(reduce())return;slotsEl.classList.remove('shake');void slotsEl.offsetWidth;slotsEl.classList.add('shake')}
function hint(){var c=cur;if(!canHint(c))return;var k=-1,j=-1,kk,u,used;
 for(kk=0;kk<c.p.length;kk++)if(!c.locked[kk]&&!okAt(c,kk)){k=kk;break}
 if(k<0)return;u=c.p[k];c.slots[k]=null;used=usedMap(c);
 for(kk=0;kk<NT;kk++)if(c.tiles[kk]===u&&!used[kk]){j=kk;break}
 // 남은 조각이 없으면 다른 칸(잠기지 않은)에서 가져온다. 그 칸에 틀리게 놓인 것을 먼저
 if(j<0)for(var pass=0;pass<2&&j<0;pass++)for(kk=0;kk<c.p.length;kk++){var t=c.slots[kk];
  if(t!=null&&!c.locked[kk]&&c.tiles[t]===u&&(pass===1||!okAt(c,kk))){j=t;c.slots[kk]=null;break}}
 if(j<0)return;
 c.slots[k]=j;c.locked[k]=true;c.hintK[k]=true;c.hints++;c.hinted=true;
 if(c.slots.indexOf(null)<0){evaluate(c);return}
 paint();if(!canHint(c)&&document.activeElement===$('ij-hint'))focusFirstTile()}
function skip(){var c=cur;if(!c||c.phase==='done')return;finish(c,false)}
// 끝: 맞히면 모두 잠그고, 못 맞히면 정답을 칸에 보여 준다
function finish(c,solved){clearTimeout(c.timer);c.res=null;c.solved=solved;c.phase='done';
 if(!solved){var taken={};c.slots=c.slots.map(function(t,k){if(c.locked[k]&&t!=null){taken[t]=1;return t}return null});
  c.slots=c.slots.map(function(t,k){if(t!=null)return t;c.rev[k]=true;for(var j=0;j<NT;j++)if(!taken[j]&&c.tiles[j]===c.p[k]){taken[j]=1;return j}return null})}
 c.locked=c.p.map(function(){return true});
 if(solved){setFb(c,praise()+' '+full(c.i),'ok');snd('pop')}else setFb(c,fill(T.reveal,{a:full(c.i)}),'rev');
 if(c.mode==='d')endD(c);else endF(c);
 if(c===cur){paint();focusEl(nx)}}
function focusFirstTile(){var c=cur;if(!c)return;var used=usedMap(c);for(var j=0;j<TB.length;j++)if(!used[j]){focusEl(TB[j]);return}}
function display(c){if(cur&&cur!==c&&cur.phase==='shown')settle(cur);cur=c;build();fbEl.textContent=c.fb[0];fbEl.className='ij-fb'+(c.fb[1]?' '+c.fb[1]:'')}

// ---- 오늘의 다섯 문제 ----
function today(){return dayNumber(new Date())}
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,set:dailySet(L,day),i:0,marks:[],cur:null,stored:false};
 if(practice!=null)return;
 var done=store.days&&store.days[day];
 if(done){D.marks=String(done).split('').slice(0,N);D.i=N;D.stored=true;return}
 // 풀다 만 오늘의 문제: 끝낸 문제까지 이어서
 var p=store.cur;if(p&&typeof p==='object'&&p.d===day){var m=String(p.m||'').replace(/[^abx]/g,'').slice(0,N).split('').filter(Boolean);
  D.marks=m;D.i=m.length;if(D.i>=N)commit()}}
function commit(){if(D.stored||practice!=null)return;store=updateStats(store,D.day,D.marks);save();D.stored=true}
function saveProgress(){if(practice!=null||D.stored)return;
 if(D.marks.length>=N){commit();return}
 store.cur={d:D.day,m:D.marks.join('')};save()}
function startD(){if(D.i>=N){result();return}
 var c=newRound(D.set[D.i],D.day*10+D.i);c.mode='d';D.cur=c;display(c);progress()}
function endD(c){if(c!==D.cur)return;D.marks[D.i]=mark(c.miss+1,c.hinted,c.solved);saveProgress();progress()}
function nextD(){if(!D.cur||D.cur.phase!=='done')return;D.i=D.marks.length;if(D.i>=N){result();return}startD();focusFirstTile()}
function progress(){$('ij-prog').textContent=fill(T.prog,{i:Math.min(D.i+1,N),n:N});
 var dots=$('ij-dots').children;for(var j=0;j<dots.length;j++)dots[j].className=D.marks[j]?'m-'+D.marks[j]:(j===D.i?'now':'')}
function result(){commit();
 show('ij-play',false);show('ij-res',true);
 var n=D.marks.filter(function(x){return x!=='x'}).length;
 $('ij-marks').textContent=D.marks.map(function(x){return EMO[x]||EMO.x}).join('');
 $('ij-marks').setAttribute('aria-label',fill(T.marks_label,{n:n}));
 $('ij-score').textContent=n+' / '+N;
 $('ij-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 show('ij-next-w',practice==null);
 // 못 맞힌 것을 먼저
 var ol=$('ij-list'),ord=D.set.map(function(_,i){return i});ol.textContent='';
 ord.sort(function(x,y){return ((D.marks[x]!=='x')-(D.marks[y]!=='x'))||x-y});
 ord.forEach(function(k){var i=D.set[k],m=D.marks[k]||'x',li=el('li','m-'+m);
  li.appendChild(el('span','ij-tag',(EMO[m]||EMO.x)+' '+T.tags[m]));
  var b=el('p','ij-lw',full(i));if(L!=='en')b.setAttribute('lang',L);li.appendChild(b);
  li.appendChild(el('p','ij-lm',IT[i].m));ol.appendChild(li)});
 if(n===N&&!D.partied){D.partied=true;if(!D.fromLoad){JT.confetti($('ij-marks'));snd('win')}}
 countdown();clearInterval(clock);if(practice==null)clock=setInterval(countdown,1000);
 if(!D.fromLoad)try{focusEl($('ij-share'));$('ij-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 D.fromLoad=false}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function pad(n){return (n<10?'0':'')+n}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('ij-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 문제로
 if(practice==null&&mode==='d'&&D&&D.i>=N&&today()!==D.day){clearInterval(clock);store=load();initDaily();enterDaily()}}
function enterDaily(){show('ij-fbar',false);show('ij-dbar',true);show('ij-prac',practice!=null);
 if(D.i>=N){D.fromLoad=D.fromLoad||D.stored;result();return}
 show('ij-res',false);show('ij-play',true);
 if(D.cur&&D.cur.i===D.set[D.i]){display(D.cur);progress()}else startD()}

// ---- 자유 연습 ----
function initFree(){F={order:practiceOrder(L,(Math.random()*4294967296)>>>0),pos:0,tseed:(Math.random()*1e9)|0,n:0,tot:0,cur:null}}
function startF(){if(F.pos>=F.order.length){F.order=practiceOrder(L,(Math.random()*4294967296)>>>0);F.pos=0}
 var c=newRound(F.order[F.pos],F.tseed+F.pos);F.pos++;c.mode='f';F.cur=c;display(c)}
function endF(c){if(c!==F.cur)return;F.tot++;if(c.solved)F.n++;$('ij-fn').textContent=F.n;$('ij-ftot').textContent=F.tot}
function nextF(){if(!F.cur||F.cur.phase!=='done')return;startF();focusFirstTile()}
function enterFree(){show('ij-res',false);show('ij-prac',false);show('ij-dbar',false);show('ij-fbar',true);show('ij-play',true);
 if(!F)initFree();$('ij-fn').textContent=F.n;$('ij-ftot').textContent=F.tot;
 if(F.cur)display(F.cur);else startF()}

function goNext(){if(mode==='d')nextD();else nextF()}
function setMode(m){if(m===mode)return;
 if(cur&&cur.phase==='shown')settle(cur);
 mode=m;$('ij-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('ij-tab-f').setAttribute('aria-pressed',m==='f'?'true':'false');
 if(m==='d')enterDaily();else enterFree()}

// ---- 입력 ----
$('ij-hint').addEventListener('click',hint);
$('ij-clear').addEventListener('click',function(){clearAll();focusFirstTile()});
$('ij-skip').addEventListener('click',skip);
nx.addEventListener('click',goNext);
$('ij-tab-d').addEventListener('click',function(){setMode('d')});
$('ij-tab-f').addEventListener('click',function(){setMode('f')});
$('ij-more').addEventListener('click',function(){setMode('f');focusFirstTile()});
$('ij-share').addEventListener('click',function(){share(shareText(L,D.day,D.marks,URL_))});
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented)return;
 var a=document.activeElement;
 if(a&&a!==document.body&&a!==document.documentElement&&!$('ij').contains(a))return;
 if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;
 if($('ij-play').hidden||!cur)return;
 var k=e.key;
 if(/^[1-8]$/.test(k)){if(cur.phase==='play'){e.preventDefault();pick(+k-1)}return}
 if(k==='Backspace'){e.preventDefault();back();return}
 // 버튼에 초점이 있으면 Enter·Space 는 그 버튼이 처리한다. 끝난 문제의 칸·조각에 있을 때만 다음으로
 if(k==='Enter'&&cur.phase==='done'&&!(a&&a.tagName==='BUTTON'&&!/\bij-(tile|slot)\b/.test(a.className))){e.preventDefault();goNext()}
});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();D.fromLoad=D.stored;enterDaily();
window.__ij={state:function(){var c=cur;
  return {mode:mode,i:c?c.i:null,tiles:c?c.tiles.slice():[],slots:c?c.slots.slice():[],locked:c?c.locked.slice():[],miss:c?c.miss:0,hinted:c?c.hinted:false,
   phase:c?c.phase:null,index:D?D.i:0,marks:D?D.marks.slice():[],practice:practice,day:D?D.day:null,playing:!$('ij-play').hidden,
   fn:F?F.n:0,ftot:F?F.tot:0,store:JSON.parse(JSON.stringify(store))}},
 items:IT,pick:pick,unpick:unpick,hint:hint,skip:skip,next:goNext};
})();
