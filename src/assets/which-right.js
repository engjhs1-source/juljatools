(function(){
// ---- 맞춤법 퀴즈 / どっちが正しい？日本語クイズ / Which is right? ----
// 문장의 빈칸에 들어갈 말을 둘 중에서 고른다. a 가 언제나 맞는 말, b 가 흔히 틀리는 말.
// 묶음: [헷갈리는 짝의 이름, [문장, 맞는 말, 틀린 말, 해설], ...] 한 묶음은 세 문제까지.
var RAW={
ko:[
 ['되/돼',
  ["이제 집에 가도 ___?","돼요","되요","'되어'가 줄면 '돼'입니다. '해'가 어울리면 '돼', '하'가 어울리면 '되'예요."],
  ["나중에 선생님이 ___ 싶어요.","되고","돼고","'하고'처럼 '하'가 어울리는 자리라서 '되고'입니다."],
  ["드디어 준비가 다 ___.","됐다","됬다","'되었다'가 줄어든 말이라 '됐다'로 씁니다. '됬다'는 없는 꼴이에요."]],
 ['안/않',
  ["오늘은 숙제를 ___ 했다.","안","않","'안'은 '아니'의 준말로 말 앞에, '않'은 '-지 않다'처럼 뒤에 씁니다."],
  ["그 영화는 별로 재미있지 ___.","않았다","안았다","'-지' 뒤에는 '않다'가 옵니다. '안았다'는 품에 안았다는 뜻이에요."]],
 ['며칠',
  ["오늘이 ___이지?","며칠","몇일","날짜를 물을 때도 '몇 일'로 적지 않고 언제나 '며칠'로 적습니다."],
  ["___ 동안 바닷가로 여행을 다녀왔어요.","며칠","몇일","기간을 말할 때도 '며칠'입니다. '몇일'은 틀린 표기예요."]],
 ['왠/웬',
  ["오늘은 ___ 기분이 좋아.","왠지","웬지","'왜인지'가 줄어든 말만 '왠지'이고, 나머지는 '웬'을 씁니다."],
  ["이 시간에 ___이야?","웬일","왠일","'어찌 된'을 뜻하는 '웬'을 써서 '웬일'입니다."],
  ["___ 일은 혼자서 해결해요.","웬만한","왠만한","'웬만하다'는 '웬'으로 씁니다. '왠'은 '왠지'에만 써요."]],
 ['로서/로써',
  ["학생___ 최선을 다했다.","으로서","으로써","자격이나 신분을 나타낼 때는 '로서'를 씁니다."],
  ["대화___ 오해를 풀었다.","로써","로서","수단이나 도구를 나타낼 때는 '로써'를 씁니다."]],
 ['낫다/낳다',
  ["이 방법이 훨씬 ___.","나아요","낳아요","더 좋다는 뜻은 '낫다'(나아요)입니다. '낳다'는 아기나 알을 낳는 것이에요."],
  ["닭이 알을 ___.","낳았다","나았다","알이나 새끼를 몸 밖으로 내놓는 것은 '낳다'입니다."]],
 ['가르치다/가리키다',
  ["형이 나에게 수학을 ___ 줬다.","가르쳐","가리켜","지식을 알려 주면 '가르치다', 방향이나 대상을 짚으면 '가리키다'입니다."],
  ["시곗바늘이 세 시를 ___ 있다.","가리키고","가르키고","'가르키다'는 없는 말이에요. 방향을 짚는 말은 '가리키다'입니다."],
  ["손가락으로 하늘의 별을 ___.","가리켰다","가르쳤다","손가락 등으로 어느 쪽을 짚어 보이는 것은 '가리키다'입니다."]],
 ['맞히다/맞추다',
  ["퀴즈의 정답을 ___.","맞혔다","맞췄다","문제의 답을 맞게 하면 '맞히다', 둘을 서로 견주면 '맞추다'입니다."],
  ["친구와 답을 서로 ___ 보았다.","맞춰","맞혀","둘을 나란히 놓고 견주어 볼 때는 '맞추다'를 씁니다."],
  ["공을 던져 과녁에 ___.","맞혔다","맞췄다","쏘거나 던져서 목표에 닿게 하는 것은 '맞히다'입니다."]],
 ['든지/던지',
  ["사과든 배___ 아무거나 주세요.","든지","던지","여럿 중에서 고르는 뜻이면 '든지', 지난 일을 떠올리면 '던지'입니다."],
  ["어제는 얼마나 ___ 몰라.","추웠던지","추웠든지","지난 일을 떠올려 말할 때는 '-던지'를 씁니다."]],
 ['이따가/있다가',
  ["___ 다시 전화할게.","이따가","있다가","'조금 뒤에'라는 뜻이면 '이따가', '머물다가'라는 뜻이면 '있다가'입니다."],
  ["집에 조금 더 ___ 나갈게요.","있다가","이따가","어떤 곳에 머문다는 뜻이라 '있다'에서 온 '있다가'를 씁니다."]],
 ['금세',
  ["아이스크림이 ___ 녹았다.","금세","금새","'금시에'가 줄어든 말이라 '금세'로 씁니다."],
  ["소문이 ___ 온 동네에 퍼졌다.","금세","금새","'지금 바로'라는 뜻의 '금시에'가 줄어서 '금세'가 되었습니다."]],
 ['어이없다',
  ["너무 ___ 웃음이 났다.","어이없어서","어의없어서","'어처구니'와 같은 뜻의 '어이'를 써서 '어이없다'입니다."]],
 ['설거지',
  ["밥 먹고 ___는 내가 할게.","설거지","설겆이","'설겆다'는 표준어가 아니어서 '설거지'로만 씁니다."]],
 ['역할',
  ["각자 맡은 ___을 열심히 하자.","역할","역활","'부릴 역(役)'과 '나눌 할(割)'을 써서 '역할'입니다."]],
 ['오랜만',
  ["정말 ___이야, 잘 지냈어?","오랜만","오랫만","'오래간만'이 줄어든 말이라 사이시옷 없이 '오랜만'입니다."]],
 ['-이/-히',
  ["밥 먹기 전에 손을 ___ 씻어요.","깨끗이","깨끗히","'ㅅ' 받침 뒤에는 '-이'를 씁니다. 깨끗이, 느긋이, 반듯이."],
  ["서류를 ___ 읽어 보세요.","꼼꼼히","꼼꼼이","'-하다'가 붙고 [히]로도 소리 나는 말은 '-히'로 씁니다."],
  ["질문에 ___ 답해 주었다.","일일이","일일히","같은 말이 겹쳐진 명사 뒤에는 '-이'를 씁니다. 일일이, 틈틈이."]],
 ['-ㄹ게',
  ["내일 다시 ___.","올게","올께","[께]로 소리 나도 '-ㄹ게'로 적습니다."],
  ["먼저 ___요, 내일 봐요.","갈게","갈께","약속이나 의지를 나타내는 '-ㄹ게'는 된소리로 적지 않습니다."]],
 ['-대/-데',
  ["민수가 내일 온___.","대","데","남에게 들은 말을 전할 때는 '-대'를 씁니다. '-데'는 직접 겪은 일이에요."]],
 ['띄다/띠다',
  ["빨간 옷이 눈에 확 ___.","띈다","띤다","눈에 보이는 것은 '띄다', 빛깔이나 성질을 가지면 '띠다'입니다."],
  ["저녁 하늘이 붉은빛을 ___.","띠었다","띄었다","어떤 빛깔을 가지는 것은 '띠다'입니다. '띄다'는 눈에 보인다는 뜻이에요."]],
 ['부치다/붙이다',
  ["우체국에서 소포를 ___.","부쳤다","붙였다","편지나 물건을 보내는 것은 '부치다'입니다."],
  ["봉투에 우표를 ___.","붙였다","부쳤다","맞닿아 떨어지지 않게 하는 것은 '붙이다'입니다."]],
 ['바라다',
  ["꼭 합격하길 ___!","바라","바래","소망을 나타내는 말은 '바라다'라서 '바라, 바라요'가 됩니다."],
  ["모두 즐거운 하루 보내시길 ___.","바라요","바래요","'바래다'는 색이 바랜다는 뜻이에요. 소망은 '바라요'입니다."]],
 ['늘이다/늘리다',
  ["고무줄을 길게 ___.","늘였다","늘렸다","본디보다 길게 하면 '늘이다', 수나 양을 많게 하면 '늘리다'입니다."],
  ["운동하는 시간을 조금 ___.","늘렸다","늘였다","수, 양, 시간을 많게 하는 것은 '늘리다'입니다."]],
 ['결제/결재',
  ["커피값을 카드로 ___했어요.","결제","결재","돈을 치르는 것은 '결제', 윗사람이 안건을 승인하는 것은 '결재'입니다."],
  ["부장님께 서류 ___를 받았다.","결재","결제","윗사람이 서류를 검토하고 승인하는 것은 '결재'입니다."]],
 ['반드시/반듯이',
  ["약속은 ___ 지켜야 해.","반드시","반듯이","'꼭'이라는 뜻은 '반드시', '비뚤지 않게'라는 뜻은 '반듯이'입니다."]],
 ['다르다/틀리다',
  ["나와 동생은 성격이 많이 ___.","달라","틀려","같지 않으면 '다르다', 맞지 않으면 '틀리다'입니다."],
  ["쌍둥이도 얼굴이 조금씩 ___.","달라요","틀려요","서로 같지 않다는 뜻이라 '다르다'를 씁니다. '틀리다'는 잘못되었다는 뜻이에요."]],
 ['어떡해/어떻게',
  ["지갑을 두고 왔어. ___?","어떡해","어떻해","'어떻게 해'가 줄어든 말이라 '어떡해'입니다."],
  ["이 기계는 ___ 쓰는 거야?","어떻게","어떡해","뒤에 오는 말을 꾸며 방법을 물을 때는 '어떻게'를 씁니다."]],
 ['굳이',
  ["___ 오지 않아도 괜찮아.","굳이","구지","'굳다'에서 온 말이라 '굳이'로 쓰고 [구지]로 읽습니다."]],
 ['희한하다',
  ["세상에 참 ___ 일도 다 있네.","희한한","희안한","'드물 희(稀)'와 '드물 한(罕)'을 써서 '희한하다'입니다."]],
 ['무릅쓰다',
  ["추위를 ___ 산에 올랐다.","무릅쓰고","무릎쓰고","다리의 '무릎'과는 관계없는 말로, '무릅쓰다'로 적습니다."]],
 ['눈곱',
  ["아침에 ___을 떼고 세수했다.","눈곱","눈꼽","[눈꼽]으로 소리 나도 '곱'의 원래 모양을 살려 '눈곱'으로 적습니다."]],
 ['베개',
  ["새 ___가 아주 푹신하다.","베개","배게","머리를 '베다'에 '-개'가 붙은 말이라 '베개'입니다."]],
 ['채/체',
  ["옷을 입은 ___ 잠들었다.","채","체","그 상태 그대로라는 뜻은 '채', 그런 척한다는 뜻은 '체'입니다."],
  ["알면서도 모르는 ___했다.","체","채","그럴듯하게 꾸미는 '척'과 같은 뜻이라 '체'를 씁니다."]],
 ['봬요',
  ["그럼 내일 ___.","봬요","뵈요","'뵈어요'가 줄면 '봬요'입니다. '뵈요'는 틀린 꼴이에요."]],
 ['잠그다',
  ["나갈 때 현관문을 ___.","잠갔다","잠궜다","기본형이 '잠그다'라서 '잠가, 잠갔다'로 바뀝니다."]],
 ['담그다',
  ["할머니와 함께 김치를 ___.","담갔다","담궜다","기본형이 '담그다'라서 '담가, 담갔다'로 씁니다. '담구다'는 없는 말이에요."]],
 ['설레다',
  ["여행 생각에 마음이 ___.","설렌다","설레인다","기본형이 '설레다'라서 '설렌다, 설렘'으로 씁니다."]],
 ['한자어 사이시옷',
  ["바구니에 담긴 사과의 ___를 세어 보자.","개수","갯수","한자어끼리 만난 말에는 사이시옷을 쓰지 않아 '개수'입니다."],
  ["노력한 만큼 ___를 받았다.","대가","댓가","'대가(代價)'는 한자어끼리라 사이시옷 없이 씁니다."],
  ["운동 ___를 조금씩 늘렸다.","횟수","회수","'횟수'는 사이시옷을 쓰는 한자어 여섯 개 중 하나입니다."]],
 ['웃/윗/위',
  ["명절에 ___께 인사를 드렸다.","웃어른","윗어른","'아래'와 짝이 없는 말은 '웃-'을 써서 '웃어른'입니다."],
  ["___에서 쿵쿵 소리가 난다.","위층","윗층","뒷말이 거센소리로 시작하면 사이시옷 없이 '위층'입니다."]],
 ['뒤처지다',
  ["친구들에게 ___ 않으려고 애썼다.","뒤처지지","뒤쳐지지","뒤에 남게 되면 '뒤처지다'입니다. '뒤쳐지다'는 뒤집힌다는 뜻이에요."]],
 ['깍두기',
  ["___가 맛있게 익었다.","깍두기","깍뚜기","'ㄱ' 받침 뒤에서 나는 된소리는 소리대로 적지 않아 '깍두기'입니다."]],
 ['떡볶이',
  ["학교 앞에서 ___를 사 먹었다.","떡볶이","떡볶기","'볶다'에 '-이'가 붙은 말이라 '떡볶이'입니다."]],
 ['사귀어',
  ["새 친구를 ___ 기뻐요.","사귀어서","사겨서","'귀'와 '어'는 한 글자로 줄일 수 없어 '사귀어'로 씁니다."]],
 ['-ㄹ는지',
  ["내일 비가 ___ 모르겠다.","올는지","올런지","'-ㄹ는지'가 맞는 꼴이고 '-ㄹ런지'는 틀린 표기입니다."]],
 ['안성맞춤',
  ["이 가방은 여행용으로 ___이다.","안성맞춤","안성마춤","'맞추다'에서 온 말이라 '안성맞춤'으로 씁니다."]],
 ['들르다',
  ["집에 가는 길에 편의점에 ___.","들렀다","들렸다","잠깐 머무는 것은 '들르다'라서 '들러, 들렀다'가 됩니다."],
  ["내일 잠깐 ___ 갈게.","들러","들려","기본형이 '들르다'라서 '들러'입니다. '들려'는 소리가 들린다는 뜻이에요."]],
 ['예요/에요',
  ["이건 제 ___.","거예요","거에요","받침 없는 말 뒤에는 '-예요'가 붙습니다. 거예요, 저예요."],
  ["제 이름은 민수___.","예요","에요","받침이 없는 이름 뒤에는 '-이에요'가 줄어든 '-예요'를 씁니다."],
  ["그건 제 잘못이 ___.","아니에요","아니예요","'아니다'에는 '-에요'가 붙어 '아니에요'가 됩니다."]],
 ['싫증',
  ["같은 놀이에 금방 ___이 났다.","싫증","실증","'싫다'에서 온 말이라 '싫증'입니다. '실증'은 실제 증거라는 뜻이에요."]],
 ['메다/매다',
  ["어깨에 가방을 ___ 학교에 갔다.","메고","매고","어깨에 걸치면 '메다', 끈을 묶으면 '매다'입니다."],
  ["신발 끈을 단단히 ___.","맸다","멨다","끈이나 줄을 묶는 것은 '매다'입니다."]],
 ['다리다/달이다',
  ["셔츠를 다리미로 ___.","다렸다","달였다","옷의 주름을 펴면 '다리다', 끓여서 진하게 하면 '달이다'입니다."]],
 ['절이다/저리다',
  ["배추를 소금에 ___.","절였다","저렸다","소금에 담가 간이 배게 하면 '절이다', 손발이 저린 것은 '저리다'입니다."]],
 ['졸이다/조리다',
  ["마음을 ___ 결과를 기다렸다.","졸이며","조리며","마음을 태우는 것은 '졸이다', 양념이 배게 끓이는 것은 '조리다'입니다."]],
 ['너머/넘어',
  ["산 ___ 작은 마을이 있다.","너머","넘어","공간이나 위치를 말하면 '너머', 넘는 동작이면 '넘어'입니다."],
  ["공이 담을 ___ 날아갔다.","넘어","너머","담을 넘는 동작을 말하므로 '넘다'에서 온 '넘어'입니다."]],
 ['한창/한참',
  ["지금 축제가 ___이다.","한창","한참","가장 활발한 때는 '한창', 시간이 꽤 지난 것은 '한참'입니다."],
  ["버스를 ___ 기다렸다.","한참","한창","시간이 꽤 오래 지난 것을 말하므로 '한참'입니다."]],
 ['붇다/붓다',
  ["라면이 ___ 맛이 없다.","불어서","부어서","물에 젖어 커지면 '붇다'(불어), 액체를 쏟아 담으면 '붓다'(부어)입니다."]],
 ['어쨌든',
  ["___ 끝까지 해 보자.","어쨌든","어쨋든","'어찌하였든'이 줄어든 말이라 'ㅆ' 받침의 '어쨌든'입니다."]]
],
en:[
 ['their/there/they\'re',
  ["They left ___ bags at the door.","their","there","Their shows ownership (their bags). There is a place. They're is short for they are."],
  ["Put the box over ___, by the window.","there","their","There points to a place, like here. Their means belonging to them."],
  ["I think ___ coming to the party.","they're","their","They're is short for they are. Try saying they are: if it fits, use they're."]],
 ['your/you\'re',
  ["___ going to love this movie.","You're","Your","You're is short for you are. Your shows ownership, like your bag."],
  ["Is this ___ umbrella?","your","you're","Your means belonging to you. You're always stands for you are."],
  ["Let me know when ___ ready.","you're","your","Read it as when you are ready. The short form of you are is you're."]],
 ['its/it\'s',
  ["The dog wagged ___ tail.","its","it's","Its (no apostrophe) shows ownership, like his or her. It's always means it is or it has."],
  ["___ raining again today.","It's","Its","It's is short for it is. Read it as it is raining to check."],
  ["The tree lost ___ leaves early this year.","its","it's","Possessive its never takes an apostrophe, just like his and hers."]],
 ['affect/effect',
  ["The rain did not ___ our plans.","affect","effect","Affect is usually the verb (to influence). Effect is usually the noun (the result)."],
  ["The new rule had a big ___ on traffic.","effect","affect","Here you need a noun, the result of something, so it is effect. Affect is the verb."]],
 ['than/then',
  ["My sister is taller ___ me.","than","then","Than is for comparing (taller than). Then is about time or order (and then)."],
  ["We ate dinner and ___ watched a film.","then","than","Then tells you what happened next. Than is only used to compare things."]],
 ['lose/loose',
  ["Don't ___ your keys again.","lose","loose","Lose (one o) means to misplace or not win. Loose (two o's) means not tight."],
  ["These jeans are too ___ on me.","loose","lose","Loose rhymes with goose and means not tight. Lose means to misplace."]],
 ['to/too/two',
  ["Can I come ___?","too","to","Too means also or more than enough. To goes before a verb or a place."],
  ["We have ___ cats and a dog.","two","too","Two is the number 2. Too means also, and to shows direction."],
  ["This soup is ___ hot to eat.","too","to","Too here means more than enough: too hot to eat. To is for direction or before a verb."]],
 ['whose/who\'s',
  ["___ jacket is this?","Whose","Who's","Whose asks who something belongs to. Who's is short for who is or who has."],
  ["___ coming to lunch today?","Who's","Whose","Who's is short for who is: who is coming? Whose asks about ownership."]],
 ['lie/lay',
  ["I need to ___ down for a while.","lie","lay","Lie means to rest flat and takes no object. Lay needs an object: lay the book down."],
  ["Please ___ the book on the table.","lay","lie","Lay means to put something down, so it needs an object: lay the book. Lie takes no object."]],
 ['accept/except',
  ["I ___ your apology.","accept","except","Accept means to receive or agree to. Except means not including."],
  ["Everyone came ___ my brother.","except","accept","Except means apart from or not including. Accept means to receive."]],
 ['advice/advise',
  ["Can you give me some ___?","advice","advise","Advice (with c) is the noun, the thing you give. Advise (with s) is the verb."],
  ["I ___ you to leave early.","advise","advice","Advise (with s, said with a z sound) is the verb. Advice is the noun."]],
 ['principal/principle',
  ["The school ___ visited our classroom today.","principal","principle","The principal is the head of a school, or the main thing. A principle is a rule or belief."],
  ["Honesty is an important ___ for me.","principle","principal","A principle is a rule or belief you live by. Principal means main, or the head of a school."]],
 ['compliment/complement',
  ["She paid me a nice ___.","compliment","complement","A compliment (with i) is something nice said about you. A complement goes well with something."],
  ["This sauce is a perfect ___ to the fish.","complement","compliment","A complement completes or goes well with something. A compliment is praise."]],
 ['stationary/stationery',
  ["The car stayed ___ at the red light.","stationary","stationery","Stationary (with a) means not moving. Stationery (with e, like envelope) is paper and pens."],
  ["I bought new ___ for the school year.","stationery","stationary","Stationery with an e, as in envelope, is writing paper and supplies. Stationary means still."]],
 ['peek/peak',
  ["Let me take a quick ___ at the cake.","peek","peak","A peek is a quick look. A peak is the top of a mountain."],
  ["We climbed to the ___ of the mountain.","peak","peek","A peak is the pointed top of something. A peek is a quick look."]],
 ['breath/breathe',
  ["Take a deep ___.","breath","breathe","Breath (no e) is the noun. Breathe (with e) is the verb, the thing you do."],
  ["Remember to ___ slowly when you swim.","breathe","breath","Breathe with an e is the verb. Breath without an e is the noun."]],
 ['passed/past',
  ["We ___ the old bridge on the way.","passed","past","Passed is the past tense of the verb pass. Past is for time or position, as in walked past."],
  ["She walked ___ the bakery without stopping.","past","passed","After a verb like walked, use past to mean beyond. Passed is itself a verb."]],
 ['quiet/quite',
  ["Please be ___ in the library.","quiet","quite","Quiet (ends in -et) means silent. Quite (ends in -te) means fairly or completely."],
  ["The test was ___ easy.","quite","quiet","Quite means fairly or very. Quiet means making little noise."]],
 ['weather/whether',
  ["I don't know ___ to stay or go.","whether","weather","Whether introduces a choice (whether to stay or go). Weather is rain, sun and wind."],
  ["The ___ is lovely today.","weather","whether","Weather is what it is like outside. Whether is used for choices or doubts."]],
 ['a lot',
  ["I like this song ___.","a lot","alot","A lot is always two words, like a little. Alot is not a standard word."]],
 ['could have',
  ["You ___ told me earlier.","could have","could of","Could of sounds like could've, but the correct words are could have."],
  ["We ___ left a bit sooner.","should have","should of","Should've is short for should have. Writing should of is a common mistake."],
  ["I ___ called if I had known.","would have","would of","Would've means would have. Of never follows would, could or should."]],
 ['every day/everyday',
  ["I walk to school ___.","every day","everyday","Every day (two words) means each day. Everyday (one word) means ordinary."],
  ["These are my ___ shoes.","everyday","every day","Everyday as one word is an adjective meaning ordinary, as in everyday shoes."]],
 ['definitely',
  ["I will ___ be there.","definitely","definately","Definitely comes from finite, so it is spelled with -ite-, not -ate-."]],
 ['separate',
  ["Keep the eggs ___ from the flour.","separate","seperate","There is a rat in separate: s-e-p-a-r-a-t-e."]],
 ['where/were/we\'re',
  ["___ did you put my phone?","Where","Were","Where asks about a place. Were is a past form of be, and we're means we are."],
  ["Hurry up, ___ going to be late!","we're","were","We're is short for we are. Were is the past tense of are."]],
 ['dessert/desert',
  ["We had ice cream for ___.","dessert","desert","Dessert (double s) is the sweet course. A desert is a dry, sandy place."],
  ["Camels can walk across the ___ for days.","desert","dessert","A desert (one s) is a dry place. Dessert has two s's, like sweet stuff."]],
 ['brake/break',
  ["Press the ___ to stop the bike.","brake","break","A brake stops a vehicle. A break is a pause, or what happens when something breaks."],
  ["Let's take a short ___.","break","brake","A break is a short rest. A brake is what stops a bike or car."]],
 ['piece/peace',
  ["Can I have a ___ of cake?","piece","peace","A piece is a part of something (a piece of pie). Peace means calm."]],
 ['here/hear',
  ["Come over ___ and sit down.","here","hear","Here is a place, like there. Hear is what your ears do, and it contains ear."]],
 ['through/threw',
  ["We drove ___ the long tunnel.","through","threw","Through means in one side and out the other. Threw is the past tense of throw."],
  ["She ___ the ball to me.","threw","through","Threw is the past tense of throw. Through means from one side to the other."]],
 ['chose/choose',
  ["Yesterday I ___ the blue shirt.","chose","choose","Chose (one o) is the past tense. Choose (two o's) is the present."],
  ["You can ___ any color you like.","choose","chose","Choose (two o's) is the present form. Chose is the past tense."]],
 ['led/lead',
  ["She ___ the team to victory last year.","led","lead","The past tense of lead is led. Lead spelled this way and said like led is a metal."]],
 ['receive',
  ["Did you ___ my letter?","receive","recieve","I before e, except after c: receive, ceiling, receipt."]],
 ['tomorrow',
  ["See you ___ morning.","tomorrow","tommorow","Tomorrow has one m and two r's."]],
 ['until',
  ["Wait ___ the light turns green.","until","untill","Until has only one l at the end, even though till has two."]],
 ['necessary',
  ["Is it ___ to bring a coat?","necessary","neccessary","Necessary has one c and two s's: think one collar, two sleeves."]],
 ['truly',
  ["Thank you, I ___ mean it.","truly","truely","True drops its final e before -ly, so it becomes truly."]],
 ['wear/where',
  ["What should I ___ to the party?","wear","where","Wear is for clothes. Where asks about a place."]],
 ['role/roll',
  ["She got a big ___ in the school play.","role","roll","A role is a part played by an actor. A roll is bread, or something that rolls."]],
 ['allowed/aloud',
  ["Dogs are not ___ in the shop.","allowed","aloud","Allowed means permitted. Aloud means out loud, so people can hear."]],
 ['bored/board',
  ["I was ___ during the long movie.","bored","board","Bored means you have nothing interesting to do. A board is a flat piece of wood."]],
 ['off/of',
  ["Please turn ___ the lights.","off","of","Off (two f's) is the opposite of on. Of shows belonging, as in a cup of tea."]],
 ['supposed to',
  ["We were ___ to meet at noon.","supposed","suppose","In were supposed to, the d is easy to miss in speech but must be written."]],
 ['used to',
  ["I ___ to live by the sea.","used","use","Used to describes past habits. The d is hard to hear in speech but it is still written."]],
 ['besides/beside',
  ["___ pizza, we ordered a salad.","Besides","Beside","Besides (with s) means in addition to. Beside means next to."]],
 ['already/all ready',
  ["I have ___ eaten lunch.","already","all ready","Already (one word) means before now. All ready means fully prepared."]],
 ['maybe/may be',
  ["___ we can go tomorrow.","Maybe","May be","Maybe (one word) means perhaps. May be (two words) is a verb: it may be late."]],
 ['plane/plain',
  ["Our ___ landed on time.","plane","plain","A plane flies. Plain means simple, or a flat area of land."]],
 ['flour/flower',
  ["Add two cups of ___ to the bowl.","flour","flower","Flour is the powder used for baking. A flower grows in a garden."]],
 ['lightning/lightening',
  ["We saw ___ during the storm.","lightning","lightening","Lightning is the flash in a storm. Lightening means making something lighter."]],
 ['weird',
  ["That was a ___ dream.","weird","wierd","Weird breaks the i-before-e rule: the e comes first."]],
 ['calendar',
  ["Mark the date on your ___.","calendar","calender","Calendar ends in -ar, not -er."]],
 ['believe',
  ["I can't ___ it's already Friday.","believe","beleive","Believe follows i before e. There is a lie in believe."]],
 ['argument',
  ["We had a silly ___ about pizza.","argument","arguement","Argue drops its final e before -ment, so it becomes argument."]],
 ['embarrass',
  ["Please don't ___ me in front of everyone.","embarrass","embarass","Embarrass has two r's and two s's."]],
 ['rise/raise',
  ["The sun will ___ at six tomorrow.","rise","raise","Rise needs no object (the sun rises). Raise needs one (raise your hand)."]],
 ['well/good',
  ["My little sister sings really ___.","well","good","Well is the adverb that says how something is done. Good describes a thing or a person."]],
 ['intents and purposes',
  ["For all ___ and purposes, the job is done.","intents","intensive","The phrase is for all intents and purposes, meaning in every practical way."]],
 ['I/me',
  ["My friend and ___ went to the park.","I","me","Use I for the one doing the action. Drop my friend and to check: I went."]]
],
ja:[
 ['以外/意外',
  ["関係者___は入れません。","以外","意外","「それを除く」は「以外」、「思っていたのと違う」は「意外」です。"],
  ["テストは___に簡単だった。","意外","以外","予想と違うという意味なので「意外」です。"]],
 ['保証/補償',
  ["この時計には一年間の___が付いている。","保証","保障","品質や確かさを請け合うのは「保証」、権利や安全を守るのは「保障」です。"],
  ["壊れた荷物の代金を___してもらった。","補償","保証","受けた損害を埋め合わせるのは「補償」です。"]],
 ['対象/対照/対称',
  ["小学生を___にした本。","対象","対照","働きかける相手は「対象」、比べて違いが際立つのは「対照」です。"],
  ["姉と妹の性格は___的だ。","対照","対象","二つを比べて違いがはっきりしていることは「対照的」と書きます。"],
  ["左右___の形を描く。","対称","対照","つり合って向き合うのは「対称」。左右対称、線対称と書きます。"]],
 ['追求/追及',
  ["おいしさを___した料理。","追求","追及","目的を追い求めるのは「追求」、責任などを問い詰めるのは「追及」です。"]],
 ['回答/解答',
  ["アンケートに___する。","回答","解答","質問や問い合わせに答えるのは「回答」、問題を解いて答えるのは「解答」です。"],
  ["試験の___用紙を配る。","解答","回答","試験問題を解いた答えなので「解答」です。"]],
 ['温かい/暖かい',
  ["寒い日に___スープを飲んだ。","温かい","暖かい","物や心のあたたかさは「温かい」、気温は「暖かい」です。"],
  ["今日は春のように___。","暖かい","温かい","気温や気候のあたたかさは「暖かい」と書きます。"]],
 ['早い/速い',
  ["明日は朝___起きる。","早く","速く","時刻や時期は「早い」、スピードは「速い」です。"],
  ["弟は走るのがとても___。","速い","早い","動きのスピードが大きいことは「速い」と書きます。"]],
 ['会う/合う',
  ["駅で友だちに___。","会う","合う","人と顔を合わせるのは「会う」、ぴったりするのは「合う」です。"],
  ["この服はサイズがぴったり___。","合う","会う","大きさや形がちょうどよいことは「合う」と書きます。"]],
 ['暑い/熱い',
  ["今日は___ので外に出たくない。","暑い","熱い","気温が高いのは「暑い」、物の温度が高いのは「熱い」です。"],
  ["___お茶をふうふうと冷ます。","熱い","暑い","飲み物など物の温度が高いことは「熱い」と書きます。"]],
 ['異動/移動',
  ["四月に別の部署へ___になった。","異動","移動","職場で部署や役目が変わるのは「異動」、場所を動くのは「移動」です。"]],
 ['機会/機械',
  ["また話す___があればうれしい。","機会","機械","ちょうどよい時は「機会」、動力で動く装置は「機械」です。"]],
 ['感心/関心',
  ["彼のがんばりには___した。","感心","関心","心を動かされてほめたくなるのは「感心」、興味を持つのは「関心」です。"],
  ["歴史に強い___がある。","関心","感心","物事に興味を持つことは「関心」と書きます。"]],
 ['納める',
  ["期限までに税金を___。","納める","収める","お金や品物を渡すべき所に入れるのは「納める」です。"]],
 ['初め/始め',
  ["生まれて___て海を見た。","初め","始め","時間的に最初であることは「初め」、物事を開始するのは「始め」です。"],
  ["そろそろ練習を___よう。","始め","初め","物事を開始する動詞なので「始める」と書きます。"]],
 ['映す/写す',
  ["鏡に姿を___。","映す","写す","鏡や画面に姿を出すのは「映す」、書き取る・撮るのは「写す」です。"],
  ["黒板の字をノートに___。","写す","映す","文字や絵をそのまま書き取るのは「写す」です。"]],
 ['着く/付く',
  ["電車が駅に___。","着く","付く","ある場所に到着するのは「着く」、くっつくのは「付く」です。"],
  ["シャツにしみが___。","付く","着く","物がくっついて離れないことは「付く」と書きます。"]],
 ['公演/講演',
  ["劇団の___を見に行った。","公演","講演","劇や音楽を演じるのは「公演」、大勢の前で話をするのは「講演」です。"]],
 ['開放/解放',
  ["夏休みの間、校庭を___する。","開放","解放","戸や場所を開けて自由に使わせるのは「開放」です。"]],
 ['異議/意義',
  ["会議で「___なし」と声がそろった。","異議","意義","反対の意見は「異議」、価値や意味は「意義」です。"]],
 ['確率/確立',
  ["明日雨が降る___は三割だ。","確率","確立","起こりやすさの割合は「確率」、しっかり打ち立てるのは「確立」です。"]],
 ['自信/自身',
  ["今回のテストには___がある。","自信","自身","自分の力を信じる気持ちは「自信」、その人そのものは「自身」です。"],
  ["これは私___の問題だ。","自身","自信","「私自身」のように、その人そのものを指すのは「自身」です。"]],
 ['鑑賞/観賞',
  ["美術館で絵を___する。","鑑賞","観賞","芸術作品を味わうのは「鑑賞」、花や魚などを見て楽しむのは「観賞」です。"],
  ["___魚の水槽を掃除した。","観賞","鑑賞","見て楽しむために飼う魚は「観賞魚」と書きます。"]],
 ['平行/並行',
  ["___な二本の直線は交わらない。","平行","並行","どこまでも交わらない直線の関係は、算数・数学で「平行」と書きます。"]],
 ['容易/用意',
  ["この問題は___に解ける。","容易","用意","たやすいことは「容易」、準備することは「用意」です。"]],
 ['過程/課程',
  ["結果だけでなく___も大切だ。","過程","課程","物事が進む道すじは「過程」、学校で学ぶ内容の順序は「課程」です。"]],
 ['誤る/謝る',
  ["計算を___て答えがずれた。","誤っ","謝っ","まちがえるのは「誤る」、わびるのは「謝る」です。"],
  ["友だちに心から___。","謝る","誤る","悪かったとわびることは「謝る」と書きます。"]],
 ['勤める/務める',
  ["姉は銀行に___。","勤めている","務めている","会社などで働くのは「勤める」、役目を受け持つのは「務める」です。"],
  ["学芸会で司会を___。","務める","勤める","役目や役割を受け持つことは「務める」と書きます。"]],
 ['挙げる/揚げる',
  ["例を___て説明する。","挙げ","揚げ","示したり並べたりするのは「挙げる」、油で調理するのは「揚げる」です。"],
  ["夕飯に天ぷらを___。","揚げる","挙げる","熱した油で調理することは「揚げる」と書きます。"]],
 ['越える',
  ["峠を___と海が見えた。","越える","超える","場所を通り過ぎるのは「越える」、基準や数を上回るのは「超える」です。"]],
 ['表す/現す',
  ["気持ちを言葉で___。","表す","現す","思いを形にして示すのは「表す」、隠れていたものが見えるのは「現す」です。"],
  ["雲の間から月が姿を___。","現した","表した","見えなかったものが出てくるのは「現す」と書きます。"]],
 ['覚める',
  ["朝六時に目が___。","覚めた","冷めた","眠りから戻るのは「覚める」、温度が下がるのは「冷める」です。"],
  ["早く食べないとスープが___よ。","冷める","覚める","温度が下がってぬるくなることは「冷める」と書きます。"]],
 ['帰る/返る',
  ["夕方に家へ___。","帰る","返る","人が元の所に戻るのは「帰る」、物が元に戻るのは「返る」です。"]],
 ['絶体絶命',
  ["___のピンチを切り抜けた。","絶体絶命","絶対絶命","体も命も絶えそうなほど追いつめられた状態なので「絶体」と書きます。"]],
 ['異口同音',
  ["全員が___に賛成した。","異口同音","異句同音","多くの人の口が同じことを言う意味なので「口」と書きます。"]],
 ['危機一髪',
  ["___で電車に間に合った。","危機一髪","危機一発","髪の毛一本ほどの差で危ないという意味なので「髪」です。"]],
 ['五里霧中',
  ["まだ___の状態だ。","五里霧中","五里夢中","五里四方に立ちこめる深い霧の中という意味で「霧」と書きます。"]],
 ['無我夢中',
  ["___で最後まで走った。","無我夢中","無我霧中","我を忘れて夢の中のように熱中する意味なので「夢」です。"]],
 ['完璧',
  ["発表の準備は___だ。","完璧","完壁","「璧」は宝石の玉のこと。下は「玉」で、「壁」ではありません。"]],
 ['単刀直入',
  ["___に言うと、反対です。","単刀直入","短刀直入","一本の刀で切り込む意味なので「単刀」と書きます。"]],
 ['興味津々',
  ["子どもたちは手品に___だ。","興味津々","興味深々","「津々」はあふれ出るさま。「深々」ではありません。"]],
 ['責任転嫁',
  ["___はやめよう。","責任転嫁","責任転化","責任を人に押しつけるのは「転嫁」。「嫁」には押しつける意味があります。"]],
 ['有頂天',
  ["合格して___になった。","有頂天","有頂点","いちばん高い所を表す「天」で、「頂点」の「点」ではありません。"]],
 ['徹底',
  ["ルールを___する。","徹底","撤底","「徹」はつらぬく、「撤」は取り去る意味。底までつらぬくので「徹底」です。"]],
 ['専門',
  ["兄は大学で経済を___に学んでいる。","専門","専問","学問の分野を表す「門」を使って「専門」と書きます。"]],
 ['送り仮名 短い',
  ["冬は日が___。","短い","短かい","形容詞は活用する「い」から送るので「短い」です。"]],
 ['送り仮名 新しい',
  ["___靴をおろした。","新しい","新らしい","「しい」で終わる形容詞は「し」から送るので「新しい」です。"]],
 ['送り仮名 必ず',
  ["明日は___来てね。","必ず","必らず","副詞は最後の音節を送るのが原則なので「必ず」です。"]],
 ['送り仮名 明らか',
  ["どちらが正しいかは___だ。","明らか","明か","「らか」で終わる言葉は「ら」から送るので「明らか」です。"]],
 ['こんにちは',
  ["先生、___。お元気ですか。","こんにちは","こんにちわ","「今日は」の「は」なので、「わ」と読んでも「は」と書きます。"]],
 ['こんばんは',
  ["夜、近所の人に「___」と言った。","こんばんは","こんばんわ","「今晩は」の「は」も助詞なので「は」と書きます。"]],
 ['〜づらい',
  ["この字は小さくて読み___。","づらい","ずらい","「つらい」が濁った形なので「づらい」と書きます。"]],
 ['という',
  ["「こもれび」___名前の店に行った。","という","とゆう","「言う」は「ゆう」と聞こえても「いう」と書きます。"]],
 ['ちぢむ',
  ["洗ったらセーターが___。","ちぢんだ","ちじんだ","「ち」が続いて濁る語は「ぢ」と書きます。ちぢむ、ちぢれる。"]],
 ['つづく',
  ["この話は来週に___。","つづく","つずく","「つ」が続いて濁る語は「づ」と書きます。つづく、つづみ。"]],
 ['おおきい',
  ["「大きい」をかなで書くと ___","おおきい","おうきい","大きい、多い、遠いなどは、伸ばす音を「お」で書きます。"]],
 ['おねえさん',
  ["「お姉さん」をかなで書くと ___","おねえさん","おねいさん","「ねえ」と伸ばす音は「え」を添えて書きます。"]],
 ['やむをえない',
  ["雨なので中止も___。","やむをえない","やむおえない","「止むを得ない」で、助詞の「を」が入っています。"]],
 ['雰囲気',
  ["「雰囲気」の読みは ___","ふんいき","ふいんき","「雰(ふん)・囲(い)・気(き)」なので「ふんいき」と読みます。"]],
 ['一応',
  ["「一応」の読みは ___","いちおう","いちよう","「応」は「おう」。「いちよう」と読むと「一様」という別の言葉です。"]],
 ['体育',
  ["「体育」の読みは ___","たいいく","たいく","「体(たい)」と「育(いく)」で「たいいく」。「い」が二つ続きます。"]],
 ['婉曲',
  ["「婉曲」の読みは ___","えんきょく","わんきょく","「婉」の音は「えん」。形の似た「腕(わん)」とは読みが違います。"]],
 ['凡例',
  ["「凡例」の読みは ___","はんれい","ぼんれい","本や地図の初めにある使い方の説明で、「凡」をここでは「はん」と読みます。"]],
 ['出納',
  ["「出納」の読みは ___","すいとう","しゅつのう","お金や物の出し入れのことで、「すいとう」と読みます。"]],
 ['月極',
  ["「月極」駐車場の読みは ___","つきぎめ","げっきょく","ひと月ごとに決める契約のことで、「月極め」とも書き「つきぎめ」と読みます。"]],
 ['順風満帆',
  ["「順風満帆」の読みは ___","じゅんぷうまんぱん","じゅんぷうまんぽ","「帆」の音読みは「はん」。帆(ほ)は訓読みなので「まんぱん」と読みます。"]],
 ['体裁',
  ["「体裁」の読みは ___","ていさい","たいさい","「体」を「てい」と読む言葉です。世間体(せけんてい)も同じです。"]],
 ['発端',
  ["「発端」の読みは ___","ほったん","はったん","「発」を「ほつ」と読む語で、発起(ほっき)と同じ読み方です。"]],
 ['有無',
  ["「有無」の読みは ___","うむ","ゆうむ","「有」を「う」と読む語です。有頂天(うちょうてん)も同じです。"]],
 ['定石',
  ["「定石」の読みは ___","じょうせき","ていせき","囲碁の決まった打ち方から来た言葉で、「定」を「じょう」と読みます。"]],
 ['会釈',
  ["「会釈」の読みは ___","えしゃく","かいしゃく","軽くおじぎをすることで、「会」を「え」と読みます。"]]
]};
var ITEMS={},GRP={};
Object.keys(RAW).forEach(function(l){ITEMS[l]=[];GRP[l]=[];
 RAW[l].forEach(function(g,gi){g.slice(1).forEach(function(x){ITEMS[l].push({s:x[0],a:x[1],b:x[2],why:x[3]});GRP[l].push(gi)})})});
// 문제 i 가 속한 헷갈리는 짝의 번호 (같은 날에는 같은 짝이 두 번 나오지 않는다)
function group(lang,i){return GRP[lang][i]}

// ---- 날짜와 오늘의 열 문제 (word-quiz 와 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1),N=10,CYC=4;
// 2026-01-01 부터 며칠째인지 (그 Date 의 현지 달력 날짜 기준)
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}
// 문제를 두 무리로 나눠 짝수 날과 홀수 날이 따로 쓴다 → 이어진 이틀은 겹치지 않는다
var HALF={};
function halves(lang){if(HALF[lang])return HALF[lang];var ids=ITEMS[lang].map(function(_,i){return i}),k=Math.ceil(ids.length/2);
 shuffle(ids,rng(hash(lang+':wr:split')));return HALF[lang]=[ids.slice(0,k),ids.slice(k)]}
// 같은 무리의 네 날(한 바퀴)은 될 수 있는 한 서로 다른 문제를 쓴다
function cycle(lang,p,c){var pool=shuffle(halves(lang)[p].slice(),rng(hash(lang+':wr:'+p+':'+c))),rem=pool.slice(),out=[];
 for(var j=0;j<CYC;j++){var set=[],gs={},left=[];
  rem.forEach(function(x){var g=GRP[lang][x];if(set.length<N&&!gs[g]){set.push(x);gs[g]=1}else left.push(x)});
  rem=left;
  // 남은 것으로 모자라면 이 바퀴에서 이미 쓴 것 가운데서 채운다 (같은 무리라 전날과는 겹치지 않는다)
  for(var q=0;q<pool.length&&set.length<N;q++){var y=pool[q],h=GRP[lang][y];if(set.indexOf(y)<0&&!gs[h]){set.push(y);gs[h]=1}}
  out.push(set)}
 return out}
function dailySet(lang,day){var p=((day%2)+2)%2,k=Math.floor(day/2),c=Math.floor(k/CYC);return cycle(lang,p,c)[k-c*CYC].slice()}
// 그날 k번째 문제에서 맞는 말을 오른쪽(두 번째)에 둘지
function flip(lang,day,k){return rng(hash(lang+':wr:flip:'+day+':'+k))()<0.5}
function parts(s){var i=String(s).indexOf('___');return i<0?[String(s),'']:[s.slice(0,i),s.slice(i+3)]}

// ---- 점수와 기록 ----
function mark(correct){return correct?'a':'x'}
var NAME={ko:'맞춤법 퀴즈',en:'Which is right?',ja:'どっちが正しい？'},EMO={a:'🟩',x:'⬜'};
function shareText(lang,day,marks,url){var m=Array.isArray(marks)?marks:String(marks).split(''),dd=dayDate(day),n=0;
 m.forEach(function(x){if(x==='a')n++});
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
// 칭호: 0~4 → 0, 5~7 → 1, 8~9 → 2, 10 → 3 (글은 content JSON 의 ranks)
function rank(lang,score){score=+score||0;return score>=10?3:score>=8?2:score>=5?1:0}
function survivalOrder(lang,seed){return shuffle(ITEMS[lang].map(function(_,i){return i}),rng(seed))}

// 오늘의 문제를 다 푼 뒤의 추가 연습: 오늘(또는 연습 중인 날)의 문제를 빼고 n개를 고른다.
// 바로 앞 추가 연습의 문제(prev)는 될 수 있는 한 피하고, 그 안에서는 헷갈리는 짝이 겹치지 않게 고른다. rnd 를 주면 그 난수로 (같은 rnd → 같은 결과)
function extraSet(lang,exclude,prev,rnd,n){return pickExtra(ITEMS[lang].length,exclude,prev,rnd,n||N,function(i){return GRP[lang][i]})}
// 0..total-1 가운데 exclude 를 빼고 n개 (겹침 없이). prev 에 없는 것 → 있는 것 차례로, 각 무리 안에서 key 가 겹치지 않는 것을 먼저
function pickExtra(total,exclude,prev,rnd,n,key){var r=typeof rnd==='function'?rnd:Math.random,ex={},pv={},fresh=[],stale=[],out=[],used={},ks={},i;
 (exclude||[]).forEach(function(x){ex[x]=1});(prev||[]).forEach(function(x){pv[x]=1});
 var pool=[];for(i=0;i<total;i++)if(!ex[i])pool.push(i);shuffle(pool,r);
 pool.forEach(function(x){(pv[x]?stale:fresh).push(x)});
 [fresh,stale].forEach(function(grp){[true,false].forEach(function(uniq){grp.forEach(function(x){if(out.length>=n||used[x])return;var k=key?key(x):x;
  if(uniq&&ks[k])return;out.push(x);used[x]=1;ks[k]=1})})});
 return out}

var API={extraSet:extraSet,ITEMS:ITEMS,group:group,rng:rng,dayNumber:dayNumber,dailySet:dailySet,flip:flip,parts:parts,mark:mark,shareText:shareText,updateStats:updateStats,rank:rank,survivalOrder:survivalOrder};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.wr,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var IT=ITEMS[L],sEl=$('wr-s'),o0=$('wr-o0'),o1=$('wr-o1'),fbEl=$('wr-fb'),nx=$('wr-nx');
var KEY='wr-'+L,store=load(),SEC=8;
var mode='d',D=null,S=null,cur=null,auto=0,clock=0;
// 추가 연습: base 오늘(또는 ?day)의 끝난 세트, D 는 추가 연습 세트 (아무것도 저장하지 않는다)
var base=null,lastExtra=null,PRAC0=$('wr-prac').textContent,RES0=document.querySelector('#wr-res .ip-h').textContent,LIST0=$('wr-list').previousElementSibling.textContent;
var practice=(function(){try{var v=new URLSearchParams(location.search).get('day');return v!=null&&/^-?\d+$/.test(v)?+v:null}catch(_){return null}})();
var URL_=(function(){var c=document.querySelector('link[rel=canonical]');return c?c.href:location.href.split('?')[0]})();
function fill(t,o){return String(t).replace(/\{(\w+)\}/g,function(m,k){return o[k]==null?m:o[k]})}
function load(){try{var v=JSON.parse(JT.store.get(KEY,'null'));return v&&typeof v==='object'?v:{}}catch(_){return {}}}
function save(){try{JT.store.set(KEY,JSON.stringify(store))}catch(_){}}
function reduce(){return JT.reduce()}
function snd(k){try{if(JT.sound)JT.sound[k]()}catch(_){}}
function show(id,on){$(id).hidden=!on}
function focusEl(el){if(!el||el.hidden)return;try{el.focus({preventScroll:true})}catch(_){el.focus()}}
function today(){return dayNumber(new Date())}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

// ---- 한 문제 그리기 ----
// c: {idx, flip, chosen: null | 0 | 1 | -1(시간 초과)}
function newQ(idx,fl){return {idx:idx,flip:!!fl,chosen:null}}
function right(c){return c.flip?1:0}
function sentence(box,q,filled){var p=parts(q.s),g=el('span','wr-gap'+(filled?' fill':''));
 box.textContent='';box.appendChild(document.createTextNode(p[0]));
 if(filled)g.textContent=q.a;else g.appendChild(el('span','sr',T.blank));
 box.appendChild(g);box.appendChild(document.createTextNode(p[1]))}
function render(){var c=cur,q=IT[c.idx],done=c.chosen!=null,r=right(c);
 sEl.setAttribute('data-i',String(c.idx));sentence(sEl,q,done);
 [o0,o1].forEach(function(b,k){b.textContent=(k===r)?q.a:q.b;b.disabled=done;
  b.className='btn ghost wr-o'+(done&&k===r?' ok':'')+(done&&k===c.chosen&&k!==r?' no':'')});
 if(!done){fbEl.textContent='';fbEl.className='wr-fb';nx.hidden=true}}
function feedback(kind){var q=IT[cur.idx],head=kind==='ok'?T.ok:fill(kind==='time'?T.timeout:T.no,{a:q.a});
 fbEl.textContent='';fbEl.className='wr-fb '+(kind==='ok'?'ok':'no');
 fbEl.appendChild(el('b',null,head));fbEl.appendChild(document.createTextNode(' '));fbEl.appendChild(el('span',null,q.why))}
function focusPlay(){focusEl(sEl)}

// ---- 오늘의 열 문제 ----
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,set:dailySet(L,day),i:0,marks:[],cur:null};base=null;
 if(practice!=null)return;
 var done=store.days&&store.days[day],p=store.cur;
 if(done){D.marks=String(store.days[day]).split('').slice(0,N);D.i=N;D.stored=true}
 // 풀다 만 오늘의 문제: 끝낸 문제 다음부터 이어서 (다른 날의 것은 버린다)
 else if(p&&typeof p==='object'&&p.d===day){var m=String(p.m||'').replace(/[^ax]/g,'').slice(0,N).split('').filter(Boolean);
  D.marks=m;D.i=m.length;D.resumed=m.length>0&&m.length<N;if(D.i>=N)commit();return}
 if('cur' in store){delete store.cur;save()}}
