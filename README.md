# لاقِي LAQI

**لاقِي... لأن لكل مفقود صاحبًا يبحث عنه.**

منصة إلكترونية خدمية للمفقودات والموجودات، موجّهة للأفراد، تبدأ في **إدلب – سوريا** وقابلة للتوسع إلى جميع المناطق والدول. الموقع وتطبيق Android يعملان على قاعدة البيانات والخدمات نفسها.

- 🌐 الموقع: https://mohammadlap.github.io/LAQI/
- 📱 تنزيل Android (APK): https://github.com/mohammadlap/LAQI/releases/download/v1.0.0/LAQI.apk
- 💻 المستودع: https://github.com/mohammadlap/LAQI

<p align="center">
  <img src="docs/laqi-share-card.png" alt="بطاقة مشاركة لاقِي — رمز QR لتنزيل التطبيق ورمز لتجربته من المتصفح" width="420">
</p>

## الميزات

- بلاغات **مفقود / موجود** بصور متعددة وتصنيفات ولون وعلامة تجارية وتاريخ ومحافظة ومنطقة وموقع تقريبي على الخريطة.
- **بحث متقدم** بالكلمات والتصنيف والمنطقة والتاريخ واللون والعلامة ونوع البلاغ، وعرض البلاغات القريبة.
- **مطابقة ذكية** بين المفقود والموجود: التصنيف 25٪، الوصف 25٪، الموقع 20٪، اللون 10٪، التاريخ 10٪، العلامة 10٪ — مع عرض نسبة التشابه. المطابقة اقتراح فقط وليست إثبات ملكية.
- **خرائط** OpenStreetMap + Leaflet، ولا تُحفظ أو تُعرض إحداثيات دقيقة أبدًا (تُقرَّب قبل الحفظ).
- **محادثات فورية** (Supabase Realtime) نصًا وصورًا بين أصحاب البلاغات، دون كشف البريد أو الهاتف.
- **استعادة منظمة**: طلب استعادة، أسئلة تحقق من الملكية، قبول/رفض، وتأكيد من الطرفين قبل اعتبار الغرض مستعادًا.
- **إشعارات** داخل التطبيق (بلاغ مشابه، رسالة، طلب استعادة، تحديث حالة) ودعم إشعارات Android عبر Firebase عند إعداده.
- **قصص نجاح** لا تُنشر إلا بموافقة أصحاب العلاقة ومراجعة الإدارة.
- **لوحة إدارة** كاملة: إحصائيات، مستخدمون وإيقاف المخالفين، بلاغات، تصنيفات ومناطق، بلاغات المحتوى، قصص النجاح، مشرفون وصلاحيات، وسجل عمليات (Audit Log).
- عربي RTL / إنجليزي LTR، وضع فاتح وداكن، Mobile First (Bottom Navigation للهاتف، Header للكمبيوتر).

## التقنيات

HTML5 + CSS3 + JavaScript (ES6+) أصلي دون أطر واجهات، وSupabase كخدمة Backend متكاملة (PostgreSQL، Auth، Storage، Realtime، Row Level Security)، وCapacitor لتطبيق Android، وLeaflet/OpenStreetMap للخرائط.

## التشغيل محليًا

```bash
npm install
npm start          # يخدم الموقع محليًا على المنفذ 8080
```

بدون إعداد Supabase يعرض التطبيق شاشة إعداد واضحة ولا يستخدم أي بيانات تجريبية.

## إعداد Supabase (مرة واحدة)

1. أنشئ مشروع Supabase جديدًا خاصًا بـ LAQI.
2. افتح **SQL Editor** وشغّل محتوى [`supabase/schema.sql`](supabase/schema.sql) كاملًا (جداول، RLS، Storage، Realtime، تصنيفات ومناطق إدلب).
3. من **Project Settings ← API** انسخ `Project URL` ومفتاح `anon/public` إلى [`js/config.js`](js/config.js). هاتان قيمتان عامّتان آمنتان للنشر مع تفعيل RLS.
4. **لا تضع مفتاح `service_role` في الواجهة أو المستودع أبدًا.**
5. فعّل تأكيد البريد وGoogle OAuth من **Authentication ← Providers**، وأضف روابط الموقع والتطبيق إلى Redirect URLs.

التفاصيل الكاملة (Google، Firebase/FCM، مفتاح توقيع Android، إنشاء SuperAdmin، GitHub Pages) في [`docs/EXTERNAL-SETUP.md`](docs/EXTERNAL-SETUP.md).

## Android

```bash
npm install
npm run build:web
npx cap add android   # أول مرة فقط إن لم يوجد مجلد android
npm run cap:sync
npx cap open android
```

عند كل دفع إلى `main` يبني GitHub Actions ملف `LAQI.apk` ويرفعه إلى إصدار `v1.0.0` ليبقى رابط التنزيل ثابتًا ومحدّثًا. التوقيع بمفتاح Release دائم يتم عبر أسرار GitHub Actions الموثقة في ملف الإعداد الخارجي؛ وبدونها يُبنى APK قابل للتثبيت بمفتاح Debug.

## النشر

- **الموقع**: GitHub Actions ينشر إلى GitHub Pages تلقائيًا عند كل دفع إلى `main` (`.github/workflows/pages.yml`).
- **APK**: `.github/workflows/android.yml`.

## الأمان والخصوصية

- RLS مفعّلة على جميع الجداول، وسياسات دقيقة للمالك والطرفين والإدارة.
- لا يُخزَّن البريد أو الهاتف في الملف العام، ولا يظهر للآخرين.
- الموقع تقريبي فقط؛ الإحداثيات الدقيقة لا تُحفظ.
- رفع الصور مقيّد بالنوع والحجم (≤5MB) وبمجلد المستخدم.
- لا أسرار في المستودع: مفاتيح التوقيع و`google-services.json` و`.env` مستبعدة في `.gitignore`.

---

# LAQI (English)

**LAQI — because every lost item has an owner searching for it.**

A community Lost & Found platform for individuals, starting in **Idlib, Syria**, built to expand to all regions and countries. The website and the Android app share the same database and services.

- 🌐 Website: https://mohammadlap.github.io/LAQI/
- 📱 Android APK: https://github.com/mohammadlap/LAQI/releases/download/v1.0.0/LAQI.apk

Features: lost/found reports with photos and approximate map location, advanced search, smart matching (category 25%, description 25%, location 20%, color 10%, date 10%, brand 10% — a suggestion, never proof of ownership), Leaflet/OpenStreetMap, realtime in-app chat without exposing contact details, structured recovery with ownership verification and two-party confirmation, notifications, moderated success stories, and a full admin panel with audit log. Arabic RTL / English LTR, light/dark themes, mobile-first.

Stack: vanilla HTML5/CSS3/ES6+ JavaScript, Supabase (PostgreSQL, Auth, Storage, Realtime, RLS), Capacitor for Android.

Setup: create a Supabase project, run `supabase/schema.sql` in the SQL Editor, copy the Project URL and anon/public key into `js/config.js` (never the `service_role` key), enable email confirmation and Google OAuth. Full external setup (Google, Firebase/FCM, Android release signing, SuperAdmin creation, GitHub Pages) is documented in [`docs/EXTERNAL-SETUP.md`](docs/EXTERNAL-SETUP.md).

License: MIT.
