/* DG BUILD 2027: pure estimator, no browser dependencies. */
(function (root,factory){const calc=factory();if(typeof module==='object'&&module.exports)module.exports=calc;else root.DGEstimate=calc;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const names={raw:'Phần thô + nhân công hoàn thiện',basic:'Trọn gói cơ bản',standard:'Trọn gói thông thường',premium:'Trọn gói vật liệu tốt'};
const fNames={single:'Móng đơn',pile:'Móng đài cọc',strip1:'Móng băng 1 phương',strip2:'Móng băng 2 phương',raft:'Móng bè'};
function calculate(cfg,x){
 const f=cfg.factors,p=cfg.prices,rows=[],warnings=[];const raw=x.context==='inside'?p.rawInside:p.rawOutside;
 const warn=m=>{if(!warnings.includes(m))warnings.push(m)};
 if(x.context==='other')return {rows:[],warnings:['Công trình ngoài phạm vi bảng giá nhà phố tại '+cfg.region+' cần khảo sát và báo riêng. Không áp dụng mặc định đơn giá này.'],total:null,floorArea:0,area:0,vat:null,grand:null,packageName:'Báo riêng'};
 if(x.context==='inside'&&x.package!=='raw')return {rows:[],warnings:['Trọn gói trong dự án phải báo riêng theo hồ sơ được phê duyệt.'],total:null,floorArea:0,area:0,vat:null,grand:null,packageName:'Báo riêng'};
 if(!names[x.package])throw Error('Chưa chọn gói xây dựng.');
 const base=x.package==='raw'?raw:p[x.package];
 const val=(v,label,max=100000)=>{if(v===''||v===null||v===undefined||!Number.isFinite(Number(v))||Number(v)<0||Number(v)>max)throw Error(label+' không hợp lệ.');return Number(v)};
 const add=(name,q,k,price,unit='m²',group='Phần phụ')=>{if(!Number.isFinite(q)||!Number.isFinite(k)||!Number.isFinite(price)||q<0||k<0||price<0)throw Error('Dữ liệu tính giá không hợp lệ: '+name);if(q>0)rows.push({name,q,k,price,unit,group,qty:q*k,amount:Math.round(q*k*price)});};
 const ground=val(x.ground,'Diện tích trệt');if(ground<=0)throw Error('Diện tích trệt phải lớn hơn 0.');
 let floorArea=ground;add('Sàn trệt',ground,f.floor,base,'m²','Sàn');
 if(!Array.isArray(x.floors)||x.floors.length>8)throw Error('Số tầng không hợp lệ.');
 x.floors.forEach((v,i)=>{const q=val(v,'Diện tích lầu '+(i+1));if(q<=0)throw Error('Diện tích lầu '+(i+1)+' phải lớn hơn 0.');floorArea+=q;add('Sàn lầu '+(i+1),q,f.floor,base,'m²','Sàn');});
 const tum=val(x.tum,'Diện tích tum');floorArea+=tum;add('Sàn tum',tum,f.floor,base,'m²','Sàn');
 const hasBasement=x.basement!=='none';
 if(hasBasement){if(x.basement==='shallow')add('Bán hầm / tầng hầm sâu đến 2 m',ground,f.basementShallow,raw,'m²','Hầm');else if(x.basement==='deep')add('Tầng hầm sâu trên 2 m đến 3,2 m',ground,f.basementDeep,raw,'m²','Hầm');else warn('Hầm sâu trên 3,2 m hoặc đặc thù: khảo sát và báo giá riêng.');warn('Hầm: xác nhận vây cừ, hạ nước ngầm, xử lý nền và biện pháp đặc biệt nếu có.');}
 if(fNames[x.foundation]){if(!hasBasement||x.separateFoundation){add(fNames[x.foundation],ground,f[x.foundation],raw,'m²','Móng');if(x.foundation==='pile')warn('Móng đài cọc chưa bao gồm chi phí ép cọc: cần báo riêng.');}else warn('Chưa tính móng riêng để tránh trùng với hầm. Cần xác nhận phạm vi cấu kiện.');}else if(x.foundation==='unknown')warn('Chưa xác định phương án móng; chi phí móng cần khảo sát.');else if(!hasBasement)warn('Chưa tính móng; chỉ loại trừ nếu xác nhận đã tính trong phần việc khác.');
 add('Sân thượng',val(x.terrace,'Diện tích sân thượng'),f.terrace,raw,'m²','Sân thượng');
 if(x.roofSlab!=='none'){const q=val(x.roofSlabArea,'Diện tích sàn áp mái');if(q<=0)throw Error('Nhập diện tích sàn áp mái độc lập.');add(x.roofSlab==='beam'?'Sàn áp mái chỉ gồm dầm':'Sàn áp mái BTCT độc lập',q,f.floor,x.roofSlab==='beam'?base-f.beamDiscount:base,'m²','Sàn áp mái');}
 if(x.roof==='unknown')warn('Mái phủ chưa xác định; cần báo riêng.');
 else if(x.roof!=='none'){const q=val(x.roofArea,'Diện tích mái');if(q<=0)throw Error('Nhập diện tích mái tính giá.');if(x.roof==='metal')add('Mái tôn',q,f.metal,raw,'m²','Mái');else if(['japanese','thai'].includes(x.roof)&&['metal','tile','concrete'].includes(x.roofMaterial)){const typ=x.roof==='japanese'?'Mái Nhật':'Mái Thái';const mt={metal:'tôn',tile:'ngói',concrete:'BTCT'}[x.roofMaterial];add(typ+' '+mt+' (DT chiếu bằng)',q,f[x.roof]*f[x.roofMaterial],raw,'m²','Mái');}else throw Error('Chọn loại và vật liệu mái hợp lệ.');}
 const yard=val(x.yard,'Diện tích sân');if(yard>0){if(x.yardFoundation==='unknown')warn('Sân chưa xác định móng; cần xác nhận điều kiện tường bao và báo riêng.');else add('Sân có tường bao khoảng 2,2 m',yard,x.yardFoundation==='strip'?f.yardStrip:yard<15?f.yardSmall:f.yardLarge,raw,'m²','Sân');}
 add('Viền mái (báo riêng)',val(x.edge,'Diện tích viền mái'),f.edge,raw,'m²','Phần phụ');add('Nền BTCT M250 nâng cấp',val(x.slabUpgrade,'Diện tích nền nâng cấp'),f.slabUpgrade,raw,'m²','Phần phụ');
 const used=new Set();for(const e of x.extras||[]){if(!Number.isInteger(e.index)||!cfg.extras[e.index])throw Error('Chọn hạng mục ngoài gói.');if(used.has(e.index))throw Error('Hạng mục ngoài gói bị trùng. Gộp khối lượng vào một dòng.');used.add(e.index);const item=cfg.extras[e.index],qty=val(e.qty,'Khối lượng '+item.name);if(qty<=0)throw Error('Nhập khối lượng lớn hơn 0 cho '+item.name);add(item.name,qty,1,item.price,item.unit,'Bổ sung');}
 const other=val(x.otherCost,'Chi phí ngoài gói khác',1e12);if(other>0)add('Khoản ngoài gói khác đã xác nhận',1,1,other,'gói','Bổ sung');
 if(x.access!=='normal')warn('Điều kiện vận chuyển / mặt bằng cần khảo sát và xác nhận giá trước khi ký.');
 if(x.context==='inside')warn('Trong dự án: phí quản lý, ký quỹ và các điều kiện theo hồ sơ đã phê duyệt báo riêng.');
 if(x.package==='basic')warn('Gói cơ bản chưa gồm lan can cầu thang/ban công, tay vịn, đá cầu thang. Các hạng mục an toàn cần được bố trí và báo giá.');
 if(x.package==='raw')warn('Gói thô: chủ đầu tư cung cấp vật tư hoàn thiện và các hạng mục chuyên biệt theo Mục B.');
 if(x.pending&&x.pending.trim())warn('Khoản chờ xác nhận: '+x.pending.trim());
 if(x.extras&&x.extras.length)warn('Hạng mục bổ sung chỉ tính khi thực sự ngoài gói; xác nhận khối lượng và cấu hình trước khi ký.');
 const total=rows.reduce((s,r)=>s+r.amount,0);const area=rows.filter(r=>r.unit==='m²'&&r.group!=='Bổ sung').reduce((s,r)=>s+r.qty,0);
 let vat=null,grand=null;if(x.vat!==''&&x.vat!==null&&x.vat!==undefined){const rate=val(x.vat,'VAT',100);vat=Math.round(total*rate/100);grand=total+vat;}
 return{rows,warnings,total,floorArea,area,vat,grand,packageName:names[x.package],raw,base,location:x.location||cfg.region,context:x.context,version:cfg.version};
}
return {calculate,names};
});
