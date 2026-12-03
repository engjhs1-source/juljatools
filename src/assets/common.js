// 복사 버튼: data-copy="대상 요소 id"
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-copy]');if(!b)return;
  var el=document.getElementById(b.getAttribute('data-copy'));if(!el)return;
  var text=('value' in el)?el.value:el.innerText;
  var done=function(){var o=b.textContent;b.textContent=window.T.copied;setTimeout(function(){b.textContent=o},1200)};
  if(navigator.clipboard){navigator.clipboard.writeText(text).then(done,function(){})}
  else{var t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(_){}t.remove()}
});
