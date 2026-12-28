# خطوات التشغيل

## 1) قاعدة البيانات (console.firebase.google.com)
1. اعمل مشروع جديد.
2. Authentication ← Sign-in method ← فعّل Email/Password.
3. **مهم قبل الرفع:** Authentication ← Users ← Add user بإيميل mn7504216@gmail.com وباسورد جديد للتطبيق. ده حساب المدير.
4. Firestore Database ← Create database ← Production mode.
5. تبويب Rules: امسح اللي فيه والصق محتوى ملف firestore.rules ودوس Publish.
6. Project settings ← Your apps ← Web (</>) وانسخ firebaseConfig في ملف firebase-config.js.

## 2) الرفع على GitHub
1. اعمل Repository جديد (Public).
2. فك الضغط وارفع كل الملفات نفسها (مش الفولدر).
3. Settings ← Pages ← Deploy from a branch ← main ← Save.
4. في Firebase: Authentication ← Settings ← Authorized domains ← ضيف اسمك.github.io

## 3) أول دخول
ادخل بحساب المدير ودوس "ضيف الأصناف المبدئية"، وبعدها راجع الأرصدة والأسعار.

## ملاحظات
- ربح المبيعات بيتحسب بسعر الشراء الحالي.
- أي موظف مقبول يقدر يسجل عمليات في كل الفروع.