// 문제를 하나 끝낼 때마다 오늘의 진행 상황을 남긴다 (다 풀면 commit 이 cur 를 버린다)
function saveProgress(){if(D.stored||D.extra||practice!=null)return;
 if(D.marks.length>=N){commit();return}
 store.cur={d:D.day,m:D.marks.join('')};save()}
function startQ(){if(D.i>=N){result();return}
 D.cur=newQ(D.set[D.i],D.extra?Math.random()<0.5:flip(L,D.day,D.i));cur=D.cur;render();progress()}
function progress(){$('wr-prog').textContent=fill(T.prog,{i:Math.min(D.i+1,N),n:N});
 var dots=$('wr-dots').children;for(var j=0;j<dots.length;j++)dots[j].className=D.marks[j]?'m-'+D.marks[j]:(j===D.i?'now':'')}
function commit(){if(D.stored||D.extra||practice!=null)return;var o=updateStats(store,D.day,D.marks);o.sbest=store.sbest;store=o;save();D.stored=true}
function answerD(k){var ok=k===right(cur);cur.chosen=k;D.marks.push(mark(ok));render();feedback(ok?'ok':'no');progress();
 if(ok)snd('pop');saveProgress();
 nx.textContent=D.marks.length>=N?T.to_res:T.next;nx.hidden=false;focusEl(nx)}
