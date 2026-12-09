(function(){
  // 1) 상단 데모 띠·워터마크·토스트를 모든 페이지에 넣는다
  var bar=document.createElement('div');bar.className='demo-bar';bar.setAttribute('data-demo','bar');
  bar.innerHTML='<span>⚠ 데모 사이트</span><span>더불어민주당 공식 사이트가 아닙니다</span><span class="opt">채널톡 AI 상담 시연용 예시 화면</span>';
  document.body.prepend(bar);
  var wm=document.createElement('div');wm.className='demo-watermark';wm.setAttribute('aria-hidden','true');document.body.append(wm);
  var toast=document.createElement('div');toast.className='toast';document.body.append(toast);
  function say(m){toast.textContent=m;toast.style.display='block';clearTimeout(say.t);say.t=setTimeout(function(){toast.style.display='none'},3200)}
  // 2) 처음 들어오면 데모임을 확인받는다(세션마다 한 번)
  if(!sessionStorage.getItem('demoAck')){
    var b=document.createElement('div');b.className='modal-back';
    b.innerHTML='<div class="modal" role="dialog" aria-modal="true"><h3>데모 사이트입니다</h3><p>이 사이트는 <b>채널톡 AI 상담 시연을 위해 만든 예시 화면</b>이며, 더불어민주당 공식 사이트가 아닙니다.</p><p>입당·탈당·당비 신청은 이 사이트에서 처리되지 않습니다. 화면의 숫자와 당원 정보는 모두 예시입니다.</p><button class="btn" id="demoOk">데모임을 확인했습니다</button></div>';
    document.body.append(b);
    document.getElementById('demoOk').onclick=function(){sessionStorage.setItem('demoAck','1');b.remove()};
  }
  // 3) 실제 신청 페이지로 가는 링크는 막는다
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-demo-link]');
    if(a){e.preventDefault();say('데모 사이트에서는 실제 신청 페이지로 이동하지 않습니다. (실제: '+a.getAttribute('data-demo-link')+')')}
  });
})();
