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