function nextD(){if(!D.cur||D.cur.chosen==null)return;D.i++;if(D.i>=N){result();return}startQ();focusPlay()}
function result(){clearTimeout(auto);commit();var x=!!D.extra;
 show('wr-play',false);show('wr-res',true);show('wr-bar',false);pracNote();
 var n=D.marks.filter(function(x){return x==='a'}).length;
 $('wr-marks').textContent=D.marks.map(function(x){return EMO[x]||EMO.x}).join('');
 $('wr-marks').setAttribute('aria-label',fill(T.marks_label,{n:n}));
 $('wr-score').textContent=n+' / '+N;$('wr-rank').textContent=T.ranks[rank(L,n)];
 $('wr-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 // 추가 연습: 공유·연속 기록·자정까지 시계는 숨긴다
 show('wr-next-w',!x&&practice==null);$('wr-streak').parentNode.hidden=x;show('wr-share',!x);show('wr-today',x);
 document.querySelector('#wr-res .ip-h').textContent=x?T.extra_title:RES0;$('wr-list').previousElementSibling.textContent=x?T.extra_list:LIST0;
 // 틀린 문제를 먼저
 var ol=$('wr-list'),ord=D.set.map(function(idx,i){return i});ol.textContent='';
 ord.sort(function(x,y){return ((D.marks[x]==='a')-(D.marks[y]==='a'))||x-y});
 ord.forEach(function(i){var q=IT[D.set[i]],ok=D.marks[i]==='a',li=el('li',ok?'m-a':'m-x'),s=el('p','wr-ls');
  li.appendChild(el('span','wr-tag',(ok?EMO.a:EMO.x)+' '+(ok?T.right_tag:T.wrong_tag)));
  sentence(s,q,true);li.appendChild(s);li.appendChild(el('p','wr-lw',q.why));
  if(!ok)li.appendChild(el('p','wr-lb',fill(T.not,{b:q.b})));ol.appendChild(li)});
 if(n===N&&!D.partied){D.partied=true;if(!D.fromLoad){JT.confetti($('wr-marks'));snd('win')}}
 clearInterval(clock);if(!x){countdown();if(practice==null)clock=setInterval(countdown,1000)}
 if(!D.fromLoad)try{focusEl($(x?'wr-more':'wr-share'));$('wr-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 D.fromLoad=false}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function pad(n){return (n<10?'0':'')+n}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('wr-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 문제로
 if(practice==null&&mode==='d'&&D&&D.i>=N&&today()!==D.day){clearInterval(clock);initDaily();enterDaily()}}
// 연습 안내: ?day 연습이면 원래 글, 추가 연습이면 기록되지 않는다는 글
function pracNote(){var x=!!(D&&D.extra);$('wr-prac').textContent=x?T.extra_note:PRAC0;show('wr-prac',x||practice!=null)}
// ---- 추가 연습 ----
function startExtra(){clearTimeout(auto);clearInterval(clock);if(!D.extra)base=D;
 var prev=D.extra?D.set:lastExtra;
 D={day:base.day,set:extraSet(L,base.set,prev),i:0,marks:[],cur:null,extra:true};lastExtra=D.set;
 enterDaily();focusPlay()}
function leaveExtra(){if(D&&D.extra&&base){clearTimeout(auto);D=base;base=null}}
function enterDaily(){show('wr-sstart',false);show('wr-sres',false);show('wr-sbar',false);show('wr-time',false);show('wr-dbar',true);
 pracNote();
 if(D.i>=N){D.fromLoad=D.fromLoad||D.stored;result();return}
 show('wr-res',false);show('wr-bar',true);show('wr-play',true);
 if(D.cur&&D.cur.idx===D.set[D.i]){cur=D.cur;render();progress();
  if(cur.chosen!=null){feedback(cur.chosen===right(cur)?'ok':'no');nx.textContent=D.marks.length>=N?T.to_res:T.next;nx.hidden=false}}
 else startQ()}

// ---- 서바이벌 ----
function enterSurv(){show('wr-res',false);show('wr-prac',false);show('wr-dbar',false);show('wr-sbar',true);show('wr-bar',true);
 show('wr-play',false);show('wr-sres',false);show('wr-sstart',true);show('wr-time',false);
 $('wr-pts').textContent='0';$('wr-sbest').textContent=store.sbest||'-';lives(3)}
function lives(n){var e=$('wr-lives'),t='';for(var i=0;i<3;i++)t+=i<n?'♥':'♡';e.textContent=t;e.setAttribute('aria-label',fill(T.lives_label,{n:n}))}
function startSurv(){stopSurv();
 S={order:survivalOrder(L,(Math.random()*4294967296)>>>0),p:0,lives:3,pts:0,run:true,wait:false,t0:0,timer:0,last:-1};
 show('wr-sstart',false);show('wr-sres',false);show('wr-play',true);show('wr-time',true);
 $('wr-pts').textContent='0';lives(3);nextS();S.timer=setInterval(tick,150);focusPlay()}
function nextS(){clearTimeout(auto);if(!S||!S.run)return;if(S.lives<=0){endS();return}
 if(S.p>=S.order.length){ // 90문제를 다 쓰면 새 순서 (바로 앞 문제가 다시 나오지 않게)
  S.order=survivalOrder(L,(Math.random()*4294967296)>>>0);S.p=0;
  if(S.order[0]===S.last){var t=S.order[0];S.order[0]=S.order[1];S.order[1]=t}}
 var idx=S.order[S.p++];S.last=idx;cur=newQ(idx,Math.random()<0.5);render();
 S.wait=false;S.t0=Date.now();paintTime(SEC*1000)}
function paintTime(left){var t=$('wr-time'),sec=Math.max(0,Math.min(SEC,Math.ceil(left/1000)));
 t.firstChild.style.width=(Math.max(0,left)/(SEC*10))+'%';t.classList.toggle('low',left<3000);
 if(t.getAttribute('aria-valuenow')!==String(sec)){t.setAttribute('aria-valuenow',String(sec));t.setAttribute('aria-valuetext',fill(T.sec_left,{n:sec}))}}
function tick(){if(!S||!S.run||S.wait)return;var left=SEC*1000-(Date.now()-S.t0);paintTime(left);if(left<=0)answerS(-1)}
function answerS(k){if(!S||!S.run||S.wait)return;S.wait=true;var ok=k===right(cur);cur.chosen=k;render();
 if(ok){S.pts++;$('wr-pts').textContent=S.pts;feedback('ok');snd('pop');auto=setTimeout(function(){nextS();focusPlay()},reduce()?0:700);return}
 S.lives--;lives(S.lives);feedback(k<0?'time':'no');
 nx.textContent=S.lives<=0?T.to_res:T.next;nx.hidden=false;focusEl(nx)}
function endS(){clearInterval(S.timer);clearTimeout(auto);S.run=false;
 var prev=+store.sbest||0,rec=S.pts>prev;
 if(rec){store.sbest=S.pts;save()}
 show('wr-play',false);show('wr-time',false);show('wr-sres',true);
 $('wr-spts').textContent=S.pts;$('wr-best').textContent=store.sbest||0;$('wr-sbest').textContent=store.sbest||'-';
 var r=$('wr-rec');r.hidden=!rec;if(rec){r.textContent=prev?fill(T.record,{n:S.pts-prev}):T.first;JT.confetti($('wr-spts'));snd('win')}
 focusEl($('wr-again'))}
function stopSurv(){if(S){clearInterval(S.timer);S.run=false}clearTimeout(auto)}

// ---- 입력 ----
function choose(k){if(!cur||cur.chosen!=null)return;
 if(mode==='d'){if(!D||D.i>=N)return;answerD(k)}else answerS(k)}
function next(){if(nx.hidden)return;if(mode==='d')nextD();else if(S&&S.run&&S.wait){nextS();focusPlay()}}
o0.addEventListener('click',function(){choose(0)});
o1.addEventListener('click',function(){choose(1)});
nx.addEventListener('click',next);
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented)return;
 var a=document.activeElement;
 if(a&&a!==document.body&&a!==document.documentElement&&!$('wr').contains(a))return;
 if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;
 if($('wr-play').hidden||!cur)return;
 var k=e.key;
 if(cur.chosen==null){
  if(k==='1'||k==='ArrowLeft'){e.preventDefault();choose(0)}
  else if(k==='2'||k==='ArrowRight'){e.preventDefault();choose(1)}
  return}
 // 버튼에 초점이 있으면 Enter·Space 는 그 버튼이 처리한다
 if((k==='Enter'||k===' ')&&!nx.hidden&&!(a&&/^(BUTTON|A)$/.test(a.tagName))){e.preventDefault();next()}
});
$('wr-start').addEventListener('click',startSurv);
$('wr-again').addEventListener('click',startSurv);
$('wr-to-s').addEventListener('click',function(){setMode('s');focusEl($('wr-start'))});
$('wr-share').addEventListener('click',function(){if(!D.extra)share(shareText(L,D.day,D.marks,URL_))});
$('wr-more').addEventListener('click',startExtra);
$('wr-today').addEventListener('click',function(){leaveExtra();D.fromLoad=true;result();focusEl($('wr-more'))});
$('wr-share-s').addEventListener('click',function(){share(fill(T.share_s,{n:S?S.pts:0,url:URL_}))});
function setMode(m){if(m===mode&&cur)return;
 if(mode==='s'&&m!=='s')stopSurv();
 if(m!==mode)leaveExtra(); // 다른 탭으로 가면 추가 연습은 버린다
 mode=m;$('wr-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('wr-tab-s').setAttribute('aria-pressed',m==='s'?'true':'false');
 fbEl.textContent='';fbEl.className='wr-fb';nx.hidden=true;
 if(m==='d')enterDaily();else enterSurv()}
$('wr-tab-d').addEventListener('click',function(){setMode('d');if(!$('wr-play').hidden)focusPlay()});
$('wr-tab-s').addEventListener('click',function(){setMode('s');focusEl($('wr-start'))});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();D.fromLoad=D.stored;enterDaily();
if(D.resumed&&D.i<N){fbEl.textContent=T.resumed;fbEl.className='wr-fb';D.resumed=false}
window.__wr={state:function(){var playing=!$('wr-play').hidden&&!!cur;
  return {mode:mode,i:mode==='d'?(D?D.i:0):(S?S.p-1:0),idx:cur?cur.idx:null,correct:cur?right(cur):null,answered:!!(cur&&cur.chosen!=null),playing:playing,
   lives:S?S.lives:null,pts:S?S.pts:null,run:!!(S&&S.run),marks:D?D.marks.slice():[],day:D?D.day:null,practice:practice,store:JSON.parse(JSON.stringify(store)),
   extra:!!(D&&D.extra),index:D?D.i:0}},
 items:IT,choose:choose,next:next,
 // 검수용: 오늘의 문제 자리에 문제 i 를 띄운다 (연습 모드에서만 쓴다)
 show:function(i,f){if(mode!=='d'||!D)return;D.cur=cur=newQ(i,f);render()}};
})();
