# إعداد الخدمات الخارجية — LAQI

هذا الملف يوثّق كل ما يحتاج حسابًا أو مفتاحًا من مالك المشروع. الكود جاهز للعمل فور إتمام هذه الخطوات، ولا توجد أي أسرار داخل المستودع.

## 1) Supabase (إلزامي لعمل المنصة)

1. أنشئ حسابًا/مشروعًا جديدًا باسم **LAQI** على https://supabase.com (الخطة المجانية تكفي للبداية؛ ملاحظة: الحد المجاني مشروعان نشطان عبر كل المنظمات، فإن كان لديك مشروعان نشطان فأوقف أحدهما مؤقتًا أو رقِّ الخطة).
2. اختر منطقة قريبة (Frankfurt `eu-central-1` مثلًا) وكلمة مرور قاعدة بيانات قوية واحفظها في مدير كلمات مرور — لا تضعها في الكود.
3. افتح **SQL Editor** والصق محتوى `supabase/schema.sql` كاملًا وشغّله مرة واحدة. ينشئ الجداول والعلاقات والفهارس وسياسات RLS وBuckets التخزين وRealtime والتصنيفات ومناطق إدلب.
4. من **Project Settings ← API** انسخ:
   - `Project URL`
   - مفتاح `anon` / `public`
   وضعهما في `js/config.js` ثم ادفع التعديل؛ سيُعاد نشر الموقع وبناء APK تلقائيًا.
5. **ممنوع** وضع مفتاح `service_role` في الواجهة أو المستودع أو التطبيق؛ فهو يتجاوز RLS.
6. من **Authentication ← URL Configuration** أضف:
   - Site URL: `https://mohammadlap.github.io/LAQI/`
   - Redirect URLs: `https://mohammadlap.github.io/LAQI/` و`com.laqi.app://` (لعودة تسجيل الدخول في تطبيق Android عند الحاجة).
7. من **Authentication ← Providers**: فعّل Email مع **Confirm email**، وفعّل Google بعد الخطوة التالية.

## 2) تسجيل الدخول عبر Google (اختياري لكنه مطلوب في المواصفات)

1. في Google Cloud Console أنشئ مشروعًا وفعّل OAuth consent screen.
2. أنشئ OAuth Client من نوع **Web application**.
3. أضف Authorized redirect URI الذي يعرضه Supabase في صفحة مزوّد Google (بصيغة `https://<project-ref>.supabase.co/auth/v1/callback`).
4. انسخ Client ID وClient Secret إلى Supabase ← Authentication ← Providers ← Google وفعّله. السر يبقى في Supabase فقط ولا يدخل المستودع.

## 3) إنشاء SuperAdmin (بطريقة آمنة)

1. سجّل حسابًا عاديًا من موقع LAQI بالبريد الذي تريده مشرفًا عامًا وأكّد البريد.
2. في Supabase SQL Editor نفّذ (مع استبدال البريد):

```sql
insert into public.admin_roles (user_id, role)
select id, 'superadmin' from auth.users where email = 'YOUR-EMAIL@example.com'
on conflict (user_id) do update set role = 'superadmin';
```

3. سجّل الخروج والدخول مجددًا؛ ستظهر لوحة الإدارة. لا توجد أي بيانات دخول إدارية في الكود أو المستودع.

## 4) Firebase Cloud Messaging — إشعارات Android (عند الحاجة)

الإشعارات داخل الموقع والتطبيق تعمل عبر Supabase دون Firebase. لإشعارات Push على Android:

1. أنشئ مشروع Firebase وأضف تطبيق Android بحزمة `com.laqi.app`.
2. نزّل `google-services.json` وضعه في `android/app/` محليًا — وهو مستبعد من Git في `.gitignore`، فلا ترفعه للمستودع العام.
3. لبناء CI مع FCM، خزّن محتواه في سر GitHub Actions باسم `GOOGLE_SERVICES_JSON` وأضف خطوة في workflow لكتابته قبل البناء، وأنشئ خدمة إرسال (Supabase Edge Function مثلًا) تستخدم مفتاح FCM من بيئة خادم آمنة فقط وتقرأ التوكنات من جدول `device_tokens`.
4. التطبيق يسجّل توكن الجهاز في `device_tokens` تلقائيًا عند توفر إضافة PushNotifications ومنح الإذن.

