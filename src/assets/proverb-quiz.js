(function(){
// ---- 속담 퀴즈 / ことわざクイズ / Proverb quiz ----
// 속담의 앞부분을 보고 네 개의 뒷부분 가운데 맞는 것을 고른다.
// 문항: [앞부분 a, 뒷부분 b, 뜻 why]. 온전한 속담 = a + JOIN[lang] + b
var RAW={
ko:[
 ["가는 말이 고와야","오는 말이 곱다","내가 남에게 좋게 말해야 남도 나에게 좋게 말한다."],
 ["낮말은 새가 듣고","밤말은 쥐가 듣는다","아무도 안 듣는 것 같아도 말은 새어 나가니 늘 말조심하라."],
 ["원숭이도","나무에서 떨어진다","아무리 잘하는 사람도 가끔은 실수할 때가 있다."],
 ["소 잃고","외양간 고친다","일이 이미 잘못된 뒤에야 손을 써 봐야 소용없다."],
 ["백지장도","맞들면 낫다","쉬운 일이라도 여럿이 힘을 합치면 훨씬 수월하다."],
 ["천 리 길도","한 걸음부터","아무리 큰일도 작은 것부터 차근차근 시작해야 한다."],
 ["세 살 버릇","여든까지 간다","어릴 때 몸에 밴 습관은 나이가 들어도 고치기 어렵다."],
 ["하늘이 무너져도","솟아날 구멍이 있다","아무리 어려운 처지에서도 빠져나갈 길은 있다."],
 ["발 없는 말이","천 리 간다","말은 순식간에 멀리 퍼지니 조심해서 해야 한다."],
 ["콩 심은 데 콩 나고","팥 심은 데 팥 난다","모든 일은 원인에 맞는 결과가 나온다."],
 ["아니 땐 굴뚝에","연기 날까","소문이 돈다면 무언가 그럴 만한 까닭이 있다."],
 ["지렁이도","밟으면 꿈틀한다","아무리 순한 사람도 너무 업신여기면 화를 낸다."],
 ["돌다리도","두들겨 보고 건너라","잘 아는 일이라도 한 번 더 확인하고 조심하라."],
 ["개구리 올챙이 적","생각 못 한다","형편이 나아지면 어려웠던 옛날을 잊고 잘난 체한다."],
 ["누워서","떡 먹기","힘들이지 않고 아주 쉽게 할 수 있는 일이다."],
 ["꿩 먹고","알 먹는다","한 가지 일로 두 가지 이득을 본다."],
 ["사공이 많으면","배가 산으로 간다","이끄는 사람이 너무 많으면 일이 엉뚱하게 흘러간다."],
 ["될성부른 나무는","떡잎부터 알아본다","잘될 사람은 어릴 때부터 남다른 데가 보인다."],
 ["가랑비에","옷 젖는 줄 모른다","작은 것도 쌓이면 모르는 사이에 크게 된다."],
 ["윗물이 맑아야","아랫물이 맑다","윗사람이 바르게 해야 아랫사람도 바르게 한다."],
 ["구슬이 서 말이라도","꿰어야 보배","좋은 것도 쓸모 있게 다듬고 엮어야 가치가 생긴다."],
 ["개천에서","용 난다","어려운 형편에서도 뛰어난 사람이 나온다."],
 ["하룻강아지","범 무서운 줄 모른다","경험이 없는 사람이 겁 없이 함부로 덤빈다."],
 ["배보다","배꼽이 더 크다","딸린 것이 본래 것보다 더 크거나 많다."],
 ["소문난 잔치에","먹을 것 없다","소문이나 기대에 비해 실제로는 별것 없다."],
 ["사촌이 땅을 사면","배가 아프다","남이 잘되는 것을 보고 시기하며 샘낸다."],
 ["수박","겉 핥기","속 내용은 모르고 겉만 대충 보고 넘어간다."],
 ["우물을 파도","한 우물을 파라","이것저것 손대지 말고 한 가지 일을 끝까지 하라."],
 ["굴러온 돌이","박힌 돌 뺀다","새로 온 사람이 원래 있던 사람을 밀어낸다."],
 ["백 번 듣는 것이","한 번 보는 것만 못하다","여러 번 듣기보다 직접 한 번 보는 것이 확실하다."],
 ["십 년이면","강산도 변한다","세월이 오래 흐르면 모든 것이 변한다."],
 ["열 길 물속은 알아도","한 길 사람 속은 모른다","사람의 속마음은 알기가 매우 어렵다."],
 ["울며","겨자 먹기","싫은 일을 어쩔 수 없이 억지로 한다."],
 ["자라 보고 놀란 가슴","솥뚜껑 보고 놀란다","한 번 크게 놀라면 비슷한 것만 봐도 겁이 난다."],
 ["쥐구멍에도","볕 들 날 있다","지금은 힘들어도 언젠가는 좋은 날이 온다."],
 ["짚신도","제짝이 있다","누구에게나 잘 어울리는 짝이 있다."],
 ["친구 따라","강남 간다","하고 싶지 않은 일도 친구가 하니까 따라 한다."],
 ["하나를 보면","열을 안다","작은 일 하나만 봐도 전체를 짐작할 수 있다."],
 ["까마귀 날자","배 떨어진다","관계없는 일이 공교롭게 함께 일어나 의심을 받는다."],
 ["도둑이","제 발 저린다","잘못한 사람은 스스로 마음이 불안해 티를 낸다."],
 ["병 주고","약 준다","해를 입혀 놓고 나서 도와주는 척한다."],
 ["보기 좋은 떡이","먹기도 좋다","겉모양이 좋으면 내용도 좋은 경우가 많다."],
 ["부뚜막의 소금도","집어넣어야 짜다","쉬운 일이라도 실제로 해야 결과가 나온다."],
 ["우물에 가","숭늉 찾는다","일의 순서도 모르고 성급하게 서두른다."],
 ["얌전한 고양이가","부뚜막에 먼저 올라간다","겉으로 얌전해 보이는 사람이 오히려 먼저 나선다."],
 ["엎드리면","코 닿을 데","아주 가까운 거리다."],
 ["입에 쓴 약이","병에는 좋다","듣기 싫은 충고가 실제로는 도움이 된다."],
 ["참새가 방앗간을","그저 지나랴","좋아하는 것을 보면 그냥 지나치지 못한다."],
 ["팔은","안으로 굽는다","사람은 아무래도 자기와 가까운 쪽 편을 든다."],
 ["하늘의","별 따기","이루거나 얻기가 매우 어렵다."],
 ["한 귀로 듣고","한 귀로 흘린다","남의 말을 귀담아듣지 않는다."],
 ["내 코가","석 자","내 사정이 급해서 남을 돌볼 여유가 없다."],
 ["가지 많은 나무에","바람 잘 날 없다","자식이 많은 집에는 걱정이 끊일 날이 없다."],
 ["꿈보다","해몽이 좋다","별것 아닌 일을 그럴듯하게 좋은 쪽으로 풀이한다."],
 ["길고 짧은 것은","대어 보아야 안다","결과는 실제로 겨루거나 해 봐야 알 수 있다."],
 ["낙숫물이","댓돌을 뚫는다","작은 힘이라도 꾸준히 이어지면 큰일을 이룬다."],
 ["도토리","키 재기","비슷비슷한 것끼리 서로 낫다고 다툰다."],
 ["마파람에","게 눈 감추듯","음식을 순식간에 먹어 치운다."],
 ["사돈","남 말 한다","자기도 같은 잘못을 하면서 남의 탓을 한다."],
 ["손바닥으로","하늘 가리기","뻔히 드러날 일을 얕은수로 숨기려 한다."],
 ["아 다르고","어 다르다","같은 내용도 어떻게 말하느냐에 따라 느낌이 다르다."],
 ["열 손가락 깨물어","안 아픈 손가락 없다","자식은 누구나 똑같이 소중하다."],
 ["입은 비뚤어져도","말은 바로 해라","형편이 어떻든 말은 사실대로 해야 한다."],
 ["제 꾀에","제가 넘어간다","남을 속이려다 도리어 자기가 당한다."],
 ["털어서","먼지 안 나는 사람 없다","누구나 따지고 보면 작은 허물은 있다."],
 ["귀에 걸면 귀걸이","코에 걸면 코걸이","같은 것도 둘러대기에 따라 이렇게도 저렇게도 된다."],
 ["누이 좋고","매부 좋다","어떤 일이 양쪽 모두에게 이롭다."],
 ["바늘 가는 데","실 간다","늘 함께 붙어 다니는 아주 가까운 사이다."],
 ["밑 빠진 독에","물 붓기","아무리 애써도 보람 없이 헛수고가 된다."],
 ["번갯불에","콩 볶아 먹겠다","행동이 몹시 급하고 빠르다."],
 ["다람쥐","쳇바퀴 돌듯","같은 일만 되풀이하며 앞으로 나아가지 못한다."],
 ["업은 아이","삼 년 찾는다","가까이 두고도 모르고 엉뚱한 곳에서 찾는다."],
 ["제 논에","물 대기","자기에게만 이롭게 일을 꾸미거나 말한다."],
 ["집에서 새는 바가지는","들에 가도 샌다","나쁜 버릇은 어디를 가도 드러난다."],
 ["혹 떼러 갔다가","혹 붙여 온다","부담을 덜려다가 도리어 더 떠안게 된다."],
 ["고생 끝에","낙이 온다","어려움을 참고 견디면 반드시 좋은 날이 온다."],
 ["뚝배기보다","장맛이 좋다","겉모양은 볼품없어도 속은 훌륭하다."],
 ["굼벵이도","구르는 재주가 있다","누구에게나 한 가지쯤 잘하는 것이 있다."],
 ["손뼉도","마주쳐야 소리가 난다","일은 양쪽이 함께해야 이루어진다."],
 ["가재는","게 편","처지가 비슷한 사람끼리 서로 편을 든다."]
],
en:[
 ["Actions speak","louder than words","What you do shows more about you than what you say."],
 ["A stitch in time","saves nine","Fixing a small problem now saves a lot more work later."],
 ["Don't count your chickens","before they hatch","Don't rely on a good result before it has actually happened."],
 ["The early bird","catches the worm","People who start early get the best chances."],
 ["Every cloud","has a silver lining","Even a bad situation usually has something good in it."],
 ["When in Rome,","do as the Romans do","When you are somewhere new, follow the local customs."],
 ["Better late","than never","Doing something late is better than not doing it at all."],
 ["Practice","makes perfect","Doing something again and again is how you get really good at it."],
 ["Two heads","are better than one","A problem is easier to solve when two people work on it together."],
 ["Too many cooks","spoil the broth","When too many people run one job, the result gets worse."],
 ["Don't put all your eggs","in one basket","Don't risk everything on a single plan or choice."],
 ["Look","before you leap","Think about the risks before you act."],
 ["Rome wasn't built","in a day","Big things take time and patience to achieve."],
 ["An apple a day","keeps the doctor away","Eating healthy food every day helps you stay well."],
 ["Birds of a feather","flock together","People with similar interests tend to spend time together."],
 ["Don't judge a book","by its cover","Don't decide what something is like just from how it looks."],
 ["Where there's a will,","there's a way","If you want something badly enough, you will find a way to do it."],
 ["Absence makes the heart","grow fonder","We often feel more love for people while we are apart from them."],
 ["All that glitters","is not gold","Something attractive on the outside may not be valuable."],
 ["Honesty","is the best policy","Telling the truth works out best in the end."],
 ["Easy come,","easy go","Things you get without effort are easily lost."],
 ["Laughter","is the best medicine","A good laugh helps you feel better."],
 ["Great minds","think alike","Said when two people have the same idea at the same time."],
 ["Necessity is the mother","of invention","When people really need something, they find clever ways to make it."],
 ["No pain,","no gain","You have to work hard to make progress."],
 ["The grass is always greener","on the other side","Other people's situations always seem better than our own."],
 ["Out of sight,","out of mind","We soon forget people or things we no longer see."],
 ["Slow and steady","wins the race","Working at a steady pace beats rushing."],
 ["Strike while","the iron is hot","Act quickly while you have a good chance."],
 ["Two wrongs","don't make a right","Doing something bad in return doesn't fix the first wrong."],
 ["When it rains,","it pours","When one bad thing happens, several others often follow."],
 ["You can lead a horse to water,","but you can't make it drink","You can give someone a chance, but you can't force them to take it."],
 ["A picture is worth","a thousand words","An image can explain something better than a long description."],
 ["Don't bite the hand","that feeds you","Don't turn against the people who help or support you."],
 ["Every dog","has its day","Everyone gets a moment of success at some point."],
 ["Fortune favors","the bold","People who take brave chances are often rewarded."],
 ["Many hands","make light work","A job is easier when many people help."],
 ["Money doesn't grow","on trees","Money is limited, so spend it carefully."],
 ["One man's trash","is another man's treasure","Something one person doesn't want can be valuable to someone else."],
 ["The best things in life","are free","The most precious things, like love and friendship, cost nothing."],
 ["There's no place","like home","Home is the most comfortable place to be."],
 ["There's no such thing","as a free lunch","Things that seem free usually have a hidden cost."],
 ["A bird in the hand","is worth two in the bush","Something you already have is worth more than something you only might get."],
 ["A watched pot","never boils","Time seems to pass slowly when you keep waiting for something."],
 ["Better safe","than sorry","It's wiser to be careful than to take a risk and regret it."],
 ["Don't bite off","more than you can chew","Don't take on more than you can handle."],
 ["First come,","first served","People who arrive first are dealt with first."],
 ["Good things come","to those who wait","Patience is often rewarded."],
 ["Haste","makes waste","Doing things too quickly leads to mistakes."],
 ["Home is","where the heart is","Home is wherever the people you love are."],
 ["It's the thought","that counts","The kindness behind a gift matters more than the gift itself."],
 ["Once bitten,","twice shy","After a bad experience, people are more careful."],
 ["Patience","is a virtue","Being able to wait calmly is a good quality."],
 ["Seeing","is believing","People trust what they see with their own eyes."],
 ["The apple doesn't fall","far from the tree","Children are often a lot like their parents."],
 ["The more,","the merrier","The more people join in, the more fun it is."],
 ["There's no time","like the present","The best time to do something is now."],
 ["Variety is the spice","of life","Trying new and different things makes life interesting."],
 ["What goes around","comes around","The way you treat others will come back to you."],
 ["You can't have your cake","and eat it too","You can't keep two things when choosing one means losing the other."],
 ["All good things","must come to an end","Even the best times don't last forever."],
 ["Beauty is","in the eye of the beholder","Different people find different things beautiful."],
 ["Don't cross the bridge","until you come to it","Don't worry about problems before they actually happen."],
 ["Make hay","while the sun shines","Make good use of a chance while it lasts."],
 ["Still waters","run deep","Quiet people often have deep thoughts or feelings."],
 ["You reap","what you sow","Your actions decide what happens to you later."],
 ["A friend in need","is a friend indeed","A true friend is someone who helps when you need it."],
 ["A penny saved","is a penny earned","Saving money is as good as earning it."],
 ["An ounce of prevention","is worth a pound of cure","Stopping a problem early is easier than fixing it later."],
 ["Don't look a gift horse","in the mouth","Don't find fault with something you were given."],
 ["No news","is good news","If you hear nothing, things are probably fine."],
 ["Silence","is golden","Sometimes it is best to say nothing."],
 ["All's well","that ends well","If the result is good, earlier problems don't matter."],
 ["Easier said","than done","Doing something is much harder than talking about it."],
 ["If at first you don't succeed,","try, try again","Keep trying even if you fail at first."],
 ["One good turn","deserves another","If someone helps you, you should help them in return."],
 ["A rolling stone","gathers no moss","People who keep moving on don't get tied down."],
 ["A leopard can't change","its spots","People can't change their basic nature."],
 ["A journey of a thousand miles","begins with a single step","Even the biggest task starts with one small action."],
 ["Don't make a mountain","out of a molehill","Don't treat a small problem as if it were a big one."]
],
ja:[
 ["猿も","木から落ちる","名人でも、ときには失敗することがある。"],
 ["二兎を追う者は","一兎をも得ず","欲張って二つを同時に狙うと、どちらも手に入らない。"],
 ["塵も積もれば","山となる","小さなものでも積み重なれば大きなものになる。"],
 ["犬も歩けば","棒に当たる","出歩くと思わぬ幸運や災難に出会うことがある。"],
 ["早起きは","三文の徳","朝早く起きると、何かしら良いことがある。"],
 ["能ある鷹は","爪を隠す","本当に力のある人は、それをひけらかさない。"],
 ["雨降って","地固まる","もめごとの後は、かえって前より関係が良くなる。"],
 ["笑う門には","福来る","いつも明るく笑っている家には幸せがやってくる。"],
 ["千里の道も","一歩から","大きなことも、まず身近な一歩から始まる。"],
 ["百聞は","一見に如かず","何度も聞くより、一度自分の目で見るほうが確かだ。"],
 ["井の中の蛙","大海を知らず","狭い世界にいて、広い世の中を知らない。"],
 ["果報は","寝て待て","良い知らせは、焦らず気長に待つのがよい。"],
 ["鉄は","熱いうちに打て","物事は機会を逃さず、勢いのあるうちにやるべきだ。"],
 ["失敗は","成功のもと","失敗から学ぶことが、次の成功につながる。"],
 ["情けは","人のためならず","人に親切にすれば、めぐりめぐって自分に返ってくる。"],
 ["良薬は","口に苦し","ためになる忠告ほど、聞くのがつらい。"],
 ["備えあれば","憂いなし","普段から準備しておけば、いざというときも心配ない。"],
 ["灯台","下暗し","身近なことほど、かえって気づきにくい。"],
 ["船頭多くして","船山に上る","指図する人が多いと、物事がおかしな方向に進む。"],
 ["覆水","盆に返らず","一度してしまったことは取り返しがつかない。"],
 ["光陰","矢の如し","月日がたつのはとても速い。"],
 ["時は","金なり","時間はお金と同じくらい大切なものだ。"],
 ["習うより","慣れろ","教わるより、実際にやって慣れるほうが身につく。"],
 ["継続は","力なり","こつこつ続けることが、やがて大きな力になる。"],
 ["好きこそ","物の上手なれ","好きなことは熱心にやるので、自然と上達する。"],
 ["聞くは一時の恥、","聞かぬは一生の恥","知らないことは恥ずかしがらずに聞くほうがよい。"],
 ["河童の","川流れ","得意なことでも、油断すると失敗する。"],
 ["急いては","事を仕損じる","焦ってやると、かえって失敗しやすい。"],
 ["石橋を","叩いて渡る","用心の上にも用心を重ねて物事を行う。"],
 ["雀百まで","踊り忘れず","若いころに身についた習慣は、年をとっても抜けない。"],
 ["三つ子の魂","百まで","幼いころの性格は、大人になっても変わらない。"],
 ["人の噂も","七十五日","世間のうわさは長くは続かず、やがて忘れられる。"],
 ["立つ鳥","跡を濁さず","立ち去るときは、後始末をきちんとするべきだ。"],
 ["棚から","牡丹餅","思いがけない幸運が舞い込む。"],
 ["待てば","海路の日和あり","じっと待っていれば、やがて良い機会がめぐってくる。"],
 ["類は","友を呼ぶ","似た者どうしは自然と集まる。"],
 ["縁の下の","力持ち","目立たないところで、人のために力を尽くす人。"],
 ["口は","災いのもと","不用意な一言が、もめごとの原因になる。"],
 ["郷に入っては","郷に従え","新しい土地では、そこのやり方に合わせるのがよい。"],
 ["朱に交われば","赤くなる","人は付き合う相手によって良くも悪くも変わる。"],
 ["安物買いの","銭失い","安いものはすぐ駄目になり、かえって損をする。"],
 ["嘘から","出た実","冗談や嘘のつもりが、本当になってしまう。"],
 ["逃がした魚は","大きい","手に入れ損ねたものは、実際より良く思える。"],
 ["二度あることは","三度ある","同じことが二度起きたら、もう一度起きやすい。"],
 ["帯に短し","襷に長し","中途半端で、どちらの役にも立たない。"],
 ["七転び","八起き","何度失敗しても、あきらめずに立ち上がる。"],
 ["喉元過ぎれば","熱さを忘れる","苦しいときが過ぎると、その苦しさを忘れてしまう。"],
 ["渡る世間に","鬼はなし","世の中には、困ったときに助けてくれる人が必ずいる。"],
 ["旅は道連れ、","世は情け","旅には連れが心強く、世の中は思いやりが大切だ。"],
 ["楽あれば","苦あり","楽しいことの後には、苦しいこともある。"],
 ["一難去って","また一難","一つの困難が過ぎても、すぐ次の困難がやってくる。"],
 ["骨折り損の","くたびれ儲け","苦労したのに疲れただけで、何の得にもならない。"],
 ["頭隠して","尻隠さず","一部を隠しただけで、全部隠したつもりになっている。"],
 ["便りのないのは","良い便り","連絡がないのは、無事に過ごしている証拠だ。"],
 ["雨垂れ","石を穿つ","小さな力でも、根気よく続ければ大きなことができる。"],
 ["損して","得取れ","目先の損をしても、後で大きな得をすればよい。"],
 ["ローマは","一日にして成らず","大きなことは、長い年月の努力があってこそ成しとげられる。"],
 ["目は","口ほどに物を言う","気持ちは、言葉と同じくらい目に表れる。"],
 ["人の振り見て","我が振り直せ","他人の行いを見て、自分の行いを改めよう。"],
 ["実るほど","頭を垂れる稲穂かな","立派な人ほど謙虚で、いばらない。"],
 ["一を聞いて","十を知る","少し聞いただけで全体がわかるほど賢い。"],
 ["猫の手も","借りたい","とても忙しく、だれでもいいから手伝ってほしい。"],
 ["大は","小を兼ねる","大きいものは、小さいものの代わりにも使える。"],
 ["金は天下の","回りもの","お金は人から人へめぐるもので、いつか自分にも回ってくる。"],
 ["残り物には","福がある","人が取り残したものに、思わぬ良いものがある。"],
 ["終わりよければ","すべてよし","最後がうまくいけば、途中の失敗は気にならない。"],
 ["明日は明日の","風が吹く","先のことをくよくよ心配しても仕方がない。"],
 ["親しき仲にも","礼儀あり","仲のよい相手でも、礼儀は守るべきだ。"],
 ["売り言葉に","買い言葉","相手の乱暴な言葉に、同じような言葉で言い返す。"],
 ["海老で","鯛を釣る","わずかな元手や手間で、大きな得をする。"],
 ["火のない所に","煙は立たぬ","うわさが立つのは、何かしら原因があるからだ。"],
 ["言うは易く","行うは難し","口で言うのは簡単だが、実行するのは難しい。"],
 ["出る杭は","打たれる","人より目立つと、ねたまれたりじゃまをされたりしやすい。"],
 ["月と","すっぽん","比べものにならないほど違う。"],
 ["木を見て","森を見ず","細かいところにとらわれて、全体が見えていない。"],
 ["後悔","先に立たず","終わってから悔やんでも、取り返しはつかない。"],
 ["去る者は","日々に疎し","離れてしまった人とは、だんだん縁が薄くなる。"],
 ["芸は","身を助ける","身につけた技が、困ったときに暮らしの助けになる。"],
 ["捕らぬ狸の","皮算用","手に入る前から、それをあてにして計画を立てる。"],
 ["蒔かぬ種は","生えぬ","何もしなければ、良い結果は得られない。"]
]};
var JOIN={ko:' ',en:' ',ja:''};
var ITEMS={};
Object.keys(RAW).forEach(function(l){ITEMS[l]=RAW[l].map(function(x){return {a:x[0],b:x[1],why:x[2]}})});
function full(lang,i){var o=ITEMS[lang][i];return o.a+JOIN[lang]+o.b}

// ---- 날짜와 오늘의 열 문제 (which-right 와 같은 정의) ----
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function shuffle(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var DAY=864e5,EPOCH=Date.UTC(2026,0,1),N=10,NOPT=4;
// 2026-01-01 부터 며칠째인지 (그 Date 의 현지 달력 날짜 기준)
function dayNumber(date){return Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-EPOCH)/DAY)}
function dayDate(day){var t=new Date(EPOCH+day*DAY);return {m:t.getUTCMonth()+1,d:t.getUTCDate()}}
// 문항을 두 무리로 나눠 짝수 날과 홀수 날이 따로 쓴다 → 이어진 이틀은 겹치지 않는다
var HALF={};
function halves(lang){if(HALF[lang])return HALF[lang];var ids=ITEMS[lang].map(function(_,i){return i}),k=Math.ceil(ids.length/2);
 shuffle(ids,rng(hash(lang+':pq:split')));return HALF[lang]=[ids.slice(0,k),ids.slice(k)]}
// 한 무리(40개)를 섞어 네 날에 나눠 쓴다: 네 날 동안은 같은 문항이 다시 나오지 않는다
function dailySet(lang,day){var p=((day%2)+2)%2,k=Math.floor(day/2),per=Math.floor(halves(lang)[p].length/N),c=Math.floor(k/per),j=k-c*per;
 var pool=shuffle(halves(lang)[p].slice(),rng(hash(lang+':pq:'+p+':'+c)));return pool.slice(j*N,j*N+N)}
// 보기 네 개: 정답 i 와 다른 문항 셋 (뒷부분이 서로 다른 것), 정답 자리는 고르게
function options(lang,i,seed){var I=ITEMS[lang],r=rng(hash(lang+':pq:o:'+i+':'+seed)),out=[],used={};used[I[i].b]=1;
 var ids=I.map(function(_,j){return j});
 for(var n=ids.length-1;n>=0&&out.length<NOPT-1;n--){var x=Math.floor(r()*(n+1)),j=ids[x];ids[x]=ids[n];ids[n]=j;
  if(j!==i&&!used[I[j].b]){used[I[j].b]=1;out.push(j)}}
 out.splice(Math.floor(r()*NOPT),0,i);return out}

// ---- 점수와 기록 ----
function mark(correct){return correct?'a':'x'}
var NAME={ko:'속담 퀴즈',en:'Proverb quiz',ja:'ことわざクイズ'},EMO={a:'🟩',x:'⬜'};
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

// 오늘의 문제를 다 푼 뒤의 추가 연습: 오늘(또는 연습 중인 날)의 문항을 빼고 n개를 고른다.
// 바로 앞 추가 연습의 문항(prev)은 될 수 있는 한 피한다. rnd 를 주면 그 난수로 (같은 rnd → 같은 결과)
function extraSet(lang,exclude,prev,rnd,n){n=n||N;var r=typeof rnd==='function'?rnd:Math.random,ex={},pv={},fresh=[],stale=[];
 (exclude||[]).forEach(function(x){ex[x]=1});(prev||[]).forEach(function(x){pv[x]=1});
 var pool=ITEMS[lang].map(function(_,i){return i}).filter(function(i){return !ex[i]});shuffle(pool,r);
 pool.forEach(function(x){(pv[x]?stale:fresh).push(x)});
 return fresh.concat(stale).slice(0,n)}

var API={extraSet:extraSet,ITEMS:ITEMS,full:full,rng:rng,dayNumber:dayNumber,dailySet:dailySet,options:options,mark:mark,shareText:shareText,updateStats:updateStats,rank:rank,survivalOrder:survivalOrder};
if(typeof module!=='undefined'){module.exports=API;return}
if(!document.body)return;

// ---------- 화면 ----------
var JT=window.JT,T=window.T.pq,L=document.documentElement.lang,$=function(i){return document.getElementById(i)};
var IT=ITEMS[L],J=JOIN[L]||'',sEl=$('pq-s'),OB=[0,1,2,3].map(function(k){return $('pq-o'+k)}),fbEl=$('pq-fb'),nx=$('pq-nx');
var KEY='pq-'+L,store=load(),SEC=10;
var mode='d',D=null,S=null,cur=null,auto=0,clock=0;
// 추가 연습: base 오늘(또는 ?day)의 끝난 세트, D 는 추가 연습 세트 (아무것도 저장하지 않는다)
var base=null,lastExtra=null,PRAC0=$('pq-prac').textContent,RES0=document.querySelector('#pq-res .ip-h').textContent,LIST0=$('pq-list').previousElementSibling.textContent;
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
// c: {idx, opts:[네 문항 번호], chosen: null | 0..3 | -1(시간 초과)}
function newQ(idx,seed){return {idx:idx,opts:options(L,idx,seed),chosen:null}}
function right(c){return c.opts.indexOf(c.idx)}
// 앞부분 + 빈칸, 답한 뒤에는 뒷부분을 채워 강조
function proverb(box,q,filled){var g=el('span','pq-gap'+(filled?' fill':''));
 box.textContent='';box.appendChild(document.createTextNode(q.a+J));
 if(filled)g.textContent=q.b;else g.appendChild(el('span','sr',T.blank));
 box.appendChild(g)}
function render(){var c=cur,q=IT[c.idx],done=c.chosen!=null,r=right(c);
 sEl.setAttribute('data-i',String(c.idx));proverb(sEl,q,done);
 OB.forEach(function(b,k){var j=c.opts[k];b.textContent=IT[j].b;b.setAttribute('data-i',String(j));b.disabled=done;
  b.className='btn ghost pq-o'+(done&&k===r?' ok':'')+(done&&k===c.chosen&&k!==r?' no':'')});
 if(!done){fbEl.textContent='';fbEl.className='pq-fb';nx.hidden=true}}
function feedback(kind){var q=IT[cur.idx],head=kind==='ok'?T.ok:fill(kind==='time'?T.timeout:T.no,{a:q.b});
 fbEl.textContent='';fbEl.className='pq-fb '+(kind==='ok'?'ok':'no');
 fbEl.appendChild(el('b',null,head));fbEl.appendChild(document.createTextNode(' '));fbEl.appendChild(el('span',null,q.why))}
function focusPlay(){focusEl(sEl)}

// ---- 오늘의 열 문제 ----
function initDaily(){var day=practice!=null?practice:today();
 D={day:day,set:dailySet(L,day),i:0,marks:[],picks:[],cur:null};base=null;
 if(practice!=null)return;
 var done=store.days&&store.days[day],p=store.cur;
 if(done){D.marks=String(store.days[day]).split('').slice(0,N);D.i=N;D.stored=true}
 // 풀다 만 오늘의 문제: 끝낸 문제 다음부터 이어서 (다른 날의 것은 버린다). p: 문제마다 고른 문항 번호 (틀린 문제의 '내가 고른 답'용)
 else if(p&&typeof p==='object'&&p.d===day){var m=String(p.m||'').replace(/[^ax]/g,'').slice(0,N).split('').filter(Boolean);
  D.marks=m;D.i=m.length;D.resumed=m.length>0&&m.length<N;
  if(Array.isArray(p.p))D.picks=p.p.slice(0,m.length).map(function(x){return typeof x==='number'&&IT[x]?x:null});
  if(D.i>=N)commit();return}
 if('cur' in store){delete store.cur;save()}}
// 문제를 하나 끝낼 때마다 오늘의 진행 상황을 남긴다 (다 풀면 commit 이 cur 를 버린다)
function saveProgress(){if(D.stored||D.extra||practice!=null)return;
 if(D.marks.length>=N){commit();return}
 store.cur={d:D.day,m:D.marks.join(''),p:D.picks.slice(0,D.marks.length).map(function(x){return x==null?-1:x})};save()}
function startQ(){if(D.i>=N){result();return}
 D.cur=newQ(D.set[D.i],D.extra?rseed():D.day*100+D.i);cur=D.cur;render();progress()}
function progress(){$('pq-prog').textContent=fill(T.prog,{i:Math.min(D.i+1,N),n:N});
 var dots=$('pq-dots').children;for(var j=0;j<dots.length;j++)dots[j].className=D.marks[j]?'m-'+D.marks[j]:(j===D.i?'now':'')}
function commit(){if(D.stored||D.extra||practice!=null)return;var o=updateStats(store,D.day,D.marks);o.sbest=store.sbest;store=o;save();D.stored=true}
function answerD(k){var ok=k===right(cur);cur.chosen=k;D.marks.push(mark(ok));D.picks[D.i]=cur.opts[k];render();feedback(ok?'ok':'no');progress();
 if(ok)snd('pop');saveProgress();
 nx.textContent=D.marks.length>=N?T.to_res:T.next;nx.hidden=false;focusEl(nx)}
function nextD(){if(!D.cur||D.cur.chosen==null)return;D.i++;if(D.i>=N){result();return}startQ();focusPlay()}
function result(){clearTimeout(auto);commit();var x=!!D.extra;
 show('pq-play',false);show('pq-res',true);show('pq-bar',false);pracNote();
 var n=D.marks.filter(function(x){return x==='a'}).length;
 $('pq-marks').textContent=D.marks.map(function(x){return EMO[x]||EMO.x}).join('');
 $('pq-marks').setAttribute('aria-label',fill(T.marks_label,{n:n}));
 $('pq-score').textContent=n+' / '+N;$('pq-rank').textContent=T.ranks[rank(L,n)];
 $('pq-streak').textContent=fill(T.streak,{n:streakNow(),b:store.best||0});
 // 추가 연습: 공유·연속 기록·자정까지 시계는 숨긴다
 show('pq-next-w',!x&&practice==null);$('pq-streak').parentNode.hidden=x;show('pq-share',!x);show('pq-today',x);
 document.querySelector('#pq-res .ip-h').textContent=x?T.extra_title:RES0;$('pq-list').previousElementSibling.textContent=x?T.extra_list:LIST0;
 // 틀린 문제를 먼저
 var ol=$('pq-list'),ord=D.set.map(function(idx,i){return i});ol.textContent='';
 ord.sort(function(x,y){return ((D.marks[x]==='a')-(D.marks[y]==='a'))||x-y});
 ord.forEach(function(i){var q=IT[D.set[i]],ok=D.marks[i]==='a',li=el('li',ok?'m-a':'m-x'),s=el('p','pq-ls'),p=D.picks[i];
  li.appendChild(el('span','pq-tag',(ok?EMO.a:EMO.x)+' '+(ok?T.right_tag:T.wrong_tag)));
  proverb(s,q,true);li.appendChild(s);li.appendChild(el('p','pq-lw',q.why));
  if(!ok&&p!=null&&IT[p])li.appendChild(el('p','pq-lb',fill(T.picked,{b:IT[p].b})));ol.appendChild(li)});
 if(n===N&&!D.partied){D.partied=true;if(!D.fromLoad){JT.confetti($('pq-marks'));snd('win')}}
 clearInterval(clock);if(!x){countdown();if(practice==null)clock=setInterval(countdown,1000)}
 if(!D.fromLoad)try{focusEl($(x?'pq-more':'pq-share'));$('pq-res').scrollIntoView({behavior:reduce()?'auto':'smooth',block:'nearest'})}catch(_){}
 D.fromLoad=false}
function streakNow(){var t=today();return (store.last===t||store.last===t-1)?(store.streak||0):0}
function pad(n){return (n<10?'0':'')+n}
function countdown(){var now=new Date(),mid=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),s=Math.max(0,Math.floor((mid-now)/1000));
 $('pq-next').textContent=pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60);
 // 자정이 지나면 새 문제로
 if(practice==null&&mode==='d'&&D&&D.i>=N&&today()!==D.day){clearInterval(clock);initDaily();enterDaily()}}
