(function(){'use strict';
var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var bar=d.getElementById('sprog'),tk=false;
function f(){tk=false;var H=d.documentElement.scrollHeight-innerHeight;if(bar)bar.style.transform='scaleX('+(H>0?Math.min(1,scrollY/H):0)+')'}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(f)}},{passive:true});f();
var fab=d.getElementById('fab'),ft=d.getElementById('fabT');
if(fab&&ft){var tg=function(o){fab.classList.toggle('open',o);ft.setAttribute('aria-expanded',o?'true':'false')};
ft.onclick=function(){tg(!fab.classList.contains('open'))};addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});d.addEventListener('click',function(e){if(!fab.contains(e.target))tg(false)})}
var els=[].slice.call(d.querySelectorAll('.sp-lead-in,.sp-rel-h,.sp-c,.story-check,.ctt-fig'));
els.forEach(function(e){e.classList.add('sp-rv')});
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var form=d.getElementById('spForm'),st=d.getElementById('spSt');
if(form){form.addEventListener('submit',function(ev){ev.preventDefault();
 var n=form.name.value.trim(),p=form.phone.value.replace(/[^0-9+]/g,''),sv=form.service.value,hp=form.website.value;
 if(n.length<2){st.textContent='Vui lòng nhập họ và tên.';return}
 if(p.replace(/\D/g,'').length<9||p.replace(/\D/g,'').length>12){st.textContent='Vui lòng kiểm tra số điện thoại.';return}
 var btn=form.querySelector('button[type=submit]');btn.disabled=true;st.textContent='Đang gửi yêu cầu…';
 var body=JSON.stringify({name:n,phone:form.phone.value.trim(),service:sv,website:hp||'',page:location.href.split('#')[0]});
 var ctl=window.AbortController?new AbortController():null,timer=ctl?setTimeout(function(){ctl.abort()},15000):0;
 fetch(window.DG_LEADS_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body,signal:ctl?ctl.signal:undefined}).then(function(r){return r.json()}).then(function(j){clearTimeout(timer);btn.disabled=false;
  if(j&&j.ok){st.innerHTML='<strong>DG BUILD đã nhận yêu cầu của bạn.</strong> Chúng tôi sẽ gọi lại trong giờ làm việc (07:30–17:30, Thứ Hai đến Thứ Bảy). Cần gấp, vui lòng gọi <a href="tel:0988699170">0988 699 170</a>.';form.reset();return}
  st.textContent=(j&&j.error==='phone')?'Vui lòng kiểm tra số điện thoại.':'Vui lòng kiểm tra lại họ tên và nhu cầu.'}).catch(function(){clearTimeout(timer);btn.disabled=false;
  var s=encodeURIComponent('Yêu cầu tư vấn từ website DG BUILD'),b=encodeURIComponent('Họ tên: '+n+'\nSố điện thoại: '+form.phone.value.trim()+'\nNhu cầu: '+sv+'\nTrang: '+location.href.split('#')[0]);
  st.innerHTML='Chưa gửi được yêu cầu. Vui lòng gọi <a href="tel:0988699170">0988 699 170</a>, nhắn <a href="https://zalo.me/0988699170" rel="noopener">Zalo</a> hoặc <a href="mailto:contactdgbuild@gmail.com?subject='+s+'&body='+b+'">gửi email</a>.'})})}
})();