## 5) مفتاح توقيع Android الدائم (Release)

حتى يبقى تحديث التطبيق ممكنًا فوق النسخ السابقة، يجب توقيع كل إصدارات Release بالمفتاح نفسه:

1. ولّد مفتاحًا مرة واحدة واحفظه نسخًا احتياطيًا آمنًا خارج المستودع:

```bash
keytool -genkeypair -v -keystore laqi-release.keystore -alias laqi -keyalg RSA -keysize 2048 -validity 10000
```

2. في GitHub ← Settings ← Secrets and variables ← Actions أضف:
   - `ANDROID_KEYSTORE_BASE64`: ناتج `base64 -w0 laqi-release.keystore`
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS` (مثل `laqi`)
   - `ANDROID_KEY_PASSWORD`
3. عند وجود هذه الأسرار يبني workflow نسخة Release موقّعة ويتحقق منها بـ `apksigner`؛ وبدونها يبني APK Debug قابلًا للتثبيت والتجربة. **لا ترفع ملف keystore أو كلمات مروره إلى المستودع أبدًا** (مستبعد في `.gitignore`).

### أسماء الأسرار كما يقرأها `android.yml` حرفيًا

| السر | القيمة |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | محتوى ملف keystore بصيغة Base64 في سطر واحد |
| `ANDROID_KEYSTORE_PASSWORD` | كلمة مرور ملف keystore |
| `ANDROID_KEY_ALIAS` | اسم المفتاح داخل الملف (مثل `laqi`) |
| `ANDROID_KEY_PASSWORD` | كلمة مرور المفتاح نفسه |

- توليد Base64: لينكس/ماك `base64 -w0 laqi-release.keystore` (ماك: `base64 -i laqi-release.keystore | tr -d '\n'`)، وويندوز PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes('laqi-release.keystore'))`.
- وجود `ANDROID_KEYSTORE_BASE64` وحده هو ما يفعّل مسار Release في workflow؛ غيابه يعني APK Debug.
- بعد أول بناء موقّع، تحقق في سجل خطوة «Build release APK» من نجاح `apksigner verify`.
- **تحذير:** فقدان keystore أو كلمات مروره يعني عدم القدرة على تحديث التطبيق فوق النسخ المثبتة بنفس التوقيع؛ احفظ نسختين احتياطيتين خارج المستودع (مدير كلمات مرور + قرص خارجي).

## 6) GitHub Pages

من إعدادات المستودع ← Pages اختر Source: **GitHub Actions**. بعدها ينشر workflow `pages.yml` الموقع تلقائيًا عند كل دفع إلى `main` على https://mohammadlap.github.io/LAQI/

## 7) ملخص: ما الذي يحتاج اشتراكًا مدفوعًا؟

- Supabase: مجاني للبداية (مشروعان نشطان كحد أقصى)؛ الترقية اختيارية عند النمو.
- GitHub Pages وActions وReleases: مجانية للمستودع العام.
- Firebase FCM: مجاني.
- Google OAuth: مجاني.
- لا توجد خدمات مدفوعة إلزامية لإطلاق النسخة الأولى.

## 8) تفعيل المطابقة عبر RPC و«راقب منطقتي» على Supabase منشور

الكود يعمل قبل هذا التفعيل (مطابقة محلية بنفس الأوزان، ورسالة لطيفة في قسم المراقبة). للتفعيل على الخادم:

1. افتح Supabase ← SQL Editor.
2. شغّل **القسم 19** في نهاية `supabase/schema.sql` وحده (أو الملف كاملًا — فهو idempotent وآمن لإعادة التشغيل دون مساس بالبيانات).
3. ينشئ القسم: دالة `find_report_matches(p_report_id, p_limit)` (security invoker، أوزان 25/25/20/10/10/10) وفهارس مرشّحي المطابقة، وجدول `watch_subscriptions` مع RLS (كل مستخدم اشتراكاته فقط)، ونوع إشعار `watch`، وtrigger باسم `trg_notify_watch_subscribers` ينشئ إشعارًا داخل التطبيق عند بلاغ جديد مطابق (دون إشعار صاحب البلاغ نفسه).
4. لا حاجة لأي مفتاح إضافي في الواجهة، وممنوع وضع `service_role` فيها.