// 연습 안내: ?day 연습이면 원래 글, 추가 연습이면 기록되지 않는다는 글
function pracNote(){var x=!!(D&&D.extra);$('pq-prac').textContent=x?T.extra_note:PRAC0;show('pq-prac',x||practice!=null)}
// ---- 추가 연습 ----
function startExtra(){clearTimeout(auto);clearInterval(clock);if(!D.extra)base=D;
 var prev=D.extra?D.set:lastExtra;
 D={day:base.day,set:extraSet(L,base.set,prev),i:0,marks:[],picks:[],cur:null,extra:true};lastExtra=D.set;
 enterDaily();focusPlay()}
function leaveExtra(){if(D&&D.extra&&base){clearTimeout(auto);D=base;base=null}}
function enterDaily(){show('pq-sstart',false);show('pq-sres',false);show('pq-sbar',false);show('pq-time',false);show('pq-dbar',true);
 pracNote();
 if(D.i>=N){D.fromLoad=D.fromLoad||D.stored;result();return}
 show('pq-res',false);show('pq-bar',true);show('pq-play',true);
 if(D.cur&&D.cur.idx===D.set[D.i]){cur=D.cur;render();progress();
  if(cur.chosen!=null){feedback(cur.chosen===right(cur)?'ok':'no');nx.textContent=D.marks.length>=N?T.to_res:T.next;nx.hidden=false}}
 else startQ()}

