// GIF89a 인코더: 중앙값 분할 팔레트, 플로이드-스타인버그 디더링, LZW 압축
// Web Worker 로 실행되면 메시지를 받아 인코딩하고, 일반 페이지에서는 window.GifEnc 로 쓴다
(function(root){
function Bytes(n){this.a=new Uint8Array(n||65536);this.n=0}
Bytes.prototype.grow=function(k){if(this.n+k<=this.a.length)return;var b=new Uint8Array(Math.max(this.a.length*2,this.n+k));b.set(this.a.subarray(0,this.n));this.a=b};
Bytes.prototype.byte=function(v){this.grow(1);this.a[this.n++]=v&255};
Bytes.prototype.word=function(v){this.byte(v);this.byte(v>>8)};
Bytes.prototype.str=function(s){for(var i=0;i<s.length;i++)this.byte(s.charCodeAt(i))};
Bytes.prototype.out=function(){return this.a.slice(0,this.n)};

// 모든 프레임의 서로 다른 색이 limit 개 이하면 그 색 목록, 넘으면 null
function distinct(frames,limit){var seen=new Map(),list=[];
 for(var f=0;f<frames.length;f++){var d=frames[f];for(var i=0;i<d.length;i+=4){var k=d[i]<<16|d[i+1]<<8|d[i+2];
  if(!seen.has(k)){if(list.length>=limit)return null;seen.set(k,1);list.push([d[i],d[i+1],d[i+2]])}}}
 return list}
// 프레임 전체에서 고르게 표본을 뽑아 RGB 배열로
function sample(frames,max){var total=0;frames.forEach(function(d){total+=d.length/4});
 var step=Math.max(1,Math.floor(total/max)),out=new Uint8Array(Math.ceil(total/step)*3+3),n=0,c=0;
 frames.forEach(function(d){for(var i=0;i<d.length;i+=4){if(c++%step)continue;out[n++]=d[i];out[n++]=d[i+1];out[n++]=d[i+2]}});
 return out.subarray(0,n)}
// 중앙값 분할: 가장 넓게 퍼진 상자를 가장 넓은 채널의 중앙값에서 나눈다
function medianCut(px,max){
 var count=px.length/3;if(!count)return [[0,0,0]];
 function box(idx){var lo=[255,255,255],hi=[0,0,0];for(var i=0;i<idx.length;i++){var p=idx[i]*3;for(var c=0;c<3;c++){var v=px[p+c];if(v<lo[c])lo[c]=v;if(v>hi[c])hi[c]=v}}
  var ch=0,rg=-1;for(c=0;c<3;c++)if(hi[c]-lo[c]>rg){rg=hi[c]-lo[c];ch=c}return {idx:idx,ch:ch,range:rg,lo:lo[ch],hi:hi[ch]}}
 var all=new Uint32Array(count);for(var i=0;i<count;i++)all[i]=i;
 var boxes=[box(all)];
 while(boxes.length<max){var best=-1,score=0;
  for(i=0;i<boxes.length;i++){var b=boxes[i],s=b.range*Math.sqrt(b.idx.length);if(b.range>0&&b.idx.length>1&&s>score){score=s;best=i}}
  if(best<0)break;
  var bx=boxes[best],hist=new Uint32Array(256),ch=bx.ch;
  for(i=0;i<bx.idx.length;i++)hist[px[bx.idx[i]*3+ch]]++;
  var half=bx.idx.length/2,acc=0,m=bx.lo;for(var v=bx.lo;v<=bx.hi;v++){acc+=hist[v];if(acc>=half){m=v;break}}
  if(m>=bx.hi)m=bx.hi-1;
  var nl=0;for(v=bx.lo;v<=m;v++)nl+=hist[v];
  var L=new Uint32Array(nl),R=new Uint32Array(bx.idx.length-nl),a=0,c2=0;
  for(i=0;i<bx.idx.length;i++){var id=bx.idx[i];if(px[id*3+ch]<=m)L[a++]=id;else R[c2++]=id}
  boxes.splice(best,1,box(L),box(R))}
 return boxes.map(function(b){var r=0,g=0,bl=0,n=b.idx.length;for(var i=0;i<n;i++){var p=b.idx[i]*3;r+=px[p];g+=px[p+1];bl+=px[p+2]}
  return [Math.round(r/n),Math.round(g/n),Math.round(bl/n)]})}
function palette(frames,max){max=max||256;return distinct(frames,max)||medianCut(sample(frames,250000),max)}
// 가장 가까운 팔레트 색 (작은 캐시)
function mapper(pal){var cache=new Map(),n=pal.length;
 return function(r,g,b){var k=r<<16|g<<8|b,v=cache.get(k);if(v!==undefined)return v;var best=0,bd=1e9;
  for(var i=0;i<n;i++){var p=pal[i],dr=p[0]-r,dg=p[1]-g,db=p[2]-b,d=dr*dr*2+dg*dg*4+db*db*3;if(d<bd){bd=d;best=i;if(!d)break}}
  if(cache.size>200000)cache.clear();cache.set(k,best);return best}}
function indexFrame(d,w,h,pal,near,dither){
 var out=new Uint8Array(w*h),i,x,y;
 if(!dither){for(i=0;i<w*h;i++){var p=i*4;out[i]=near(d[p],d[p+1],d[p+2])}return out}
 var cur=new Float32Array((w+2)*3),nxt=new Float32Array((w+2)*3);
 for(y=0;y<h;y++){nxt.fill(0);
  for(x=0;x<w;x++){var q=(y*w+x)*4,e=(x+1)*3,rgb=[0,0,0];
   for(var c=0;c<3;c++){var v=d[q+c]+cur[e+c];rgb[c]=v<0?0:v>255?255:Math.round(v)}
   var k=near(rgb[0],rgb[1],rgb[2]),pc=pal[k];out[y*w+x]=k;
   for(c=0;c<3;c++){var er=rgb[c]-pc[c];if(!er)continue;cur[e+3+c]+=er*7/16;nxt[e-3+c]+=er*3/16;nxt[e+c]+=er*5/16;nxt[e+3+c]+=er/16}}
  var t=cur;cur=nxt;nxt=t}
 return out}
// LZW (GIF 변형): 가변 코드 길이, 표가 4096개로 차면 clear 코드
var dictCode=null,dictGen=null,gen=0;
function lzw(ind,minSize,o){
 if(!dictCode){dictCode=new Int16Array(1<<20);dictGen=new Int32Array(1<<20)}
 o.byte(minSize);
 var clear=1<<minSize,eoi=clear+1,next=eoi+1,size=minSize+1,acc=0,bits=0,blk=new Uint8Array(255),bn=0;
 function flushBlk(){if(!bn)return;o.byte(bn);o.grow(bn);o.a.set(blk.subarray(0,bn),o.n);o.n+=bn;bn=0}
 function emit(code){acc|=code<<bits;bits+=size;while(bits>=8){blk[bn++]=acc&255;if(bn===255)flushBlk();acc>>>=8;bits-=8}}
 gen++;emit(clear);
 var prefix=ind[0];
 for(var i=1;i<ind.length;i++){var k=ind[i],key=prefix<<8|k;
  if(dictGen[key]===gen){prefix=dictCode[key];continue}
  emit(prefix);
  if(next===4096){emit(clear);gen++;next=eoi+1;size=minSize+1}
  else{if(next>=(1<<size))size++;dictCode[key]=next++;dictGen[key]=gen}
  prefix=k}
 emit(prefix);
 if(next>=(1<<size)&&size<12)size++; // 해독기는 마지막 코드 뒤에도 표를 하나 늘린다
 emit(eoi);
 if(bits>0){blk[bn++]=acc&255;if(bn===255)flushBlk()}
 flushBlk();o.byte(0)}
// 단계별 인코딩 작업: step() 을 done 이 될 때까지 부른다
function job(opt){
 var w=opt.w,h=opt.h,frames=opt.frames.map(function(f){return f instanceof Uint8ClampedArray||f instanceof Uint8Array?f:new Uint8ClampedArray(f)});
 var o=new Bytes(Math.max(65536,w*h*frames.length/3|0)),pal=null,near=null,bitsN=1,i=0,total=frames.length+1;
 return {total:total,done:0,
  step:function(){
   if(!pal){pal=palette(frames,256);while((1<<bitsN)<pal.length)bitsN++;near=mapper(pal);
    o.str('GIF89a');o.word(w);o.word(h);o.byte(0x80|(7<<4)|(bitsN-1));o.byte(0);o.byte(0);
    for(var c=0;c<(1<<bitsN);c++){var p=pal[c]||[0,0,0];o.byte(p[0]);o.byte(p[1]);o.byte(p[2])}
    o.byte(0x21);o.byte(0xFF);o.byte(11);o.str('NETSCAPE2.0');o.byte(3);o.byte(1);o.word(opt.loop||0);o.byte(0);
    this.done=1;return false}
   var d=frames[i],delay=opt.delays[i]==null?10:opt.delays[i];
   o.byte(0x21);o.byte(0xF9);o.byte(4);o.byte(1<<2);o.word(delay);o.byte(0);o.byte(0);
   o.byte(0x2C);o.word(0);o.word(0);o.word(w);o.word(h);o.byte(0);
   lzw(indexFrame(d,w,h,pal,near,opt.dither),Math.max(2,bitsN),o);
   frames[i]=null;i++;this.done=i+1;
   if(i>=frames.length){o.byte(0x3B);return true}return false},
  result:function(){return o.out()},palette:function(){return pal}}}
function encode(opt){var j=job(opt);while(!j.step());return j.result()}
var G={encode:encode,job:job,medianCut:medianCut,palette:palette,distinct:distinct,lzw:lzw,Bytes:Bytes,indexFrame:indexFrame,mapper:mapper};
if(typeof module!=='undefined'&&module.exports){module.exports=G;return}
if(typeof WorkerGlobalScope!=='undefined'&&root instanceof WorkerGlobalScope){
 root.onmessage=function(e){var m=e.data;if(m.type==='ping'){root.postMessage({type:'pong'});return}
  try{var j=job(m);while(!j.step())root.postMessage({type:'progress',done:j.done,total:j.total});
   var out=j.result();root.postMessage({type:'done',buf:out.buffer},[out.buffer])}
  catch(err){root.postMessage({type:'error',message:String(err&&err.message||err)})}};
 return}
root.GifEnc=G;
})(typeof self!=='undefined'?self:this);
