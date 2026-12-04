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

// id-photo
const IP=require('./src/assets/id-photo.js');
a.equal(IP.mm2px(35),413);a.equal(IP.mm2px(45),531);a.equal(IP.mm2px(51),602);a.equal(IP.mm2px(25.4),300);a.equal(IP.mm2px(210),2480);a.equal(IP.mm2px(297),3508);
a.ok(Math.abs(IP.minCover(1000,1000,413,531,0)-0.531)<1e-9);
{const s=IP.minCover(3000,4000,413,531,10*Math.PI/180),c=Math.cos(10*Math.PI/180),n=Math.sin(10*Math.PI/180);
 a.ok(Math.abs(s-Math.max((413*c+531*n)/3000,(413*n+531*c)/4000))<1e-12);
 // 틀의 네 모서리가 회전·확대된 사진 안에 들어가는지 확인
 const inside=(cx,cy,sc,ang)=>[[-1,-1],[1,-1],[1,1],[-1,1]].every(([kx,ky])=>{const x=kx*413/2-cx,y=ky*531/2-cy,co=Math.cos(-ang),si=Math.sin(-ang);
  const u=(co*x-si*y)/sc,v=(si*x+co*y)/sc;return Math.abs(u)<=1500+1e-6&&Math.abs(v)<=2000+1e-6});
 for(const deg of [-15,-7,0,3,15]){const ang=deg*Math.PI/180,m=IP.minCover(3000,4000,413,531,ang);a.ok(inside(0,0,m,ang),'min cover covers');a.ok(!inside(0,0,m*0.98,ang),'min cover is minimal');
  for(const z of [1,1.5,3]){const [cx,cy]=IP.clampPan(5000,-9000,m*z,ang,3000,4000,413,531);a.ok(inside(cx,cy,m*z,ang),'clamped pan keeps frame covered');
   const [qx,qy]=IP.clampPan(1,2,m*z,ang,3000,4000,413,531);if(z>1){a.ok(Math.abs(qx-1)<1e-9&&Math.abs(qy-2)<1e-9,'small pan untouched')}}}
 const [zx,zy]=IP.clampPan(100,100,IP.minCover(3000,4000,413,531,0),0,3000,4000,413,531);a.ok(Math.abs(zx)<1e-9,'no room to pan across at min zoom');a.ok(Math.abs(zy-(413/3000*4000-531)/2)<1e-9,'vertical room only');}
{const L=IP.layout(1200,1800,413,531,24,35);a.equal(L.count,8);a.equal(L.w,1800);a.equal(L.h,1200);a.equal(L.cols,4);a.equal(L.rows,2);a.equal(L.pos.length,8);
 for(const [x,y] of L.pos){a.ok(x>=35&&y>=35&&x+413<=1800-35&&y+531<=1200-35)}
 a.equal(L.pos[1][0]-L.pos[0][0],413+24);a.equal(L.pos[4][1]-L.pos[0][1],531+24);
 const left=L.pos[0][0],right=1800-(L.pos[3][0]+413);a.ok(Math.abs(left-right)<=1,'centred');
 const U=IP.layout(1200,1800,602,602,24,35);a.equal(U.count,2);a.equal(IP.layout(1200,1800,2362,2362,24,35).count,0);
 const A=IP.layout(2480,3508,413,531,24,35);a.equal(A.count,A.cols*A.rows);a.ok(A.count>=25);}
{const d=new Uint8ClampedArray([100,200,50,255]);IP.adjust(d,1,1);a.deepEqual([...d],[100,200,50,255]);IP.adjust(d,1.2,1);a.deepEqual([...d],[120,240,60,255]);
 const e=new Uint8ClampedArray([0,128,255,255]);IP.adjust(e,1,2);a.deepEqual([...e],[0,128,255,255]);a.equal(IP.mmName(35),'35');a.equal(IP.mmName(35.55),'35.6');}
// mosaic
const MZ=require('./src/assets/mosaic.js');
{const w=4,h=4,d=new Uint8ClampedArray(w*h*4);for(let i=0;i<w*h;i++){d[i*4]=i*10;d[i*4+1]=0;d[i*4+2]=255;d[i*4+3]=255}
 MZ.pixelate(d,w,h,2,0,0);const px=(x,y)=>d[(y*w+x)*4];a.equal(px(0,0),Math.round((0+10+40+50)/4));a.equal(px(1,1),px(0,0));a.equal(px(2,0),Math.round((20+30+60+70)/4));a.equal(px(3,3),Math.round((100+110+140+150)/4));a.equal(d[2],255);
 const e=new Uint8ClampedArray(3*1*4);[10,20,30].forEach((v,i)=>e[i*4]=v);MZ.pixelate(e,3,1,2,1,0);a.deepEqual([e[0],e[4],e[8]],[10,25,25],'grid offset alignment');}
{const w=20,h=12,d=new Uint8ClampedArray(w*h*4).fill(77);MZ.boxBlur(d,w,h,3,3);a.ok(d.every(v=>v===77),'uniform image unchanged');
 const s=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;s[i]=s[i+1]=s[i+2]=x<10?0:200;s[i+3]=255}
 const sum0=s.reduce((a,b)=>a+b,0);MZ.boxBlur(s,w,h,2,3);const row=[...Array(w)].map((_,x)=>s[(5*w+x)*4]);
 a.equal(row[0],0);a.equal(row[19],200);a.ok(row[9]>0&&row[9]<200&&row[10]>0&&row[10]<200,'edge softened');for(let x=1;x<w;x++)a.ok(row[x]>=row[x-1],'monotone');
 a.ok(Math.abs(s.reduce((a,b)=>a+b,0)-sum0)/sum0<0.02,'energy roughly preserved');}
{const op={fx:'blur',shape:'rect',s:5,x:100,y:50,w:-40,h:30};const v=MZ.scaleOp(op,0.25);a.deepEqual([v.x,v.y,v.w,v.h,v.s],[25,12.5,-10,7.5,5]);a.equal(op.x,100,'original not changed');
 a.deepEqual(MZ.bbox(op),[60,50,100,80]);const b={shape:'brush',pts:[[10,10],[30,5]],r:4};a.deepEqual(MZ.bbox(b),[6,1,34,14]);a.deepEqual(MZ.scaleOp(b,2).pts,[[20,20],[60,10]]);a.equal(MZ.scaleOp(b,2).r,8);
 a.deepEqual(MZ.toImage(150,120,{left:100,top:100,width:200,height:100},4000,2000),[1000,400]);
 const r=MZ.scaleOp(MZ.scaleOp(op,0.37),1/0.37);a.ok(Math.abs(r.x-100)<1e-9&&Math.abs(r.h-30)<1e-9,'view<->image round trip');
 a.equal(MZ.blockSize(5,3000),50);a.equal(MZ.blockSize(5,300),5);a.equal(MZ.blurRadius(6,3000),30);}
{const H=MZ.history(40);a.ok(!H.canUndo&&!H.canRedo);for(let i=0;i<35;i++)H.add({i});a.equal(H.ops.length,35);
 for(let i=0;i<30;i++)a.ok(H.undo());a.equal(H.ops.length,5);a.ok(H.canRedo);H.redo();H.redo();a.equal(H.ops.length,7);
 H.add({i:'x'});a.ok(!H.canRedo,'new op clears redo');a.equal(H.ops.length,8);H.push([]);a.equal(H.ops.length,0);H.undo();a.equal(H.ops.length,8,'reset is undoable');
 const S=MZ.history(3);for(let i=0;i<10;i++)S.add({i});let n=0;while(S.undo())n++;a.equal(n,3,'limit');}
// gif-maker helpers
const GM=require('./src/assets/gif-maker.js');
a.equal(GM.frameCount(0,3,10),30);a.equal(GM.frameCount(1.2,1.25,5),1);a.equal(GM.frameCount(0,15,15),225);
{const d=GM.delays(30,15);a.equal(d.reduce((x,y)=>x+y),200);a.ok(d.every(v=>v===6||v===7));a.deepEqual(GM.delays(3,10),[10,10,10]);}
a.deepEqual(GM.outSize(1920,1080,320),[320,180]);a.deepEqual(GM.outSize(200,100,320),[200,100],'no upscale');
a.deepEqual(GM.fitRect(100,50,80,80,'contain'),[0,20,80,40]);a.deepEqual(GM.fitRect(100,50,80,80,'cover'),[-40,0,160,80]);
a.deepEqual(GM.move([1,2,3,4],0,2),[2,3,1,4]);a.deepEqual(GM.move([1,2,3],2,3),[1,2,3]);
// gif encoder + a minimal decoder written here
const G=require('./src/assets/gif-worker.js');
function lzwDecode(data,minSize,count){const clear=1<<minSize,eoi=clear+1;let size=minSize+1,next=eoi+1,pos=0,bit=0,prev=-1,out=[],dict=[],sawEoi=false,maxSize=size;
 for(let i=0;i<clear;i++)dict[i]=[i];
 const read=()=>{let v=0;for(let i=0;i<size;i++){if(pos>=data.length)return -1;v|=((data[pos]>>bit)&1)<<i;if(++bit===8){bit=0;pos++}}return v};
 for(;;){const c=read();if(c<0)break;if(c===clear){size=minSize+1;next=eoi+1;prev=-1;dict.length=clear;continue}if(c===eoi){sawEoi=true;break}
  let ent;if(c<next&&dict[c])ent=dict[c];else if(c===next&&prev>=0)ent=dict[prev].concat([dict[prev][0]]);else throw new Error('bad code '+c+' next '+next);
  out.push(...ent);if(prev>=0&&next<4096){dict[next++]=dict[prev].concat([ent[0]]);if(next===(1<<size)&&size<12)size++;maxSize=Math.max(maxSize,size)}prev=c}
 return {out,sawEoi,maxSize}}
function decodeGif(b){let p=0;const u8=()=>b[p++],u16=()=>{const v=b[p]|b[p+1]<<8;p+=2;return v};
 const g={sig:String.fromCharCode(...b.slice(0,6)),frames:[],loop:null};p=6;g.w=u16();g.h=u16();const pk=u8();p+=2;
 g.palette=[];if(pk&0x80){const n=1<<((pk&7)+1);for(let i=0;i<n;i++){g.palette.push([b[p],b[p+1],b[p+2]]);p+=3}}
 let gce=null;
 for(;;){const t=u8();
  if(t===0x3B)break;
  if(t===0x21){const lab=u8();const blocks=[];for(let n=u8();n;n=u8()){blocks.push(b.slice(p,p+n));p+=n}
   if(lab===0xF9)gce={delay:blocks[0][1]|blocks[0][2]<<8,disposal:(blocks[0][0]>>2)&7};
   if(lab===0xFF&&String.fromCharCode(...blocks[0])==='NETSCAPE2.0')g.loop=blocks[1][1]|blocks[1][2]<<8;continue}
  if(t===0x2C){const x=u16(),y=u16(),w=u16(),h=u16(),ipk=u8();a.equal(ipk&0x80,0,'no local table');const ms=u8(),parts=[];
   for(let n=u8();n;n=u8()){a.ok(n<=255);parts.push(b.slice(p,p+n));p+=n}
   const data=Uint8Array.from(parts.flatMap(x=>[...x])),r=lzwDecode(data,ms,w*h);
   g.frames.push({x,y,w,h,delay:gce&&gce.delay,idx:r.out,eoi:r.sawEoi,maxSize:r.maxSize});gce=null;continue}
  throw new Error('unknown block '+t)}
 return g}
{const W=7,H=5,cols=[[255,0,0],[0,128,0],[0,0,255],[255,255,0],[17,34,51]];
 const frames=[0,1,2].map(f=>{const d=new Uint8ClampedArray(W*H*4);for(let i=0;i<W*H;i++){const c=cols[(i+f*2+(i>>3))%cols.length];d.set([...c,255],i*4)}return d});
 const copy=frames.map(f=>f.slice());
 const out=G.encode({w:W,h:H,frames,delays:[10,25,300],dither:false});const g=decodeGif(out);
 a.equal(g.sig,'GIF89a');a.equal(g.w,W);a.equal(g.h,H);a.equal(g.loop,0);a.equal(g.frames.length,3);a.deepEqual(g.frames.map(f=>f.delay),[10,25,300]);
 a.equal(out[out.length-1],0x3B);a.equal(g.palette.length,8,'palette padded to power of two');
 g.frames.forEach((f,k)=>{a.ok(f.eoi);a.equal(f.w,W);a.equal(f.idx.length,W*H);for(let i=0;i<W*H;i++)a.deepEqual(g.palette[f.idx[i]],[...copy[k].slice(i*4,i*4+3)],'pixel colour exact')});
 // 디더링을 켜도 256색 이하면 정확해야 한다
 const g2=decodeGif(G.encode({w:W,h:H,frames:copy.map(f=>f.slice()),delays:[5,5,5],dither:true}));
 g2.frames.forEach((f,k)=>{for(let i=0;i<W*H;i++)a.deepEqual(g2.palette[f.idx[i]],[...copy[k].slice(i*4,i*4+3)])});
 // 2색 이미지 (최소 코드 크기 2)
 const tiny=new Uint8ClampedArray([0,0,0,255,255,255,255,255]);const g3=decodeGif(G.encode({w:2,h:1,frames:[tiny],delays:[10]}));a.equal(g3.frames.length,1);a.deepEqual(g3.frames[0].idx.map(i=>g3.palette[i][0]),[0,255]);}
{let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)>>>0)/4294967296;
 // 많은 색 → 중앙값 분할은 256색 이하
 const px=new Uint8Array(30000*3);for(let i=0;i<px.length;i++)px[i]=rnd()*256|0;const pal=G.medianCut(px,256);a.ok(pal.length<=256&&pal.length>200);
 a.ok(pal.every(c=>c.length===3&&c.every(v=>v>=0&&v<=255)));a.equal(G.medianCut(new Uint8Array([5,5,5,5,5,5]),256).length,1);
 a.equal(G.medianCut(Uint8Array.from([0,0,0,255,0,0,0,255,0,0,0,255]),2).length,2);
 const big=new Uint8ClampedArray(64*48*4);for(let i=0;i<big.length;i++)big[i]=(i%4===3)?255:rnd()*256|0;
 const gb=decodeGif(G.encode({w:64,h:48,frames:[big.slice(),big.slice()],delays:[10,10],dither:true}));a.equal(gb.frames.length,2);a.equal(gb.palette.length,256);a.ok(gb.frames.every(f=>f.eoi&&f.idx.length===64*48));
 // LZW 왕복: 무작위 데이터 (표 초기화 포함), 반복 데이터(코드 길이 12까지)
 for(const [n,bits,mode] of [[1,2,'r'],[2,2,'r'],[5000,8,'r'],[60000,8,'r'],[40000,2,'r'],[200000,4,'run'],[3000,3,'r'],[70000,1,'r']]){
  const k=Math.max(2,bits),ind=new Uint8Array(n);for(let i=0;i<n;i++)ind[i]=mode==='run'?((i>>((i>>10)&7))&((1<<bits)-1)):(rnd()*(1<<bits))|0;
  const o=new G.Bytes();G.lzw(ind,k,o);const bytes=o.out();a.equal(bytes[0],k);let p=1;const data=[];for(let m=bytes[p++];m;m=bytes[p++]){data.push(...bytes.slice(p,p+m));p+=m}
  a.equal(p,bytes.length,'ends with block terminator');const r=lzwDecode(Uint8Array.from(data),k,n);a.ok(r.sawEoi,'eoi '+n);a.equal(r.out.length,n);a.ok(r.out.every((v,i)=>v===ind[i]),'lzw round trip '+n+'/'+bits);
  if(n>=40000)a.equal(r.maxSize,12,'code size grows to 12');}
 // 코드 길이가 바뀌는 바로 그 지점에서 끝나는 경우들
 for(let n=1;n<=600;n++){const ind=new Uint8Array(n);for(let i=0;i<n;i++)ind[i]=(rnd()*4)|0;const o=new G.Bytes();G.lzw(ind,2,o);const by=o.out();let p=1;const data=[];for(let m=by[p++];m;m=by[p++]){data.push(...by.slice(p,p+m));p+=m}
  const r=lzwDecode(Uint8Array.from(data),2,n);a.ok(r.sawEoi&&r.out.length===n&&r.out.every((v,i)=>v===ind[i]),'boundary '+n)}}

