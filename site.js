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

(function(){
  var mv=document.querySelector('.hero-fig model-viewer'),card=document.getElementById('barCard');
  if(!mv||!card)return;
  var info=null,sel=null,down=null;
  fetch('/img/pit-bars.json').then(function(r){return r.json()}).then(function(d){info=d});
  var orig=null;function unsel(){if(sel){sel.pbrMetallicRoughness.setBaseColorFactor(orig);sel.setEmissiveFactor([0,0,0]);sel=null}}
  function clear(){unsel();card.hidden=true}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function show(m){
    var b=info&&info[m.name];if(!b)return;
    unsel();sel=m;orig=m.pbrMetallicRoughness.baseColorFactor.slice();m.pbrMetallicRoughness.setBaseColorFactor([1,.85,0,1]);m.setEmissiveFactor([.9,.75,0]);
    mv.removeAttribute('auto-rotate');
    card.querySelector('.bc-mark').innerHTML=esc(m.name)+'<span>'+esc(b.member.toUpperCase())+'</span>';
    card.querySelector('.bc-dl').innerHTML='<dt>Bar</dt><dd>'+esc(b.bar)+'</dd><dt>Spacing</dt><dd>'+esc(b.spacing)+'</dd><dt>Shape</dt><dd>'+esc(b.shape)+'</dd><dt>Dims</dt><dd>'+esc(b.dims)+'</dd><dt>No.</dt><dd>'+b.no+'</dd><dt>Length</dt><dd>'+b.len+' mm</dd>';
    card.querySelector('.bc-note').textContent=b.note;
    card.hidden=false;
  }
  mv.addEventListener('pointerdown',function(e){down=[e.clientX,e.clientY,Date.now()]});
  mv.addEventListener('pointerup',function(e){
    if(!down||card.contains(e.target))return;
    var dx=e.clientX-down[0],dy=e.clientY-down[1];
    if(dx*dx+dy*dy>64||Date.now()-down[2]>600)return;
    var m=mv.materialFromPoint(e.clientX,e.clientY);
    if(m&&info&&info[m.name])show(m);else clear();
  });
  card.querySelector('.bc-x').addEventListener('click',function(e){e.stopPropagation();clear()});
})();
