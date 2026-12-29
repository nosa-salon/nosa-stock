// فاتورة الفرع كصورة (شراء أو بيع). الفاتورة فيها الصافي بس: المرتجع والمتحول مش بيظهروا.
const logo=new Image();logo.src='velora.jpg';
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch{return ''}};
function words(n){
  const u=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
  const t=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
  const h=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
  const low=x=>[h[Math.floor(x/100)],x%100<20?u[x%100]:[u[x%10],t[Math.floor(x%100/10)]].filter(Boolean).join(' و')].filter(Boolean).join(' و');
  const group=(x,one,two,many)=>!x?'':x===1?one:x===2?two:x%100>=3&&x%100<=10?low(x)+' '+many:low(x)+' '+one;
  return [group(Math.floor(n/1e6),'مليون','مليونان','ملايين'),group(Math.floor(n/1000)%1000,'ألف','ألفان','آلاف'),low(n%1000)].filter(Boolean).join(' و')||'صفر';
}
function rowsOf(br,buy){
  return items.map(t=>{
    let q=t.q[br];
    ops.forEach(o=>{if(o.at===br&&o.item===t.id&&o.s!=='wait'&&o.s!=='no'&&((o.k==='sale'&&!o.x)||o.k==='bad'))q+=o.q});
    return {id:t.id,n:t.n,q,p:+(buy?t.b:t.p)||0};
  }).filter(r=>r.q>0);
}
function paint(c,br,rows,name,paid){
  const H=294+81+rows.length*64+64+64+72+64+60,g=c.getContext('2d');c.width=1588;c.height=H;
  g.fillStyle='#fff';g.fillRect(0,0,1588,H);g.direction='rtl';g.textBaseline='middle';
  const text=(s,x,y,size=28,color='#111',align='center',max)=>{g.font='700 '+size+'px Cairo,Tahoma,sans-serif';g.fillStyle=color;g.textAlign=align;g.fillText(s,x,y,max)};
  const under=(s,y,size)=>{text(s,1535,y,size,'#222','right');g.fillRect(1535-g.measureText(s).width,y+size*.6,g.measureText(s).width,2)};
  if(logo.complete&&logo.naturalWidth)g.drawImage(logo,52,56,341,197);
  text('Velora Cosmetics',1535,100,40,'#222','right');
  under(new Date().toLocaleDateString('en-GB'),173,32);under('عميل / '+name,238,32);
  const X=[54,217,424,631,793,1311,1533];let y=294;
  const box=(a,b,h,bg)=>{if(bg){g.fillStyle=bg;g.fillRect(a,y,b-a,h)}g.strokeStyle='#3b1426';g.lineWidth=4;g.strokeRect(a,y,b-a,h)};
  const row=(cells,h,bg,color,size)=>{cells.forEach((v,i)=>{const a=X[5-i],b=X[6-i],num=i>1&&i<5&&!bg;box(a,b,h,bg);text(v,num?b-18:(a+b)/2,y+h/2,size,i===0&&!bg?'#a3123f':color,num?'right':'center',b-a-16)});y+=h};
  row(['كود الصنف','الاسم','الكمية','السعر','اجمالي','ملاحظات'],81,'#f3c3c5','#6d1b3a',30);
  rows.forEach(r=>row([mem('code:'+r.id),r.n,r.q,r.p.toFixed(2),r.q*r.p,''],64,'','#111',27));
  const total=rows.reduce((s,r)=>s+r.q*r.p,0),rest=total-paid;
  [['اجمالي',total,64,'#111',28],['المدفوع',paid,64,'#111',28],['المتبقي',rest,72,'#a3123f',34]].forEach(([a,v,h,col,size])=>{
    box(424,1533,h,'#fbeaec');box(217,424,h,'#fbeaec');box(54,217,h,'#fbeaec');
    text(a,978,y+h/2,size,col);text(v,406,y+h/2,size,col,'right');y+=h});
  box(217,1533,64);box(54,217,64);
  text('فقط '+words(Math.round(Math.abs(total)))+' جنيها لا غير',875,y+32,27,'#111','center',1290);
}
function openInvoice(br,buy){
  const rows=rowsOf(br,buy);if(!rows.length)return alert('مفيش أصناف على الفرع ده.');
  const miss=rows.filter(r=>!r.p).map(r=>r.n);
  if(miss.length)alert('الأصناف دي ملهاش سعر '+(buy?'شراء':'بيع')+':\n'+miss.join('\n'));
  const d=el('dialog');d.style.cssText='width:96%;max-width:800px;direction:rtl';
  const field=(label,val,save)=>{const l=el('label','',label),i=el('input');i.value=val;i.oninput=()=>{save(i.value);draw()};l.append(i);d.append(l)};
  let name=mem('cust:'+br)||'فرع '+places[br][1],paid=0;
  const c=el('canvas');c.style.width='100%';
  const draw=()=>paint(c,br,rows,name,paid);
  field('اسم العميل',name,v=>{name=v;mem('cust:'+br,v)});
  field('المدفوع','',v=>paid=+v||0);
  const codes=el('details');codes.append(el('summary','','أكواد الأصناف'));d.append(codes);
  rows.forEach(r=>{field(r.n,mem('code:'+r.id),v=>mem('code:'+r.id,v));codes.append(d.lastChild)});
  const send=el('button','','مشاركة / حفظ الصورة'),close=el('button','','قفل');
  send.onclick=()=>c.toBlob(b=>{
    const f=new File([b],'velora-'+(buy?'shera':'bee3')+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).catch(()=>{});
    const a=el('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click();
  });
  close.onclick=()=>d.remove();
  d.append(c,send,close);document.body.append(d);d.showModal();
  document.fonts.load('700 28px Cairo','ا').finally(draw);
}