// ---- 서바이벌 ----
function rseed(){return (Math.random()*4294967296)>>>0}
function enterSurv(){show('pq-res',false);show('pq-prac',false);show('pq-dbar',false);show('pq-sbar',true);show('pq-bar',true);
 show('pq-play',false);show('pq-sres',false);show('pq-sstart',true);show('pq-time',false);
 $('pq-pts').textContent='0';$('pq-sbest').textContent=store.sbest||'-';lives(3)}
function lives(n){var e=$('pq-lives'),t='';for(var i=0;i<3;i++)t+=i<n?'♥':'♡';e.textContent=t;e.setAttribute('aria-label',fill(T.lives_label,{n:n}))}
function startSurv(){stopSurv();
 S={order:survivalOrder(L,rseed()),p:0,lives:3,pts:0,run:true,wait:false,t0:0,timer:0,last:-1};
 show('pq-sstart',false);show('pq-sres',false);show('pq-play',true);show('pq-time',true);
 $('pq-pts').textContent='0';lives(3);nextS();S.timer=setInterval(tick,150);focusPlay()}
function nextS(){clearTimeout(auto);if(!S||!S.run)return;if(S.lives<=0){endS();return}
 if(S.p>=S.order.length){ // 80문항을 다 쓰면 새 순서 (바로 앞 문제가 다시 나오지 않게)
  S.order=survivalOrder(L,rseed());S.p=0;
  if(S.order[0]===S.last){var t=S.order[0];S.order[0]=S.order[1];S.order[1]=t}}
 var idx=S.order[S.p++];S.last=idx;cur=newQ(idx,rseed());render();
 S.wait=false;S.t0=Date.now();paintTime(SEC*1000)}
