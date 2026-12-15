(function(){
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn){btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')}})}
  var lb=document.getElementById('lb'),li=lb&&lb.querySelector('img');
  document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){
    var im=z.querySelector('img');li.src=z.dataset.full;li.alt=im.alt;
    if(lb.showModal)lb.showModal();else window.open(z.dataset.full,'_blank');})});
  if(lb)lb.addEventListener('click',function(e){if(e.target===lb||e.target===li)lb.close()});
})();

