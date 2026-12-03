const F=require('./src/assets/text-convert.js');const a=require('assert');
a.equal(F.en2ko('dkssudgktpdy'),'안녕하세요');a.equal(F.en2ko('rkqtk'),'갑사');a.equal(F.en2ko('rkqt'),'값');
a.equal(F.en2ko('dhksfy 123 Rhc'),'완료 123 꽃');a.equal(F.en2ko('dmlwk'),'의자');a.equal(F.en2ko('ekfrrhrl'),'닭고기');
a.equal(F.ko2en('안녕하세요'),'dkssudgktpdy');a.equal(F.ko2en('값 꽃 완료 ㅋㅋ'),'rkqt Rhc dhksfy zz');
for(const w of ['대한민국 만세','뷁 괜찮아 읽다 앉아 없어','까치 쌍둥이 뿌리'])a.equal(F.en2ko(F.ko2en(w)),w);
a.equal(F.z2h('ＡＢＣ１２３！　ｘ'),'ABC123! x');a.equal(F.h2z('Ab1 !'),'Ａｂ１　！');
a.equal(F.hk2zk('ｶﾞｷﾞｸﾞ ﾊﾟﾝ ｱｲｳ'),'ガギグ パン アイウ');a.equal(F.zk2hk('ガギグ パン アイウー。'),'ｶﾞｷﾞｸﾞ ﾊﾟﾝ ｱｲｳｰ｡');
a.equal(F.hira2kata('ひらがな'),'ヒラガナ');a.equal(F.kata2hira('カタカナ'),'かたかな');
a.equal(F.title('hello big-world'),'Hello Big-World');a.equal(F.sentence('HELLO there. how ARE you?\nfine'),'Hello there. How are you?\nFine');
a.equal(F.camel('Hello big world'),'helloBigWorld');a.equal(F.snake('helloBigWorld test'),'hello_big_world_test');a.equal(F.kebab('Hello Big World'),'hello-big-world');
// new text-convert functions
a.equal(F.detect('dkssud'),'en2ko');a.equal(F.detect('안녕 hi'),'ko2en');a.equal(F.detect('123 !'),null);
a.equal(F.auto('dkssudgktpdy'),'안녕하세요');a.equal(F.auto('안녕'),'dkssud');a.equal(F.auto('...'),'...');
a.equal(F.cho('안녕하세요'),'ㅇㄴㅎㅅㅇ');a.equal(F.cho('좋은 하루 ok'),'ㅈㅇ ㅎㄹ ok');
a.equal(F.jamo('한글'),'ㅎㅏㄴㄱㅡㄹ');a.equal(F.jamo('괜찮아 A'),'ㄱㅙㄴㅊㅏㄶㅇㅏ A');
a.equal(F.reverse('가나다 abc'),'cba 다나가');a.equal(F.reverse('a👍🏽b'),'b👍🏽a');
a.equal(F.alt('hello world'),'hElLo WoRlD');a.equal(F.alt('A1b'),'a1B');
a.equal(F.spaces('  a   b \t c  \n\n\n\nd  '),'a b c\n\nd');
a.equal(F.slug('Héllo, World! It’s 2024'),'hello-world-its-2024');a.equal(F.slug('A b\n--C--'),'a-b\nc');
a.equal(F.jaTidy('ＡＢＣ　１２３（テスト）ﾃﾞｰﾀ。'),'ABC 123(テスト)データ。');a.equal(F.jaTidy('ｶﾌﾞ ＴＥＬ'),'カブ TEL');
// char-counter logic
const C=require('./src/assets/char-counter.js');
a.equal(C.fn.paras('a\n\nb\n \n\nc'),3);a.equal(C.fn.paras(''),0);a.equal(C.fn.paras('a\nb'),1);
a.equal(C.fn.bytes2('가a'),3);a.equal(C.fn.words(' a  b '),2);
a.equal(C.tidy('a   b\t\tc  \n\n\n\nd   '),'a b c\n\nd');a.equal(C.tidy('  indent  x'),'  indent x');a.equal(C.tidy('ok'),'ok');
const tw=C.topWords('The cat and the dog. The cat! 12 3 a',8);a.deepEqual(tw[0],['the',3]);a.deepEqual(tw[1],['cat',2]);
a.ok(!tw.some(w=>w[0]==='12'||w[0]==='a'),'skip numbers and 1-char');
a.equal(tw.length,2,'only words used 2+ times');a.deepEqual(C.topWords('one two three',8),[]);
a.ok(C.topWords('今日は東京で会議があります。東京は雨です。').some(w=>w[0]==='東京'&&w[1]===2),'japanese segmentation');
a.deepEqual(C.topWords('',8),[]);
let g=C.goal(320,500);a.equal(g.left,180);a.ok(!g.over);a.equal(g.pct,64);g=C.goal(523,500);a.ok(g.over);a.equal(g.left,-23);a.equal(g.pct,100);
// ladder & team: load with stub DOM
const el=()=>({addEventListener(){},getContext(){return {}},value:'',style:{}});
global.window={T:{ld:{},ts:{}},addEventListener(){}};global.document={getElementById:el};
require('./src/assets/ladder.js');require('./src/assets/team-split.js');
const L=window.__ladder;
for(let n=2;n<=12;n++)for(let t=0;t<300;t++){const r=L.build(n);
 for(const row of r)for(let c=0;c<n-2;c++)a.ok(!(row[c]&&row[c+1]),'adjacent rungs');
 const ends=new Set();for(let s=0;s<n;s++)ends.add(L.walk(r,n,s).end);a.equal(ends.size,n,'must be a permutation');}
a.deepEqual(L.preset('win',4,{win:['x','W','L']}),['W','L','L','L']);a.deepEqual(L.preset('order',3,{order:['x','{n}th']}),['1th','2th','3th']);
a.equal(L.shuffle([1,2,3,4,5]).sort().join(''),'12345');
const TS=window.__teams;a.equal(TS.count(10,'size',3),4);a.equal(TS.count(9,'size',3),3);a.equal(TS.count(9,'teams',2),2);
const TT={team:'Team {n}',colors:['Red','Blue'],animals:['Owls']};a.equal(TS.name('color',1,TT),'Blue');a.equal(TS.name('color',2,TT),'Team 3');a.equal(TS.name('animal',0,TT),'Owls');a.equal(TS.name('num',4,TT),'Team 5');
for(let n=1;n<=30;n++)for(let k=1;k<=Math.min(n,8);k++){const t=window.__split(Array.from({length:n},(_,i)=>'p'+i),k);const s=t.map(x=>x.length);a.equal(t.length,k);a.ok(Math.max(...s)-Math.min(...s)<=1);a.equal(t.flat().length,n)}
const teams=window.__split(['a','b','c','d','e','f','g'],3);a.deepEqual(teams.map(t=>t.length),[3,2,2]);a.equal(teams.flat().sort().join(''),'abcdefg');
console.log('all tests passed');