function paintTime(left){var t=$('pq-time'),sec=Math.max(0,Math.min(SEC,Math.ceil(left/1000)));
 t.firstChild.style.width=(Math.max(0,left)/(SEC*10))+'%';t.classList.toggle('low',left<3000);
 if(t.getAttribute('aria-valuenow')!==String(sec)){t.setAttribute('aria-valuenow',String(sec));t.setAttribute('aria-valuetext',fill(T.sec_left,{n:sec}))}}
// 해설이 떠 있는 동안(S.wait)에는 시간이 흐르지 않는다
function tick(){if(!S||!S.run||S.wait)return;var left=SEC*1000-(Date.now()-S.t0);paintTime(left);if(left<=0)answerS(-1)}
function answerS(k){if(!S||!S.run||S.wait)return;S.wait=true;var ok=k===right(cur);cur.chosen=k;render();
 if(ok){S.pts++;$('pq-pts').textContent=S.pts;feedback('ok');snd('pop');auto=setTimeout(function(){nextS();focusPlay()},reduce()?0:900);return}
 S.lives--;lives(S.lives);feedback(k<0?'time':'no');
 nx.textContent=S.lives<=0?T.to_res:T.next;nx.hidden=false;focusEl(nx)}
function endS(){clearInterval(S.timer);clearTimeout(auto);S.run=false;
 var prev=+store.sbest||0,rec=S.pts>prev;
 if(rec){store.sbest=S.pts;save()}
 show('pq-play',false);show('pq-time',false);show('pq-sres',true);
 $('pq-spts').textContent=S.pts;$('pq-best').textContent=store.sbest||0;$('pq-sbest').textContent=store.sbest||'-';
 var r=$('pq-rec');r.hidden=!rec;if(rec){r.textContent=prev?fill(T.record,{n:S.pts-prev}):T.first;JT.confetti($('pq-spts'));snd('win')}
 focusEl($('pq-again'))}
