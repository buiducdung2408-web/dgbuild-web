/* DG BUILD – trang Yêu cầu báo giá. Mọi đơn giá, hệ số và công thức nằm ở máy chủ (Apps Script); trang này chỉ gửi thông tin và hiển thị kết quả. */
(function(){'use strict';
var d=document,F=d.getElementById('bgForm');if(!F)return;
var LEADS=window.DG_LEADS_URL||'',HM_MAX=12;
var GOI_OUT=[['Phần thô','Phần thô ngoài dự án','4.700.000 đ/m²'],['Trọn gói cơ bản','Trọn gói cơ bản','6.800.000 đ/m²'],['Trọn gói thông thường','Trọn gói thông thường','7.300.000 đ/m²'],['Trọn gói vật liệu tốt','Trọn gói vật liệu tốt','7.800.000 đ/m²']];
var GOI_IN=[['Phần thô','Phần thô trong dự án','4.800.000 đ/m²'],['Trọn gói cơ bản','Trọn gói cơ bản','6.800.000 đ/m²'],['Trọn gói thông thường','Trọn gói thông thường','7.300.000 đ/m²'],['Trọn gói vật liệu tốt','Trọn gói vật liệu tốt','7.800.000 đ/m²']];
function $(id){return d.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function num(s){s=String(s==null?'':s).trim().replace(',','.');return /^\d{1,5}(\.\d{1,2})?$/.test(s)?parseFloat(s):NaN}
function radio(n){var r=F.querySelector('input[name="'+n+'"]:checked');return r?r.value:''}
/* ---- gói theo vị trí ---- */
function renderGoi(){
 var box=$('bgGoi'),inP=radio('vi_tri')==='Trong dự án (khu đô thị)',list=inP?GOI_IN:GOI_OUT,cur=radio('goi'),h='';
 list.forEach(function(g,i){h+='<label><input type="radio" name="goi" value="'+esc(g[0])+'"'+((cur===g[0]||(inP&&i===0))?' checked':'')+'><span><strong>'+esc(g[1])+'</strong><em>'+esc(g[2])+'</em></span></label>'});
 box.innerHTML=h;$('bgGoiNote').textContent=inP?'Công trình trong dự án: chỉ phần thô có đơn giá riêng (4.800.000 đ/m²); các gói hoàn thiện giữ nguyên. DG BUILD đối chiếu hồ sơ được phê duyệt khi khảo sát. Đơn giá chưa gồm VAT.':'Đơn giá theo m² sàn, chưa gồm VAT. Chỉ áp dụng trọn gói cho nhà phố ngoài dự án đủ điều kiện hồ sơ.';
}
F.addEventListener('change',function(e){var n=e.target&&e.target.name;if(n==='vi_tri')renderGoi();if(n==='mai'){var m=radio('mai');$('bgVl').hidden=!(m==='Mái Nhật'||m==='Mái Thái')}});
/* ---- sàn lầu ---- */
function renderFloors(){
 var n=parseInt($('tang').value,10),box=$('bgFloors'),old={};
 Array.prototype.forEach.call(box.querySelectorAll('input'),function(i){old[i.id]=i.value});
 if(!(n>=1&&n<=HM_MAX)){box.innerHTML='';return}
 var h='';
 for(var i=1;i<n;i++){
  h+='<div class="bg-fr"><h3>Lầu '+i+' (tầng '+(i+1)+')</h3><div class="bg-g">'
   +'<div class="bg-f"><span class="bg-lbl">Kích thước sàn (ngang × dài)</span><div class="bg-x"><input type="text" inputmode="decimal" id="lw'+i+'" aria-label="Lầu '+i+' ngang (m)" placeholder="Ngang"><i>×</i><input type="text" inputmode="decimal" id="ll'+i+'" aria-label="Lầu '+i+' dài (m)" placeholder="Dài"><u>m</u></div><span class="bg-h">Để trống nếu bằng tầng trệt.</span></div>'
   +'<div class="bg-f"><span class="bg-lbl">Ban công đua ra (ngang × dài)</span><div class="bg-x"><input type="text" inputmode="decimal" id="bw'+i+'" aria-label="Lầu '+i+' ban công ngang (m)" placeholder="Ngang"><i>×</i><input type="text" inputmode="decimal" id="bl'+i+'" aria-label="Lầu '+i+' ban công dài (m)" placeholder="Dài"><u>m</u></div><span class="bg-h">Để trống nếu không có ban công.</span></div>'
   +'</div></div>';
 }
 box.innerHTML=h;Object.keys(old).forEach(function(k){var e=$(k);if(e)e.value=old[k]});
}
/* ---- thu thập ---- */
function collect(){
 var er=[],p={type:'bao_gia',website:F.website.value||'',page:location.href.split('#')[0].split('?')[0]};
 function bad(id,m){er.push({id:id,m:m})}
 p.name=F.name.value.replace(/\s+/g,' ').trim();p.phone=F.phone.value.trim();p.dia_chi=F.addr.value.replace(/\s+/g,' ').trim();
 if(p.name.length<2)bad('name','Vui lòng nhập họ và tên.');
 var dg=p.phone.replace(/\D/g,'');if(dg.length<9||dg.length>12)bad('phone','Vui lòng kiểm tra số điện thoại.');
 p.dat_w=$('landw').value.trim();p.dat_l=$('landl').value.trim();
 if((p.dat_w&&isNaN(num(p.dat_w)))||(p.dat_l&&isNaN(num(p.dat_l))))bad('landw','Kích thước đất chưa đúng (đơn vị mét).');
 var t=parseInt($('tang').value,10);p.so_tang=String(t);
 if(!(t>=1&&t<=HM_MAX))bad('tang','Chọn số tầng từ 1 đến '+HM_MAX+'.');
 p.tret_w=$('tw').value.trim();p.tret_l=$('tl').value.trim();
 if(isNaN(num(p.tret_w))||isNaN(num(p.tret_l))||num(p.tret_w)<=0||num(p.tret_l)<=0)bad('tw','Nhập kích thước xây dựng tầng trệt (ngang và dài, mét).');
 p.lau=[];
 for(var i=1;i<(t||1);i++){
  var o={w:$('lw'+i).value.trim(),l:$('ll'+i).value.trim(),bw:$('bw'+i).value.trim(),bl:$('bl'+i).value.trim()};
  if((o.w||o.l)&&(isNaN(num(o.w))||isNaN(num(o.l))||num(o.w)<=0||num(o.l)<=0))bad('lw'+i,'Lầu '+i+': nhập đủ ngang và dài hoặc để trống cả hai.');
  if((o.bw||o.bl)&&(isNaN(num(o.bw))||isNaN(num(o.bl))||num(o.bw)<=0||num(o.bl)<=0))bad('bw'+i,'Lầu '+i+': ban công cần đủ ngang và dài hoặc để trống cả hai.');
  p.lau.push(o);
 }
 p.tum=$('tum').value.trim();p.san_thuong=$('st').value.trim();
 if(p.tum&&isNaN(num(p.tum)))bad('tum','Diện tích tum chưa đúng.');
 if(p.san_thuong&&isNaN(num(p.san_thuong)))bad('st','Diện tích sân thượng chưa đúng.');
 p.loai_cong_trinh=radio('loai_ct');p.nguon=NGUON;
 if(!p.loai_cong_trinh)bad('bgLoai','Chọn loại công trình.');
 p.mai=radio('mai');p.mai_vat_lieu=$('maiVl').value;p.mong=radio('mong');p.nen=radio('nen');p.ep_coc=$('ep').value;p.vi_tri=radio('vi_tri');p.goi=radio('goi');
 if(!p.mai)bad('bgMai','Chọn loại mái.');
 if((p.mai==='Mái Nhật'||p.mai==='Mái Thái')&&!p.mai_vat_lieu)bad('maiVl','Chọn vật liệu lợp mái.');
 if(!p.mong)bad('bgMong','Chọn loại móng.');
 if(!p.nen)bad('bgNen','Chọn nền trệt.');
 if(!p.ep_coc)bad('ep','Chọn ép cọc / xử lý nền yếu.');
 if(!p.vi_tri)bad('bgVt','Chọn vị trí công trình.');
 if(!p.goi)bad('bgGoi','Chọn gói thi công.');
 p.ban_ve=$('bv').value;p.duong_vao=$('dv').value;p.xe_5_tan=$('xe').value;p.tap_ket=$('tk').value;p.nha_lien_ke=$('nlk').value;
 p.hang_muc=F.hm.value.replace(/\s+/g,' ').trim();p.ngan_sach=F.ns.value.replace(/\s+/g,' ').trim();p.khoi_cong=$('kc').value;
 p.bo_sung={trang_tri:$('bsT').value.trim(),lay_sang:$('bsL').value.trim(),cemboard:$('bsC').value.trim()};
 ['trang_tri','lay_sang','cemboard'].forEach(function(k){if(p.bo_sung[k]&&isNaN(num(p.bo_sung[k])))bad('bs','Diện tích hạng mục bổ sung chưa đúng.')});
 return{p:p,er:er};
}
/* ---- tệp ---- */
var MAXF=5,MAXB=3*1024*1024,files=[];
$('bgFiles').addEventListener('change',function(){
 var list=$('bgFl'),sel=Array.prototype.slice.call(this.files||[]),msg=[];files=[];list.innerHTML='';
 if(sel.length>MAXF){msg.push('Chỉ nhận tối đa '+MAXF+' tệp, hệ thống lấy '+MAXF+' tệp đầu.');sel=sel.slice(0,MAXF)}
 sel.forEach(function(f){if(!(/^image\/(jpeg|png|webp)$/.test(f.type)||f.type==='application/pdf')){msg.push(f.name+': chỉ nhận ảnh JPG, PNG, WebP hoặc PDF.');return}files.push(f)});
 files.forEach(function(f){var li=d.createElement('li');li.textContent=f.name+' ('+(f.size/1048576).toFixed(1)+' MB)';list.appendChild(li)});
 msg.forEach(function(m){var li=d.createElement('li');li.className='bg-err';li.textContent=m;list.appendChild(li)});
});
function readFile(f){
 return new Promise(function(res,rej){
  function raw(){if(f.size>MAXB){rej(new Error('Tệp lớn hơn 3 MB: '+f.name));return}var r=new FileReader();r.onload=function(){var s=String(r.result);res({name:f.name,mime:f.type,data:s.slice(s.indexOf(',')+1)})};r.onerror=function(){rej(new Error('Không đọc được '+f.name))};r.readAsDataURL(f)}
  if(!/^image\//.test(f.type)||f.size<=900*1024){raw();return}
  var img=new Image(),u=URL.createObjectURL(f);
  img.onload=function(){URL.revokeObjectURL(u);var s=Math.min(1,1920/Math.max(img.width,img.height)),c=d.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
   c.toBlob(function(b){if(!b){raw();return}var r=new FileReader();r.onload=function(){var x=String(r.result);res({name:f.name.replace(/\.\w+$/,'')+'.jpg',mime:'image/jpeg',data:x.slice(x.indexOf(',')+1)})};r.readAsDataURL(b)},'image/jpeg',.82)};
  img.onerror=function(){URL.revokeObjectURL(u);raw()};img.src=u;
 });
}
/* ---- kết quả ---- */
function resultHtml(r,p){
 var rows=r.lines.map(function(l){
  var v=l.m>0?fmt(l.m)+' đ'+(l.p?' <small>+ phần chờ xác nhận</small>':''):'<em>Chờ khảo sát</em>';
  return '<tr><td>'+esc(l.n)+'</td><td>'+v+'</td></tr>'}).join('');
 var vatRows=r.total_vat?'<tr><td>VAT ('+r.vat_pct+'%)</td><td>'+fmt(r.vat)+' đ</td></tr><tr class="bg-tot"><td>Tổng tham khảo sau VAT</td><td>'+fmt(r.total_vat)+' đ</td></tr>':'';
 var pend=r.pending&&r.pending.length?'<div class="bg-pend"><h3>Cần DG BUILD xác nhận</h3><ul>'+r.pending.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>':'';
 var big=r.total>0?'<p class="bg-big"><span>CHI PHÍ XÂY DỰNG DỰ KIẾN</span><strong>'+fmt(r.total)+' VNĐ</strong><small>Chưa bao gồm VAT'+(r.total_vat?'':', thuế suất DG BUILD xác nhận khi báo giá chính thức')+'</small></p>':'<p class="bg-big"><span>CHI PHÍ XÂY DỰNG DỰ KIẾN</span><strong>Chờ khảo sát</strong><small>DG BUILD sẽ báo giá riêng cho thông tin bạn đã gửi.</small></p>';
 return '<div class="bg-est"><p class="bg-brandp"><img class="bg-logo" src="/thu-nghiem/v5/assets/logo-light.png" alt="DG BUILD" width="120" height="40"> <span>Building Your Future</span></p><h2 tabindex="-1">DG BUILD – DỰ TOÁN XÂY DỰNG THAM KHẢO</h2>'
 +'<p class="bg-ok"><strong>Cảm ơn '+esc(p.name)+'.</strong> DG BUILD đã nhận thông tin. Mã yêu cầu của bạn: <b>'+esc(r.id)+'</b>.</p>'
 +big
 +'<ul class="bg-meta"><li><b>Gói thi công:</b> '+esc(r.goi)+' ('+esc(r.vitri)+')</li><li><b>Quy mô:</b> '+esc(r.quy_mo)+'</li></ul>'
 +'<table class="bg-etb"><thead><tr><th>Hạng mục</th><th>Chi phí</th></tr></thead><tbody>'+rows+'<tr class="bg-tot"><td>TỔNG DỰ TOÁN (chưa VAT)</td><td>'+(r.total>0?fmt(r.total)+' đ':'Chờ khảo sát')+'</td></tr>'+vatRows+'</tbody></table>'
 +pend
 +'<p class="bg-note">Đây là chi phí tham khảo được tính dựa trên thông tin khách hàng cung cấp và đơn giá DGBUILD 2027. Giá trị thực tế có thể thay đổi theo bản vẽ thiết kế, khối lượng, vật liệu và điều kiện thi công. Đây không phải báo giá hợp đồng; giá chính thức do DG BUILD xác nhận sau khi kiểm tra bản vẽ, khối lượng và điều kiện thi công.</p>'
 +'<p class="bg-note" id="bgFnote"></p>'
 +'<div class="bg-cta bg-noprint"><button class="btn btn-line" type="button" id="bgPdf">Tải dự toán tham khảo PDF</button><button class="btn btn-red" type="button" id="bgTv" data-act="tu_van">Gửi thông tin cho DG BUILD tư vấn</button><button class="btn btn-line" type="button" id="bgKs" data-act="khao_sat">Yêu cầu khảo sát công trình</button></div>'
 +'<p class="bg-st" id="bgAct" role="status" aria-live="polite"></p>'
 +'<p class="bg-noprint bg-lienhe">Cần gấp: gọi <a href="tel:0988699170">0988 699 170</a> hoặc nhắn <a href="https://zalo.me/0988699170" rel="noopener">Zalo</a> (07:30 – 17:30, Thứ Hai đến Thứ Bảy).</p></div>';
}
function show(html,r,p){
 var box=$('bgDone');box.innerHTML=html;box.hidden=false;F.hidden=true;$('bgHero').classList.add('bg-noprint');
 var h=box.querySelector('h2');box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});try{h.focus({preventScroll:true})}catch(x){}
 $('bgPdf').addEventListener('click',function(){window.print()});
 var last4=p.phone.replace(/\D/g,'').slice(-4);
 [$('bgTv'),$('bgKs')].forEach(function(b){b.addEventListener('click',function(){
  var st=$('bgAct');b.disabled=true;st.className='bg-st';st.textContent='Đang gửi…';
  fetch(LEADS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'bao_gia_action',id:r.id,action:b.getAttribute('data-act'),phone4:last4})}).then(function(x){return x.json()}).then(function(j){
   if(j&&j.ok){st.className='bg-st bg-ok2';st.textContent=b.getAttribute('data-act')==='khao_sat'?'DG BUILD đã nhận yêu cầu khảo sát và sẽ gọi hẹn lịch trong giờ làm việc.':'DG BUILD đã nhận đề nghị tư vấn và sẽ gọi lại trong giờ làm việc.'}
   else{b.disabled=false;st.className='bg-st bg-err';st.textContent='Chưa gửi được, vui lòng gọi 0988 699 170 hoặc nhắn Zalo.'}
  }).catch(function(){b.disabled=false;st.className='bg-st bg-err';st.textContent='Chưa gửi được, vui lòng gọi 0988 699 170 hoặc nhắn Zalo.'});
 })});
 var fn=$('bgFnote');if(files.length){fn.textContent=r.files_saved===files.length?'Đã nhận '+files.length+' tệp đính kèm.':'Yêu cầu đã gửi, nhưng tệp đính kèm chưa lưu được. Bạn có thể gửi tệp qua Zalo 0988 699 170.'}else fn.remove();
}
/* ---- gửi ---- */
F.addEventListener('submit',function(ev){
 ev.preventDefault();
 var st=$('bgSt'),btn=$('bgBtn');st.className='bg-st';st.textContent='';
 Array.prototype.forEach.call(F.querySelectorAll('.bg-err-i'),function(x){x.classList.remove('bg-err-i')});
 if(F.website.value)return;
 var c=collect(),p=c.p;
 if(c.er.length){var el=$(c.er[0].id);if(el){el.classList.add('bg-err-i');el.scrollIntoView({block:'center',behavior:'smooth'});try{el.focus({preventScroll:true})}catch(x){}}st.className='bg-st bg-err';st.textContent=c.er.map(function(e){return e.m}).join(' ');return}
 btn.disabled=true;st.textContent=files.length?'Đang tải tệp và tính dự toán…':'Đang tính dự toán…';
 var ctl=window.AbortController?new AbortController():null,tm=ctl?setTimeout(function(){ctl.abort()},files.length?120000:25000):0;
 function fail(){clearTimeout(tm);btn.disabled=false;var bd=encodeURIComponent('Yêu cầu báo giá: '+p.name+' - '+p.phone+' - trệt '+p.tret_w+'x'+p.tret_l+', '+p.so_tang+' tầng, '+p.goi);
  st.className='bg-st bg-err';st.innerHTML='Chưa gửi được yêu cầu. Thông tin bạn nhập vẫn còn trên trang. Vui lòng thử lại, gọi <a href="tel:0988699170">0988 699 170</a>, nhắn <a href="https://zalo.me/0988699170" rel="noopener">Zalo</a> hoặc <a href="mailto:contactdgbuild@gmail.com?subject='+encodeURIComponent('Yêu cầu báo giá xây dựng từ website DG BUILD')+'&body='+bd+'">gửi email</a>.'}
 if(!LEADS){fail();return}
 Promise.all(files.map(readFile)).then(function(fs){
  p.files=fs;
  return fetch(LEADS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p),signal:ctl?ctl.signal:undefined}).then(function(r){return r.json()}).then(function(j){
   clearTimeout(tm);
   if(j&&j.ok&&j.lines){show(resultHtml(j,p),j,p);return}
   btn.disabled=false;st.className='bg-st bg-err';
   if(j&&j.error==='invalid'&&j.message){st.textContent=j.message;return}
   st.textContent=j&&j.error==='phone'?'Vui lòng kiểm tra số điện thoại.':'Gửi chưa thành công, vui lòng thử lại hoặc gọi 0988 699 170.';
  });
 }).catch(function(err){if(err&&/lớn hơn|Không đọc/.test(err.message)){clearTimeout(tm);btn.disabled=false;st.className='bg-st bg-err';st.textContent=err.message+'. Vui lòng chọn tệp nhỏ hơn.';return}fail()});
});
/* ---- nguồn vào và điền sẵn (không đưa thông tin cá nhân lên địa chỉ trang) ---- */
var NGUON='Trực tiếp';
(function(){
 var q=new URLSearchParams(location.search),nv={trang_chu:'Trang chủ',goi_y:'Bộ câu hỏi gợi ý',mau_nha:'Mẫu nhà',kien_thuc:'Kiến thức',cong_trinh:'Công trình thực tế'};
 if(nv[q.get('nguon')])NGUON=nv[q.get('nguon')];
 var pre={},mau=(q.get('mau')||'').replace(/[^a-z0-9-]/g,'');
 try{pre=JSON.parse(sessionStorage.getItem('dg_prefill')||'{}')||{}}catch(e){}
 if(mau){var m=/^(pho|cap4|vuon|villa|tanco|khach|bep|ngu)(\d?)/.exec(mau);if(m){var map={pho:'Nhà phố',cap4:'Nhà cấp 4',vuon:'Nhà vườn',villa:'Biệt thự',tanco:'Biệt thự'};if(map[m[1]])pre.loai=map[m[1]];if(m[1]==='pho'&&m[2])pre.tang=m[2]}}
 function setRadio(n,v){var r=F.querySelector('input[name="'+n+'"][value="'+v+'"]');if(r)r.checked=true}
 if(pre.loai)setRadio('loai_ct',pre.loai);
 if(pre.tang&&/^\d{1,2}$/.test(String(pre.tang))&&+pre.tang>=1&&+pre.tang<=HM_MAX){$('tang').value=String(pre.tang);renderFloors()}
 if(pre.name&&!$('name').value)$('name').value=String(pre.name).slice(0,100);
 if(pre.phone&&!$('phone').value)$('phone').value=String(pre.phone).slice(0,25);
 if(pre.name||pre.phone||pre.loai){var n=$('bgPre');if(n)n.hidden=false}
})();
$('tang').addEventListener('input',renderFloors);$('tang').addEventListener('change',renderFloors);
renderFloors();renderGoi();
})();