// typing-test
{const TY=require('./src/assets/typing-test.js');
 a.deepEqual(TY.syl('닭'),{cho:'ㄷ',jung:'ㅏ',jong:'ㄺ'});a.equal(TY.syl('a'),null);a.equal(TY.syl('ㄱ'),null);
 a.deepEqual(TY.units('닭'),['ㄷ','ㅏ','ㄹ','ㄱ']);a.deepEqual(TY.units('와'),['ㅇ','ㅗ','ㅏ']);a.deepEqual(TY.units('값'),['ㄱ','ㅏ','ㅂ','ㅅ']);
 a.deepEqual(TY.units('ㅘ'),['ㅗ','ㅏ']);a.deepEqual(TY.units('ㄱ'),['ㄱ']);a.deepEqual(TY.units('A'),['A']);a.deepEqual(TY.units('꽃'),['ㄲ','ㅗ','ㅊ']);
 // 타수: 기본 1, 쌍자음 2, ㅒㅖ 2, 겹모음 2, 겹받침 2, 띄어쓰기·부호 1
 a.equal(TY.keys('가'),2);a.equal(TY.keys('까'),3);a.equal(TY.keys('얘'),3);a.equal(TY.keys('계'),3);a.equal(TY.keys('와'),3);a.equal(TY.keys('닭'),4);
 a.equal(TY.keys('값'),4);a.equal(TY.keys('있'),4);a.equal(TY.keys('뷁'),5);a.equal(TY.keys('가 나.'),2+1+2+1);a.equal(TY.keys('안녕하세요'),3+3+2+2+2);a.equal(TY.keys(''),0);
 a.equal(TY.keys('Hi!'),3);
 const P=TY.koProgress;
 // 앞부분 (조합 중)
 for(const [t,g] of [['ㄱ','가'],['ㄱ','각'],['가','각'],['ㅇ','와'],['오','와'],['ㄷ','닭'],['다','닭'],['달','닭'],['ㄲ','꽃'],['꼬','꽃'],['꼬','꽈'],['ㅇ','왜'],['오','왜'],['우','웨'],['으','의']])a.ok(P(t,g,undefined),'prefix '+t+'→'+g);
 // 도깨비불: 받침이 다음 글자의 첫소리
 a.ok(P('간','가','나'));a.ok(P('값','갑','시'));a.ok(P('닭','달','고'));a.ok(P('앉','안','자'));a.ok(P('갔','가','써'));a.ok(P('갂','가','까'));a.ok(P('읽','일','고'));
 a.ok(!P('간','가',undefined),'end of text: no next syllable');a.ok(!P('간','가','다'),'jong is not next cho');a.ok(!P('갇','가','나'),'wrong consonant');
 a.ok(!P('값','갑','지'),'compound part is not next cho');a.ok(!P('나','가','나'),'wrong initial');a.ok(!P('과','고','아'),'vowel merge is wrong');
 a.ok(!P('가','가','나'),'equal is not in progress (it is correct)');a.ok(!P('각','가',undefined),'extra jong at end of text');
 a.ok(!P('ㅏ','아',undefined),'lone vowel');a.ok(!P('a','가','나'));a.ok(!P('ㄱ','.',undefined),'target not hangul');a.ok(!P('갃','가','나'));
 a.ok(!P('닭','다','고'),'two extra units');a.ok(!P('ㄳ','갓',undefined));
 // 채점
 let r=TY.score('가나다','가나',{lang:'ko'});a.deepEqual(r.st,[1,1,0]);a.equal(r.correct,2);a.equal(r.keys,4);a.equal(r.caret,2);
 for(const step of ['ㄱ','가','간','가나','가낟','가나다']){r=TY.score('가나다',step,{lang:'ko'});a.ok(!r.st.includes(2),'no wrong at '+step);}
 r=TY.score('가나다','가나다',{lang:'ko'});a.deepEqual(r.st,[1,1,1]);a.equal(r.keys,6);
 r=TY.score('가나다','간',{lang:'ko'});a.deepEqual(r.st,[3,0,0]);a.equal(r.prog,0);a.equal(r.caret,0);
 r=TY.score('갑시다','값',{lang:'ko'});a.deepEqual(r.st,[3,0,0]);r=TY.score('갑시다','갑시',{lang:'ko'});a.deepEqual(r.st,[1,1,0]);
 r=TY.score('갑시다','값 ',{lang:'ko'});a.deepEqual(r.st,[2,2,0]);a.equal(r.wrong,2);
 r=TY.score('가나다','나',{lang:'ko'});a.deepEqual(r.st,[2,0,0]);r=TY.score('달고','닭',{lang:'ko'});a.deepEqual(r.st,[3,0]);
 r=TY.score('과일','고',{lang:'ko'});a.deepEqual(r.st,[3,0]);r=TY.score('과일','과이',{lang:'ko'});a.deepEqual(r.st,[1,3]);
 r=TY.score('가 나','가 ',{lang:'ko'});a.deepEqual(r.st,[1,1,0]);a.equal(r.keys,3);
 r=TY.score('ab','',{lang:'en'});a.deepEqual(r.st,[0,0]);a.equal(r.caret,0);
 r=TY.score('the cat','thx c',{lang:'en'});a.deepEqual(r.st,[1,1,2,1,1,0,0]);a.equal(r.correct,4);a.equal(r.wrong,1);
 r=TY.score('the','th',{lang:'en'});a.equal(r.prog,-1,'english has no in-progress');
 r=TY.score('ab','ac',{lang:'en'});a.deepEqual(r.st,[1,2],'en last char wrong immediately');
 // 일본어: 변환 중(comp 이후)은 비교하지 않는다
 r=TY.score('漢字です','かんじ',{lang:'ja',comp:0});a.deepEqual(r.st,[3,0,0,0]);a.equal(r.wrong,0);a.equal(r.caret,0);
 r=TY.score('漢字です','漢字でs',{lang:'ja',comp:2});a.deepEqual(r.st,[1,1,3,0]);
 r=TY.score('漢字です','感じ',{lang:'ja',comp:-1});a.deepEqual(r.st,[2,2,0,0]);
 // 실수 세기: 확정된 틀린 글자 한 번만
 {const rec={},T='갑시다';let m=0;
  for(const v of ['ㄱ','가','갑','값','값 ','값','값 ']){m+=TY.mistakes(rec,TY.score(T,v,{lang:'ko'}).st,v)}a.equal(m,3,'값 stays one mistake while it goes wrong→in progress→wrong; the space typed twice counts twice');
  for(const v of ['','갑','갑시','갑시다'])m+=TY.mistakes(rec,TY.score(T,v,{lang:'ko'}).st,v);a.equal(m,3,'fixes keep count');a.deepEqual(rec,{});
  const r2={};let n=0;for(const v of ['t','te','t','te','th'])n+=TY.mistakes(r2,TY.score('the',v,{lang:'en'}).st,v);a.equal(n,2,'a wrong char deleted and typed again is a new mistake');
  const r3={};n=0;for(const v of ['tx','t','ty','th'])n+=TY.mistakes(r3,TY.score('the',v,{lang:'en'}).st,v);a.equal(n,2,'different wrong char counts again');
  {const r5={},T='가나다';let k=0;for(const v of ['가','가ㅎ','가하','가하ㄷ'])k+=TY.mistakes(r5,TY.score(T,v,{lang:'ko'}).st,v,true);a.equal(k,1,'composing wrong syllable counted once, when committed');
   k=0;const r6={};for(const v of ['가ㅎ','가하'])k+=TY.mistakes(r6,TY.score(T,v,{lang:'ko'}).st,v,true);a.equal(k,0,'not yet committed');k+=TY.mistakes(r6,TY.score(T,'가하',{lang:'ko'}).st,'가하',false);a.equal(k,1,'counted at the end');}
  const r4={};n=0;for(const v of ['tx','tx','tx'])n+=TY.mistakes(r4,TY.score('the',v,{lang:'en'}).st,v);a.equal(n,1,'repeated events do not recount');}
 // 속도 계산
 a.equal(TY.perMin(100,30000),200);a.equal(TY.wpm(250,60000),50);a.equal(TY.wpm(0,0),0);a.equal(TY.accuracy(97,3),97);a.equal(TY.accuracy(0,0),null);a.equal(TY.accuracy(199,1),99,'floor: 100% only when perfect');a.equal(TY.accuracy(5,0),100);
 a.deepEqual(TY.speed('ko',{keys:206,correct:80,wrong:0},30000),{main:412,sub:160});a.deepEqual(TY.speed('en',{correct:300,wrong:10},60000),{main:60,sub:62});a.deepEqual(TY.speed('ja',{correct:105,wrong:3},30000),{main:210,sub:null});
 a.deepEqual(TY.windows([20,45,45,40],'ko'),[240,300,0,0]);a.deepEqual(TY.windows([25,50],'en'),[60,60]);
 // 뽑기: 한 바퀴 안에 겹치지 않고, 바퀴가 바뀌어도 바로 반복되지 않음
 for(const n of [1,2,3,7,40]){let seed=n*7;const rnd=()=>((seed=(seed*1103515245+12345)%2147483648)/2147483648);const d=TY.deck(n,rnd);let last=-1;
  for(let cyc=0;cyc<30;cyc++){const got=new Set();for(let i=0;i<n;i++){const x=d();a.ok(n===1||x!==last,'no immediate repeat');last=x;got.add(x)}a.equal(got.size,n,'permutation per cycle')}}
 a.equal(TY.norm('it’s “ok”\n','en'),'it\'s "ok" ');a.equal(TY.norm('なに?!','ja'),'なに？！');a.equal(TY.norm('가','ko'),'가');
 a.equal(TY.fill('{s}타 {a}%',{s:412,a:97}),'412타 97%');
 // 콘텐츠: 문장 수와 중복
 const TC=require('./content/typing-test.json');for(const l of ['ko','en','ja']){const s=TC[l].js.sentences;a.ok(s.length>=40,l+' sentences');a.equal(new Set(s).size,s.length,l+' dup');
  s.forEach(x=>{a.ok(x===x.trim()&&x.length>3,'sentence ok');a.ok(!/[‘’“”]/.test(x),'no curly quotes');a.ok(x===x.normalize('NFC'))})}
 a.ok(TC.en.js.words.length>=190&&new Set(TC.en.js.words).size===TC.en.js.words.length);a.ok(TC.en.js.words.every(w=>/^[a-z]+$/.test(w)));a.ok(!TC.ja.js.sentences.some(x=>/ /.test(x)));}
// screen-recorder
{const SR=require('./src/assets/screen-recorder.js');
 a.equal(SR.pickMime(SR.MIMES,m=>m.startsWith('video/webm')),'video/webm;codecs=vp9,opus');a.equal(SR.pickMime(SR.MIMES,m=>/mp4/.test(m)),SR.MIMES[0]);
 a.equal(SR.pickMime(SR.MIMES,m=>m==='video/mp4'),'video/mp4');a.equal(SR.pickMime(SR.MIMES,()=>false),'');a.equal(SR.pickMime(SR.MIMES,m=>{if(m.includes('mp4'))throw 0;return m==='video/webm'}),'video/webm');
 a.equal(SR.pickMime(SR.MIMES,m=>m==='video/webm;codecs=vp8,opus'||m==='video/webm'),'video/webm;codecs=vp8,opus');
 a.equal(SR.fmt(0),'00:00');a.equal(SR.fmt(9.9),'00:09');a.equal(SR.fmt(75),'01:15');a.equal(SR.fmt(3599),'59:59');a.equal(SR.fmt(3600),'1:00:00');a.equal(SR.fmt(-3),'00:00');
 a.equal(SR.fileName(new Date(2026,0,5,9,7),'video/webm;codecs=vp9'),'screen-recording-20260105-0907.webm');a.equal(SR.fileName(new Date(2026,11,31,23,59),'video/mp4;codecs=avc1'),'screen-recording-20261231-2359.mp4');
 a.deepEqual(SR.PRESETS.map(p=>p.bps),[2500000,5000000,8000000]);
 a.equal(SR.estimate(8000000,60,false),60000000);a.equal(SR.estimate(5000000,60,true),(5000000+128000)*60/8);a.equal(SR.estimate(2500000,0,true),0);
 a.equal(SR.size(500*1024),'500 KB');a.equal(SR.size(5*1048576),'5.0 MB');
 for(const [n,k] of [['NotAllowedError','denied'],['NotFoundError','nodev'],['NotReadableError','busy'],['NotSupportedError','unsupported'],['Weird','fail']])a.equal(SR.errKey({name:n}),k);a.equal(SR.errKey(null),'fail');
 // WebM Duration 채우기: EBML 헤더 + Segment(크기 모름) + Info(TimecodeScale, MuxingApp) + Cluster
 const ebml=[0x1A,0x45,0xDF,0xA3,0x84,0x42,0x86,0x81,0x01],seg=[0x18,0x53,0x80,0x67,0x01,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF];
 const infoBody=[0x2A,0xD7,0xB1,0x83,0x0F,0x42,0x40, 0x4D,0x80,0x82,0x51,0x57],info=[0x15,0x49,0xA9,0x66,0x80|infoBody.length,...infoBody],cl=[0x1F,0x43,0xB6,0x75,0x01,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xFF,0xE7,0x81,0x00];
 const src=Uint8Array.from([...ebml,...seg,...info,...cl]),out=SR.fixWebmDuration(src,12345.5);a.ok(out,'patched');
 const find=(b)=>{let p=ebml.length+seg.length;const id=SR.vint(b,p,1);a.equal(id.v,0x1549A966);const sz=SR.vint(b,p+id.len);let q=p+id.len+sz.len,end=q+sz.v,dur=null,scale=null;
  while(q<end){const c=SR.vint(b,q,1),s=SR.vint(b,q+c.len),d=q+c.len+s.len;if(c.v===0x4489)dur=new DataView(b.buffer,b.byteOffset+d,8).getFloat64(0);if(c.v===0x2AD7B1)scale=b[d]*65536+b[d+1]*256+b[d+2];q=d+s.v}return {dur,scale,end}};
 const f=find(out);a.equal(f.dur,12345.5);a.equal(f.scale,1000000);a.deepEqual(Array.from(out.slice(f.end)),cl,'cluster bytes untouched');a.equal(out.length,src.length+7+11);
 a.equal(find(SR.fixWebmDuration(out,500)).dur,500,'existing duration overwritten');
 a.equal(SR.fixWebmDuration(Uint8Array.from([1,2,3]),1),null);a.equal(SR.fixWebmDuration(Uint8Array.from([...ebml,...seg,0x11,0x4D,0x9B,0x74,0x80]),1),null,'SeekHead: leave alone');
 // 크기를 아는 Segment도 크기를 고친다
 const known=Uint8Array.from([...ebml,0x18,0x53,0x80,0x67,0x40,info.length+cl.length,...info,...cl]);const ko=SR.fixWebmDuration(known,99);a.ok(ko);a.equal(SR.vint(ko,ebml.length+4).v,info.length+cl.length+7+11);}