function stopSurv(){if(S){clearInterval(S.timer);S.run=false}clearTimeout(auto)}

// ---- 입력 ----
function choose(k){if(!cur||cur.chosen!=null||!(k>=0&&k<NOPT))return;
 if(mode==='d'){if(!D||D.i>=N)return;answerD(k)}else answerS(k)}
function next(){if(nx.hidden)return;if(mode==='d')nextD();else if(S&&S.run&&S.wait){nextS();focusPlay()}}
OB.forEach(function(b,k){b.addEventListener('click',function(){choose(k)})});
nx.addEventListener('click',next);
document.addEventListener('keydown',function(e){
 if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.defaultPrevented)return;
 var a=document.activeElement;
 if(a&&a!==document.body&&a!==document.documentElement&&!$('pq').contains(a))return;
 if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;
 if($('pq-play').hidden||!cur)return;
 var k=e.key;
 if(cur.chosen==null){
  if(/^[1-4]$/.test(k)){e.preventDefault();choose(+k-1)}
  else if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();var at=OB.indexOf(a),d=k==='ArrowDown'?1:-1;
   focusEl(OB[at<0?(d>0?0:NOPT-1):(at+d+NOPT)%NOPT])}
  return}
 // 버튼에 초점이 있으면 Enter·Space 는 그 버튼이 처리한다
 if((k==='Enter'||k===' ')&&!nx.hidden&&!(a&&/^(BUTTON|A)$/.test(a.tagName))){e.preventDefault();next()}
});
$('pq-start').addEventListener('click',startSurv);
$('pq-again').addEventListener('click',startSurv);
$('pq-to-s').addEventListener('click',function(){setMode('s');focusEl($('pq-start'))});
$('pq-share').addEventListener('click',function(){if(!D.extra)share(shareText(L,D.day,D.marks,URL_))});
$('pq-more').addEventListener('click',startExtra);
$('pq-today').addEventListener('click',function(){leaveExtra();D.fromLoad=true;result();focusEl($('pq-more'))});
$('pq-share-s').addEventListener('click',function(){share(fill(T.share_s,{n:S?S.pts:0,url:URL_}))});
function setMode(m){if(m===mode&&cur)return;
 if(mode==='s'&&m!=='s')stopSurv();
 if(m!==mode)leaveExtra(); // 다른 탭으로 가면 추가 연습은 버린다
 mode=m;$('pq-tab-d').setAttribute('aria-pressed',m==='d'?'true':'false');$('pq-tab-s').setAttribute('aria-pressed',m==='s'?'true':'false');
 fbEl.textContent='';fbEl.className='pq-fb';nx.hidden=true;
 if(m==='d')enterDaily();else enterSurv()}
