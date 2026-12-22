/*
 * إعدادات تطبيق «لاقِي» LAQI — App configuration
 * =================================================
 * SUPABASE_URL و SUPABASE_ANON_KEY قيمتان عامّتان (public) آمنتان للنشر
 * في كود الواجهة، بشرط تفعيل سياسات Row Level Security (RLS) في Supabase؛
 * فالحماية الحقيقية للبيانات تكون من تلك السياسات لا من إخفاء المفتاح.
 * يُملأ هذان الحقلان بعد إنشاء مشروع Supabase الخاص بالتطبيق.
 *
 * ⚠️ ممنوع منعًا باتًا وضع مفتاح service_role هنا أو في أي كود يعمل في
 * المتصفح؛ فهو مفتاح إداري يتجاوز RLS ولا يُستخدم إلا في بيئة خادم آمنة.
 *
 * SUPABASE_URL and SUPABASE_ANON_KEY are public values, safe to ship in
 * front-end code as long as Row Level Security (RLS) policies are enabled;
 * real data protection comes from those policies, not from hiding the key.
 * Fill both in after creating the app's Supabase project.
 *
 * ⚠️ NEVER put the service_role key here or in any browser code: it is an
 * admin key that bypasses RLS and belongs only on a secure server.
 */
window.LAQI_CONFIG = {
  SUPABASE_URL: 'https://ybucajflapxyllcmsmaz.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_UBTtCn1TXGGgALFMMgFDZg_dv_gAXit',
  APP_NAME: 'LAQI',
  DEFAULT_LANG: 'ar',
  // مركز الخريطة الافتراضي: إدلب [خط العرض، خط الطول]
  DEFAULT_CENTER: [35.93, 36.63],
  DEFAULT_ZOOM: 11,
  // يُفعَّل بعد إعداد Google OAuth في Supabase
  GOOGLE_AUTH_ENABLED: false,
  // بيانات التواصل مع المطوّر (تظهر في تذييل الموقع والتطبيق)
  DEVELOPER: {
    name: 'محمد الشيخ',
    whatsapp: '963944349692',
    telegram: '',
    facebook: 'https://www.facebook.com/profile.php?id=100069691036714',
    instagram: 'mh_m.d6',
    email: ''
  }
};