// hangul-romanize
{const H=require('./src/assets/hangul-romanize.js');
 const R='구미 gumi, 영동 yeongdong, 백암 baegam, 옥천 okcheon, 합덕 hapdeok, 호법 hobeop, 월곶 wolgot, 벚꽃 beotkkot, 한밭 hanbat, 구리 guri, 설악 seorak, 칠곡 chilgok, 임실 imsil, 울릉 ulleung, 대관령 daegwallyeong, 백마 baengma, 종로 jongno, 왕십리 wangsimni, 별내 byeollae, 신라 silla, 해돋이 haedoji, 같이 gachi, 굳히다 guchida, 좋고 joko, 놓다 nota, 낳지 nachi, 묵호 mukho, 집현전 jiphyeonjeon, 압구정 apgujeong, 낙동강 nakdonggang, 죽변 jukbyeon, 낙성대 nakseongdae, 합정 hapjeong, 팔당 paldang, 샛별 saetbyeol, 울산 ulsan, 독립문 dongnimmun, 국민 gungmin, 값 gap, 닭 dak, 읽다 ikda, 없다 eopda, 좋아 joa, 많이 mani, 앉아 anja, 먹어 meogeo, 꽃이 kkochi, 밥을 babeul, 있어 isseo, 감사합니다 gamsahamnida, 안녕하세요 annyeonghaseyo, 한국어 hangugeo, 서울 seoul, 부산 busan, 읽어 ilgeo, 없어 eopseo, 놓는 nonneun, 있는 inneun, 심리 simni, 협력 hyeomnyeok, 밭이 bachi, 많다 manta';
 for(const p of R.split(', ')){const [k,r]=p.split(' ');a.equal(H.romWord(k),r,k)}
 a.equal(H.romanize('서울특별시 종로구, OK!'),'Seoulteukbyeolsi Jongnogu, OK!');a.equal(H.romanize('감사합니다',{cap:false}),'gamsahamnida');
 const K='김 キム, 박 パク, 이 イ, 서울 ソウル, 부산 プサン, 한국 ハングク, 한글 ハングル, 감사합니다 カムサハムニダ, 안녕하세요 アンニョンハセヨ, 사랑해 サランヘ, 김치 キムチ, 가구 カグ, 바다 パダ, 자주 チャジュ, 고기 コギ, 대한민국 テハンミングク, 떡볶이 トクポッキ, 오빠 オッパ, 한국어 ハングゴ, 음악 ウマク, 아까 アッカ, 떡 トク, 빵 パン, 계 ケ, 희 ヒ, 의자 ウイジャ';
 for(const p of K.split(', ')){const [k,r]=p.split(' ');a.equal(H.kanaWord(k),r,k)}
 a.equal(H.katakana('서울 A1'),'ソウル A1');
 const nm=(s,o)=>H.romanizeName(s,o||{});
 a.equal(nm('한복남').std,'Han Boknam');a.equal(nm('홍빛나').std,'Hong Bitna');a.equal(nm('민용하').std,'Min Yongha');a.equal(nm('송나리').std,'Song Nari');
 a.equal(nm('김민준').std,'Gim Minjun');a.equal(nm('김민준').common,'Kim Minjun');a.equal(nm('김민준',{surname:'Gim'}).common,'Gim Minjun');
 a.equal(nm('홍길동',{hyphen:true}).std,'Hong Gil-dong');a.equal(nm('홍길동',{givenFirst:true,caps:true}).common,'GILDONG HONG');
 a.equal(nm('남궁민수').std,'Namgung Minsu');a.equal(nm('남궁민수').common,'Namgung Minsu');a.equal(nm('선 우진').std,'Seon Ujin');
 a.equal(nm('홍길동').kana,'ホン ギルドン');a.equal(nm('김민준').kana,'キム ミンジュン');a.equal(nm('송').std,'Song');a.equal(nm('Tom'),null);
 a.ok(H.nameLike('홍길동')&&!H.nameLike('홍 길동')&&!H.nameLike('가')&&!H.nameLike('대한민국만세'));
 const D='장현수 Jang Hyunsoo, 김민준 Kim Minjun, 이서연 Lee Seoyeon, 박지성 Park Jisung, 최영희 Choi Younghee, 정우성 Jung Woosung, 강동원 Kang Dongwon, 손흥민 Son Heungmin, 이병헌 Lee Byunghun, 송혜교 Song Hyekyo, 봉준호 Bong Junho, 문재인 Moon Jaein, 박근혜 Park Geunhye, 이명박 Lee Myungbak, 김대중 Kim Daejung, 노무현 Noh Moohyun, 반기문 Ban Kimoon, 류현진 Ryu Hyunjin, 이정후 Lee Junghoo, 남궁민수 Namgung Minsoo, 홍길동 Hong Gildong';
 for(const q of D.split(', ')){const i=q.indexOf(' ');a.equal(H.commonName(q.slice(0,i)).main,q.slice(i+1),q)}
 const cn=H.commonName('장현수');a.deepEqual(cn.alts,['Jang Hyun-soo','Jang Hyunsu','Chang Hyunsoo']);a.equal(cn.std,'Jang Hyeonsu');a.equal(cn.kana,'チャン ヒョンス');
 a.deepEqual(cn.given.map(g=>g.opts),[['hyun','hyeon'],['soo','su']]);a.deepEqual(cn.surOpts,['Jang','Chang']);
 const co=H.commonName('장현수',{hyphen:true,caps:true,givenFirst:true});a.equal(co.main,'HYUN-SOO JANG');a.equal(co.std,'HYEON-SU JANG');a.deepEqual(co.alts,['HYUNSOO JANG','HYUN-SU JANG','HYUN-SOO CHANG']);
 const cc=H.commonName('장현수',{},{sur:'Chang',given:['hyeon','bogus']});a.equal(cc.main,'Chang Hyeonsoo');a.deepEqual(cc.alts,['Chang Hyeon-soo','Chang Hyeonsu','Jang Hyeonsoo']);
 a.equal(H.commonName('김뷁').main,'Kim Bwek');a.deepEqual(H.commonName('김뷁').alts,[]);a.equal(H.commonName('뷁뷁').main,'Bwek Bwek');
 a.ok(!H.commonName('김민준').alts.includes('Gim Minjun'),'std not repeated');a.ok(!H.commonName('남궁민수').alts.includes('Namgung Minsu'),'std not repeated 2');
 a.equal(H.commonName('김').main,'Kim');a.equal(H.commonName('서울특별시 종로구'),null);
 for(const k in H.GIVEN)a.ok(H.GIVEN[k].length&&H.GIVEN[k].every(x=>x===x.toLowerCase()),k);
 a.equal(Object.keys(H.SUR).length,96);a.equal(H.SUR["이"],"Lee/Yi/I/Rhee");
 a.equal(H.romanize('종로3가'),'Jongno3ga');a.equal(H.romanize('서울 Seoul 123'),'Seoul Seoul 123');a.equal(H.romanize('(서울)"부산" 종로x가'),'(Seoul)"Busan" Jongnoxga');
 a.equal(nm('서울특별시 종로구'),null);a.equal(nm('안녕하세요 여러분'),null);a.equal(nm('대한민국만세'),null);a.equal(nm('남궁 민수').std,'Namgung Minsu');
 a.equal(H.initMode(null,'name'),'name');a.equal(H.initMode('','text'),'text');a.equal(H.initMode('text','name'),'text');a.equal(H.initMode('bad',undefined),'text');
 a.deepEqual(H.crossHint('서울','name'),{kind:'word',rom:'Seoul',kana:'ソウル'});a.equal(H.crossHint('서울','text'),null);a.equal(H.crossHint('설악산','text'),null);a.equal(H.crossHint('바다','text'),null);
 a.equal(H.crossHint('김민준','text'),null);a.deepEqual(H.crossHint(' 김치 ','name'),{kind:'word',rom:'Gimchi',kana:'キムチ'});
 a.equal(H.crossHint('서울 종로','name'),null);a.equal(H.crossHint('대한민국만세','name'),null);a.equal(H.crossHint('김','text'),null);a.equal(H.crossHint('경복궁','text'),null);
}
{const H=require('./src/assets/hangul-romanize.js');a.equal(H.romanizeName('감사합니다'),null);a.equal(H.romanizeName('남궁민수현').std,'Namgung Minsuhyeon');a.equal(H.romanizeName('김민준').common,'Kim Minjun');a.equal(H.romanize('감사합니다'),'Gamsahamnida');}
{const N=require('./src/assets/number-words.js');const eq=(x,y,m)=>a.equal(x,y,m||String(y));
 const K=[[10,'일십'],[100,'일백'],[1000,'일천'],[10000,'일만'],[12345,'일만이천삼백사십오'],[100000,'일십만'],[1234567,'일백이십삼만사천오백육십칠'],[100000000,'일억'],[100010000,'일억일만'],[20000000,'이천만'],[10n**12n,'일조'],[10n**16n,'일경'],[0,'영']];
 for(const [n,w] of K)eq(N.koDoc(BigInt(n)),w);
 eq(N.koAmount(1234567n),'금 일백이십삼만사천오백육십칠 원정');eq(N.koAmount(0n),'금 영 원정');eq(N.koAmount(5n,{kin:false,suffix:'원'}),'오 원');eq(N.koAmount(5n,{suffix:''}),'금 오');
 const R=[[10000,'만'],[12345,'만 이천삼백사십오'],[110000,'십일만'],[100010000,'일억 일만'],[100000000,'일억'],[10000000,'천만'],[1234567,'백이십삼만 사천오백육십칠'],[0,'영']];
 for(const [n,w] of R)eq(N.koRead(BigInt(n)),w);
 eq(N.koHanja(1234567n),'一百二十三萬四千五百六十七');eq(N.koHanja(1234567n,true),'壹百貳拾參萬四千五百六拾七');eq(N.koHanja(0n),'零');
 eq(N.commas(1234567n),'1,234,567');eq(N.koMan(1234567n),'123만 4,567');eq(N.koMan(123456789n),'1억 2,345만 6,789');eq(N.koMan(50000000n),'5,000만');eq(N.koMan(0n),'0');
 const KR=[['삼천오백만',35000000n],['1억 2천만',120000000n],['이십삼',23n],['천이백삼십사만 오천육백칠십팔',12345678n],['십만',100000n],['3천5백',3500n],['2.5억',250000000n],['일만이천',12000n],['영',0n],['금 일백이십삼만사천오백육십칠 원정',1234567n],['1,234 원',1234n]];
 for(const [s,v] of KR)a.deepEqual(N.parseWords(s),{val:v},s);
 for(const s of ['안녕','십백','만억','이삼','1.5','일억만','abc'])a.ok(N.parseWords(s).err,s);a.equal(N.parseWords('  ').err,'empty');
 // 입력 정리
 eq(N.parse('1,234,567').int,1234567n);eq(N.parse('１２３４').int,1234n);eq(N.parse('₩ 5,000원').int,5000n);eq(N.parse('¥3,000').int,3000n);eq(N.parse('3000円').int,3000n);eq(N.parse('$12').int,12n);
 eq(N.parse('').err,'empty');eq(N.parse('12a').err,'invalid');eq(N.parse('1.5',{intOnly:true}).err,'int');eq(N.parse('-5',{intOnly:true}).err,'int');
 eq(N.parse('99999999999999999999').int,10n**20n-1n);eq(N.parse('100000000000000000000').err,'big');eq(N.koDoc(10n**20n-1n).slice(0,4),'구천구백');
 // 日本語
 const J=[[0,'〇'],[10,'十'],[11,'十一'],[100,'百'],[1000,'千'],[10000,'一万'],[12345,'一万二千三百四十五'],[1234567,'百二十三万四千五百六十七'],[10000000,'一千万'],[11000000,'千百万'],[100000000,'一億'],[30000,'三万'],[100000000000,'一千億']];
 for(const [n,w] of J)eq(N.jaKan(BigInt(n)),w);
 eq(N.jaDaijiA(1234567n,{suffix:'円'}),'金壱百弐拾参万四千五百六拾七円');eq(N.jaDaijiA(10000n,{suffix:'円'}),'金壱万円');eq(N.jaDaijiA(110000n,{suffix:'円'}),'金壱拾壱万円');eq(N.jaDaijiA(10000n),'金壱万円也');eq(N.jaDaijiA(10000n,{kin:false,suffix:'円'}),'壱万円');
 const B=[[30000,'金参萬圓'],[5000,'金伍阡圓'],[10000,'金壱萬圓'],[100000,'金壱拾萬圓'],[15000,'金壱萬伍阡圓'],[50000,'金伍萬圓']];
 for(const [n,w] of B)eq(N.jaDaijiB(BigInt(n)),w);eq(N.jaDaijiB(30000n,{suffix:'圓也'}),'金参萬圓也');
 eq(N.jaMan(1234567n),'123万4,567');
 const JR=[['三万五千',35000n],['一億二千万',120000000n],['金参萬圓',30000n],['千二百三十四',1234n],['壱拾壱万',110000n],['3万5千',35000n],['2.5億',250000000n],['金壱萬伍阡圓也',15000n]];
 for(const [s,v] of JR)a.deepEqual(N.parseWords(s),{val:v},s);a.ok(N.parseWords('三万x').err);
 // English
 const E=[['0','zero'],['13','thirteen'],['21','twenty-one'],['100','one hundred'],['101','one hundred one'],['1234','one thousand two hundred thirty-four'],['1000000','one million'],['1000001','one million one'],['12345678','twelve million three hundred forty-five thousand six hundred seventy-eight'],['3.14','three point one four'],['-5','minus five'],['-1,234.5','minus one thousand two hundred thirty-four point five']];
 for(const [s,w] of E)eq(N.enWords(s),w);
 eq(N.enWords('1000000000000000000'),'one quintillion');eq(N.enWords('999999999999999999999').slice(0,40),'nine hundred ninety-nine quintillion nin');eq(N.parse('1000000000000000000000',{max:N.MAX_EN}).err,'big');
 const BR=[['101','one hundred and one'],['1234','one thousand two hundred and thirty-four'],['1000001','one million and one'],['2000000','two million']];
 for(const [s,w] of BR)eq(N.enWords(s,{british:true}),w);
 eq(N.cheque('1234.56'),'One thousand two hundred thirty-four and 56/100');eq(N.cheque('0.5'),'Zero and 50/100');eq(N.cheque('100'),'One hundred and 00/100');
 eq(N.cheque('1.005'),'One and 01/100');eq(N.cheque('0.994'),'Zero and 99/100');eq(N.cheque('0.995'),'One and 00/100');eq(N.cheque('12','Dollars'),'Twelve and 00/100 Dollars');eq(N.cheque('-3'),'');
 const O=[['1','first'],['2','second'],['3','third'],['12','twelfth'],['21','twenty-first'],['43','forty-third'],['100','one hundredth'],['101','one hundred first'],['1000','one thousandth'],['1000000','one millionth']];
 for(const [s,w] of O)eq(N.ordinal(s),w);eq(N.ordinal('1.5'),'');
 const S=[['1','1st'],['2','2nd'],['3','3rd'],['11','11th'],['12','12th'],['13','13th'],['21','21st'],['112','112th']];
 for(const [s,w] of S)eq(N.ordShort(s),w);
 eq(N.caps('one hundred','sentence'),'One hundred');eq(N.caps('one','upper'),'ONE');eq(N.enWords('１２'),'twelve');eq(N.enWords(''),'');eq(N.enWords('abc'),'');
}
{const G=require('./src/assets/age-calc.js');const D=(y,m,d)=>({y,m,d}),P=s=>{const[y,m,d]=s.split('-').map(Number);return {y,m,d}};
 // valid / daysInMonth
 a.ok(G.valid(2024,2,29)&&!G.valid(2023,2,29)&&!G.valid(1900,2,29)&&G.valid(2000,2,29)&&!G.valid(2024,4,31)&&!G.valid(2024,13,1)&&!G.valid(2024,0,1));
 a.ok(G.valid(1873,1,1)&&!G.valid(1872,12,31)&&G.valid(2100,12,31)&&!G.valid(2101,1,1)&&!G.valid(2024.5,1,1)&&!G.valid('2024',1,1));
 a.equal(G.daysInMonth(2024,2),29);a.equal(G.daysInMonth(2023,2),28);a.equal(G.daysInMonth(1900,2),28);a.equal(G.daysInMonth(2000,2),29);a.equal(G.daysInMonth(2024,12),31);a.equal(G.daysInMonth(2024,11),30);
 // parseDate
 for(const s of ['1990-05-17','1990.5.17','1990/5/17','19900517','1990년 5월 17일','1990年5月17日','１９９０－０５－１７','１９９０年５月１７日',' 1990. 5. 17. ','1990-5-17','1990년5월17일'])a.deepEqual(G.parseDate(s),D(1990,5,17),s);
 for(const s of ['1990-02-30','19901317','abc','','1990-05','1872-12-31','2101-01-01','199005170',null,'90-05-17'])a.equal(G.parseDate(s),null,String(s));
 // cmp / daysBetween / addDays / weekday
 a.ok(G.cmp(D(2024,1,2),D(2024,1,1))>0&&G.cmp(D(2023,12,31),D(2024,1,1))<0&&G.cmp(D(2024,3,3),D(2024,3,3))===0);
 a.equal(G.daysBetween(D(2024,1,1),D(2025,1,1)),366);a.equal(G.daysBetween(D(2025,1,1),D(2024,1,1)),-366);a.equal(G.daysBetween(D(2024,3,9),D(2024,3,11)),2);
 a.equal(G.daysBetween(D(1990,5,17),D(2024,12,3)),12619);a.equal(G.daysBetween(D(1873,1,1),D(2100,12,31)),83274);
 a.deepEqual(G.addDays(D(2024,2,28),1),D(2024,2,29));a.deepEqual(G.addDays(D(2023,2,28),1),D(2023,3,1));a.deepEqual(G.addDays(D(2024,1,1),-1),D(2023,12,31));a.deepEqual(G.addDays(D(1990,5,17),10000),D(2017,10,2));
 a.equal(G.weekday(D(2024,12,3)),2);a.equal(G.weekday(D(1990,5,17)),4);a.equal(G.weekday(D(2000,1,1)),6);a.equal(G.weekday(D(1873,1,1)),3);
 // fullAge
 const b=D(1990,5,17);a.equal(G.fullAge(b,D(2024,5,16)),33);a.equal(G.fullAge(b,D(2024,5,17)),34);a.equal(G.fullAge(b,D(2024,12,3)),34);a.equal(G.fullAge(b,D(2025,1,1)),34);a.equal(G.fullAge(b,b),0);a.equal(G.fullAge(b,D(1990,5,16)),null);
 const L=D(2000,2,29);a.equal(G.fullAge(L,D(2023,2,28)),22);a.equal(G.fullAge(L,D(2023,3,1)),23);a.equal(G.fullAge(L,D(2024,2,28)),23);a.equal(G.fullAge(L,D(2024,2,29)),24);
 // ymd
 a.deepEqual(G.ymd(D(1990,1,31),D(1990,3,1)),{y:0,m:1,d:1});a.deepEqual(G.ymd(L,D(2001,2,28)),{y:1,m:0,d:0});a.deepEqual(G.ymd(b,D(2024,12,3)),{y:34,m:6,d:16});
 a.deepEqual(G.ymd(b,b),{y:0,m:0,d:0});a.deepEqual(G.ymd(D(1990,1,31),D(1990,2,28)),{y:0,m:1,d:0});a.deepEqual(G.ymd(D(1990,1,31),D(1990,4,30)),{y:0,m:3,d:0});a.deepEqual(G.ymd(D(1990,1,31),D(1990,4,29)),{y:0,m:2,d:29});
 a.deepEqual(G.ymd(D(2024,1,31),D(2024,2,29)),{y:0,m:1,d:0});a.deepEqual(G.ymd(D(1990,12,31),D(1991,1,30)),{y:0,m:0,d:30});a.equal(G.ymd(b,D(1990,1,1)),null);
 // 다른 방식(하루씩 세기)과 맞춰 보기: y년 m달을 처음 b에서 더해 t를 넘지 않고, 하나 더 더하면 넘는다
 const addM=(x,k)=>{const n=x.y*12+x.m-1+k,y=Math.floor(n/12),m=n%12+1;return {y,m,d:Math.min(x.d,G.daysInMonth(y,m))}};
 for(let i=0;i<3000;i++){const s=G.addDays(D(1950,1,1),(i*7919)%30000),t=G.addDays(s,(i*104729)%9000),r=G.ymd(s,t),k=r.y*12+r.m;
  a.ok(r.m>=0&&r.m<12&&r.d>=0);a.ok(G.cmp(addM(s,k),t)<=0);a.ok(G.cmp(addM(s,k+1),t)>0);a.deepEqual(G.addDays(addM(s,k),r.d),t)}
 // korean / year age
 a.equal(G.koreanAge(b,D(2024,12,3)),35);a.equal(G.yearAge(b,D(2024,12,3)),34);a.equal(G.koreanAge(D(2024,12,31),D(2025,1,1)),2);
 // nextBirthday
 a.deepEqual(G.nextBirthday(b,D(2024,12,3)),{date:D(2025,5,17),days:165,turns:35});a.deepEqual(G.nextBirthday(b,D(2024,5,17)),{date:D(2024,5,17),days:0,turns:34});
 a.deepEqual(G.nextBirthday(b,D(2024,5,16)),{date:D(2024,5,17),days:1,turns:34});
 a.deepEqual(G.nextBirthday(L,D(2023,2,28)),{date:D(2023,3,1),days:1,turns:23});a.deepEqual(G.nextBirthday(L,D(2023,3,1)),{date:D(2023,3,1),days:0,turns:23});
 a.deepEqual(G.nextBirthday(L,D(2023,3,2)),{date:D(2024,2,29),days:364,turns:24});a.deepEqual(G.nextBirthday(L,D(2024,2,29)),{date:D(2024,2,29),days:0,turns:24});
 a.deepEqual(G.nextBirthday(L,D(2024,3,1)),{date:D(2025,3,1),days:365,turns:25});a.deepEqual(G.nextBirthday(D(1990,12,31),D(2024,12,31)).days,0);
 for(let i=0;i<500;i++){const s=G.addDays(D(1950,1,1),i*37),t=G.addDays(s,i*53),n=G.nextBirthday(s,t);a.equal(n.turns,n.days===0?G.fullAge(s,t):G.fullAge(s,t)+1);a.equal(G.fullAge(s,n.date),n.turns);a.ok(n.days<=366)}
 // animal / kanshi
 a.equal(G.animal(1990),6);a.equal(G.animal(2024),4);a.equal(G.animal(2020),0);a.equal(G.animal(1984),0);a.equal(G.animal(1873),9);
 a.deepEqual(G.kanshi(1984),{stem:0,branch:0});a.deepEqual(G.kanshi(1990),{stem:6,branch:6});a.deepEqual(G.kanshi(2024),{stem:0,branch:4});a.deepEqual(G.kanshi(1926),{stem:2,branch:2});
 // starSign boundaries
 const SS=[[3,20,11],[3,21,0],[4,19,0],[4,20,1],[5,20,1],[5,21,2],[6,21,2],[6,22,3],[7,22,3],[7,23,4],[8,22,4],[8,23,5],[9,22,5],[9,23,6],[10,23,6],[10,24,7],[11,22,7],[11,23,8],[12,21,8],[12,22,9],[12,31,9],[1,1,9],[1,19,9],[1,20,10],[2,18,10],[2,19,11],[2,29,11]];
 for(const [m,d,v] of SS)a.equal(G.starSign(m,d),v,m+'/'+d);
 // 和暦
 const W=[['1989-01-07','S',64],['1989-01-08','H',1],['2019-04-30','H',31],['2019-05-01','R',1],['1926-12-24','T',15],['1926-12-25','S',1],['1912-07-29','M',45],['1912-07-30','T',1],['1990-05-17','H',2],['1873-01-01','M',6],['2024-12-03','R',6]];
 for(const [s,k,y] of W){a.deepEqual(G.toWareki(P(s)),{key:k,year:y},s);a.deepEqual(G.fromWareki(k,y,...s.split('-').slice(1).map(Number)),P(s),'from '+s)}
 a.equal(G.toWareki(D(1872,12,31)),null);
 a.equal(G.fromWareki('H',31,5,1),null);a.equal(G.fromWareki('S',65,1,1),null);a.equal(G.fromWareki('R',1,4,30),null);a.equal(G.fromWareki('T',1,7,29),null);a.equal(G.fromWareki('S',64,1,8),null);
 a.equal(G.fromWareki('H',2,2,30),null);a.equal(G.fromWareki('H',0,5,1),null);a.equal(G.fromWareki('X',2,5,1),null);a.equal(G.fromWareki('M',5,1,1),null);
 a.deepEqual(G.fromWareki('H',31),{y:2019});a.equal(G.fromWareki('H',32),null);a.deepEqual(G.fromWareki('S',64),{y:1989});a.equal(G.fromWareki('S',65),null);a.deepEqual(G.fromWareki('R',1),{y:2019});
 a.deepEqual(G.fromWareki('M',1),{y:1868});a.deepEqual(G.fromWareki('M',45),{y:1912});a.equal(G.fromWareki('M',46),null);a.deepEqual(G.fromWareki('T',15),{y:1926});a.equal(G.fromWareki('T',16),null);a.equal(G.fromWareki('H',0),null);
 for(let i=0;i<2850;i++){const x=G.addDays(D(1873,1,1),i*29),w=G.toWareki(x);a.deepEqual(G.fromWareki(w.key,w.year,x.m,x.d),x)}
 // jaSchool
 const sc=G.jaSchool(D(1990,4,1));a.deepEqual(sc.map(x=>x.key),['es_in','es_out','jh_in','jh_out','hs_in','hs_out','un_in','un_out']);
 a.deepEqual(sc,[{key:'es_in',y:1996,m:4},{key:'es_out',y:2002,m:3},{key:'jh_in',y:2002,m:4},{key:'jh_out',y:2005,m:3},{key:'hs_in',y:2005,m:4},{key:'hs_out',y:2008,m:3},{key:'un_in',y:2008,m:4},{key:'un_out',y:2012,m:3}]);
 a.equal(G.jaSchool(D(1990,4,2))[0].y,1997);a.equal(G.jaSchool(D(1990,1,1))[0].y,1996);a.equal(G.jaSchool(D(1990,12,31))[0].y,1997);a.equal(G.jaSchool(D(1990,5,17))[7].y,2013);
 // milestones
 const ms=G.milestones(b,D(2024,12,3));a.deepEqual(ms.map(x=>x.n),[1000,5000,10000,15000,20000,25000,30000]);
 a.deepEqual(ms[0],{n:1000,date:D(1993,2,10),days:-11619});a.deepEqual(ms[2],{n:10000,date:D(2017,10,2),days:-2619});a.deepEqual(ms[3],{n:15000,date:D(2031,6,11),days:2381});
 a.equal(G.milestones(b,D(2017,10,2))[2].days,0);
 // 음력
 const LU=[['2024-02-10',2024,1,1,false],['2025-01-29',2025,1,1,false],['2026-02-17',2026,1,1,false],['1988-02-17',1987,12,30,false],['1988-02-18',1988,1,1,false],
  ['2024-09-17',2024,8,15,false],['2017-02-26',2017,2,1,false],['2020-05-23',2020,4,1,true],['1990-05-17',1990,4,23,false],['1900-01-31',1900,1,1,false],['2051-02-10',2050,12,29,false]];
 for(const [s,y,m,d,lp] of LU){a.deepEqual(G.toLunar(P(s)),{y,m,d,leap:lp},s);a.deepEqual(G.fromLunar(y,m,d,lp),P(s),'fromLunar '+s)}
 a.equal(G.toLunar(D(1900,1,30)),null);a.equal(G.toLunar(D(2051,2,11)),null);a.ok(G.toLunar(D(2051,2,10)));
 a.deepEqual(G.fromLunar(2020,4,1,true),D(2020,5,23));a.deepEqual(G.fromLunar(2020,4,1),D(2020,4,23));a.equal(G.fromLunar(2021,4,1,true),null);
 a.equal(G.leapMonth(2020),4);a.equal(G.leapMonth(2023),2);a.equal(G.leapMonth(2025),6);a.equal(G.leapMonth(2024),0);a.equal(G.leapMonth(1899),0);a.equal(G.leapMonth(2051),0);
 a.equal(G.fromLunar(1899,12,1),null);a.equal(G.fromLunar(2051,1,1),null);a.equal(G.fromLunar(2024,1,0),null);a.equal(G.fromLunar(2024,13,1),null);a.equal(G.fromLunar(2024,1,31),null);
 a.equal(G.lunarMonthDays(2020,4,true),29);a.equal(G.lunarMonthDays(2020,5,true),0);a.equal(G.lunarMonthDays(2051,1),0);a.equal(G.lunarMonthDays(2024,0),0);
 for(const ly of [1900,1950,2000,2020,2050])for(let m=1;m<=12;m++){const n=G.lunarMonthDays(ly,m,false);a.ok(n===29||n===30);a.ok(G.fromLunar(ly,m,n));a.equal(G.fromLunar(ly,m,n+1),null)}
 // 범위 안의 모든 날: 양력 → 음력 → 양력, 그리고 하루씩 이어지는지
 {let x=D(1900,1,31),prev=null,cnt=0;
  while(true){const l=G.toLunar(x);if(!l)break;a.deepEqual(G.fromLunar(l.y,l.m,l.d,l.leap),x);
   if(prev){if(l.d===1){a.ok(prev.d===29||prev.d===30);a.ok(l.y!==prev.y?(l.m===1&&!l.leap&&prev.m===12&&l.y===prev.y+1):(l.leap?l.m===prev.m&&!prev.leap:l.m===prev.m+1))}
    else a.deepEqual([l.y,l.m,l.leap,l.d],[prev.y,prev.m,prev.leap,prev.d+1])}
   prev=l;x=G.addDays(x,1);cnt++}
  a.deepEqual(x,D(2051,2,11));a.equal(cnt,G.daysBetween(D(1900,1,31),D(2051,2,11)))}
 // 음력 생일: 윤달생은 윤달 없는 해에 평달, 30일생은 작은달이면 29일
 const LB={y:2020,m:4,d:1,leap:true};a.deepEqual(G.lunarBirthday(LB,2021),G.fromLunar(2021,4,1));a.deepEqual(G.lunarBirthday(LB,2020),D(2020,5,23));
 a.equal(G.leapMonth(2039),5);a.deepEqual(G.lunarBirthday({y:2020,m:5,d:1,leap:true},2039),G.fromLunar(2039,5,1,true));
 a.equal(G.leapMonth(2001),4);a.deepEqual(G.lunarBirthday(LB,2001),G.fromLunar(2001,4,1,true));a.equal(G.leapMonth(2022),0);a.deepEqual(G.lunarBirthday(LB,2022),G.fromLunar(2022,4,1));a.equal(G.lunarBirthday(LB,1899),null);a.equal(G.lunarBirthday(LB,2051),null);
 a.equal(G.lunarMonthDays(1987,12),30);const L30={y:1987,m:12,d:30,leap:false},sm=[2000,2001,2002,2003,2004,2005].find(y=>G.lunarMonthDays(y,12)===29);
 a.deepEqual(G.lunarBirthday(L30,sm),G.fromLunar(sm,12,29));
 const lb=G.toLunar(b);a.deepEqual(G.nextLunarBirthday(lb,D(2026,12,3)),{date:D(2027,5,28),days:176,lunar:{y:2027,m:4,d:23,leap:false}});
 a.deepEqual(G.nextLunarBirthday(lb,D(2027,5,28)),{date:D(2027,5,28),days:0,lunar:{y:2027,m:4,d:23,leap:false}});
 a.deepEqual(G.nextLunarBirthday(lb,b).days,0);
 // 해가 바뀌는 쪽: 음력 12월생은 양력 1월 기준일에 앞 음력 해의 생일이 남아 있을 수 있다
 a.deepEqual(G.nextLunarBirthday(L30,D(2025,1,2)).lunar,{y:2024,m:12,d:Math.min(30,G.lunarMonthDays(2024,12)),leap:false});
 a.equal(G.nextLunarBirthday(lb,D(2051,6,1)),null);
 for(let i=0;i<400;i++){const s=G.addDays(D(1901,1,1),i*100),t=G.addDays(s,(i*7919)%14000),l=G.toLunar(s),n=G.nextLunarBirthday(l,t);
  a.ok(n&&n.days>=0&&n.days<=390);a.deepEqual(G.toLunar(n.date),n.lunar);a.equal(n.lunar.m,l.m)}
 a.equal(G.lunarAnimal(D(1990,1,20)),5);a.equal(G.lunarAnimal(D(1990,5,17)),6);a.equal(G.lunarAnimal(D(1900,1,30)),null);
}
// word-quiz: 초성 퀴즈 / 母音クイズ / missing vowels
{const Q=require('./src/assets/word-quiz.js');
 a.equal(Q.skeleton('ko','사과'),'ㅅㄱ');a.equal(Q.skeleton('ko','토끼'),'ㅌㄲ');a.equal(Q.skeleton('ko','떡볶이'),'ㄸㅂㅇ');a.equal(Q.skeleton('ko','쌍둥이'),'ㅆㄷㅇ');
 a.equal(Q.skeleton('en','apple'),'_PPL_');a.equal(Q.skeleton('en','orange'),'_R_NG_');a.equal(Q.skeleton('en','yoga'),'Y_G_');
 a.equal(Q.skeleton('ja','りんご'),'いんお');a.equal(Q.skeleton('ja','きゃべつ'),'あえう');a.equal(Q.skeleton('ja','がっこう'),'あっおう');a.equal(Q.skeleton('ja','らーめん'),'あーえん');
 a.equal(Q.skeleton('ja','ちょこれーと'),'おおえーお');a.equal(Q.skeleton('ja','ぎゅうにゅう'),'うううう');a.equal(Q.skeleton('ja','ぱんだ'),'あんあ');
 a.deepEqual(Q.units('ja','きゃべつ'),['きゃ','べ','つ']);a.deepEqual(Q.skelUnits('ja','きゃべつ'),['あ','え','う']);
 a.deepEqual(Q.units('ko','사과'),['사','과']);a.deepEqual(Q.units('en','apple'),['a','p','p','l','e']);a.deepEqual(Q.skelUnits('en','apple'),['_','P','P','L','_']);
 for(const l of ['ko','en','ja'])for(const o of Q.WORDS[l]){const u=Q.units(l,o.w),k=Q.skelUnits(l,o.w);a.equal(u.length,k.length,o.w);a.equal(k.join(''),Q.skeleton(l,o.w))}
 // normalize
 a.equal(Q.normalize('ja','リンゴ'),'りんご');a.equal(Q.normalize('ja','ﾘﾝｺﾞ'),'りんご');a.equal(Q.normalize('ja','ｷｬﾍﾞﾂ'),'きゃべつ');a.equal(Q.normalize('ja',' ラー　メン '),'らーめん');
 a.equal(Q.normalize('en','  Ap ple\t'),'apple');a.equal(Q.normalize('ko',' 사 과 '),'사과');a.equal(Q.normalize('ko','사과'),'사과');a.equal(Q.normalize('en',''),'');
 // judge
 const W=(l,w)=>Q.WORDS[l].find(o=>o.w===w);
 const ko=W('ko','사과');a.equal(Q.judge('ko',ko,'사과'),'ok');a.equal(Q.judge('ko',ko,' 사 과'),'ok');a.equal(Q.judge('ko',ko,'수건'),'ok','other list word, same skeleton');
 a.equal(Q.judge('ko',ko,'세계'),'unknown');a.equal(Q.judge('ko',ko,'포도'),'shape');a.equal(Q.judge('ko',ko,''),'shape');a.equal(Q.judge('ko',ko,'ㅅㄱ'),'shape');a.equal(Q.judge('ko',ko,'사과나무'),'shape');
 const en=W('en','apple');a.equal(Q.judge('en',en,'APPLE'),'ok');a.equal(Q.judge('en',en,'ippla'),'unknown');a.equal(Q.judge('en',en,'ample'),'shape');a.equal(Q.judge('en',en,'  '),'shape');a.equal(Q.judge('en',en,'_ppl_'),'shape');
 const ja=W('ja','りんご');a.equal(Q.judge('ja',ja,'りんご'),'ok');a.equal(Q.judge('ja',ja,'リンゴ'),'ok');a.equal(Q.judge('ja',ja,'ﾘﾝｺﾞ'),'ok');a.equal(Q.judge('ja',ja,'きんこ'),'unknown');a.equal(Q.judge('ja',ja,'みかん'),'shape');a.equal(Q.judge('ja',ja,''),'shape');
 const neko=W('ja','ねこ');a.equal(Q.judge('ja',neko,'猫'),'ok','written form');a.equal(Q.judge('ja',neko,'へそ'),'ok','same skeleton in list');a.equal(Q.judge('ja',neko,'犬'),'shape');
 // rng / dayNumber
 const r1=Q.rng(42),r2=Q.rng(42);for(let i=0;i<100;i++){const x=r1();a.equal(x,r2());a.ok(x>=0&&x<1)}
 a.equal(Q.dayNumber(new Date(2026,0,1)),0);a.equal(Q.dayNumber(new Date(2026,0,1,23,59,59)),0);a.equal(Q.dayNumber(new Date(2026,11,3,23,59)),336);a.equal(Q.dayNumber(new Date(2026,11,3,0,0)),336);
 a.equal(Q.dayNumber(new Date(2025,11,31)),-1);a.equal(Q.dayNumber(new Date(2027,0,1)),365);
 for(let i=0;i<800;i++){const d=new Date(2026,0,1+i,0,30),e=new Date(2026,0,1+i,23,30);a.equal(Q.dayNumber(d),i);a.equal(Q.dayNumber(e),i)}
 // dailySet
 for(const l of ['ko','en','ja']){let prev=Q.dailySet(l,-1);
  for(let d=0;d<=800;d++){const s=Q.dailySet(l,d);a.deepEqual(s,Q.dailySet(l,d));a.equal(s.length,5);a.equal(new Set(s).size,5);
   for(const i of s)a.ok(Number.isInteger(i)&&i>=0&&i<Q.WORDS[l].length);
   a.equal(new Set(s.map(i=>Q.WORDS[l][i].c)).size,5,l+' cats day '+d);a.ok(!s.some(i=>prev.includes(i)),l+' overlap day '+d);prev=s}
  a.notDeepEqual(Q.dailySet(l,10),Q.dailySet(l,11))}
 // hintUnits / mark
 a.deepEqual(Q.hintUnits('en',en,1),['a','P','P','L','_']);a.deepEqual(Q.hintUnits('en',en,2),['a','P','P','L','e']);a.equal(Q.hintMax('en',en),1);a.equal(Q.hintMax('ko',ko),1);a.equal(Q.hintMax('ja',W('ja','きゃべつ')),2);a.deepEqual(Q.hintUnits('ja',W('ja','きゃべつ'),1),['きゃ','え','う']);a.deepEqual(Q.hintUnits('ko',ko,0),['ㅅ','ㄱ']);
 a.equal(Q.mark(1,false,true),'a');a.equal(Q.mark(1,true,true),'b');a.equal(Q.mark(3,false,true),'b');a.equal(Q.mark(3,false,false),'x');a.equal(Q.mark(0,true,false),'x');
 // shareText
 a.equal(Q.shareText('ko',336,['a','a','b','a','x'],'https://juljatools.com/ko/word-quiz/'),'초성 퀴즈 12/3  4/5\n🟩🟩🟨🟩⬜\nhttps://juljatools.com/ko/word-quiz/');
 a.equal(Q.shareText('en',0,'xxxxx','u'),'Missing vowels quiz 1/1  0/5\n⬜⬜⬜⬜⬜\nu');a.equal(Q.shareText('ja',58,'aaaaa','u').split('\n')[0],'母音クイズ 2/28  5/5');
 // updateStats
 let st=Q.updateStats(null,10,['a','b','x','a','a']);a.deepEqual(st,{last:10,streak:1,best:1,days:{10:'abxaa'}});
 st=Q.updateStats(st,11,'aaaaa');a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.last,11);
 const same=Q.updateStats(st,11,'xxxxx');a.deepEqual(same,st,'same day replay changes nothing');
 st=Q.updateStats(st,14,'axaxa');a.equal(st.streak,1);a.equal(st.best,2);a.equal(st.days[14],'axaxa');a.equal(st.days[11],'aaaaa');
 let s2=null;for(let d=0;d<100;d++)s2=Q.updateStats(s2,d,'aaaaa');a.equal(s2.streak,100);a.equal(s2.best,100);a.equal(Object.keys(s2.days).length,60);a.ok(!(39 in s2.days)&&40 in s2.days&&99 in s2.days);
 const before=JSON.stringify(st);Q.updateStats(st,15,'aaaaa');a.equal(JSON.stringify(st),before,'input not mutated');
 // 낱말 목록 규칙
 a.deepEqual(Q.CATS,['animal','food','object','nature','job','sport','place','body']);
 const SMALLOK=/^[いきしちにひみりぎじぢびぴ][ゃゅょ]$/;
 for(const l of ['ko','en','ja']){const W=Q.WORDS[l],seen=new Set(),cnt={};a.ok(W.length>=200&&W.length<=280,l+' size '+W.length);
  for(const o of W){a.ok(Q.CATS.includes(o.c),o.w);a.ok(!seen.has(o.w),l+' dup '+o.w);seen.add(o.w);cnt[o.c]=(cnt[o.c]||0)+1;
   if(l==='ko'){a.ok(/^[가-힣]{2,4}$/.test(o.w),'ko '+o.w)}
   if(l==='en'){a.ok(/^[a-z]{4,9}$/.test(o.w),'en '+o.w);a.ok(/[aeiou]/.test(o.w),'en vowel '+o.w);a.ok(o.w.replace(/[aeiou]/g,'').length>=2,'en consonants '+o.w)}
   if(l==='ja'){a.ok(typeof o.d==='string'&&o.d.length>0,'ja d '+o.w);a.ok(/^[ぁ-んー]{2,6}$/.test(o.w),'ja '+o.w);a.ok(!/[ぁぃぅぇぉゎ]/.test(o.w),'ja small vowel '+o.w);
    a.ok(!/^[ゃゅょっー]/.test(o.w),'ja start '+o.w);for(const u of Q.units('ja',o.w))if(u.length>1)a.ok(SMALLOK.test(u),'ja unit '+u);
    a.ok(!/[ゃゅょ]/.test(o.w.replace(/[いきしちにひみりぎじぢびぴ][ゃゅょ]/g,'')),'ja stray small '+o.w);a.ok(Q.units('ja',o.w).length>=2);
    a.equal(Q.normalize('ja',o.d)===o.w||/[一-鿿]/.test(o.d)||o.d===o.w,true,'ja d matches reading '+o.w+' '+o.d)}
   if(l!=='ja')a.ok(!('d' in o))}
  for(const c of Q.CATS)a.ok(cnt[c]>=25,l+' '+c+' '+cnt[c]);
  // 낱말 하나하나가 자기 뼈대로 정답 처리되는지
  for(const o of W)a.equal(Q.judge(l,o,o.w),'ok')}
}
// which-right: 맞춤법 퀴즈 / どっちが正しい？ / which is right
{const R=require('./src/assets/which-right.js');
 const pk=o=>[o.a,o.b].sort().join('\u0000');
 for(const l of ['ko','en','ja']){const I=R.ITEMS[l],seen=new Set(),cnt={},gc={};
  a.equal(I.length,90,l+' count');
  I.forEach((o,i)=>{a.deepEqual(Object.keys(o).sort(),['a','b','s','why'],l+' keys '+i);
   for(const k of ['s','a','b','why'])a.ok(typeof o[k]==='string'&&o[k].trim()!=='',l+' '+k+' '+i);
   a.equal(o.s.split('___').length,2,l+' marker '+o.s);a.ok(!/_{4}/.test(o.s),l+' marker len '+o.s);
   a.notEqual(o.a,o.b,l+' a!==b '+o.s);a.ok(!/___/.test(o.a+o.b+o.why),l+' marker in option '+o.s);
   if(l==='en'){const w=o.s.trim().split(/\s+/).length;a.ok(w>=4&&w<=14,'en words '+w+' '+o.s);a.ok(o.why.length<=110,'en why '+o.why)}
   else{const n=Array.from(o.s).length;a.ok(n>=8&&n<=40,l+' len '+n+' '+o.s);a.ok(Array.from(o.why).length<=60,l+' why '+o.why)}
   a.ok(!seen.has(o.s),l+' dup '+o.s);seen.add(o.s);
   cnt[pk(o)]=(cnt[pk(o)]||0)+1;const g=R.group(l,i);gc[g]=(gc[g]||0)+1});
  for(const k in cnt)a.ok(cnt[k]<=3,l+' pair used '+cnt[k]+' '+k);
  for(const g in gc)a.ok(gc[g]<=3,l+' group '+g+' '+gc[g]);
  a.ok(Object.keys(cnt).length>=35,l+' distinct pairs '+Object.keys(cnt).length)}
 // rng / dayNumber (word-quiz 와 같은 정의)
 const r1=R.rng(7),r2=R.rng(7);for(let i=0;i<50;i++){const x=r1();a.equal(x,r2());a.ok(x>=0&&x<1)}
 a.equal(R.dayNumber(new Date(2026,0,1)),0);a.equal(R.dayNumber(new Date(2026,0,1,23,59)),0);a.equal(R.dayNumber(new Date(2026,11,4,8)),337);a.equal(R.dayNumber(new Date(2025,11,31)),-1);
 // dailySet
 for(const l of ['ko','en','ja']){let prev=R.dailySet(l,-1);
  for(let d=0;d<=800;d++){const s=R.dailySet(l,d);a.deepEqual(s,R.dailySet(l,d),l+' deterministic '+d);a.equal(s.length,10);a.equal(new Set(s).size,10,l+' distinct '+d);
   for(const i of s)a.ok(Number.isInteger(i)&&i>=0&&i<90);
   a.ok(!s.some(i=>prev.includes(i)),l+' overlap day '+d);
   a.equal(new Set(s.map(i=>pk(R.ITEMS[l][i]))).size,10,l+' pair twice on day '+d);
   a.equal(new Set(s.map(i=>R.group(l,i))).size,10,l+' group twice on day '+d);prev=s}
  a.notDeepEqual(R.dailySet(l,10),R.dailySet(l,12));
  const used=new Set();for(let d=0;d<40;d++)R.dailySet(l,d).forEach(i=>used.add(i));a.ok(used.size>=85,l+' coverage '+used.size)}
 // flip
 for(const l of ['ko','en','ja']){let t=0;for(let d=0;d<100;d++)for(let k=0;k<10;k++){const f=R.flip(l,d,k);a.equal(typeof f,'boolean');a.equal(f,R.flip(l,d,k));if(f)t++}
  a.ok(t>=400&&t<=600,l+' flip balance '+t)}
 // parts / mark / shareText
 a.deepEqual(R.parts('이제 집에 가도 ___?'),['이제 집에 가도 ','?']);a.deepEqual(R.parts('___ raining.'),['',' raining.']);a.deepEqual(R.parts('「雰囲気」の読みは ___'),['「雰囲気」の読みは ','']);
 for(const l of ['ko','en','ja'])for(const o of R.ITEMS[l]){const p=R.parts(o.s);a.equal(p[0]+'___'+p[1],o.s)}
 a.equal(R.mark(true),'a');a.equal(R.mark(false),'x');
 a.equal(R.shareText('ko',337,['a','a','x','a','a','a','a','x','a','a'],'https://juljatools.com/ko/which-right/'),'맞춤법 퀴즈 12/4  8/10\n🟩🟩⬜🟩🟩🟩🟩⬜🟩🟩\nhttps://juljatools.com/ko/which-right/');
 a.equal(R.shareText('en',0,'xxxxxxxxxx','u'),'Which is right? 1/1  0/10\n⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜\nu');a.equal(R.shareText('ja',58,'aaaaaaaaaa','u').split('\n')[0],'どっちが正しい？ 2/28  10/10');
 // updateStats
 let st=R.updateStats(null,10,'aaxaaaaaaa'.split(''));a.deepEqual(st,{last:10,streak:1,best:1,days:{10:'aaxaaaaaaa'}});
 st=R.updateStats(st,11,'aaaaaaaaaa');a.equal(st.streak,2);a.equal(st.best,2);
 a.deepEqual(R.updateStats(st,11,'xxxxxxxxxx'),st,'same day replay changes nothing');
 st=R.updateStats(st,14,'axaxaxaxax');a.equal(st.streak,1);a.equal(st.best,2);a.equal(st.days[14],'axaxaxaxax');a.equal(st.days[11],'aaaaaaaaaa');
 let s3=null;for(let d=0;d<100;d++)s3=R.updateStats(s3,d,'aaaaaaaaaa');a.equal(s3.streak,100);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 const bf=JSON.stringify(st);R.updateStats(st,15,'aaaaaaaaaa');a.equal(JSON.stringify(st),bf,'input not mutated');
 // rank
 [[0,0],[4,0],[5,1],[7,1],[8,2],[9,2],[10,3]].forEach(([n,k])=>a.equal(R.rank('ko',n),k,'rank '+n));
 // survivalOrder
 for(const l of ['ko','en','ja']){const o=R.survivalOrder(l,12345);a.equal(o.length,90);a.deepEqual([...o].sort((x,y)=>x-y),[...Array(90).keys()]);
  a.deepEqual(o,R.survivalOrder(l,12345));a.notDeepEqual(o,R.survivalOrder(l,54321))}
 // content: 칭호 네 개, FAQ 네 개
 const WC=require('./content/which-right.json');for(const l of ['ko','en','ja']){a.equal(WC[l].js.ranks.length,4);a.equal(WC[l].faq.length,4);a.ok(!/—/.test(JSON.stringify(WC[l])),l+' em dash')}
}
// time-sense: 시간 감각 테스트 / 体内時計テスト / internal clock test
{const S=require('./src/assets/time-sense.js');
 a.equal(S.dayNumber(new Date(2026,0,1)),0);a.equal(S.dayNumber(new Date(2026,11,4,8)),337);
 const r1=S.rng(3),r2=S.rng(3);for(let i=0;i<20;i++)a.equal(r1(),r2());
 a.deepEqual(S.TARGETS,[5000,6000,7000,8000,9000,10000,11000,12000,13000,15000]);
 // dailyTarget
 {let prev=S.dailyTarget(-1);a.ok(S.TARGETS.includes(prev));
  for(let d=0;d<=800;d++){const x=S.dailyTarget(d);a.equal(x,S.dailyTarget(d),'deterministic '+d);a.ok(S.TARGETS.includes(x),'in TARGETS '+d);a.notEqual(x,prev,'same as previous day '+d);prev=x}
  const cnt={};for(let d=0;d<100;d++){const x=S.dailyTarget(d);cnt[x]=(cnt[x]||0)+1}
  for(const t of S.TARGETS)a.ok((cnt[t]||0)>=5,'coverage '+t+' '+cnt[t]);
  a.notDeepEqual([...Array(10)].map((_,d)=>S.dailyTarget(d)),[...Array(10)].map((_,d)=>S.dailyTarget(d+10)))}
 // round10 / fmt / err
 [[44,40],[45,50],[7534,7530],[7535,7540],[0,0],[5,10],[4.99,0],[7534.9999,7530],[10000,10000]].forEach(([x,y])=>a.equal(S.round10(x),y,'round10 '+x));
 a.ok(Number.isInteger(S.round10(1234.567)));
 [[7530,'7.53'],[10000,'10.00'],[45,'0.05'],[44,'0.04'],[0,'0.00'],[7534,'7.53'],[7535,'7.54'],[59999,'60.00'],[1001,'1.00'],[90,'0.09']].forEach(([x,y])=>a.equal(S.fmt(x),y,'fmt '+x));
 a.equal(S.err(7000,7534),530);a.equal(S.err(7000,6996),0);a.equal(S.err(7000,6994),-10);a.equal(S.err(7000,7005),10);a.equal(S.err(10000,9000.2),-1000);
 // grade
 [[0,0],[50,0],[60,1],[200,1],[210,2],[500,2],[510,3],[5000,3],[-50,0],[-60,1],[-200,1],[-210,2],[-500,2],[-510,3]].forEach(([e,g])=>a.equal(S.grade(e),g,'grade '+e));
 a.deepEqual(S.EMO,['🎯','🟩','🟨','⬜']);
 // best / avgAbs
 a.equal(S.best([]),null);a.equal(S.best([300,-40,40,-500]),-40,'first on ties');a.equal(S.best([40,-40]),40);a.equal(S.best([0,10]),0);a.equal(S.best([-700]),-700);
 a.equal(S.avgAbs([]),null);a.equal(S.avgAbs([100,-200,300]),200);a.equal(S.avgAbs([10,-20]),20,'15 rounds up to 20');a.equal(S.avgAbs([10,0,0]),0,'3.3 → 0');a.equal(S.avgAbs([530,-470,30,-10,1200]),450);
 // rank
 [[0,0],[30,0],[40,1],[100,1],[110,2],[300,2],[310,3],[700,3],[710,4],[5000,4]].forEach(([x,k])=>a.equal(S.rank(x),k,'rank '+x));
 // shareText
 a.equal(S.shareText('ko',337,7000,[430,30,-210,-60,1200],'https://juljatools.com/ko/time-sense/'),'시간 감각 테스트 12/4 · 목표 7.00초\n최고 오차 0.03초\n🟨🎯🟨🟩⬜\nhttps://juljatools.com/ko/time-sense/');
 a.equal(S.shareText('en',0,10000,[-30,0,150,-450,900],'u'),'Internal clock test 1/1 · target 10.00 s\nBest error 0.00 s\n🎯🎯🟩🟨⬜\nu');
 a.equal(S.shareText('ja',58,15000,[-260,240,600,-800,510],'u'),'体内時計テスト 2/28 · 目標 15.00秒\n最小誤差 0.24秒\n🟨🟨⬜⬜⬜\nu');
 a.equal(S.shareText('en',1,5000,[],'').split('\n').length,3);
 // updateStats
 let st=S.updateStats(null,10,[530,30,-210,-60,1200]);a.deepEqual(st,{last:10,streak:1,best:1,bestErr:30,days:{10:[530,30,-210,-60,1200]}});
 st=S.updateStats(st,11,[-80,100,200,-300,400]);a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.bestErr,30,'bestErr keeps the smallest');
 a.deepEqual(S.updateStats(st,11,[0,0,0,0,0]),st,'same day replay changes nothing');
 st=S.updateStats(st,14,[-20,500,500,500,500]);a.equal(st.streak,1,'gap resets');a.equal(st.best,2);a.equal(st.bestErr,20,'new smallest (absolute)');a.deepEqual(st.days[14],[-20,500,500,500,500]);a.deepEqual(st.days[11],[-80,100,200,-300,400]);
 st=S.updateStats(st,15,[900,900,900,900,900]);a.equal(st.streak,2);a.equal(st.bestErr,20);
 const bf=JSON.stringify(st);S.updateStats(st,16,[0,0,0,0,0]);a.equal(JSON.stringify(st),bf,'input not mutated');
 const ein=[10,20];const s5=S.updateStats({},3,ein);ein.push(99);a.deepEqual(s5.days[3],[10,20],'errs copied');
 let s3=null;for(let d=0;d<100;d++)s3=S.updateStats(s3,d,[100,100,100,100,100]);a.equal(s3.streak,100);a.equal(s3.best,100);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 // content
 const TC=require('./content/time-sense.json');for(const l of ['ko','en','ja']){const c=TC[l];a.equal(c.js.ranks.length,5);a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>5,l+' '+k)}
}
// rps-brain: 뒤늦은 가위바위보 / 後出しジャンケン / reverse rock paper scissors
{const P=require('./src/assets/rps-brain.js');
 a.equal(P.dayNumber(new Date(2026,0,1)),0);a.equal(P.dayNumber(new Date(2026,11,4,8)),337);
 const r1=P.rng(5),r2=P.rng(5);for(let i=0;i<20;i++)a.equal(r1(),r2());
 // beats: 9 쌍
 const B={'1,0':true,'0,2':true,'2,1':true};
 for(let x=0;x<3;x++)for(let y=0;y<3;y++)a.equal(P.beats(x,y),!!B[x+','+y],'beats '+x+' '+y);
 // answer: 9 조합
 [[0,'w',1],[0,'l',2],[0,'d',0],[1,'w',2],[1,'l',0],[1,'d',1],[2,'w',0],[2,'l',1],[2,'d',2]].forEach(([o,c,h])=>a.equal(P.answer(o,c),h,'answer '+o+c));
 for(let o=0;o<3;o++){a.ok(P.beats(P.answer(o,'w'),o));a.ok(P.beats(o,P.answer(o,'l')));a.ok(!P.beats(P.answer(o,'d'),o)&&!P.beats(o,P.answer(o,'d')))}
 // dailySeq
 {let prev=P.dailySeq(-1);
  for(let d=0;d<=800;d++){const s=P.dailySeq(d);a.equal(s.length,20,'len '+d);a.deepEqual(s,P.dailySeq(d),'deterministic '+d);
   const n={w:0,l:0,d:0};s.forEach(r=>{a.deepEqual(Object.keys(r).sort(),['cmd','opp']);a.ok([0,1,2].includes(r.opp),'opp '+d);n[r.cmd]++});
   a.deepEqual(n,{w:8,l:8,d:4},'counts '+d);a.equal(s[0].cmd,'w','first w '+d);
   for(let i=1;i<20;i++)a.ok(!(s[i].opp===s[i-1].opp&&s[i].cmd===s[i-1].cmd),'identical neighbours '+d+' '+i);
   for(let i=2;i<20;i++)a.ok(!(s[i].cmd===s[i-1].cmd&&s[i].cmd===s[i-2].cmd),'3 same cmd '+d+' '+i);
   a.notDeepEqual(s,prev,'same as previous day '+d);prev=s}}
 // cmdPool
 a.deepEqual(P.cmdPool(0),['w']);a.deepEqual(P.cmdPool(3),['w']);a.deepEqual(P.cmdPool(4),['w','l']);a.deepEqual(P.cmdPool(9),['w','l']);a.deepEqual(P.cmdPool(10),['w','l','d']);a.deepEqual(P.cmdPool(50),['w','l','d']);
 // nextRound
 {const r=P.rng(99);let prev=null;const hands=new Set(),cmds={};
  for(let i=0;i<10000;i++){const k=i%15,x=P.nextRound(r,k,prev);a.ok(P.cmdPool(k).includes(x.cmd),'pool '+k+' '+x.cmd);a.ok([0,1,2].includes(x.opp));
   if(prev)a.ok(!(x.opp===prev.opp&&x.cmd===prev.cmd),'same as prev '+i);hands.add(x.opp);cmds[x.cmd]=(cmds[x.cmd]||0)+1;prev=x}
  a.equal(hands.size,3);a.ok(cmds.w>0&&cmds.l>0&&cmds.d>0);
  a.ok(P.nextRound(()=>0,0,null).cmd==='w');const same=P.nextRound(()=>0,0,{opp:0,cmd:'w'});a.ok(!(same.opp===0&&same.cmd==='w'),'stuck rand')}
 // total / fmt
 a.equal(P.PENALTY,2000);a.equal(P.total(14325,0),14325);a.equal(P.total(12325.4,1),14325);a.equal(P.total(9000,3),15000);a.equal(P.total(10000.5,0),10001);
 [[14325,'14.33'],[9000,'9.00'],[14324,'14.32'],[0,'0.00'],[5,'0.01'],[4,'0.00'],[99995,'100.00'],[60004.9,'60.00'],[1234,'1.23']].forEach(([x,y])=>a.equal(P.fmt(x),y,'fmt '+x));
 // rank
 [[0,0],[12000,0],[12001,1],[16000,1],[16001,2],[22000,2],[22001,3],[30000,3],[30001,4],[90000,4]].forEach(([x,k])=>a.equal(P.rank(x),k,'rank '+x));
 // shareText
 a.equal(P.shareText('ko',337,12325,1,'https://juljatools.com/ko/rps-brain/'),'뒤늦은 가위바위보 12/4\n20문제 14.33초 (실수 1번)\nhttps://juljatools.com/ko/rps-brain/');
 a.equal(P.shareText('ko',337,14325,0,'u'),'뒤늦은 가위바위보 12/4\n20문제 14.33초 (실수 없음)\nu');
 a.equal(P.shareText('ko',0,10000,2,'u'),'뒤늦은 가위바위보 1/1\n20문제 14.00초 (실수 2번)\nu');
 a.equal(P.shareText('en',0,9000,0,'u'),'Reverse rock paper scissors 1/1\n20 rounds 9.00 s (no mistakes)\nu');
 a.equal(P.shareText('en',58,9000,2,'u'),'Reverse rock paper scissors 2/28\n20 rounds 13.00 s (2 mistakes)\nu');
 a.equal(P.shareText('en',58,9000,1,'u').split('\n')[1],'20 rounds 11.00 s (1 mistake)');
 a.equal(P.shareText('ja',58,15555,0,'u'),'後出しジャンケン 2/28\n20問 15.56秒 (ミスなし)\nu');
 a.equal(P.shareText('ja',337,15555,2,'u'),'後出しジャンケン 12/4\n20問 19.56秒 (ミス2回)\nu');
 a.equal(P.shareText('en',1,5000,0,'').split('\n').length,2);
 a.equal(P.shareTimed('ko',27,'https://juljatools.com/ko/rps-brain/'),'뒤늦은 가위바위보 30초: 27개 https://juljatools.com/ko/rps-brain/');
 a.equal(P.shareTimed('en',3,'u'),'Reverse rock paper scissors 30 seconds: 3 correct u');a.equal(P.shareTimed('ja',12,'u'),'後出しジャンケン 30秒: 12問正解 u');
 // updateStats
 let st=P.updateStats(null,10,14325);a.deepEqual(st,{last:10,streak:1,best:1,bestMs:14325,days:{10:14325}});
 st=P.updateStats(st,11,18000);a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.bestMs,14325,'bestMs keeps the smallest');a.equal(st.days[11],18000);
 a.deepEqual(P.updateStats(st,11,5000),st,'same day replay changes nothing');a.equal(P.updateStats(st,11,5000).days[11],18000);
 st=P.updateStats(st,14,12000);a.equal(st.streak,1,'gap resets');a.equal(st.best,2);a.equal(st.bestMs,12000,'new smallest');a.equal(st.days[10],14325);
 st=P.updateStats(st,15,30000);a.equal(st.streak,2);a.equal(st.bestMs,12000);
 const bf=JSON.stringify(st);P.updateStats(st,16,1000);a.equal(JSON.stringify(st),bf,'input not mutated');
 let s3=null;for(let d=0;d<100;d++)s3=P.updateStats(s3,d,20000-d);a.equal(s3.streak,100);a.equal(s3.best,100);a.equal(s3.bestMs,19901);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 // content
 const RC=require('./content/rps-brain.json');for(const l of ['ko','en','ja']){const c=RC[l];a.equal(c.js.ranks.length,5);a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>5,l+' '+k);
  a.equal(c.js.hands.length,3);a.equal(c.js.hl.length,3);a.deepEqual(Object.keys(c.js.cmds).sort(),['d','l','w']);a.deepEqual(c.ui.hn,c.js.hands)}
 a.deepEqual(RC.ko.js.hands,['가위','바위','보']);a.deepEqual(RC.ja.js.hands,['チョキ','グー','パー']);a.deepEqual(RC.en.js.hands,['Scissors','Rock','Paper']);
 a.deepEqual(RC.ko.js.cmds,{w:'이기세요',l:'지세요',d:'비기세요'});a.deepEqual(RC.ja.js.cmds,{w:'勝ってください',l:'負けてください',d:'あいこにしてください'});a.deepEqual(RC.en.js.cmds,{w:'Win',l:'Lose',d:'Draw'});
}
// color-word: 색깔 글자 게임 / 色と文字のゲーム / color word game (Stroop)
{const W=require('./src/assets/color-word.js');
 a.equal(W.dayNumber(new Date(2026,0,1)),0);a.equal(W.dayNumber(new Date(2026,11,4,8)),337);
 const r1=W.rng(5),r2=W.rng(5);for(let i=0;i<20;i++)a.equal(r1(),r2());
 a.deepEqual(W.INK,['#e03131','#1971c2','#2f9e44','#9c36b5']);
 // contrast: WCAG relative luminance, against the fixed stage card
 {const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4));return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]};
  const cr=(x,y)=>{const p=lum(x),q=lum(y);return (Math.max(p,q)+0.05)/(Math.min(p,q)+0.05)};
  a.ok(Math.abs(cr('#000000','#ffffff')-21)<1e-9);
  W.INK.forEach(h=>a.ok(cr(h,'#f6f7f9')>=3,'contrast '+h+' '+cr(h,'#f6f7f9').toFixed(2)))}
 // answer
 for(let w=0;w<4;w++)for(let k=0;k<4;k++){a.equal(W.answer({word:w,ink:k,rule:'i'}),k);a.equal(W.answer({word:w,ink:k,rule:'m'}),w)}
 // dailySeq
 {let prev=W.dailySeq(-1);
  for(let d=0;d<=800;d++){const s=W.dailySeq(d);a.equal(s.length,20,'len '+d);a.deepEqual(s,W.dailySeq(d),'deterministic '+d);
   const cnt=[0,0,0,0];let inc=0;
   s.forEach((r,i)=>{a.deepEqual(Object.keys(r).sort(),['ink','rule','word']);a.ok([0,1,2,3].includes(r.word)&&[0,1,2,3].includes(r.ink),'colour '+d);
    a.ok(r.rule==='i'||r.rule==='m');if(i<10)a.equal(r.rule,'i','first 10 ink '+d+' '+i);
    if(r.rule==='m')a.notEqual(r.word,r.ink,'m incongruent '+d+' '+i);if(r.word!==r.ink)inc++;cnt[W.answer(r)]++});
   const tail=s.slice(10).map(r=>r.rule);a.equal(tail.filter(x=>x==='i').length,5,'5 i '+d);a.equal(tail.filter(x=>x==='m').length,5,'5 m '+d);
   for(let i=2;i<10;i++)a.ok(!(tail[i]===tail[i-1]&&tail[i]===tail[i-2]),'3 same rule '+d+' '+i);
   a.ok(inc>=16,'incongruent '+d);a.ok(20-inc>=2,'congruent '+d);
   for(let i=1;i<20;i++)a.ok(!(s[i].word===s[i-1].word&&s[i].ink===s[i-1].ink&&s[i].rule===s[i-1].rule),'identical neighbours '+d+' '+i);
   for(let i=2;i<20;i++){const x=W.answer(s[i]);a.ok(!(x===W.answer(s[i-1])&&x===W.answer(s[i-2])),'3 same answer '+d+' '+i)}
   cnt.forEach((n,c)=>a.ok(n>=3,'answer count '+d+' '+c));
   a.notDeepEqual(s,prev,'same as previous day '+d);prev=s}}
 // rulePool
 a.deepEqual(W.rulePool(0),['i']);a.deepEqual(W.rulePool(7),['i']);a.deepEqual(W.rulePool(8),['i','m']);a.deepEqual(W.rulePool(50),['i','m']);
 // nextRound
 {const r=W.rng(99);let prev=null;const words=new Set(),inks=new Set();let ni=0,ninc=0,nm=0,nlate=0;
  for(let i=0;i<20000;i++){const k=i%16,x=W.nextRound(r,k,prev);a.ok(W.rulePool(k).includes(x.rule),'pool '+k+' '+x.rule);
   a.ok([0,1,2,3].includes(x.word)&&[0,1,2,3].includes(x.ink));
   if(x.rule==='m'){a.notEqual(x.word,x.ink,'m incongruent '+i);nm++}else{ni++;if(x.word!==x.ink)ninc++}
   if(k>=8)nlate++;
   if(prev)a.ok(!(x.word===prev.word&&x.ink===prev.ink&&x.rule===prev.rule),'same as prev '+i);words.add(x.word);inks.add(x.ink);prev=x}
  a.equal(words.size,4);a.equal(inks.size,4);const sh=ninc/ni;a.ok(sh>=0.75&&sh<=0.85,'incongruent share '+sh);
  const pm=nm/nlate;a.ok(pm>0.35&&pm<0.45,'m share '+pm);
  a.equal(W.nextRound(()=>0,0,null).rule,'i');
  const p0=W.nextRound(()=>0,0,null),q=W.nextRound(()=>0,0,p0);a.ok(!(q.word===p0.word&&q.ink===p0.ink&&q.rule===p0.rule),'stuck rand');
  const pm0=W.nextRound(()=>0,8,null);a.equal(pm0.rule,'m');a.notEqual(pm0.word,pm0.ink);const qm=W.nextRound(()=>0,8,pm0);a.ok(!(qm.word===pm0.word&&qm.ink===pm0.ink),'stuck rand m');a.notEqual(qm.word,qm.ink);
  const q9=W.nextRound(()=>0.9999999,20,null);a.ok([0,1,2,3].includes(q9.word)&&[0,1,2,3].includes(q9.ink))}
 // total / fmt
 a.equal(W.PENALTY,2000);a.equal(W.total(14325,0),14325);a.equal(W.total(12325.4,1),14325);a.equal(W.total(9000,3),15000);a.equal(W.total(10000.5,0),10001);
 [[14325,'14.33'],[9000,'9.00'],[14324,'14.32'],[0,'0.00'],[5,'0.01'],[4,'0.00'],[99995,'100.00'],[60004.9,'60.00'],[1234,'1.23']].forEach(([x,y])=>a.equal(W.fmt(x),y,'fmt '+x));
 // rank
 [[0,0],[11000,0],[11001,1],[15000,1],[15001,2],[20000,2],[20001,3],[28000,3],[28001,4],[90000,4]].forEach(([x,k])=>a.equal(W.rank(x),k,'rank '+x));
 // shareText / shareTimed
 a.equal(W.shareText('ko',337,12325,1,'https://juljatools.com/ko/color-word/'),'색깔 글자 게임 12/4\n20문제 14.33초 (실수 1번)\nhttps://juljatools.com/ko/color-word/');
 a.equal(W.shareText('ko',337,14325,0,'u'),'색깔 글자 게임 12/4\n20문제 14.33초 (실수 없음)\nu');
 a.equal(W.shareText('ko',0,10000,2,'u'),'색깔 글자 게임 1/1\n20문제 14.00초 (실수 2번)\nu');
 a.equal(W.shareText('en',0,9000,0,'u'),'Color word game 1/1\n20 rounds 9.00 s (no mistakes)\nu');
 a.equal(W.shareText('en',58,9000,2,'u'),'Color word game 2/28\n20 rounds 13.00 s (2 mistakes)\nu');
 a.equal(W.shareText('en',58,9000,1,'u').split('\n')[1],'20 rounds 11.00 s (1 mistake)');
 a.equal(W.shareText('ja',58,15555,0,'u'),'色と文字のゲーム 2/28\n20問 15.56秒 (ミスなし)\nu');
 a.equal(W.shareText('ja',337,15555,2,'u'),'色と文字のゲーム 12/4\n20問 19.56秒 (ミス2回)\nu');
 a.equal(W.shareText('en',1,5000,0,'').split('\n').length,2);
 a.equal(W.shareTimed('ko',27,'https://juljatools.com/ko/color-word/'),'색깔 글자 게임 30초: 27개 https://juljatools.com/ko/color-word/');
 a.equal(W.shareTimed('en',3,'u'),'Color word game 30 seconds: 3 correct u');a.equal(W.shareTimed('ja',12,'u'),'色と文字のゲーム 30秒: 12問正解 u');
 // updateStats
 let st=W.updateStats(null,10,14325);a.deepEqual(st,{last:10,streak:1,best:1,bestMs:14325,days:{10:14325}});
 st=W.updateStats(st,11,18000);a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.bestMs,14325);a.equal(st.days[11],18000);
 a.deepEqual(W.updateStats(st,11,5000),st,'same day replay changes nothing');
 st=W.updateStats(st,14,12000);a.equal(st.streak,1,'gap resets');a.equal(st.best,2);a.equal(st.bestMs,12000);a.equal(st.days[10],14325);
 st=W.updateStats(st,15,30000);a.equal(st.streak,2);a.equal(st.bestMs,12000);
 const bf=JSON.stringify(st);W.updateStats(st,16,1000);a.equal(JSON.stringify(st),bf,'input not mutated');
 let s3=null;for(let d=0;d<100;d++)s3=W.updateStats(s3,d,20000-d);a.equal(s3.streak,100);a.equal(s3.best,100);a.equal(s3.bestMs,19901);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 // content
 const CC=require('./content/color-word.json');for(const l of ['ko','en','ja']){const c=CC[l];a.equal(c.js.ranks.length,5);a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>5,l+' '+k);
  a.equal(c.js.names.length,4);a.equal(c.js.cl.length,4);a.deepEqual(Object.keys(c.js.rules).sort(),['i','m']);a.deepEqual(c.ui.cn,c.js.names)}
 a.deepEqual(CC.ko.js.names,['빨강','파랑','초록','보라']);a.deepEqual(CC.ja.js.names,['あか','あお','みどり','むらさき']);a.deepEqual(CC.en.js.names,['Red','Blue','Green','Purple']);
 a.deepEqual(CC.ko.js.rules,{i:'글자 색',m:'글자 뜻'});a.deepEqual(CC.ja.js.rules,{i:'文字の色',m:'文字の意味'});a.deepEqual(CC.en.js.rules,{i:'Ink color',m:'Word meaning'});
}
// proverb-quiz: 속담 퀴즈 / ことわざクイズ / proverb quiz
{const P=require('./src/assets/proverb-quiz.js');const JN={ko:' ',en:' ',ja:''};
 for(const l of ['ko','en','ja']){const I=P.ITEMS[l],sa=new Set(),sb=new Set();
  a.equal(I.length,80,l+' count');
  I.forEach((o,i)=>{a.deepEqual(Object.keys(o).sort(),['a','b','why'],l+' keys '+i);
   for(const k of ['a','b','why'])a.ok(typeof o[k]==='string'&&o[k].trim()!==''&&o[k]===o[k].trim(),l+' '+k+' '+i);
   a.ok(!sa.has(o.a),l+' dup a '+o.a);sa.add(o.a);a.ok(!sb.has(o.b),l+' dup b '+o.b);sb.add(o.b);
   if(l==='ja'){a.ok(Array.from(o.b).length>=3,'ja b len '+o.b);a.ok(!/\s/.test(o.a+o.b),'ja space '+o.a)}
   else a.ok(o.b.split(/\s+/).length>=2,l+' b words '+o.b);
   if(l==='en')a.ok(o.why.length<=110,'en why '+o.why);else a.ok(Array.from(o.why).length<=60,l+' why '+o.why);
   a.ok(!/—/.test(o.a+o.b+o.why),l+' em dash '+i);
   a.equal(P.full(l,i),o.a+JN[l]+o.b)})}
 a.equal(P.full('ko',0),'가는 말이 고와야 오는 말이 곱다');a.equal(P.full('ja',0),'猿も木から落ちる');a.equal(P.full('en',0),'Actions speak louder than words');
 // rng / dayNumber
 const r1=P.rng(7),r2=P.rng(7);for(let i=0;i<50;i++){const x=r1();a.equal(x,r2());a.ok(x>=0&&x<1)}
 a.equal(P.dayNumber(new Date(2026,0,1)),0);a.equal(P.dayNumber(new Date(2026,0,1,23,59)),0);a.equal(P.dayNumber(new Date(2026,11,4,8)),337);a.equal(P.dayNumber(new Date(2025,11,31)),-1);
 // dailySet
 for(const l of ['ko','en','ja']){let prev=P.dailySet(l,-1);
  for(let d=0;d<=800;d++){const s=P.dailySet(l,d);a.deepEqual(s,P.dailySet(l,d),l+' deterministic '+d);a.equal(s.length,10);a.equal(new Set(s).size,10,l+' distinct '+d);
   for(const i of s)a.ok(Number.isInteger(i)&&i>=0&&i<80);
   a.ok(!s.some(i=>prev.includes(i)),l+' overlap day '+d);prev=s}
  a.notDeepEqual(P.dailySet(l,10),P.dailySet(l,18));
  const used=new Set();for(let d=0;d<8;d++)P.dailySet(l,d).forEach(i=>used.add(i));a.equal(used.size,80,l+' coverage')}
 // options
 for(const l of ['ko','en','ja']){const I=P.ITEMS[l];
  for(let i=0;i<I.length;i++){const seen=new Set();
   for(let s=0;s<200;s++){const o=P.options(l,i,s);a.equal(o.length,4);a.equal(new Set(o).size,4,l+' distinct opts');
    a.equal(o.filter(x=>x===i).length,1,l+' contains i');for(const x of o)a.ok(Number.isInteger(x)&&x>=0&&x<I.length);
    a.deepEqual(o,P.options(l,i,s),l+' opts deterministic');a.equal(new Set(o.map(x=>I[x].b)).size,4,l+' b distinct');
    seen.add(o.filter(x=>x!==i).sort((x,y)=>x-y).join(','))}
   a.ok(seen.size>=150,l+' distractors vary '+i+' '+seen.size)}
  for(const i of [0,13,27,51,79]){const c=[0,0,0,0];for(let s=0;s<1000;s++)c[P.options(l,i,s).indexOf(i)]++;
   for(const n of c)a.ok(n>=200&&n<=300,l+' position balance '+i+' '+c)}}
 // mark / shareText
 a.equal(P.mark(true),'a');a.equal(P.mark(false),'x');
 a.equal(P.shareText('ko',337,['a','a','x','a','a','a','a','x','a','a'],'https://juljatools.com/ko/proverb-quiz/'),'속담 퀴즈 12/4  8/10\n🟩🟩⬜🟩🟩🟩🟩⬜🟩🟩\nhttps://juljatools.com/ko/proverb-quiz/');
 a.equal(P.shareText('en',0,'xxxxxxxxxx','u'),'Proverb quiz 1/1  0/10\n⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜\nu');
 a.equal(P.shareText('ja',58,'aaaaaaaaaa','https://juljatools.com/ja/proverb-quiz/'),'ことわざクイズ 2/28  10/10\n🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩\nhttps://juljatools.com/ja/proverb-quiz/');
 // updateStats
 let st=P.updateStats(null,10,'aaxaaaaaaa'.split(''));a.deepEqual(st,{last:10,streak:1,best:1,days:{10:'aaxaaaaaaa'}});
 st=P.updateStats(st,11,'aaaaaaaaaa');a.equal(st.streak,2);a.equal(st.best,2);
 a.deepEqual(P.updateStats(st,11,'xxxxxxxxxx'),st,'same day replay changes nothing');
 st=P.updateStats(st,14,'axaxaxaxax');a.equal(st.streak,1);a.equal(st.best,2);a.equal(st.days[14],'axaxaxaxax');a.equal(st.days[11],'aaaaaaaaaa');
 let s3=null;for(let d=0;d<100;d++)s3=P.updateStats(s3,d,'aaaaaaaaaa');a.equal(s3.streak,100);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 const bf=JSON.stringify(st);P.updateStats(st,15,'aaaaaaaaaa');a.equal(JSON.stringify(st),bf,'input not mutated');
 a.deepEqual(P.updateStats({last:'x',streak:'y'},5,'a'),{last:5,streak:1,best:1,days:{5:'a'}},'bad stored values');
 // rank
 [[0,0],[4,0],[5,1],[7,1],[8,2],[9,2],[10,3]].forEach(([n,k])=>a.equal(P.rank('ko',n),k,'rank '+n));
 // survivalOrder
 for(const l of ['ko','en','ja']){const o=P.survivalOrder(l,12345);a.equal(o.length,80);a.deepEqual([...o].sort((x,y)=>x-y),[...Array(80).keys()]);
  a.deepEqual(o,P.survivalOrder(l,12345));a.notDeepEqual(o,P.survivalOrder(l,54321))}
 // content
 const PC=require('./content/proverb-quiz.json');for(const l of ['ko','en','ja']){const c=PC[l];a.equal(c.js.ranks.length,4);a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>3,l+' '+k)}
}
// 추가 연습 세트 (word-quiz / which-right / proverb-quiz 의 extraSet)
{const G=[['wq',require('./src/assets/word-quiz.js'),5,M=>M.WORDS,(M,l,i)=>M.WORDS[l][i].c],
  ['wr',require('./src/assets/which-right.js'),10,M=>M.ITEMS,(M,l,i)=>M.group(l,i)],
  ['pq',require('./src/assets/proverb-quiz.js'),10,M=>M.ITEMS,null]];
 for(const [g,M,N,IT,key] of G)for(const l of ['ko','en','ja']){const tot=IT(M)[l].length;
  for(const d of [0,1,57,337,338,800]){const ex=M.dailySet(l,d);
   for(let sd=1;sd<=25;sd++){const e=M.extraSet(l,ex,null,M.rng(sd*7919+d));
    a.equal(e.length,N,g+' size');a.equal(new Set(e).size,N,g+' no repeats');
    for(const i of e){a.ok(Number.isInteger(i)&&i>=0&&i<tot,g+' index');a.ok(!ex.includes(i),g+' not in today '+d)}
    a.deepEqual(M.extraSet(l,ex,null,M.rng(sd*7919+d)),e,g+' deterministic');
    if(key)a.equal(new Set(e.map(i=>key(M,l,i))).size,N,g+' '+l+' distinct key');
    // 바로 앞 추가 연습과 겹치지 않는다
    const e2=M.extraSet(l,ex,e,M.rng(sd));a.equal(e2.length,N);a.ok(!e2.some(i=>e.includes(i)),g+' avoids prev');a.ok(!e2.some(i=>ex.includes(i)));}
   // 피할 것이 너무 많으면 앞 세트에서도 채운다 (오늘의 문제는 끝까지 빼고)
   const all=[...Array(tot).keys()].filter(i=>!ex.includes(i)),prev=all.slice(0,all.length-3);
   const e3=M.extraSet(l,ex,prev,M.rng(d+5));a.equal(e3.length,N,g+' fill from prev');a.equal(new Set(e3).size,N);a.ok(!e3.some(i=>ex.includes(i)));
   for(const i of all.slice(all.length-3))a.ok(e3.includes(i),g+' fresh first');
   // Math.random 으로도
   const e4=M.extraSet(l,ex);a.equal(e4.length,N);a.equal(new Set(e4).size,N);a.ok(!e4.some(i=>ex.includes(i)))}
  // 섞임: 시드가 다르면 대개 다른 세트
  const seen=new Set();for(let sd=0;sd<30;sd++)seen.add(M.extraSet(l,M.dailySet(l,3),null,M.rng(sd)).join());a.ok(seen.size>=28,g+' varies')}
}
// eyeball: 눈대중 테스트 / 目分量テスト / eyeball test
{const E=require('./src/assets/eyeball.js');
 a.equal(E.dayNumber(new Date(2026,0,1)),0);a.equal(E.dayNumber(new Date(2026,11,4,8)),337);
 const r1=E.rng(7),r2=E.rng(7);for(let i=0;i<20;i++)a.equal(r1(),r2());
 a.deepEqual(E.TYPES,['bar','pie','angle','ratio','dots']);
 a.deepEqual(E.RANGE,{bar:[0,100],pie:[0,100],angle:[0,180],ratio:[0,200],dots:[0,99]});
 a.deepEqual(E.TRUTH,{bar:[3,97],pie:[3,97],angle:[5,175],ratio:[20,180],dots:[8,60]});
 const inside=(x,y,m)=>x>=m-1e-9&&x<=300-m+1e-9&&y>=m-1e-9&&y<=200-m+1e-9;
 // makeRound: 종류마다 2,000번
 for(const type of E.TYPES){const seen=new Set();
  for(let k=0;k<2000;k++){const seed=k*7919+type.length,r=E.makeRound(type,E.rng(seed)),g=r.g;
   a.equal(r.type,type);a.ok(Number.isInteger(r.v)&&r.v>=E.TRUTH[type][0]&&r.v<=E.TRUTH[type][1],type+' truth '+r.v);seen.add(r.v);
   a.deepEqual(E.makeRound(type,E.rng(seed)),r,type+' deterministic');
   if(type==='bar'){a.ok(g.w>=180&&g.w<=260);a.ok(g.h>0);a.ok(inside(g.x,g.y,0)&&inside(g.x+g.w,g.y+g.h,0),'bar inside')}
   else if(type==='pie'){a.ok(g.r>=60&&g.r<=85);a.ok(inside(g.cx-g.r,g.cy-g.r,0)&&inside(g.cx+g.r,g.cy+g.r,0),'pie inside')}
   else if(type==='angle'){a.ok(g.len>=70&&g.len<=90&&Number.isInteger(g.rot)&&g.rot>=0&&g.rot<=359);a.ok(inside(g.cx,g.cy,6),'vertex inside');
    for(const d of [g.rot,g.rot+r.v]){const x=g.cx+g.len*Math.cos(d*Math.PI/180),y=g.cy+g.len*Math.sin(d*Math.PI/180);a.ok(inside(x,y,6),'ray end inside '+x+','+y)}}
   else if(type==='ratio'){a.ok(g.bl===g.al*r.v/100,'bl exact');a.ok(g.al*1.8<=188);
    a.ok(inside(g.ax,g.ay,6)&&inside(g.ax+g.al,g.ay,6),'A inside');a.ok(inside(g.bx,g.by,6)&&inside(g.bx,g.by+g.bl,6),'B inside');
    // 선분 사이 거리: A 는 가로, B 는 세로
    const dx=g.bx<g.ax?g.ax-g.bx:g.bx>g.ax+g.al?g.bx-(g.ax+g.al):0,dy=g.ay<g.by?g.by-g.ay:g.ay>g.by+g.bl?g.ay-(g.by+g.bl):0;
    a.ok(Math.hypot(dx,dy)>=20,'gap '+dx+','+dy)}
   else{a.equal(g.r,5);a.equal(g.pts.length,r.v,'dot count');
    for(let i=0;i<g.pts.length;i++){a.ok(inside(g.pts[i][0],g.pts[i][1],10),'dot inside');
     for(let j=0;j<i;j++)a.ok(Math.hypot(g.pts[i][0]-g.pts[j][0],g.pts[i][1]-g.pts[j][1])>=13,'dots apart')}}}
  a.ok(seen.has(E.TRUTH[type][0])&&seen.has(E.TRUTH[type][1]),type+' covers both ends')}
 // 점 60개를 아주 나쁜 난수로도 놓을 수 있다 (격자로 대체)
 {const g=E.makeRound('dots',(()=>{let n=0;return ()=>n++<1?0.99999:0.5})()).g;a.equal(g.pts.length,60);
  for(let i=0;i<60;i++)for(let j=0;j<i;j++)a.ok(Math.hypot(g.pts[i][0]-g.pts[j][0],g.pts[i][1]-g.pts[j][1])>=13,'fallback apart')}
 // dailyRounds
 {const key=rs=>rs.map(r=>r.type+r.v).sort().join();let prev=key(E.dailyRounds(-1));
  for(let d=0;d<=800;d++){const rs=E.dailyRounds(d);a.equal(rs.length,5);a.deepEqual([...rs.map(r=>r.type)].sort(),[...E.TYPES].sort(),'one of each '+d);
   if(d%40===0)a.deepEqual(E.dailyRounds(d),rs,'deterministic '+d);const k=key(rs);a.notEqual(k,prev,'differs from previous day '+d);prev=k}
  const firsts=new Set();for(let d=0;d<60;d++)firsts.add(E.dailyRounds(d)[0].type);a.equal(firsts.size,5,'order is shuffled')}
 // clampGuess
 [['bar','',null],['bar','  ',null],['bar',NaN,null],['bar',null,null],['bar',undefined,null],['bar','abc',null],['bar',Infinity,null],
  ['bar','42',42],['bar',42,42],['bar',' 42 ',42],['bar','４２',42],['bar',150,100],['bar',-5,0],['bar',41.6,42],['bar','41.4',41],
  ['pie',101,100],['angle',200,180],['angle','90',90],['ratio',250,200],['ratio',0,0],['dots',120,99],['dots','-1',0],['dots','12',12]].forEach(([t,x,y])=>a.equal(E.clampGuess(t,x),y,'clamp '+t+' '+x));
 // points
 a.equal(E.points('bar',37,42),75);a.equal(E.points('bar',42,37),75);a.equal(E.points('pie',50,50),100);a.equal(E.points('pie',3,100),0);
 a.equal(E.points('angle',90,60),0);a.equal(E.points('angle',90,87),90);a.equal(E.points('angle',90,91),97);a.equal(E.points('angle',90,89),97);a.equal(E.points('angle',90,61),3);
 a.equal(E.points('ratio',120,110),60);a.equal(E.points('ratio',120,95),0);a.equal(E.points('ratio',100,100),100);
 a.equal(E.points('dots',40,44),75);a.equal(E.points('dots',10,30),0);a.equal(E.points('dots',8,9),69);a.equal(E.points('dots',60,60),100);
 for(const t of E.TYPES)for(let v=E.TRUTH[t][0];v<=E.TRUTH[t][1];v+=7)for(let g=E.RANGE[t][0];g<=E.RANGE[t][1];g+=3){const p=E.points(t,v,g);a.ok(Number.isInteger(p)&&p>=0&&p<=100)}
 // grade / rank
 [[100,0],[90,0],[89,1],[70,1],[69,2],[40,2],[39,3],[0,3]].forEach(([p,g])=>a.equal(E.grade(p),g,'grade '+p));
 a.deepEqual(E.EMO,['🎯','🟩','🟨','⬜']);
 [[500,0],[450,0],[449,1],[380,1],[379,2],[300,2],[299,3],[200,3],[199,4],[0,4]].forEach(([t,k])=>a.equal(E.rank(t),k,'rank '+t));
 // shareText
 a.equal(E.shareText('ko',338,[95,75,50,80,10],'https://juljatools.com/ko/eyeball/'),'눈대중 테스트 12/5  310/500\n🎯🟩🟨🟩⬜\nhttps://juljatools.com/ko/eyeball/');
 a.equal(E.shareText('en',0,[100,100,100,100,100],'u'),'Eyeball test 1/1  500/500\n🎯🎯🎯🎯🎯\nu');
 a.equal(E.shareText('ja',58,[0,39,40,69,70],'https://juljatools.com/ja/eyeball/'),'目分量テスト 2/28  218/500\n⬜⬜🟨🟨🟩\nhttps://juljatools.com/ja/eyeball/');
 a.equal(E.shareText('en',1,[50],'').split('\n').length,2);
 // updateStats
 let st=E.updateStats(null,10,[90,80,70,60,50]);a.deepEqual(st,{last:10,streak:1,best:1,bestTotal:350,days:{10:[90,80,70,60,50]}});
 st=E.updateStats(st,11,[10,10,10,10,10]);a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.bestTotal,350,'bestTotal keeps the highest');
 a.deepEqual(E.updateStats(st,11,[100,100,100,100,100]),st,'same day replay changes nothing');
 st=E.updateStats(st,14,[100,100,100,100,90]);a.equal(st.streak,1,'gap resets');a.equal(st.best,2);a.equal(st.bestTotal,490,'new best total');a.deepEqual(st.days[11],[10,10,10,10,10]);
 st=E.updateStats(st,15,[0,0,0,0,0]);a.equal(st.streak,2);a.equal(st.bestTotal,490);
 const bf=JSON.stringify(st);E.updateStats(st,16,[1,1,1,1,1]);a.equal(JSON.stringify(st),bf,'input not mutated');
 const pin=[10,20];const s5=E.updateStats({},3,pin);pin.push(99);a.deepEqual(s5.days[3],[10,20],'list copied');
 a.deepEqual(E.updateStats({last:'x',streak:'y',bestTotal:'z'},5,[0]),{last:5,streak:1,best:1,bestTotal:0,days:{5:[0]}},'bad stored values');
 let s3=null;for(let d=0;d<100;d++)s3=E.updateStats(s3,d,[1,1,1,1,1]);a.equal(s3.streak,100);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 // content
 const EC=require('./content/eyeball.json');for(const l of ['ko','en','ja']){const c=EC[l];a.equal(c.js.ranks.length,5);a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>5,l+' '+k);
  for(const t of E.TYPES){a.ok(c.js.q[t]&&c.js.types[t]&&c.ui['t_'+t],l+' '+t)}}
}
// idiom-tiles: 사자성어 맞추기 / 四字熟語パズル / idiom builder
{const Q=require('./src/assets/idiom-tiles.js');const LS=['ko','en','ja'];
 const STOP=new Set('a an the of to in on at by for with from up down over under out off into as is are was be it its your my his her their our you i we they he she them us that this and or but not no so than then when what who how all every one someone something there'.split(' '));
 // 문항 규칙
 for(const l of LS){const I=Q.ITEMS[l],seen=new Set();a.equal(I.length,80,l+' count');
  for(const o of I){a.ok(!seen.has(o.w),l+' dup '+o.w);seen.add(o.w);a.ok(typeof o.m==='string'&&o.m.trim().length>0,l+' m '+o.w);a.ok(!o.m.includes(o.w),l+' m has answer '+o.w);
   if(l==='ko'){a.ok(/^[가-힣]{4}$/.test(o.w),'ko w '+o.w);a.ok(/^[㐀-䶿一-鿿豈-﫿]{4}$/.test(o.h),'ko h '+o.h);a.ok(o.m.length<=45,'ko m len '+o.w);
    for(let k=0;k<3;k++)a.ok(!o.m.includes(o.w.slice(k,k+2)),'ko m leaks '+o.w)}
   if(l==='ja'){a.ok(/^[㐀-䶿一-鿿]{4}$/.test(o.w),'ja w '+o.w);a.ok(/^[ぁ-ゖ]{4,}$/.test(o.y),'ja y '+o.y);a.ok(o.m.length<=45,'ja m len '+o.w);
    a.ok(!o.m.includes(o.w.slice(0,2))&&!o.m.includes(o.w.slice(2)),'ja m leaks '+o.w)}
   if(l==='en'){a.ok(/^[a-z]+( [a-z]+){2,4}$/.test(o.w),'en w '+o.w);a.ok(o.m.length<=90,'en m len '+o.w);
    const mw=new Set(o.m.toLowerCase().match(/[a-z]+/g));for(const x of o.w.split(' '))if(!STOP.has(x))a.ok(!mw.has(x),'en m uses '+x+' ('+o.w+')');
    a.ok(o.w.split(' ').filter(x=>!STOP.has(x)).length>=2||o.w.split(' ').length===3,'en content words '+o.w)}}}
 // parts
 const idx=(l,w)=>Q.ITEMS[l].findIndex(o=>o.w===w);
 a.deepEqual(Q.parts('ko',idx('ko','고진감래')),['고','진','감','래']);a.deepEqual(Q.parts('ko',idx('ko','다다익선')),['다','다','익','선']);
 a.deepEqual(Q.parts('ja',idx('ja','一石二鳥')),['一','石','二','鳥']);a.deepEqual(Q.parts('en',idx('en','break the ice')),['break','the','ice']);
 a.deepEqual(Q.parts('en',idx('en','no pain no gain')),['no','pain','no','gain']);
 for(const l of LS)Q.ITEMS[l].forEach((o,i)=>{const p=Q.parts(l,i);a.equal(p.join(l==='en'?' ':''),o.w);if(l!=='en')a.equal(p.length,4)});
 // tiles
 const cnt=arr=>{const m=new Map();for(const x of arr)m.set(x,(m.get(x)||0)+1);return m};
 for(const l of LS)Q.ITEMS[l].forEach((o,i)=>{const p=Q.parts(l,i),pc=cnt(p),orders=new Set();
  for(let s=0;s<50;s++){const t=Q.tiles(l,i,s);a.equal(t.length,8);a.deepEqual(t,Q.tiles(l,i,s),'deterministic');orders.add(t.join('|'));
   const tc=cnt(t);for(const [u,n] of pc)a.equal(tc.get(u),n,l+' '+o.w+' unit '+u);
   const dec=[];const left=new Map(pc);for(const x of t){if(left.get(x)>0)left.set(x,left.get(x)-1);else dec.push(x)}
   a.equal(dec.length,8-p.length);for(const d of dec)a.ok(!pc.has(d),'decoy equals answer unit');a.equal(new Set(dec).size,dec.length,'decoys distinct');
   for(const d of dec)a.ok(Q.ITEMS[l].some((q,j)=>j!==i&&Q.parts(l,j).includes(d)),'decoy from another item');
   a.ok(!p.every((u,k)=>t[k]===u),'answer not in order at front '+o.w+' seed '+s)}
  a.ok(orders.size>1,'order varies '+o.w)});
 // check
 const g=idx('ko','고진감래');a.deepEqual(Q.check('ko',g,['고','진','감','래']),[true,true,true,true]);a.deepEqual(Q.check('ko',g,['고','감','진','래']),[true,false,false,true]);
 a.deepEqual(Q.check('ko',g,['고',null,'감','래']),[true,false,true,true]);
 const e=idx('en','piece of cake');a.deepEqual(Q.check('en',e,['piece','of','cake']),[true,true,true]);a.deepEqual(Q.check('en',e,['piece','of','pie']),[true,true,false]);
 const dd=idx('ko','다다익선'),t=Q.tiles('ko',dd,3),d1=t.indexOf('다'),d2=t.lastIndexOf('다');a.ok(d1!==d2);
 a.deepEqual(Q.check('ko',dd,[t[d2],t[d1],'익','선']),[true,true,true,true],'duplicate units interchangeable');
 a.deepEqual(Q.check('en',idx('en','no pain no gain'),['no','pain','no','gain']),[true,true,true,true]);a.deepEqual(Q.check('en',idx('en','no pain no gain'),['pain','no','no','gain']),[false,false,true,true]);
 // dailySet
 for(const l of LS){let prev=Q.dailySet(l,-1);
  for(let d=0;d<=800;d++){const s=Q.dailySet(l,d);a.deepEqual(s,Q.dailySet(l,d));a.equal(s.length,5);a.equal(new Set(s).size,5);
   for(const i of s)a.ok(Number.isInteger(i)&&i>=0&&i<80);a.ok(!s.some(i=>prev.includes(i)),l+' overlap day '+d);prev=s}
  a.notDeepEqual(Q.dailySet(l,10),Q.dailySet(l,12))}
 // mark
 a.equal(Q.mark(1,false,true),'a');a.equal(Q.mark(1,true,true),'b');a.equal(Q.mark(2,false,true),'b');a.equal(Q.mark(3,false,false),'x');a.equal(Q.mark(1,false,false),'x');
 // shareText
 a.equal(Q.shareText('ko',338,['a','a','b','a','x'],'https://juljatools.com/ko/idiom-tiles/'),'사자성어 맞추기 12/5  4/5\n🟩🟩🟨🟩⬜\nhttps://juljatools.com/ko/idiom-tiles/');
 a.equal(Q.shareText('en',0,'xxxxx','u'),'Idiom builder 1/1  0/5\n⬜⬜⬜⬜⬜\nu');
 a.equal(Q.shareText('ja',58,'aaaab','https://juljatools.com/ja/idiom-tiles/'),'四字熟語パズル 2/28  5/5\n🟩🟩🟩🟩🟨\nhttps://juljatools.com/ja/idiom-tiles/');
 // updateStats
 let st=Q.updateStats(null,10,['a','b','x','a','a']);a.deepEqual(st,{last:10,streak:1,best:1,days:{10:'abxaa'}});
 st=Q.updateStats(st,11,'aaaaa');a.equal(st.streak,2);a.equal(st.best,2);
 a.deepEqual(Q.updateStats(st,11,'xxxxx'),st,'same day replay changes nothing');
 st=Q.updateStats(st,14,'axaxa');a.equal(st.streak,1);a.equal(st.best,2);a.equal(st.days[14],'axaxa');
 const keep=Q.updateStats({last:9,streak:3,best:5,days:{},cur:{d:10,m:'ab'}},10,'abxaa');a.ok(!('cur' in keep),'progress dropped once the day is stored');a.equal(keep.streak,4);a.equal(keep.best,5);
 let s2=null;for(let d=0;d<100;d++)s2=Q.updateStats(s2,d,'aaaaa');a.equal(s2.streak,100);a.equal(Object.keys(s2.days).length,60);
 const before=JSON.stringify(st);Q.updateStats(st,15,'aaaaa');a.equal(JSON.stringify(st),before,'input not mutated');
 // practiceOrder
 for(const l of LS)for(const s of [0,1,42,123456789]){const o=Q.practiceOrder(l,s);a.equal(o.length,80);a.deepEqual([...o].sort((x,y)=>x-y),[...Array(80).keys()]);a.deepEqual(o,Q.practiceOrder(l,s))}
 a.notDeepEqual(Q.practiceOrder('ko',1),Q.practiceOrder('ko',2));
 // rng / dayNumber
 const r1=Q.rng(7),r2=Q.rng(7);for(let i=0;i<50;i++){const x=r1();a.equal(x,r2());a.ok(x>=0&&x<1)}
 a.equal(Q.dayNumber(new Date(2026,0,1)),0);a.equal(Q.dayNumber(new Date(2026,11,5,12)),338);
 // content
 const IC=require('./content/idiom-tiles.json');for(const l of LS){const c=IC[l];a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>5,l+' '+k);
  for(const k of ['a','b','x'])a.ok(c.js.tags[k],l+' tag '+k)}
}
// word-memory: 단어 기억 게임 / 単語記憶ゲーム / word memory game
{const M=require('./src/assets/word-memory.js');const LS=['ko','en','ja'];
 // WORDS: word-quiz 와 같은 낱말 (복사본)
 const WQ=require('./src/assets/word-quiz.js').WORDS;
 for(const l of LS){a.equal(M.WORDS[l].length,240,l+' 240');a.equal(new Set(M.WORDS[l].map(o=>o.w)).size,240,l+' unique');
  M.WORDS[l].forEach((o,i)=>{a.equal(o.w,WQ[l][i].w);if(l==='ja'){a.ok(typeof o.d==='string'&&o.d.length>0,'ja d '+i);a.equal(o.d,WQ[l][i].d)}else a.ok(!('d' in o))});
  a.equal(new Set(M.WORDS[l].map((o,i)=>M.label(l,i))).size,240,l+' labels unique')}
 // label
 const ix=(l,w)=>M.WORDS[l].findIndex(o=>o.w===w);
 a.equal(M.label('ko',ix('ko','고양이')),'고양이');a.equal(M.label('en',ix('en','tiger')),'Tiger');a.equal(M.label('en',ix('en','butterfly')),'Butterfly');
 a.equal(M.label('ja',ix('ja','ねこ')),'猫(ねこ)');a.equal(M.label('ja',ix('ja','けしごむ')),'消しゴム(けしごむ)');
 a.equal(M.label('ja',ix('ja','りんご')),'りんご');a.equal(M.label('ja',ix('ja','ひざ')),'ひざ');a.equal(M.label('ja',ix('ja','ぱんだ')),'パンダ','katakana only: no reading');
 a.equal(M.label('ko',999),'');
 // makeSeq
 const seqs={};
 for(const l of LS){seqs[l]=new Set();
  for(let seed=0;seed<=300;seed++){const s=M.makeSeq(l,seed);a.equal(s.length,400);a.deepEqual(s,M.makeSeq(l,seed),'deterministic '+l+seed);
   const tr=M.truths(s);a.equal(tr[0],'new');const last={};let seen=0,tot=0;
   s.forEach((i,k)=>{a.ok(Number.isInteger(i)&&i>=0&&i<240,'index '+l+seed+' '+k);
    if(i in last)a.ok(k-last[i]>=3,'gap '+l+' '+seed+' '+k);last[i]=k;
    a.equal(tr[k],M.truth(s,k));if(k>=20){tot++;if(tr[k]==='seen')seen++}});
   a.equal(new Set(s).size,tr.filter(t=>t==='new').length,'distinct = new '+l+seed);
   a.ok(seen/tot>=0.4&&seen/tot<=0.6,'seen share '+l+' '+seed+' '+seen/tot);
   seqs[l].add(s.join(','))}
  a.equal(seqs[l].size,301,l+' seeds differ')}
 a.equal(M.makeSeq('en',5,30).length,30);a.deepEqual(M.makeSeq('en',5,30),M.makeSeq('en',5).slice(0,30));
 // truth
 a.equal(M.truth([4,7,9,4,7],0),'new');a.equal(M.truth([4,7,9,4,7],2),'new');a.equal(M.truth([4,7,9,4,7],3),'seen');a.equal(M.truth([4,7,9,4,7],4),'seen');
 a.deepEqual(M.truths([4,7,9,4,7]),['new','new','new','seen','seen']);
 // dailySeq
 for(const l of LS){let prev=M.dailySeq(l,-1);
  for(let d=0;d<=400;d++){const s=M.dailySeq(l,d);a.equal(s.length,400);a.deepEqual(s,M.dailySeq(l,d),'daily deterministic '+l+d);
   a.ok(s.every(i=>Number.isInteger(i)&&i>=0&&i<240));a.notDeepEqual(s,prev,'same as previous day '+l+d);prev=s}}
 for(let d=0;d<=400;d+=7)a.ok(M.dailySeq('ko',d).join()!==M.dailySeq('en',d).join()||M.dailySeq('en',d).join()!==M.dailySeq('ja',d).join(),'langs differ '+d);
 // rank
 [[0,4],[11,4],[12,3],[24,3],[25,2],[39,2],[40,1],[59,1],[60,0],[400,0]].forEach(([x,k])=>a.equal(M.rank(x),k,'rank '+x));
 // share
 a.equal(M.shareText('ko',338,47,'https://juljatools.com/ko/word-memory/'),'단어 기억 게임 12/5\n47개 맞힘\nhttps://juljatools.com/ko/word-memory/');
 a.equal(M.shareText('en',0,3,'u'),'Word memory game 1/1\n3 correct\nu');
 a.equal(M.shareText('ja',58,0,'https://juljatools.com/ja/word-memory/'),'単語記憶ゲーム 2/28\n0問正解\nhttps://juljatools.com/ja/word-memory/');
 a.equal(M.shareText('ko',1,5,'').split('\n').length,2);
 a.equal(M.shareFree('ko',47,'https://juljatools.com/ko/word-memory/'),'단어 기억 게임 자유 모드: 47개 맞힘 https://juljatools.com/ko/word-memory/');
 a.equal(M.shareFree('en',12,'u'),'Word memory game free play: 12 correct u');a.equal(M.shareFree('ja',9,'u'),'単語記憶ゲーム フリーモード: 9問正解 u');
 // updateStats
 let st=M.updateStats(null,10,30);a.deepEqual(st,{last:10,streak:1,best:1,bestScore:30,days:{10:30}});
 st=M.updateStats(st,11,20);a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.bestScore,30,'bestScore keeps the highest');a.equal(st.days[11],20);
 a.deepEqual(M.updateStats(st,11,99),st,'same day replay changes nothing');a.equal(M.updateStats(st,11,99).days[11],20);
 st=M.updateStats(st,14,45);a.equal(st.streak,1,'gap resets');a.equal(st.best,2);a.equal(st.bestScore,45);a.equal(st.days[10],30);
 st=M.updateStats(st,15,5);a.equal(st.streak,2);a.equal(st.bestScore,45);
 a.equal(M.updateStats({last:3,streak:1,best:1,bestScore:0,days:{3:0}},4,0).bestScore,0);
 const bf=JSON.stringify(st);M.updateStats(st,16,1);a.equal(JSON.stringify(st),bf,'input not mutated');
 let s3=null;for(let d=0;d<100;d++)s3=M.updateStats(s3,d,d%50);a.equal(s3.streak,100);a.equal(s3.best,100);a.equal(s3.bestScore,49);a.equal(Object.keys(s3.days).length,60);a.ok(!(39 in s3.days)&&40 in s3.days);
 // rng / dayNumber
 const r1=M.rng(7),r2=M.rng(7);for(let i=0;i<50;i++){const x=r1();a.equal(x,r2());a.ok(x>=0&&x<1)}
 a.equal(M.dayNumber(new Date(2026,0,1)),0);a.equal(M.dayNumber(new Date(2026,11,5,12)),338);
 // content
 const WC=require('./content/word-memory.json');for(const l of LS){const c=WC[l];a.equal(c.js.ranks.length,5);a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>5,l+' '+k)}
 a.equal(WC.ko.name,'단어 기억 게임');a.equal(WC.en.name,'Word memory game');a.equal(WC.ja.name,'単語記憶ゲーム');
 a.equal(WC.ko.ui.seen,'본 단어');a.equal(WC.ko.ui.new,'새 단어');a.equal(WC.ja.ui.seen,'見た');a.equal(WC.ja.ui.new,'新しい');a.equal(WC.en.ui.seen,'Seen');a.equal(WC.en.ui.new,'New');
 a.equal(WC.ko.ui.retry,'한 번 더 (연습)');
}
// number-baseball: 숫자 야구 / ヒットアンドブロー / Bulls and Cows
{const B=require('./src/assets/number-baseball.js');const LS=['ko','en','ja'];
 a.equal(B.MAX,10);
 // score
 a.deepEqual(B.score('1234','1325'),{s:1,b:2});a.deepEqual(B.score('1234','1234'),{s:4,b:0});a.deepEqual(B.score('1234','5678'),{s:0,b:0});
 a.deepEqual(B.score('1234','4321'),{s:0,b:4});a.deepEqual(B.score('1234','0123'),{s:0,b:3});
 a.deepEqual(B.score('123','123'),{s:3,b:0});a.deepEqual(B.score('123','321'),{s:1,b:2});a.deepEqual(B.score('012','120'),{s:0,b:3});
 a.deepEqual(B.score('012','345'),{s:0,b:0});a.deepEqual(B.score('905','950'),{s:1,b:2});a.deepEqual(B.score('905','105'),{s:2,b:0});
 // validGuess: digit, len, dup 순서
 a.equal(B.validGuess('1234',4),null);a.equal(B.validGuess('0123',4),null);a.equal(B.validGuess('098',3),null);
 a.equal(B.validGuess('12a4',4),'digit');a.equal(B.validGuess('12a',4),'digit','digit before len');a.equal(B.validGuess('1 23',4),'digit');a.equal(B.validGuess('１２３４',4),'digit');
 a.equal(B.validGuess('123',4),'len');a.equal(B.validGuess('12345',4),'len');a.equal(B.validGuess('',4),'len');a.equal(B.validGuess('1123',3),'len','len before dup');
 a.equal(B.validGuess('1123',4),'dup');a.equal(B.validGuess('121',3),'dup');a.equal(B.validGuess('0000',4),'dup');
 // all
 const A3=B.all(3),A4=B.all(4);a.equal(A3.length,720);a.equal(A4.length,5040);
 for(const [A,n] of [[A3,3],[A4,4]]){a.equal(new Set(A).size,A.length);for(let i=0;i<A.length;i++){a.equal(A[i].length,n);a.equal(new Set(A[i]).size,n);a.equal(B.validGuess(A[i],n),null);if(i)a.ok(A[i-1]<A[i],'sorted')}}
 a.equal(A4[0],'0123');a.equal(A4[A4.length-1],'9876');a.equal(A3[0],'012');
 A4.pop();a.equal(B.all(4).length,5040,'all returns a copy');
 // randomSecret
 for(const n of [3,4]){const r=B.rng(1000+n),first=new Array(10).fill(0),N=20000;
  for(let i=0;i<N;i++){const x=B.randomSecret(r,n);a.equal(typeof x,'string');a.equal(B.validGuess(x,n),null,'valid '+x);first[+x[0]]++}
  a.ok(first[0]>0,'leading 0 occurs');for(let d=0;d<10;d++)a.ok(first[d]/N>=0.08&&first[d]/N<=0.12,'first digit '+d+' '+first[d]/N)}
 // dailySecret
 {let prev=B.dailySecret(-1);a.equal(B.validGuess(prev,4),null);
  for(let d=0;d<=800;d++){const x=B.dailySecret(d);a.equal(B.validGuess(x,4),null,'daily '+d);a.equal(B.dailySecret(d),x);a.notEqual(x,prev,'differs from previous day '+d);prev=x}
  for(const d of [5039,5040,5041,10079,10080,-5040,-5041])a.notEqual(B.dailySecret(d),B.dailySecret(d-1),'cycle edge '+d);
  a.equal(new Set(Array.from({length:800},(_,d)=>B.dailySecret(d))).size,800,'no repeat within a cycle')}
 // remaining
 a.equal(B.remaining(4,[]),5040);a.equal(B.remaining(3,[]),720);a.equal(B.remaining(4),5040);
 a.equal(B.remaining(4,[{g:'1234',s:4,b:0}]),1);a.equal(B.remaining(3,[{g:'012',s:3,b:0}]),1);
 a.equal(B.remaining(4,[{g:'1234',s:0,b:0}]),360);a.equal(B.remaining(4,[{g:'1234',s:0,b:4}]),9);
 {const r=B.rng(99);for(let k=0;k<500;k++){const n=r()<0.5?3:4,sec=B.randomSecret(r,n),h=[],m=1+Math.floor(r()*6);let last=B.remaining(n,[]);
  for(let i=0;i<m;i++){const g=B.randomSecret(r,n),sc=B.score(sec,g);h.push({g:g,s:sc.s,b:sc.b});const left=B.remaining(n,h);a.ok(left>=1&&left<=last,'shrinks');last=left;
   const cands=B.all(n).filter(c=>h.every(x=>{const q=B.score(c,x.g);return q.s===x.s&&q.b===x.b}));a.ok(cands.includes(sec),'secret still counted');a.equal(cands.length,left)}
  const sc=B.score(sec,sec);a.equal(B.remaining(n,h.concat([{g:sec,s:sc.s,b:sc.b}])),1,'solved leaves 1')}}
 // rowEmoji
 a.equal(B.rowEmoji(0,0,4),'⚪⚪⚪⚪');a.equal(B.rowEmoji(1,2,4),'🟢🟡🟡⚪');a.equal(B.rowEmoji(4,0,4),'🟢🟢🟢🟢');a.equal(B.rowEmoji(0,4,4),'🟡🟡🟡🟡');
 a.equal(B.rowEmoji(1,1,3),'🟢🟡⚪');a.equal(B.rowEmoji(0,3,3),'🟡🟡🟡');a.equal(B.rowEmoji(2,0,3),'🟢🟢⚪');
 // shareText
 const H=[{g:'5678',s:1,b:0},{g:'1590',s:0,b:2},{g:'1234',s:2,b:1},{g:'1243',s:3,b:0},{g:'1247',s:4,b:0}];
 a.equal(B.shareText('ko',338,H,true,'https://juljatools.com/ko/number-baseball/'),'숫자 야구 12/5  5/10\n🟢⚪⚪⚪\n🟡🟡⚪⚪\n🟢🟢🟡⚪\n🟢🟢🟢⚪\n🟢🟢🟢🟢\nhttps://juljatools.com/ko/number-baseball/');
 a.equal(B.shareText('en',0,H.slice(0,2),false,'u'),'Bulls and Cows 1/1  X/10\n🟢⚪⚪⚪\n🟡🟡⚪⚪\nu');
 a.equal(B.shareText('ja',58,H.slice(4),true,'https://juljatools.com/ja/number-baseball/'),'ヒットアンドブロー 2/28  1/10\n🟢🟢🟢🟢\nhttps://juljatools.com/ja/number-baseball/');
 {const r=B.rng(5);for(const l of LS)for(const solved of [true,false]){const sec=B.dailySecret(300),h=[];
   for(let i=0;i<10;i++){const g=solved&&i===6?sec:B.randomSecret(r,4),q=B.score(sec,g);h.push({g:g,s:q.s,b:q.b});if(solved&&i===6)break}
   const url='https://juljatools.com/'+l+'/number-baseball/',txt=B.shareText(l,300,h,solved,url),lines=txt.split('\n');
   a.equal(lines.length,h.length+2);a.equal(lines[lines.length-1],url);
   a.equal(lines[0].replace(/^[^0-9]+/,''),'10/28  '+(solved?'7':'X')+'/10');
   const digits=txt.replace(url,'').replace(/^[^0-9]+10\/28  (7|X)\/10/,'');a.ok(!/[0-9]/.test(digits),'no digits leak '+l);
   a.ok(!txt.includes(sec));for(const x of h)a.ok(!txt.includes(x.g))}}
 a.equal(B.shareText('en',1,[],false,''),'Bulls and Cows 1/2  X/10');
 // updateStats
 let st=B.updateStats(null,10,5);a.deepEqual(st,{last:10,streak:1,best:1,wins:1,bestTries:5,days:{10:5}});
 st=B.updateStats(st,11,7);a.equal(st.streak,2);a.equal(st.best,2);a.equal(st.wins,2);a.equal(st.bestTries,5,'bestTries keeps the smallest');a.equal(st.days[11],7);
 a.deepEqual(B.updateStats(st,11,1),st,'same day replay changes nothing');a.deepEqual(B.updateStats(st,11,null),st);
 st=B.updateStats(st,12,null);a.equal(st.streak,3,'a loss still counts for the streak');a.equal(st.wins,2);a.equal(st.days[12],0);a.equal(st.bestTries,5);
 st=B.updateStats(st,15,3);a.equal(st.streak,1,'gap resets');a.equal(st.best,3);a.equal(st.bestTries,3);a.equal(st.wins,3);
 a.deepEqual(B.updateStats(null,4,null),{last:4,streak:1,best:1,wins:0,bestTries:null,days:{4:0}});
 {const keep=B.updateStats({last:9,streak:3,best:5,wins:2,bestTries:4,days:{9:4},cur:{d:10,g:['1234']},rem:1},10,6);a.equal(keep.streak,4);a.equal(keep.best,5);a.equal(keep.bestTries,4);a.equal(keep.wins,3)}
 const bf=JSON.stringify(st);B.updateStats(st,16,2);a.equal(JSON.stringify(st),bf,'input not mutated');
 {let s=null;for(let d=0;d<100;d++)s=B.updateStats(s,d,d%3?d%10+1:null);a.equal(s.streak,100);a.equal(Object.keys(s.days).length,60);a.ok(!(39 in s.days)&&40 in s.days);a.equal(s.bestTries,1)}
 // rng / dayNumber
 const r1=B.rng(7),r2=B.rng(7);for(let i=0;i<50;i++){const x=r1();a.equal(x,r2());a.ok(x>=0&&x<1)}
 a.equal(B.dayNumber(new Date(2026,0,1)),0);a.equal(B.dayNumber(new Date(2026,11,5,12)),338);
 // content
 const NC=require('./content/number-baseball.json');for(const l of LS){const c=NC[l];a.equal(c.faq.length,4);a.ok(!/—/.test(JSON.stringify(c)),l+' em dash');
  for(const k of ['name','one','title','desc','intro'])a.ok(typeof c[k]==='string'&&c[k].length>=4,l+' '+k);
  a.ok(c.faq[0][1].includes('1234')&&c.faq[0][1].includes('1325'),l+' worked example');a.equal(c.js.memo.length,3);a.equal(c.js.key_m.length,3)}
 a.equal(NC.ko.name,'숫자 야구');a.equal(NC.ja.name,'ヒットアンドブロー（数当てゲーム）');a.equal(NC.en.name,'Bulls and Cows (number guessing game)');
}
console.log('all tests passed');