$('pq-tab-d').addEventListener('click',function(){setMode('d');if(!$('pq-play').hidden)focusPlay()});
$('pq-tab-s').addEventListener('click',function(){setMode('s');focusEl($('pq-start'))});
function share(text){var touch=!!(window.matchMedia&&matchMedia('(pointer: coarse)').matches);
 if(navigator.share&&touch){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy(text)});return}
 copy(text)}
function copy(text){var done=function(){JT.toast(window.T.copied)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,fallback)}else fallback();
 function fallback(){var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';
  document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}}

initDaily();D.fromLoad=D.stored;enterDaily();
if(D.resumed&&D.i<N){fbEl.textContent=T.resumed;fbEl.className='pq-fb';D.resumed=false}
window.__pq={state:function(){var playing=!$('pq-play').hidden&&!!cur;
  return {mode:mode,i:cur?cur.idx:null,pos:mode==='d'?(D?D.i:0):(S?S.p-1:0),opts:cur?cur.opts.slice():[],correct:cur?right(cur):null,answered:!!(cur&&cur.chosen!=null),playing:playing,
   lives:S?S.lives:null,pts:S?S.pts:null,run:!!(S&&S.run),marks:D?D.marks.slice():[],day:D?D.day:null,practice:practice,store:JSON.parse(JSON.stringify(store)),
   extra:!!(D&&D.extra),index:D?D.i:0}},
 items:IT,choose:choose,next:next};
})();
