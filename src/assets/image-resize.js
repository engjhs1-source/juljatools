(function(){
var T=window.T.ir,$=function(i){return document.getElementById(i)};
var img=null,name='image',ratio=1,lastUrl=null;
function kb(n){return n<1024*1024?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB'}
function load(file){
 $('ir-msg').textContent='';
 if(!file||!/^image\//.test(file.type)){$('ir-msg').textContent=T.notImage;return}
 name=file.name.replace(/\.[^.]+$/,'')||'image';
 var im=new Image();
 im.onload=function(){img=im;ratio=im.naturalWidth/im.naturalHeight;$('ir-w').value=im.naturalWidth;$('ir-h').value=im.naturalHeight;
  $('ir-orig').textContent=T.original+': '+im.naturalWidth+' × '+im.naturalHeight+' px, '+kb(file.size);$('ir-form').hidden=false;$('ir-result').hidden=true};
 im.onerror=function(){$('ir-msg').textContent=T.notImage};
 im.src=URL.createObjectURL(file);
}
var drop=$('ir-drop'),input=$('ir-file');
drop.addEventListener('click',function(){input.click()});
drop.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}});
input.addEventListener('change',function(){load(input.files[0])});
['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('over')})});
['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('over')})});
drop.addEventListener('drop',function(e){load(e.dataTransfer.files[0])});
$('ir-w').addEventListener('input',function(){if($('ir-lock').checked&&this.value)$('ir-h').value=Math.max(1,Math.round(this.value/ratio))});
$('ir-h').addEventListener('input',function(){if($('ir-lock').checked&&this.value)$('ir-w').value=Math.max(1,Math.round(this.value*ratio))});
$('ir-q').addEventListener('input',function(){$('ir-qv').textContent=this.value});
$('ir-go').addEventListener('click',function(){
 if(!img)return;
 var w=parseInt($('ir-w').value,10),h=parseInt($('ir-h').value,10),type=$('ir-type').value,q=$('ir-q').value/100;
 if(!(w>0&&h>0)||w>12000||h>12000){$('ir-msg').textContent=T.badSize;return}
 $('ir-msg').textContent='';
 var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');
 if(type==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}
 x.imageSmoothingQuality='high';x.drawImage(img,0,0,w,h);
 c.toBlob(function(b){
  if(!b){$('ir-msg').textContent=T.failed;return}
  if(lastUrl)URL.revokeObjectURL(lastUrl);lastUrl=URL.createObjectURL(b);
  var ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[b.type]||'png';
  $('ir-prev').src=lastUrl;var a=$('ir-dl');a.href=lastUrl;a.download=name+'-'+w+'x'+h+'.'+ext;
  $('ir-out').textContent=T.result+': '+w+' × '+h+' px, '+kb(b.size);$('ir-result').hidden=false;
 },type,q);
});
})();
