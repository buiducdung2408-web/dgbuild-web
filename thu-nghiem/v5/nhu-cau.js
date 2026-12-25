/* DG BUILD – Bộ câu hỏi tìm hiểu nhu cầu (trắc nghiệm). Không lưu gì nếu khách chưa bấm gửi. */
(function(){'use strict';
var root=document.getElementById('nhu-cau');if(!root)return;
var BASE=window.DG_NC_BASE||'/thu-nghiem/v5s';
var M={"bep":["Bếp & phòng ăn","/assets/bep.webp"],"cap4-doi-xung":["Nhà cấp 4 mặt đứng cân xứng","/assets/cap4-doi-xung.webp"],"cap4-hien-ngoai":["Nhà mái bằng có hiên bên","/assets/cap4-hien-ngoai.webp"],"cap4-hong":["Nhà cấp 4 mái Nhật sân rộng","/assets/cap4-hong.webp"],"cap4-maiphang":["Nhà cấp 4 mái bằng","/assets/cap4-maiphang.webp"],"cap4-maithai":["Nhà cấp 4 mái dốc","/assets/cap4-maithai.webp"],"cap4-nhat2":["Nhà một tầng vườn Nhật","/assets/cap4-nhat2.webp"],"cap4-olive":["Nhà một tầng hiên đá","/assets/cap4-olive.webp"],"cap4-travertine":["Nhà một tầng mái phẳng mở vườn","/assets/cap4-travertine.webp"],"cap4":["Nhà cấp 4 mái Nhật","/assets/cap4.webp"],"hero":["Biệt thự nhiệt đới","/assets/hero.webp"],"khach-lien-thong":["Phòng khách liên thông bếp & ăn","/assets/khach-lien-thong.webp"],"khach":["Phòng khách hiện đại","/assets/khach.webp"],"ngu":["Phòng ngủ master","/assets/ngu.webp"],"pho2-cong-go":["Nhà phố 2 tầng cổng lam","/assets/pho2-cong-go.webp"],"pho2-lam":["Nhà phố 2 tầng lam gỗ","/assets/pho2-lam.webp"],"pho2-xanh":["Nhà phố hai tầng ban công xanh","/assets/pho2-xanh.webp"],"pho2":["Nhà phố 2 tầng hiện đại","/assets/pho2.webp"],"pho3-da":["Nhà phố ba tầng ốp đá","/assets/pho3-da.webp"],"pho3-gach":["Nhà phố 3 tầng gạch thông gió","/assets/pho3-gach.webp"],"pho3-khung":["Nhà phố 3 tầng khung lệch","/assets/pho3-khung.webp"],"pho3-lam-dai":["Nhà phố ba tầng lam xuyên tầng","/assets/pho3-lam-dai.webp"],"pho3-santhuong":["Nhà phố có sân thượng xanh","/assets/pho3-santhuong.webp"],"pho3":["Nhà phố 3 tầng","/assets/pho3.webp"],"pho4-logia":["Nhà phố nhiều tầng logia xanh","/assets/pho4-logia.webp"],"pho4-pergola":["Nhà phố nhiều tầng mái giàn","/assets/pho4-pergola.webp"],"pho4-vom":["Nhà phố nhiều tầng cửa vòm","/assets/pho4-vom.webp"],"tanco-ba-nhip":["Biệt thự tân cổ điển ba nhịp","/assets/tanco-ba-nhip.webp"],"tanco-compact":["Biệt thự tân cổ điển thanh lịch","/assets/tanco-compact.webp"],"tanco-truc":["Biệt thự tân cổ điển trục giữa","/assets/tanco-truc.webp"],"tanco-vom":["Biệt thự tân cổ điển cửa vòm cao","/assets/tanco-vom.webp"],"tanco":["Biệt thự tân cổ điển","/assets/tanco.webp"],"villa-da-go":["Biệt thự kính, đá và gỗ","/assets/villa-da-go.webp"],"villa-da-toi":["Biệt thự đá tối và kính","/assets/villa-da-toi.webp"],"villa-goc":["Biệt thự hiện đại cửa kính góc","/assets/villa-goc.webp"],"villa-hien":["Biệt thự mái đua bên hồ","/assets/villa-hien.webp"],"villa-pool":["Biệt thự hồ bơi hiện đại","/assets/villa-pool.webp"],"villa":["Biệt thự sân vườn hiện đại","/assets/villa.webp"],"vuon-chieu":["Nhà vườn ánh đèn chiều","/assets/vuon-chieu.webp"],"vuon-go":["Nhà vườn hiên lam gỗ","/assets/vuon-go.webp"],"vuon-hien":["Nhà vườn hiên rộng","/assets/vuon-hien.webp"],"vuon-ho-sen":["Nhà vườn mái ngói ven hồ","/assets/vuon-ho-sen.webp"],"vuon-keo":["Nhà vườn đầu hồi gỗ","/assets/vuon-keo.webp"],"vuon-koi":["Nhà vườn Á Đông","/assets/vuon-koi.webp"],"vuon-mai-nhat":["Nhà vườn mái Nhật thoáng","/assets/vuon-mai-nhat.webp"],"vuon-mai-xep":["Nhà vườn mái xếp lớp","/assets/vuon-mai-xep.webp"],"vuon-thac":["Nhà vườn bên mặt nước","/assets/vuon-thac.webp"],"vuon":["Nhà vườn mái dốc","/assets/vuon.webp"]},A={"ban-giao":["Nghiệm thu bàn giao nhà: chuẩn bị checklist gì?","/assets/vuon.webp"],"be-tong":["Bê tông nhà dân dụng: nghiệm thu trước và sau khi đổ","/assets/pho3.webp"],"bep-an":["Thiết kế bếp và phòng ăn: thuận tiện mỗi ngày","/assets/bep.webp"],"biet-thu-ho-boi":["Biệt thự hồ bơi: kết nối cảnh quan và không gian sống","/assets/villa-pool.webp"],"biet-thu":["Biệt thự hiện đại: sang trọng từ vật liệu và khoảng mở","/assets/villa.webp"],"cau-thang":["Cầu thang nhà phố: thiết kế cùng mặt cắt công trình","/assets/pho3.webp"],"chong-tham":["Chống thấm mái, ban công và nhà vệ sinh: những điểm cần kiểm tra","/assets/vuon.webp"],"cua-kinh":["Cửa nhôm kính: đọc cấu hình trước khi so sánh giá","/assets/pho2.webp"],"dien-nuoc":["Điện nước âm tường: những quyết định phải có sớm","/assets/pho2-lam.webp"],"don-gia":["Đọc đơn giá xây dựng theo m²: vì sao không thể chỉ nhân diện tích?","/assets/hero.webp"],"gach-op-lat":["Gạch ốp lát: cân bằng thẩm mỹ, an toàn và chi phí","/assets/khach.webp"],"gieng-troi":["Giếng trời: lấy sáng nhưng không biến thành điểm nóng","/assets/pho3-gach.webp"],"ho-so":["Hồ sơ thiết kế gồm những gì trước khi xây nhà?","/assets/pho2.webp"],"mai-nhat-mai-thai":["Mái Nhật và mái Thái: so sánh trước khi chọn","/assets/cap4-maithai.webp"],"mong-nha":["Chọn móng nhà: cần dữ liệu nền đất nào?","/assets/cap4-nhat2.webp"],"nha-cap-4":["Nhà cấp 4 mái Nhật: tổ chức công năng thế nào cho hợp lý?","/assets/cap4.webp"],"nha-huong-tay":["Nhà hướng Tây: xử lý nắng từ mặt đứng đến mặt bằng","/assets/pho2-lam.webp"],"nha-mai-bang":["Nhà mái bằng một tầng: khi nào nên lựa chọn?","/assets/cap4-maiphang.webp"],"nha-pho-3":["Nhà phố 3 tầng: cân bằng không gian riêng và kết nối gia đình","/assets/pho3.webp"],"nha-pho-4":["Nhà phố 4 tầng: lên phương án theo chiều đứng","/assets/pho3-santhuong.webp"],"nha-pho":["Nhà phố 2 tầng: tối ưu mặt tiền hẹp và giếng trời","/assets/pho2.webp"],"nha-vuon":["Nhà vườn: tổ chức hiên, sân và khoảng xanh","/assets/vuon-hien.webp"],"noi-that":["Thiết kế nội thất hiện đại: ánh sáng, công năng và vật liệu","/assets/khach.webp"],"phat-sinh":["Kiểm soát phát sinh khi xây nhà: quy trình 5 bước","/assets/hero.webp"],"phong-khach":["Phòng khách hiện đại: chọn vật liệu và ánh sáng","/assets/khach.webp"],"phong-ngu":["Phòng ngủ master: ưu tiên yên tĩnh và lưu trữ","/assets/ngu.webp"],"phong-tam":["Nhà vệ sinh: các điểm kỹ thuật cần chốt trước khi ốp lát","/assets/bep.webp"],"son":["Sơn nhà: chọn hệ sơn và kiểm soát độ ẩm","/assets/tanco-compact.webp"],"tan-co-dien":["Biệt thự tân cổ điển: đẹp nhờ tỷ lệ, không nhờ nhiều chi tiết","/assets/tanco.webp"],"vat-tu":["So sánh ba gói vật tư và cách kiểm soát chi phí phát sinh","/assets/bep.webp"]},QALL=[{"k":"loai","q":"Bạn đang nghĩ đến loại nhà nào?","o":["Biệt thự","Nhà phố","Nhà cấp 4","Nhà vườn","Cải tạo, sửa chữa","Chưa rõ"]},{"k":"khu","q":"Khu đất hoặc ngôi nhà của bạn ở đâu?","o":["Nha Trang","Cam Ranh","Ninh Hòa","Diên Khánh","Cam Lâm","Nơi khác"]},{"k":"dtq","q":"Bạn có muốn nhận dự toán sơ bộ theo báo giá 2027 của DG BUILD không?","o":["Có, tính dự toán sơ bộ","Không, để DG BUILD tư vấn sau"],"if":[["loai","Nhà phố"]]},{"k":"sx","q":"Diện tích xây dựng tầng trệt khoảng bao nhiêu?","num":{"unit":"m²","min":20,"max":1000,"ph":"Ví dụ: 100"},"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"]]},{"k":"dt","q":"Diện tích đất hoặc nhà khoảng bao nhiêu?","num":{"unit":"m²","min":20,"max":5000,"ph":"Ví dụ: 150"},"if":[["dtq","Có, tính dự toán sơ bộ","!"]]},{"k":"tang","q":"Số tầng bạn dự kiến?","num":{"unit":"tầng","min":1,"max":15,"ph":"Ví dụ: 3"}},{"k":"pc","q":"Bạn thích phong cách nào?","o":["Hiện đại","Tân cổ điển","Tối giản","Mái Nhật, mái Thái","Chưa rõ"]},{"k":"vt","q":"Khu đất có nằm trong dự án (khu đô thị) không?","o":["Ngoài dự án","Trong dự án (khu đô thị)"],"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"]]},{"k":"goi","q":"Bạn muốn xây theo gói nào?","o":["Phần thô","Trọn gói cơ bản","Trọn gói thông thường","Trọn gói vật liệu tốt"],"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"],["vt","Trong dự án (khu đô thị)","!"]]},{"k":"mong","q":"Móng dự kiến loại nào?","o":["Móng đơn","Móng đài cọc","Móng băng 1 phương","Móng băng 2 phương","Móng bè","Chưa rõ"],"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"]]},{"q":"Mái nhà dự kiến thế nào?","g":[{"k":"mai","l":"Kiểu mái","o":["Mái bằng","Mái tôn","Mái Nhật","Mái Thái","Chưa rõ"]},{"k":"vl","l":"Vật liệu lợp (chỉ với mái Nhật, mái Thái)","o":["Tôn","Ngói","Bê tông cốt thép","Không áp dụng"]}],"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"]]},{"k":"tum","q":"Diện tích sàn tum (nếu có) khoảng bao nhiêu?","num":{"unit":"m²","min":5,"max":500,"ph":"Ví dụ: 25","skip":"Không có tum"},"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"]]},{"k":"st","q":"Diện tích sân thượng (nếu có) khoảng bao nhiêu?","num":{"unit":"m²","min":5,"max":1000,"ph":"Ví dụ: 60","skip":"Không có sân thượng"},"if":[["loai","Nhà phố"],["dtq","Có, tính dự toán sơ bộ"]]},{"q":"Bạn đã chuẩn bị đến đâu?","g":[{"k":"bv","l":"Bản vẽ","o":["Chưa có bản vẽ","Đã có bản vẽ","Đã có bản vẽ và giấy phép"]},{"k":"kc","l":"Dự kiến khởi công","o":["Trong 3 tháng tới","Từ 3 đến 6 tháng","Sau 6 tháng","Đang tìm hiểu"]}]},{"k":"ht","q":"Bạn cần DG BUILD hỗ trợ điều gì?","o":["Xây nhà trọn gói","Xây dựng phần thô","Tư vấn thiết kế","Nội thất","Sửa chữa cải tạo","Tư vấn giám sát"],"if":[["dtq","Có, tính dự toán sơ bộ","!"]]}],Q=QALL;
function syncAns(){
 var yes=ans.dtq==='Có, tính dự toán sơ bộ';
 if(!yes){['sx','vt','goi','mong','mai','vl','tum','st'].forEach(function(k){delete ans[k]})}
 else{
  ans.dt=ans.sx;
  var inside=ans.vt==='Trong dự án (khu đô thị)';
  if(inside)delete ans.goi;
  if(inside||ans.goi==='Phần thô')ans.ht='Xây dựng phần thô';else if(ans.goi)ans.ht='Xây nhà trọn gói';else delete ans.ht;
 }
}
function refreshQ(){syncAns();Q=QALL.filter(function(q){return !q.if||q.if.every(function(c){var ok=ans[c[0]]===c[1];return c[2]==='!'?!ok:ok})})}
var FAM={tanco:['tanco','tanco-vom','tanco-truc','tanco-ba-nhip','tanco-compact'],
villa:['villa','villa-goc','villa-da-go','villa-hien','villa-pool','villa-da-toi','hero'],
pho2:['pho2','pho2-lam','pho2-xanh','pho2-cong-go'],
pho3:['pho3','pho3-da','pho3-gach','pho3-khung','pho3-lam-dai','pho3-santhuong'],
pho4:['pho4-logia','pho4-pergola','pho4-vom'],
cap4:['cap4','cap4-doi-xung','cap4-hien-ngoai','cap4-hong','cap4-maiphang','cap4-maithai','cap4-nhat2','cap4-olive','cap4-travertine'],
vuon:['vuon','vuon-chieu','vuon-go','vuon-hien','vuon-ho-sen','vuon-keo','vuon-koi','vuon-mai-nhat','vuon-mai-xep','vuon-thac'],
noithat:['khach','bep','ngu','khach-lien-thong']};
var ans={},st=0,sent=false;
var PRICE={'Trọn gói cơ bản':6800000,'Trọn gói thông thường':7300000,'Trọn gói vật liệu tốt':7800000},RAW_OUT=4700000,RAW_IN=4800000;
var FM={'Móng đơn':.3,'Móng đài cọc':.5,'Móng băng 1 phương':.5,'Móng băng 2 phương':.7,'Móng bè':1};
var RM={'Tôn':.25,'Ngói':.5,'Bê tông cốt thép':.7};
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function ty(n){var t=n/1e9;return t>=1?(Math.round(t*100)/100).toString().replace('.',',')+' tỷ đồng':Math.round(n/1e6)+' triệu đồng'}
function maiText(a){if(a.mai==='Mái Nhật'||a.mai==='Mái Thái')return a.vl&&a.vl!=='Không áp dụng'?a.mai+', lợp '+a.vl.toLowerCase():a.mai;return a.mai||''}
/* Dự toán sơ bộ theo Hồ sơ báo giá 2027 (Khánh Hòa, chưa VAT). Chỉ tính cho nhà phố; không có dữ liệu thì trả về null. */
function estimate(a){
 if(a.loai!=='Nhà phố'||a.dtq!=='Có, tính dự toán sơ bộ')return null;
 var g=parseInt(a.sx,10),t=parseInt(a.tang,10);
 if(!(g>0)||!(t>0))return{need:'Chưa đủ số liệu (diện tích tầng trệt hoặc số tầng) để tính. DG BUILD sẽ hỏi thêm khi gọi lại.'};
 var inside=a.vt==='Trong dự án (khu đô thị)',raw=inside?RAW_IN:RAW_OUT,goi=inside?'Phần thô':(a.goi||'Phần thô'),base=goi==='Phần thô'?raw:PRICE[goi];
 var rows=[],notes=[],total=0;
 function add(n,q,k,p){var m=Math.round(q*k*p);rows.push({n:n,q:q*k,p:p,m:m});total+=m}
 add('Sàn xây dựng ('+g+' m² × '+t+' tầng) · '+goi,g*t,1,base);
 if(FM[a.mong]){add(a.mong+' ('+Math.round(FM[a.mong]*100)+'% diện tích trệt)',g,FM[a.mong],raw);if(a.mong==='Móng đài cọc')notes.push('Móng đài cọc chưa gồm chi phí ép cọc, cần báo riêng.')}
 else notes.push('Chưa tính móng vì chưa xác định loại móng; cần khảo sát nền đất.');
 var tm=parseInt(a.tum,10),stg=parseInt(a.st,10);
 if(tm>0)add('Sàn tum ('+tm+' m²) · '+goi,tm,1,base);
 if(stg>0)add('Sân thượng ('+stg+' m², 30% theo giá phần thô)',stg,.3,raw);
 if(a.mai==='Mái tôn')add('Mái tôn',g,.25,raw);
 else if((a.mai==='Mái Nhật'||a.mai==='Mái Thái')&&RM[a.vl])add(a.mai+', lợp '+a.vl.toLowerCase()+' (diện tích chiếu bằng)',g,(a.mai==='Mái Nhật'?1.35:1.45)*RM[a.vl],raw);
 else if(a.mai==='Mái bằng')notes.push('Mái bằng: phần mái nằm trong sàn các tầng; sân thượng, tum tính riêng.');
 else notes.push('Chưa tính mái vì chưa xác định kiểu mái, vật liệu lợp.');
 if(inside)notes.push('Dự án/khu đô thị: chỉ tính phần thô; trọn gói trong dự án báo theo hồ sơ được phê duyệt.');
 notes.push('Giả định các tầng cùng diện tích. Chưa gồm tầng hầm,'+(tm>0?'':' tum,')+(stg>0?'':' sân thượng,')+' sân vườn, ép cọc, xử lý nền yếu, vây cừ, gia cố nhà bên cạnh, thiết kế và xin phép xây dựng.');
 return{rows:rows,total:total,notes:notes,goi:goi,inside:inside};
}
function estHtml(e){
 if(!e)return '';
 if(e.need)return '<div class="nc-est"><h4 class="nc-h4">Dự toán sơ bộ</h4><p class="nc-note">'+esc(e.need)+'</p></div>';
 var rows=e.rows.map(function(r){return '<tr><td>'+esc(r.n)+'</td><td class="nc-r">'+fmt(r.m)+' đ</td></tr>'}).join('');
 return '<div class="nc-est"><h4 class="nc-h4">Dự toán sơ bộ theo báo giá 2027</h4>'
 +'<p class="nc-et">Khoảng <strong>'+esc(ty(e.total))+'</strong> <span>(chưa VAT)</span></p>'
 +'<table class="nc-etb"><tbody>'+rows+'<tr class="nc-etot"><td>Tổng tạm tính chưa VAT</td><td class="nc-r">'+fmt(e.total)+' đ</td></tr></tbody></table>'
 +'<ul class="nc-en">'+e.notes.map(function(n){return '<li>'+esc(n)+'</li>'}).join('')+'</ul>'
 +'<p class="nc-note">Số tham khảo theo Hồ sơ báo giá DG BUILD 2027 (khu vực Khánh Hòa), chưa phải báo giá hợp đồng. Giá cuối cùng xác nhận sau khảo sát và theo hồ sơ từng công trình; báo giá công trình có hiệu lực 30 ngày.</p></div>';
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function pick3(list,seed){var o=[],n=list.length;for(var i=0;i<3&&i<n;i++)o.push(list[(seed+i)%n]);return o}
function recommend(a){
 var seed=hash(Object.keys(a).map(function(k){return a[k]}).join('|')),fam,n=parseInt(a.tang,10)||0;
 if(a.loai==='Biệt thự')fam=a.pc==='Tân cổ điển'?FAM.tanco:FAM.villa;
 else if(a.loai==='Nhà phố')fam=n>=4?FAM.pho4:n===3?FAM.pho3:n>0?FAM.pho2:FAM.pho3.concat(FAM.pho2);
 else if(a.loai==='Nhà cấp 4')fam=a.pc==='Mái Nhật, mái Thái'?['cap4','cap4-hong','cap4-maithai','cap4-nhat2']:FAM.cap4;
 else if(a.loai==='Nhà vườn')fam=a.pc==='Mái Nhật, mái Thái'?['vuon-mai-nhat','vuon-mai-xep','vuon','vuon-hien']:FAM.vuon;
 else if(a.loai==='Cải tạo, sửa chữa')fam=FAM.noithat;
 else fam=null;
 var models=fam?pick3(fam,seed):['villa','pho3','cap4'];
 var byL={'Biệt thự':a.pc==='Tân cổ điển'?'tan-co-dien':'biet-thu','Nhà phố':n>=4?'nha-pho-4':n===3?'nha-pho-3':'nha-pho','Nhà cấp 4':a.pc==='Mái Nhật, mái Thái'?'mai-nhat-mai-thai':'nha-cap-4','Nhà vườn':'nha-vuon','Cải tạo, sửa chữa':'chong-tham'};
 var byH={'Xây nhà trọn gói':'vat-tu','Xây dựng phần thô':'mong-nha','Tư vấn thiết kế':'ho-so','Nội thất':'noi-that','Sửa chữa cải tạo':'chong-tham','Tư vấn giám sát':'ban-giao'};
 var a1=byL[a.loai]||'phat-sinh',a2=byH[a.ht]||'phat-sinh';
 if(a2===a1)a2=(a1==='phat-sinh')?'ban-giao':'phat-sinh';
 return{models:models,arts:[a1,a2]};
}
root.innerHTML='<div class="nc-in"><header class="nc-h"><p class="nc-ey">Tìm hiểu nhu cầu · khoảng 1 phút</p><h2 class="nc-t">Bạn đang nghĩ đến <em>ngôi nhà</em> như thế nào?</h2><p class="nc-s">Chọn nhanh vài lựa chọn, DG BUILD sẽ gợi ý mẫu nhà và bài viết phù hợp với bạn. Cuối cùng chỉ cần để lại số điện thoại để nhận phiếu gợi ý.</p></header><div class="nc-box" id="ncBox"><div class="nc-bar" aria-hidden="true"><span id="ncBar"></span></div><div class="nc-body" id="ncBody"></div></div></div>';
var body=document.getElementById('ncBody'),bar=document.getElementById('ncBar'),box=document.getElementById('ncBox');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function chips(group,key){return group.o.map(function(o){return '<button type="button" class="nc-b" data-k="'+key+'" data-v="'+esc(o)+'" aria-pressed="'+(ans[key]===o?'true':'false')+'"><span>'+esc(o)+'</span><i aria-hidden="true">→</i></button>'}).join('')}
function focusTitle(){var h=body.querySelector('.nc-q,.nc-rt');if(h){try{h.focus({preventScroll:true})}catch(e){h.focus()}}}
function render(){
 refreshQ();
 if(st===Q.length){renderLead();return}
 if(st>Q.length){renderResult();return}
 var q=Q[st],html='<div class="nc-step"><p class="nc-k">Câu '+(st+1)+' / '+Q.length+'</p><h3 class="nc-q" tabindex="-1">'+esc(q.q)+'</h3>';
 if(q.g){q.g.forEach(function(g){html+='<p class="nc-gl">'+esc(g.l)+'</p><div class="nc-o" role="group" aria-label="'+esc(g.l)+'">'+chips(g,g.k)+'</div>'})}
 else if(q.num)html+=numHtml(q);
 else html+='<div class="nc-o" role="group" aria-label="'+esc(q.q)+'">'+chips(q,q.k)+'</div>';
 html+='<div class="nc-nav">'+(st>0?'<button type="button" class="nc-back" data-a="back">← Quay lại</button>':'<span></span>')+'</div></div>';
 body.innerHTML=html;bar.style.width=Math.round(st/(Q.length+1)*100)+'%';focusTitle();
}
function numHtml(q){var n=q.num;return '<div class="nc-num"><label class="nc-nl"><input id="ncNum" type="number" inputmode="numeric" min="'+n.min+'" max="'+n.max+'" step="1" placeholder="'+esc(n.ph)+'" aria-label="'+esc(q.q)+'"><span>'+esc(n.unit)+'</span></label><button type="button" class="nc-go" data-a="num">Tiếp tục <span aria-hidden="true">→</span></button></div><p class="nc-err" id="ncErr" role="alert"></p><div class="nc-o nc-skip"><button type="button" class="nc-b" data-k="'+q.k+'" data-v="'+esc(n.skip||'Chưa rõ')+'" aria-pressed="false"><span>'+esc(n.skip||'Chưa rõ')+'</span><i aria-hidden="true">→</i></button></div>'}
function takeNum(){var q=Q[st],n=q.num,el=document.getElementById('ncNum'),er=document.getElementById('ncErr'),v=parseInt(el.value,10);if(!(v>=n.min&&v<=n.max)){er.textContent='Vui lòng nhập số từ '+n.min+' đến '+n.max+' hoặc bấm "'+(n.skip||'Chưa rõ')+'".';el.focus();return}ans[q.k]=v+' '+n.unit;next()}
function next(){st++;render();var r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*0.5)box.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'})}
function summary(){var o=[ans.loai,ans.khu,ans.dt,ans.tang,ans.pc,ans.bv,ans.kc,ans.ht];return o.filter(Boolean)}
function renderLead(){
 bar.style.width=Math.round(Q.length/(Q.length+1)*100)+'%';
 body.innerHTML='<div class="nc-step"><p class="nc-k">Bước cuối</p><h3 class="nc-q" tabindex="-1">Nhập số điện thoại để nhận phiếu gợi ý.</h3>'
 +'<ul class="nc-sum">'+summary().map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'
 +'<form class="nc-f nc-f1" id="ncForm" novalidate><p class="nc-fs">Phiếu gợi ý mẫu nhà và bài viết hiện ngay sau khi bạn gửi. DG BUILD gọi lại tư vấn và gửi dự toán sơ bộ miễn phí trong giờ làm việc (07:30 – 17:30, Thứ Hai đến Thứ Bảy).</p>'
 +'<div class="nc-fg"><label>Họ và tên<input name="name" autocomplete="name" maxlength="100" placeholder="Tên của bạn" required></label><label>Số điện thoại<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" placeholder="Số điện thoại" required></label></div>'
 +'<label class="nc-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>'
 +'<button class="nc-go" type="submit">Xem phiếu và gọi lại cho tôi <span aria-hidden="true">↗</span></button><p class="nc-fine">Bằng việc gửi yêu cầu, bạn đồng ý để DG BUILD liên hệ theo số điện thoại này. Thông tin chỉ dùng để tư vấn.</p><div class="nc-st" id="ncSt" role="status" aria-live="polite"></div></form>'
 +'<div class="nc-nav"><button type="button" class="nc-back" data-a="back">← Sửa câu trả lời</button><span></span></div></div>';
 focusTitle();
 var f=document.getElementById('ncForm');f.addEventListener('submit',function(ev){ev.preventDefault();submit(f,recommend(ans))});
}
function renderResult(){
 var rec=recommend(ans);bar.style.width='100%';
 var ms=rec.models.map(function(s){var m=M[s];if(!m)return '';return '<a class="nc-m" href="'+BASE+'/mau-nha/'+s+'.html"><span class="nc-mi"><img src="'+m[1]+'" alt="Phối cảnh '+esc(m[0])+'" loading="lazy" width="800" height="600"></span><span class="nc-mt">'+esc(m[0])+'</span></a>'}).join('');
 var as=rec.arts.map(function(s){var m=A[s];if(!m)return '';return '<a class="nc-a" href="'+BASE+'/kien-thuc/'+s+'.html"><span>'+esc(m[0])+'</span><i aria-hidden="true">→</i></a>'}).join('');
 var msg=sent?'<p class="nc-ok"><strong>DG BUILD đã nhận yêu cầu của bạn.</strong> Chúng tôi sẽ gọi lại trong giờ làm việc (07:30 – 17:30, Thứ Hai đến Thứ Bảy). Cần gấp, vui lòng gọi <a href="tel:0988699170">0988 699 170</a> hoặc nhắn <a href="https://zalo.me/0988699170" rel="noopener">Zalo</a>.</p>':'<p class="nc-ok">Yêu cầu chưa gửi được. Vui lòng gọi <a href="tel:0988699170">0988 699 170</a> hoặc nhắn <a href="https://zalo.me/0988699170" rel="noopener">Zalo</a> để DG BUILD tư vấn theo phiếu này.</p>';
 body.innerHTML='<div class="nc-step"><p class="nc-k">Phiếu gợi ý của bạn</p><h3 class="nc-rt" tabindex="-1">Đây là những gì phù hợp với nhu cầu của bạn.</h3>'+msg
 +'<ul class="nc-sum">'+summary().map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>'
 +(sent?estHtml(estimate(ans)):'')
 +'<h4 class="nc-h4">Mẫu nhà ý tưởng nên xem trước</h4><div class="nc-mg">'+ms+'</div><p class="nc-note">Hình phối cảnh 3D minh họa ý tưởng, không phải công trình DG BUILD đã thi công.</p>'
 +'<h4 class="nc-h4">Nên đọc trước khi quyết định</h4><div class="nc-ag">'+as+'</div>'
 +'<div class="nc-cta"><a class="nc-go" href="tel:0988699170">Gọi 0988 699 170</a><a class="nc-go nc-go2" href="https://zalo.me/0988699170" rel="noopener">Chat Zalo</a></div>'
 +'<div class="nc-nav"><span></span><button type="button" class="nc-back" data-a="reset">Làm lại từ đầu</button></div></div>';
 focusTitle();var r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*0.5)box.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'});
}
function submit(f,rec){
 var st2=document.getElementById('ncSt'),n=f.name.value.trim(),ph=f.phone.value.trim(),d=ph.replace(/\D/g,'');
 if(n.length<2){st2.textContent='Vui lòng nhập họ và tên.';return}
 if(d.length<9||d.length>12){st2.textContent='Vui lòng kiểm tra số điện thoại.';return}
 var b=f.querySelector('button[type=submit]');b.disabled=true;st2.textContent='Đang gửi yêu cầu…';
 var LEADS=window.DG_LEADS_URL||'',ctl=window.AbortController?new AbortController():null,tm=ctl?setTimeout(function(){ctl.abort()},15000):0;
 var payload={name:n,phone:ph,service:ans.ht,website:f.website.value||'',page:location.href.split('#')[0],loai_nha:ans.loai,khu_vuc:ans.khu,dien_tich:ans.dt,so_tang:ans.tang,phong_cach:ans.pc,ban_ve:ans.bv,khoi_cong:ans.kc,goi_y:rec.models.join(','),sx:ans.sx||'',tum:ans.tum||'',san_thuong:ans.st||'',vi_tri:ans.vt||'',goi:ans.goi||'',mong:ans.mong||'',mai:maiText(ans),du_toan:(function(){var E=estimate(ans);return E&&E.total?fmt(E.total)+' đ':''})()};
 function fallback(){clearTimeout(tm);b.disabled=false;
  var s=encodeURIComponent('Yêu cầu tư vấn từ website DG BUILD'),bd=encodeURIComponent('Họ tên: '+n+'\nSố điện thoại: '+ph+'\nNhu cầu: '+ans.ht+'\nLoại nhà: '+ans.loai+'\nKhu vực: '+ans.khu+'\nDiện tích: '+ans.dt+'\nSố tầng: '+ans.tang+'\nPhong cách: '+ans.pc+'\nBản vẽ: '+ans.bv+'\nDự kiến khởi công: '+ans.kc+'\n'+(function(){var E=estimate(ans);return E&&E.total?'Dự toán sơ bộ: '+fmt(E.total)+' đ (chưa VAT)\n':''})()+'Trang: '+location.href.split('#')[0]);
  st2.innerHTML='Chưa gửi được yêu cầu. Vui lòng gọi <a href="tel:0988699170">0988 699 170</a>, nhắn <a href="https://zalo.me/0988699170" rel="noopener">Zalo</a> hoặc <a href="mailto:contactdgbuild@gmail.com?subject='+s+'&body='+bd+'">gửi email</a>. <button type="button" class="nc-back nc-skipb" data-a="skip">Xem phiếu gợi ý</button>'}
 if(!LEADS){fallback();return}
 fetch(LEADS,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload),signal:ctl?ctl.signal:undefined}).then(function(r){return r.json()}).then(function(j){clearTimeout(tm);b.disabled=false;
  if(j&&j.ok){sent=true;st=Q.length+1;render();return}
  st2.textContent=(j&&j.error==='phone')?'Vui lòng kiểm tra số điện thoại.':'Vui lòng kiểm tra lại họ tên.'}).catch(fallback);
}
body.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&e.target.id==='ncNum'){e.preventDefault();takeNum()}});
body.addEventListener('click',function(e){
 var t=e.target.closest('button');if(!t)return;
 if(t.getAttribute('data-a')==='num'){takeNum();return}
 if(t.getAttribute('data-a')==='skip'){st=Q.length+1;render();return}
 if(t.getAttribute('data-a')==='back'){st=Math.max(0,st-1);render();return}
 if(t.getAttribute('data-a')==='reset'){ans={};st=0;sent=false;render();return}
 var k=t.getAttribute('data-k');if(!k)return;
 ans[k]=t.getAttribute('data-v');
 Array.prototype.forEach.call(body.querySelectorAll('[data-k="'+k+'"]'),function(x){x.setAttribute('aria-pressed',x===t?'true':'false')});
 var q=Q[st];
 if(q.g){if(q.g.every(function(g){return ans[g.k]}))setTimeout(next,240)}else setTimeout(next,240);
});
render();
})();
