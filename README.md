# روافد | RAWAFED

**الموقع الحيّ:** https://rawafed-dio.pages.dev
**الاستضافة:** Cloudflare Pages، اسم المشروع `rawafed-dio`

**المستودع ده هو المصدر من دلوقتي.** أي تعديل على الموقع يبدأ من هنا، والنشر بيحصل من هنا. مفيش تعديل مباشر على كلاودفلير بعد كده.

آخر مزامنة كاملة مع الموقع الحيّ: 2026-12-20.

## الملفات

الموقع ستاتيك (HTML/CSS/JS) من غير خطوة بناء. الملفات اللي في الجذر هي نفس الملفات اللي الموقع بيخدمها.

| المسار | إيه ده |
| --- | --- |
| `index.html` | الصفحة الرئيسية |
| `about/` `contact/` `privacy/` `terms/` | صفحات ثابتة (وفي نسخة `*.html` لكل واحدة، الاتنين بنفس المحتوى) |
| `guides/` | مكتبة الأدلة: content، courses، earning-online، freelance، scholarships، sira |
| `store/` | المتجر: index، cv، teacher، islamic |
| `opportunities/work-from-home/` | صفحة فرص العمل من البيت |
| `ideas/` | صفحة الأفكار |
| `en/` | النسخة الإنجليزية (home, about, contact, privacy, store, terms) |
| `assets/` | `app.js` و`site-tools.js` و`styles.css` |
| `sami-header.js` `sami-a11y.js` `sami-icons.js` `sami-icons.css` `sami-themes.css` `jq-brand.css` | الهيدر المعياري والأيقونات والثيمات |
| `files/` | ملفات المنتجات (قوالب السيرة الذاتية PDF و DOCX) |
| `d/99a1cfee1d6d/app.apk` | تطبيق روافد ستور |
| `icon-192.png` `icon-512.png` `favicon.ico` `og.png` `manifest.webmanifest` `sw.js` | أيقونات و PWA |
| `robots.txt` `sitemap.xml` `b16b31207b64618b55631559e7eee4ba.txt` | SEO وملف تحقق من محرك بحث |

كل صفحة موجودة مرتين: مرة `about.html` ومرة `about/index.html`. كلاودفلير بيحوّل `/about.html` لـ `/about/`، والاتنين بنفس المحتوى. سيبهم زي ما هما، لأن أي تغيير في الروابط بيكسر لينكات منشورة.

## النشر على Cloudflare Pages

الطريقة المعتمدة: `deploy.sh` من جذر المستودع.

```bash
bash deploy.sh --dry-run   # تجهيز وفحص من غير أي نشر
bash deploy.sh          # نشر فعلي
```

السكربت بيعمل أربع حاجات:

1. يرفض النشر لو فيه تعديلات مش متكومتة، إلا لو اشتغل بـ`--allow-dirty`.
2. يجهّز مجلد نشر مؤقت من غير الملفات الإدارية: `README.md`، `SITE.md`، `deploy.sh`، `_mirror-manifest.json`، `.github/`، وأي ملف `*.md`.
3. ينشر بـ`wrangler pages deploy --project-name rawafed-dio --branch main` ومعه رقم الكوميت ورسالته.
4. يتحقق بعد النشر: الرئيسية بترد 200 وفيها «روافد»، كل ملف منشور بيرد 200، والملفات الإدارية كلها بترد 404. ولو حاجة منها فشلت بيخرج بكود خطأ.

محتاج `CLOUDFLARE_API_TOKEN` بصلاحية **Cloudflare Pages: Edit**. التوكن في خزنة سامي، ومش موجود في المستودع.

- **اسم المشروع `rawafed-dio` بالظبط.** فيه مشروع تاني على نفس الحساب اسمه `rawafed` بيخدم موقع مختلف تمامًا (rawafed.pages.dev)، والنشر عليه بالغلط يبوّظه.
- اللينك بيفضل `https://rawafed-dio.pages.dev` لأنه مربوط باسم المشروع، مش بالنشرة.
- **مفيش نشر تلقائي مع كل push.** النشر قرار بيتاخد بالسكربت، مش نتيجة لرفع كوميت.

`_mirror-manifest.json` أثر قديم من عملية نسخ سابقة، وموجود على الموقع دلوقتي. أول نشر بـ`deploy.sh` هيشيله من الموقع لأنه مش بيتنشر، والسكربت بيتحقق من ده بعد النشر.

## قاعدة صريحة

**أي تعديل يبدأ من المستودع، والنشر من المستودع. مفيش تعديل مباشر على كلاودفلير بعد كده.**

لو حد عدّل على كلاودفلير من غير المستودع، المستودع هيبقى قديم والموقع هيبقى مختلف، وده اللي بيعمل لبس.

## أسرار ومفاتيح

- مفيش أي توكنات أو مفاتيح خاصة في المستودع، وما ينفعش تتحط. توكنات Cloudflare و GitHub في خزنة سامي.
- فيه مفتاح Web3Forms ظاهر في كود الصفحات (`695ce5bd-...`) في صفحات المتجر و`en/contact`. ده مفتاح عام بطبيعته، لأنه لازم يبقى في المتصفح عشان الفورم يشتغل، وهو ظاهر أصلًا في الموقع الحيّ.
- أي مفتاح جديد (بوابات دفع، API خاص) يتخزن في الخزنة، ويتحط في الكود كـ placeholder أو يتنده من سيرفر، مش نص صريح في المستودع.

## English

**Live site:** https://rawafed-dio.pages.dev
**Hosting:** Cloudflare Pages, project name `rawafed-dio`

**This repository is the source of truth.** Every change starts here and ships from here. No direct edits in the Cloudflare dashboard any more.

Static site (HTML/CSS/JS), no build step. The files at the root are exactly what the site serves. Each page exists twice (`about.html` and `about/index.html`) because Cloudflare Pages redirects `/about.html` to `/about/`; both copies are identical. Leave them alone: changing URLs breaks published links.

Deploy with `deploy.sh` from the repository root:

```bash
bash deploy.sh --dry-run   # stage and check, nothing is published
bash deploy.sh          # real deploy
```

The script refuses to run with uncommitted changes (unless `--allow-dirty`), stages a temporary directory without the admin files (`README.md`, `SITE.md`, `deploy.sh`, `_mirror-manifest.json`, `.github/`, any `*.md`), deploys with `wrangler pages deploy --project-name rawafed-dio --branch main` plus the commit hash and message, then verifies the live site: the home page returns 200 and contains "روافد", every deployed file returns 200, and every admin path returns 404. It exits non-zero if any check fails.

This needs a Cloudflare API token with Pages: Edit. The token lives in Sami's vault and never in this repo.

The project name is `rawafed-dio`. A different project named `rawafed` exists on the same account and serves an unrelated site (rawafed.pages.dev). Deploying to it by mistake would overwrite that site.

There is no auto-deploy on push. Publishing is a deliberate step taken with the script.

`_mirror-manifest.json` is an old artifact of a previous mirroring run and is currently still live. The first `deploy.sh` run removes it from the site because it is not deployed, and the script checks for that.

Rule: every edit starts in the repository and ships from the repository. Direct edits on Cloudflare are off.

Secrets: none are stored here and none belong here. The Web3Forms access key visible in the store pages and `en/contact` is a public form key by design, and it is already public on the live site.
