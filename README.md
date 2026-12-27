# روافد | RAWAFED

**الموقع الرسمي:** https://samisaleh875-ai.github.io/rawafed/  
**الاستضافة المعتمدة:** GitHub Pages  
**المستودع:** https://github.com/samisaleh875-ai/rawafed  
**فرع التطوير والنشر:** `main`

هذا المستودع هو مصدر ملفات روافد. النطاق الرسمي للموقع هو GitHub Pages أعلاه. لا تستخدم نطاقات Cloudflare أو `pages.dev` باعتبارها روابط الموقع الرسمية، ولا تشغّل أي نشر يدوي إلى Cloudflare.

## بنية المشروع

الموقع ثابت مبني من HTML وCSS وJavaScript وملفات JSON، ولا يتطلب خطوة بناء عامة. أهم المسارات:

| المسار | الوظيفة |
|---|---|
| `index.html` | الصفحة الرئيسية ومركز روافد |
| `tools/` | بوصلة: دليل الأدوات |
| `sanad/` | سند |
| `projects/` | مشروعك |
| `eshtaghal/` | اشتغل من البيت |
| `store/` | المتجر |
| `assets/` و`data/` | ملفات الواجهة والبيانات |
| `manifest.webmanifest` | تعريف تطبيق روافد |
| `site.webmanifest` | تعريف تطبيق بوصلة داخل روافد |

## قواعد العمل

- التعديلات على فرع `main` فقط.
- النشر الرسمي عبر GitHub Pages.
- الموقع يعمل تحت المسار `/rawafed/`؛ لذلك يجب أن تراعي الروابط الداخلية هذا الأساس، وألا تستخدم مسارات جذرية مثل `/assets/...` دون بادئة المشروع.
- اختبر الشاشات الصغيرة والكبيرة، وروابط الصفحات والملفات، قبل اعتبار المهمة مكتملة.
- لا تضع مفاتيح سرية أو رموز وصول في ملفات الواجهة.
- لا تحذف محتوى أو روابط منشورة لمجرد إعادة تصميم الواجهة.

## ملاحظة عن إعدادات الاستضافة القديمة

قد توجد ملفات أو إجراءات عمل تاريخية تشير إلى Cloudflare. وجودها في المستودع لا يجعلها مسار نشر معتمدًا. لا تشغّل إجراء Cloudflare اليدوي ولا تغيّر إعدادات الاستضافة من خلاله؛ المرجع التشغيلي للموقع هو GitHub Pages.

## English

Official production URL: https://samisaleh875-ai.github.io/rawafed/  
Hosting: GitHub Pages. Development branch: `main`.

This is a static HTML/CSS/JavaScript/JSON project served from the `/rawafed/` project base. Keep internal paths project-base-aware, test desktop and mobile layouts, preserve published URLs and content, and do not use legacy Cloudflare deployment workflows.
