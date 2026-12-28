// زر «شرح» صغير جوه كل أيقونة. لتعديل الكلام غيّر النصوص هنا.
(()=>{
const T=[
['#book','حجوزات','تسجيل أوردرات العملاء ومتابعة استلامها.'],
['#tiles>button:first-child','كل الأماكن','رصيد كل صنف في المخزن والفروع مع بعض.'],
['#tiles>button:nth-child(n+2)','رصيد المكان','دوس على المكان عشان تشوف رصيده وتسجل العمليات المسموحة لك.'],
['#nav>button:nth-child(1)','المخزون','رصيد الأصناف، البحث، وإضافة صنف جديد.'],
['#nav>button:nth-child(2)','الأسعار','سعر الشراء وأقل وأعلى سعر بيع، وربح كل قطعة.'],
['#nav>button:nth-child(3)','لوحة المؤشرات','ملخص المبيعات والأرباح والرصيد والأصناف اللي قربت تخلص.'],
['#nav>button:nth-child(4)','الموافقات','طلبات الانضمام، والمرتجع والتالف المستني موافقة، والأعضاء.'],
['#list>.branch .acts','أزرار الصنف','تحويل: نقل قطع لمكان تاني.\nبيع: تسجيل بيع بالسعر والعدد.\nمرتجع للمخزن: رجوع قطع للمخزن.\nتالف: قطع باظت.\nاستبدال: العميل رجّع قطعة وأخد غيرها.\nإلغاء بيع: إلغاء آخر عملية بيع.\nمرتجع وتالف الموظف لازم المدير يوافق عليهم.'],
['[data-f="pending"]','لسه ما استلمش','الأوردرات اللي العميل لسه ما أخدهاش.'],
['[data-f="done"]','استلم','الأوردرات اللي العميل أخدها.'],
['[data-f="nopay"]','تحويل لسه ما اتأكدش','أوردرات مستنية تأكيد وصول المبلغ.'],
['[data-f="all"]','كل الأوردرات','بيعرض الأوردرات من غير تقسيم حسب الاستلام.'],
['#branchBar>button:nth-child(1)','المصنع','أوردرات لسه في المصنع.'],
['#branchBar>button:nth-child(2)','مع محمود','أوردرات خرجت مع محمود ولسه ما وصلتش الفرع.'],
['#branchBar>button:nth-child(n+3)','الفرع','أوردرات الفرع ده اللي لسه ما اتسلمتش.'],
['#factoryTitle','شاشة المصنع','متابعة الأوردرات: في المصنع، مع محمود، وفي الفروع.'],
['#cfgBox>summary','الإعدادات','أرقام التحويل والفروع.'],
['#staffBox>summary','حسابات الأدمن','إضافة الأدمن وتحديد صلاحياتهم.'],
['#list>article,#list>.order','أزرار الأوردر','تم الاستلام: العميل أخد الأوردر.\nوصل المبلغ: التحويل وصل.\nسلمته لمحمود: الأوردر خرج من المصنع معاه.\nسلمته للفرع: الأوردر وصل الفرع.\nصورة للواتساب: تجهيز صورة الأوردر وإرسالها.\nالأزرار بتظهر حسب صلاحيتك وحالة الأوردر.']
];
const css=document.createElement('style');
css.textContent='.hlp{display:block;width:fit-content;margin:6px auto 0;padding:0 10px;font:700 12px/1.8 Cairo,Tahoma,sans-serif;font-style:normal;border:1px solid currentColor;border-radius:99px;cursor:pointer}#hd{max-width:min(420px,90%);border-radius:16px;border:1px solid #c9a55c;direction:rtl;font-family:Cairo,Tahoma,sans-serif}#hd p{white-space:pre-line}';
document.head.append(css);
const d=document.createElement('dialog');d.id='hd';
d.innerHTML='<h3></h3><p></p><button type="button">تمام</button>';
document.body.append(d);
d.querySelector('button').onclick=()=>d.close();
function add(){
  T.forEach(([sel,title,text])=>document.querySelectorAll(sel).forEach(x=>{
    if(x.querySelector(':scope>.hlp'))return;
    const s=document.createElement('span');s.className='hlp';s.textContent='شرح';
    s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-label','شرح '+title);
    s.help=[title,text];x.append(s);
  }));
}
function open(e){
  const s=e.target.closest&&e.target.closest('.hlp');
  if(!s||(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;
  e.preventDefault();e.stopPropagation();
  d.querySelector('h3').textContent=s.help[0];d.querySelector('p').textContent=s.help[1];d.showModal();
}
addEventListener('click',open,true);addEventListener('keydown',open,true);
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
add();
})();
