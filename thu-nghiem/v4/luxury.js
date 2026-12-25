(function(){
  var d=document,h=d.documentElement;
  var hd=d.getElementById('header');
  function onScroll(){ if(hd) hd.classList.toggle('is-scrolled',(window.pageYOffset||h.scrollTop)>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  h.classList.add('lux-js');
  var sel='.feat-project,.feature-main,.feature-side,.collection-card,.journal-card,.collection-category-links a,.pro-heading,.assurance-copy,.planning-card,.home-planning article';
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('lux-in');io.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  function scan(){d.querySelectorAll(sel).forEach(function(el){if(el.dataset.luxDone)return;el.dataset.luxDone='1';el.classList.add('lux-rev');io.observe(el);});}
  scan();
  // trang ảo (hash) hoặc nội dung vẽ thêm bằng JS: quét lại nhẹ
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,200);}).observe(d.body,{childList:true,subtree:true});
  // an toàn: nếu sau 3 giây vẫn ẩn thì hiện hết
  setTimeout(function(){d.querySelectorAll('.lux-rev:not(.lux-in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight*1.2)el.classList.add('lux-in');});},3000);
})();
/* thanh tiến trình cuộn + parallax hero (nhẹ, tắt khi giảm chuyển động) */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar=document.createElement('div');bar.className='lux-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  var hero=document.querySelector('.pro-hero'),ticking=false;
  function upd(){
    ticking=false;
    var max=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.transform='scaleX('+(max>0?Math.min(1,window.scrollY/max):0)+')';
    if(hero&&!reduce&&window.innerWidth>900&&window.scrollY<window.innerHeight){
      hero.style.setProperty('--par',Math.min(46,window.scrollY*.1).toFixed(1)+'px');
    }
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(upd);}},{passive:true});
  window.addEventListener('resize',upd);upd();
})();
/* nút liên hệ nổi: gộp Zalo + Gọi thành một nút, bấm mới mở menu */
(function(){
  var fab=document.querySelector('.dg-fab');if(!fab)return;
  var links=[].slice.call(fab.querySelectorAll('a'));if(!links.length)return;
  var menu=document.createElement('div');menu.className='dg-fab-menu';menu.id='dgFabMenu';
  links.forEach(function(a){menu.appendChild(a)});
  var zalo=menu.querySelector('.dg-fab-zalo'),call=menu.querySelector('.dg-fab-call');
  if(zalo)zalo.textContent='Chat Zalo';if(call)call.textContent='Gọi hotline 0988 699 170';
  var btn=document.createElement('button');btn.type='button';btn.className='dg-fab-toggle';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','dgFabMenu');btn.setAttribute('aria-label','Liên hệ nhanh');
  btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>';
  fab.appendChild(menu);fab.appendChild(btn);fab.classList.add('is-collapsible');
  function set(o){fab.classList.toggle('is-open',o);btn.setAttribute('aria-expanded',String(o))}
  btn.addEventListener('click',function(){set(!fab.classList.contains('is-open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&fab.classList.contains('is-open')){set(false);btn.focus()}});
  document.addEventListener('click',function(e){if(!fab.contains(e.target))set(false)});
})();
