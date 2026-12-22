/* LAQI (لاقِي) — لأن لكل مفقود صاحبًا يبحث عنه
   SPA أصلي HTML/CSS/JS + Supabase (Auth/PostgreSQL/Storage/Realtime/RLS) + Leaflet.
   لا بيانات تجريبية: عند غياب إعداد Supabase تظهر شاشة إعداد واضحة. */
'use strict';

/* ================= i18n ================= */
const I18N = {
ar:{dir:'rtl',brand:'لاقِي',slogan:'لاقِي... لأن لكل مفقود صاحبًا يبحث عنه',home:'الرئيسية',reports:'البلاغات',map:'الخريطة',stories:'قصص النجاح',chats:'المحادثات',notifications:'الإشعارات',favorites:'المفضلة',profile:'حسابي',admin:'الإدارة',newReport:'بلاغ جديد',login:'تسجيل الدخول',register:'إنشاء حساب',logout:'تسجيل الخروج',logoutAll:'الخروج من كل الأجهزة',search:'ابحث عن غرض مفقود أو موجود…',searchBtn:'بحث',lost:'مفقود',found:'موجود',all:'الكل',nearMe:'القريبة مني',latest:'أحدث البلاغات',viewAll:'عرض الكل',howTitle:'كيف يعمل لاقِي؟',how1:'أنشئ بلاغًا',how1d:'صِف الغرض المفقود أو الموجود مع صورة وموقع تقريبي.',how2:'طابِق وتواصل',how2d:'نقترح البلاغات المتشابهة وتتواصل داخليًا دون كشف بياناتك.',how3:'استعِد بأمان',how3d:'تحقق من الملكية بأسئلة خاصة ثم أكّد الاستعادة من الطرفين.',statsReports:'بلاغ',statsRecovered:'غرض مستعاد',statsUsers:'مستخدم',title:'العنوان',description:'الوصف التفصيلي',category:'التصنيف',color:'اللون',brandName:'العلامة التجارية',eventDate:'تاريخ الفقد / العثور',governorate:'المحافظة',area:'المنطقة',photos:'الصور (حتى 5، كل صورة ≤ 5MB)',extra:'بيانات إضافية (اختياري)',verifyQ:'أسئلة التحقق من الملكية (اختياري — لا تُعرض للعامة في التفاصيل؟ تُعرض للطالب ليجيب عنها)',pickLocation:'حدّد الموقع التقريبي على الخريطة',approxNote:'نقرّب الإحداثيات قبل الحفظ فلا يُحفظ موقعك الدقيق أبدًا.',submit:'نشر البلاغ',save:'حفظ',cancel:'إلغاء',edit:'تعديل',del:'حذف',close:'إغلاق البلاغ',reopen:'إعادة فتح',markRecovered:'تعليم كمستعاد',active:'نشط',closed:'مغلق',recovered:'مستعاد',share:'مشاركة',fav:'حفظ في المفضلة',unfav:'إزالة من المفضلة',flag:'إبلاغ عن محتوى',startChat:'مراسلة صاحب البلاغ',requestRecovery:'طلب استعادة',matches:'بلاغات محتملة المطابقة',matchNote:'نسبة التشابه اقتراح للمساعدة فقط وليست إثباتًا للملكية.',similarity:'التشابه',email:'البريد الإلكتروني',password:'كلمة المرور',newPassword:'كلمة المرور الجديدة',name:'الاسم',bio:'نبذة',avatar:'الصورة الشخصية',google:'المتابعة عبر Google',googleSoon:'تسجيل الدخول عبر Google قيد التفعيل قريبًا — استخدم البريد الإلكتروني حاليًا.',forgot:'نسيت كلمة المرور؟',sendReset:'إرسال رابط الاستعادة',noAccount:'ليس لديك حساب؟',haveAccount:'لديك حساب؟',checkEmail:'تحقق من بريدك لتفعيل الحساب ثم سجّل الدخول.',resetSent:'أُرسل رابط استعادة كلمة المرور إلى بريدك.',welcome:'مرحبًا بعودتك',myReports:'بلاغاتي',filters:'تصفية',from:'من تاريخ',to:'إلى تاريخ',type:'النوع',apply:'تطبيق',reset:'تصفير',noResults:'لا نتائج مطابقة.',empty:'لا شيء هنا بعد.',loading:'جارٍ التحميل…',error:'حدث خطأ',loginRequired:'سجّل الدخول للمتابعة.',offline:'أنت غير متصل بالإنترنت — ستعمل بعض الميزات عند عودة الاتصال.',setupTitle:'إعداد Supabase مطلوب',setupBody:'لم يُربط المشروع بعد بقاعدة بيانات. أنشئ مشروع Supabase، شغّل supabase/schema.sql في SQL Editor، ثم املأ SUPABASE_URL و SUPABASE_ANON_KEY في js/config.js. التفاصيل في docs/EXTERNAL-SETUP.md. لا نعرض بيانات وهمية.',send:'إرسال',typeMessage:'اكتب رسالة…',attachImage:'إرفاق صورة',noChats:'لا محادثات بعد. ابدأ من صفحة بلاغ.',unread:'غير مقروء',markAllRead:'تعليم الكل كمقروء',recoveryTitle:'طلب استعادة',answers:'إجابات أسئلة التحقق',message:'رسالة لصاحب البلاغ',sendRequest:'إرسال الطلب',accept:'قبول',reject:'رفض',confirmReceived:'أؤكد الاستعادة',pending:'قيد الانتظار',accepted:'مقبول',rejected:'مرفوض',completed:'مكتمل',cancelled:'ملغي',incomingRequests:'طلبات استعادة واردة',myRequests:'طلباتي',storyTitle:'شارك قصة نجاح',consent:'أوافق صراحة على نشر قصتي بعد مراجعة الإدارة.',submitStory:'إرسال القصة',storyPending:'أُرسلت قصتك وستُنشر بعد موافقة الإدارة.',users:'المستخدمون',suspend:'إيقاف',activate:'تفعيل',suspended:'موقوف',flags:'بلاغات المحتوى',resolve:'حلّ',dismiss:'تجاهل',admins:'المشرفون',audit:'سجل العمليات',addCategory:'إضافة تصنيف',addArea:'إضافة منطقة',slug:'المعرّف (slug)',nameAr:'الاسم بالعربية',nameEn:'الاسم بالإنجليزية',icon:'أيقونة (رمز)',role:'الدور',userId:'معرّف المستخدم (UUID)',add:'إضافة',remove:'إزالة',distance:'يبعد',km:'كم',details:'التفاصيل',reportedOn:'نُشر',confirmDelete:'حذف نهائي؟ لا يمكن التراجع.',savedOk:'تم الحفظ بنجاح.',deletedOk:'تم الحذف.',imageTooBig:'صورة أكبر من 5MB أو نوع غير مدعوم.',maxPhotos:'الحد الأقصى 5 صور.',fillRequired:'املأ الحقول المطلوبة.',privacyNote:'لا نعرض بريدك أو هاتفك أو موقعك الدقيق لأي مستخدم آخر.',session:'الجلسة',published:'منشورة',approve:'اعتماد',rejectStory:'رفض',open:'مفتوح',resolved:'محلول',dismissed:'متجاهل',conversations:'المحادثات',requests:'طلبات الاستعادة',lostCount:'مفقودة',foundCount:'موجودة',recoveredCount:'مستعادة',flagReason:'سبب الإبلاغ',flagSent:'شكرًا، سيُراجع البلاغ.',ownReport:'هذا بلاغك',chatAbout:'محادثة حول',you:'أنت',setNewPassword:'تعيين كلمة مرور جديدة',updatePassword:'تحديث كلمة المرور',passwordUpdated:'حُدّثت كلمة المرور.',heroSub:'منصة خدمية للمفقودات والموجودات — تبدأ في إدلب، سوريا، وقابلة للتوسع لكل المناطق والدول.',ctaLost:'فقدت شيئًا',ctaFound:'وجدت شيئًا',or:'أو',ctaLostDesc:'انشر بلاغًا وسنطابقه مع الموجودات',ctaFoundDesc:'ساعد صاحبها بالعثور عليها',matchBreakdown:'تفصيل التشابه',catScore:'التصنيف',descScore:'الوصف',locScore:'الموقع',colorScore:'اللون',dateScore:'التاريخ',brandScore:'العلامة'},
en:{dir:'ltr',brand:'LAQI',slogan:'LAQI… because every lost item has an owner searching for it',home:'Home',reports:'Reports',map:'Map',stories:'Success stories',chats:'Chats',notifications:'Notifications',favorites:'Favorites',profile:'My account',admin:'Admin',newReport:'New report',login:'Sign in',register:'Create account',logout:'Sign out',logoutAll:'Sign out everywhere',search:'Search for a lost or found item…',searchBtn:'Search',lost:'Lost',found:'Found',all:'All',nearMe:'Near me',latest:'Latest reports',viewAll:'View all',howTitle:'How LAQI works',how1:'Post a report',how1d:'Describe the lost or found item with a photo and approximate location.',how2:'Match & chat',how2d:'We suggest similar reports; chat internally without exposing your details.',how3:'Recover safely',how3d:'Verify ownership with private questions, then both sides confirm.',statsReports:'Reports',statsRecovered:'Recovered items',statsUsers:'Users',title:'Title',description:'Detailed description',category:'Category',color:'Color',brandName:'Brand',eventDate:'Date lost / found',governorate:'Governorate',area:'Area',photos:'Photos (up to 5, each ≤ 5MB)',extra:'Extra details (optional)',verifyQ:'Ownership verification questions (optional — shown to the claimant to answer)',pickLocation:'Pick the approximate location on the map',approxNote:'Coordinates are rounded before saving; your exact location is never stored.',submit:'Publish report',save:'Save',cancel:'Cancel',edit:'Edit',del:'Delete',close:'Close report',reopen:'Reopen',markRecovered:'Mark recovered',active:'Active',closed:'Closed',recovered:'Recovered',share:'Share',fav:'Save to favorites',unfav:'Remove from favorites',flag:'Report content',startChat:'Message the reporter',requestRecovery:'Request recovery',matches:'Possible matches',matchNote:'Similarity is a helpful suggestion only, not proof of ownership.',similarity:'Similarity',email:'Email',password:'Password',newPassword:'New password',name:'Name',bio:'Bio',avatar:'Profile photo',google:'Continue with Google',googleSoon:'Google sign-in is being enabled soon — please use email for now.',forgot:'Forgot password?',sendReset:'Send reset link',noAccount:'No account yet?',haveAccount:'Already have an account?',checkEmail:'Check your email to confirm your account, then sign in.',resetSent:'A password reset link was sent to your email.',welcome:'Welcome back',myReports:'My reports',filters:'Filters',from:'From date',to:'To date',type:'Type',apply:'Apply',reset:'Reset',noResults:'No matching results.',empty:'Nothing here yet.',loading:'Loading…',error:'Something went wrong',loginRequired:'Please sign in to continue.',offline:'You are offline — some features resume when connection returns.',setupTitle:'Supabase setup required',setupBody:'This deployment is not connected to a database yet. Create a Supabase project, run supabase/schema.sql in the SQL Editor, then fill SUPABASE_URL and SUPABASE_ANON_KEY in js/config.js. See docs/EXTERNAL-SETUP.md. We never show fake data.',send:'Send',typeMessage:'Type a message…',attachImage:'Attach image',noChats:'No chats yet. Start from a report page.',unread:'Unread',markAllRead:'Mark all read',recoveryTitle:'Recovery request',answers:'Answers to verification questions',message:'Message to the reporter',sendRequest:'Send request',accept:'Accept',reject:'Reject',confirmReceived:'I confirm recovery',pending:'Pending',accepted:'Accepted',rejected:'Rejected',completed:'Completed',cancelled:'Cancelled',incomingRequests:'Incoming recovery requests',myRequests:'My requests',storyTitle:'Share a success story',consent:'I explicitly consent to publishing my story after admin review.',submitStory:'Submit story',storyPending:'Your story was sent and will be published after admin approval.',users:'Users',suspend:'Suspend',activate:'Activate',suspended:'Suspended',flags:'Content flags',resolve:'Resolve',dismiss:'Dismiss',admins:'Admins',audit:'Audit log',addCategory:'Add category',addArea:'Add area',slug:'Slug',nameAr:'Arabic name',nameEn:'English name',icon:'Icon (symbol)',role:'Role',userId:'User ID (UUID)',add:'Add',remove:'Remove',distance:'away',km:'km',details:'Details',reportedOn:'Posted',confirmDelete:'Delete permanently? This cannot be undone.',savedOk:'Saved successfully.',deletedOk:'Deleted.',imageTooBig:'Image over 5MB or unsupported type.',maxPhotos:'Maximum 5 photos.',fillRequired:'Please fill required fields.',privacyNote:'We never show your email, phone, or exact location to other users.',session:'Session',published:'Published',approve:'Approve',rejectStory:'Reject',open:'Open',resolved:'Resolved',dismissed:'Dismissed',conversations:'Conversations',requests:'Recovery requests',lostCount:'Lost',foundCount:'Found',recoveredCount:'Recovered',flagReason:'Reason for flagging',flagSent:'Thanks, this will be reviewed.',ownReport:'This is your report',chatAbout:'Chat about',you:'You',setNewPassword:'Set a new password',updatePassword:'Update password',passwordUpdated:'Password updated.',heroSub:'A community service for lost & found — starting in Idlib, Syria, ready to expand everywhere.',ctaLost:'I lost something',ctaFound:'I found something',or:'or',ctaLostDesc:'Post a report and we will match it with found items',ctaFoundDesc:'Help its owner find it',matchBreakdown:'Similarity breakdown',catScore:'Category',descScore:'Description',locScore:'Location',colorScore:'Color',dateScore:'Date',brandScore:'Brand'}
};
let lang = localStorage.getItem('laqi_lang') || (window.LAQI_CONFIG && window.LAQI_CONFIG.DEFAULT_LANG) || 'ar';
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.ar[k] || k;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const fmtDate = d => d ? new Date(d).toLocaleDateString(lang==='ar'?'ar-SY':'en-GB',{year:'numeric',month:'short',day:'numeric'}) : '—';
const roundCoord = v => Math.round(v*100)/100; // ~1.1km تقريب — لا موقع دقيق
function haversine(a,b,c,d){const R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;const h=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h));}

/* ================= الحالة والاتصال ================= */
const cfg = window.LAQI_CONFIG || {};
const configured = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
let sb = null, user = null, profile = null, adminRole = null;
let categories = [], areas = [], savedIds = new Set(), unreadCount = 0;
let realtimeChannels = [];
if (configured) sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY,
  {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}});

function toast(msg, type=''){ const w=$('#toastWrap'); if(!w) return;
  const el=document.createElement('div'); el.className='toast '+type; el.textContent=msg; w.appendChild(el);
  setTimeout(()=>el.remove(), 4200); }
function fail(e){ console.error(e); toast((e && e.message) || t('error'), 'error'); }
function loading(){ $('#app').innerHTML = `<section class="container page"><div class="skeleton-hero"></div>
  <div class="cards-grid">${'<div class="skeleton-card"><div class="skeleton-media"></div><div class="skeleton-line w70"></div><div class="skeleton-line w45"></div></div>'.repeat(6)}</div></section>`; }
function requireAuth(){ if(!user){ toast(t('loginRequired')); location.hash='#/login'; return false;} return true; }

/* ================= الثيم واللغة والشبكة ================= */
function applyTheme(){ const th=localStorage.getItem('laqi_theme')|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  document.documentElement.dataset.theme=th;
  const m=$('meta[name=theme-color]'); if(m) m.content = th==='dark' ? '#0b2423' : '#0e7c7b'; }
function applyLang(){ document.documentElement.lang=lang; document.documentElement.dir=I18N[lang].dir;
  const map={'app.name':'brand','app.offline':'offline','nav.home':'home','nav.reports':'reports','nav.map':'map','nav.stories':'stories','nav.chats':'chats','nav.account':'profile','nav.newReport':'newReport','nav.notifications':'notifications','nav.search':'searchBtn','nav.language':'profile','nav.theme':'profile','app.slogan':'slogan'};
  $$('[data-i18n]').forEach(el=>{ el.textContent=t(map[el.dataset.i18n]||el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el=>{ el.setAttribute('aria-label',t(map[el.dataset.i18nAria]||el.dataset.i18nAria)); });
  const b=$('#langBtn'); if(b) b.textContent = lang==='ar' ? 'EN' : 'عربي'; }
function applyOffline(){ const b=$('#offlineBanner'); if(b){ b.hidden=navigator.onLine; const sp=b.querySelector('span'); if(sp) sp.textContent=t('offline'); } }
addEventListener('online',applyOffline); addEventListener('offline',applyOffline);

/* ================= تحميل مرجعي ================= */
async function loadRefs(){
  const [c,a] = await Promise.all([
    sb.from('categories').select('*').eq('is_active',true).order('sort_order'),
    sb.from('areas').select('*').eq('is_active',true).order('governorate').order('name_ar')]);
  categories = c.data||[]; areas = a.data||[];
}
const catName = id => { const c=categories.find(x=>x.id===id); return c ? (lang==='ar'?c.name_ar:c.name_en) : '—'; };
const catIcon = id => { const c=categories.find(x=>x.id===id); return c ? (c.icon||'📦') : '📦'; };
const areaName = id => { const a=areas.find(x=>x.id===id); return a ? (lang==='ar'?a.name_ar:a.name_en) : ''; };
const governorates = () => [...new Set(areas.map(a=>a.governorate))];
async function loadSaved(){ savedIds=new Set(); if(!user) return;
  const {data}=await sb.from('saved_reports').select('report_id').eq('user_id',user.id);
  (data||[]).forEach(r=>savedIds.add(r.report_id)); }
async function refreshUnread(){ const b=$('#notifBadge'); if(!user){unreadCount=0; if(b)b.hidden=true; return;}
  const {count}=await sb.from('notifications').select('*',{count:'exact',head:true}).eq('user_id',user.id).eq('is_read',false);
  unreadCount=count||0; if(b){ b.hidden=!unreadCount; b.textContent=unreadCount>99?'99+':unreadCount; } }
async function loadMe(){
  if(!user){ profile=null; adminRole=null; return; }
  const [{data:p},{data:r}] = await Promise.all([
    sb.from('profiles').select('*').eq('id',user.id).maybeSingle(),
    sb.from('admin_roles').select('role').eq('user_id',user.id).maybeSingle()]);
  profile=p; adminRole=r?r.role:null;
  const ab=$('#accountBtn'); if(ab){ ab.title = profile?.display_name || t('profile'); ab.href = user ? '#/profile' : '#/login'; }
  const al=$('#adminLink'); if(al) al.hidden = !adminRole;
}

/* ================= مكوّنات عرض ================= */
const typeBadge = r => `<span class="badge ${r.type}">${t(r.type)}</span>`;
const statusBadge = r => r.status!=='active' ? `<span class="badge status-${r.status}">${t(r.status)}</span>` : '';
function reportCard(r, dist){
  const img = (r.images&&r.images[0]) ? `<img class="report-img" src="${esc(r.images[0])}" alt="" loading="lazy">`
    : `<div class="report-img placeholder"><span>${catIcon(r.category_id)}</span></div>`;
  const place = [r.governorate, r.area_id?areaName(r.area_id):''].filter(Boolean).join(' — ');
  return `<article class="card report-card">
    <a href="#/report/${r.id}" class="report-media">${img}
      <span class="media-badges">${typeBadge(r)}${statusBadge(r)}</span>
      ${dist!=null?`<span class="dist-pill">${dist.toFixed(1)} ${t('km')}</span>`:''}
    </a>
    <div class="report-body">
      <a href="#/report/${r.id}" class="report-title"><h3>${esc(r.title)}</h3></a>
      <p class="meta-row"><span class="meta-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg></span>${esc(place||'—')}</p>
      <p class="meta-row"><span class="meta-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span>${fmtDate(r.event_date)}
        <span class="cat-chip">${catIcon(r.category_id)} ${esc(catName(r.category_id))}</span></p>
    </div></article>`;
}
const emptyState = msg => `<div class="empty-state"><div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M8.5 11h5"/></svg></div><p>${esc(msg||t('empty'))}</p></div>`;
function modal(html){ const r=$('#modalRoot'); r.innerHTML=`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  $('.modal-backdrop',r).addEventListener('click',e=>{ if(e.target.classList.contains('modal-backdrop')) closeModal(); }); }
function closeModal(){ $('#modalRoot').innerHTML=''; }
window.closeModal = closeModal;

/* رفع صور مع تحقق نوع/حجم؛ المسار يبدأ بـ uid لتوافق سياسات Storage */
async function uploadImages(files, bucket, max=5){
  const urls=[]; const ok=['image/jpeg','image/png','image/webp','image/gif'];
  for(const f of [...files].slice(0,max)){
    if(!ok.includes(f.type) || f.size>5*1024*1024) throw new Error(t('imageTooBig'));
    const ext=(f.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');
    const path=`${user.id}/${crypto.randomUUID()}.${ext}`;
    const {error}=await sb.storage.from(bucket).upload(path,f,{contentType:f.type});
    if(error) throw error;
    if(bucket==='chat-images'){ // باكت خاص: رابط موقّع طويل الأمد للمحادثة
      const {data,error:e2}=await sb.storage.from(bucket).createSignedUrl(path,60*60*24*365);
      if(e2) throw e2; urls.push(data.signedUrl);
    } else urls.push(sb.storage.from(bucket).getPublicUrl(path).data.publicUrl);
  }
  return urls;
}

/* ================= المطابقة الذكية (الأوزان الدقيقة المطلوبة) ================= */
const normWords = s => new Set(String(s||'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(w=>w.length>2));
function matchScore(a,b){ // a,b بلاغان متقابلان lost/found
  const parts={category:0,description:0,location:0,color:0,date:0,brand:0};
  if(a.category_id && a.category_id===b.category_id) parts.category=25;
  const wa=normWords(a.title+' '+a.description), wb=normWords(b.title+' '+b.description);
  const inter=[...wa].filter(w=>wb.has(w)).length, union=new Set([...wa,...wb]).size||1;
  parts.description=Math.round(25*inter/union);
  if(a.area_id && a.area_id===b.area_id) parts.location=20;
  else if(a.governorate && a.governorate===b.governorate) parts.location=12;
  if(a.approx_lat!=null && b.approx_lat!=null){
    const d=haversine(+a.approx_lat,+a.approx_lng,+b.approx_lat,+b.approx_lng);
    parts.location=Math.max(parts.location, d<2?20:d<5?16:d<10?12:d<25?7:d<50?3:0);
  }
  if(a.color && b.color && a.color.trim().toLowerCase()===b.color.trim().toLowerCase()) parts.color=10;
  if(a.brand && b.brand && a.brand.trim().toLowerCase()===b.brand.trim().toLowerCase()) parts.brand=10;
  if(a.event_date && b.event_date){
    const days=Math.abs((new Date(a.event_date)-new Date(b.event_date))/864e5);
    parts.date = days<=1?10:days<=3?8:days<=7?6:days<=14?4:days<=30?2:0;
  }
  const total=Object.values(parts).reduce((s,v)=>s+v,0);
  return {total, parts};
}
async function findMatches(report, limit=6){
  const opposite = report.type==='lost' ? 'found' : 'lost';
  const {data,error}=await sb.from('reports').select('*').eq('type',opposite).eq('status','active')
    .neq('user_id',report.user_id).order('created_at',{ascending:false}).limit(200);
  if(error) throw error;
  return (data||[]).map(r=>({report:r,...matchScore(report,r)}))
    .filter(m=>m.total>=40).sort((x,y)=>y.total-x.total).slice(0,limit);
}
async function notifyMatches(report){ // إشعار أصحاب البلاغات المشابهة عند الإنشاء
  try{ const ms=await findMatches(report,10);
    if(!ms.length) return;
    await sb.from('notifications').insert(ms.map(m=>({
      user_id:m.report.user_id, actor_id:user.id, type:'match',
      title:t('matches'), body:`${report.title} — ${m.total}%`,
      link:'#/report/'+report.id, related_report_id:report.id})));
  }catch(e){ console.warn('match notify',e); }
}
function matchHtml(m){
  const p=m.parts;
  const row=(label,v,max)=>`<div class="break-row"><span>${label}</span>
    <span class="break-track"><span class="break-fill" style="width:${Math.round(v/max*100)}%"></span></span>
    <strong>${v}/${max}</strong></div>`;
  return `<div class="card match-card">${reportCard(m.report)}
    <div class="match-foot">
      <div class="match-ring" style="--pct:${m.total}"><span>${m.total}%</span></div>
      <div class="match-detail"><strong>${t('similarity')}</strong>
      ${row(t('catScore'),p.category,25)}${row(t('descScore'),p.description,25)}
      ${row(t('locScore'),p.location,20)}${row(t('colorScore'),p.color,10)}
      ${row(t('dateScore'),p.date,10)}${row(t('brandScore'),p.brand,10)}
      </div></div></div>`;
}

/* ================= الصفحات: الرئيسية والبحث ================= */
async function pageHome(){
  loading();
  const [{data:latest},{count:total},{count:recovered}] = await Promise.all([
    sb.from('reports').select('*').eq('status','active').order('created_at',{ascending:false}).limit(8),
    sb.from('reports').select('*',{count:'exact',head:true}),
    sb.from('reports').select('*',{count:'exact',head:true}).eq('status','recovered')]);
  const palette=['#0e7c7b','#f59e0b','#6366f1','#ec4899','#0ea5e9','#22c55e','#a855f7','#f43f5e','#14b8a6'];
  $('#app').innerHTML=`
  <section class="container"><div class="hero">
    <span class="hero-orb h1" aria-hidden="true"></span><span class="hero-orb h2" aria-hidden="true"></span>
    <span class="hero-orb h3" aria-hidden="true"></span>
    <div class="hero-content">
      <span class="hero-kicker"><img src="assets/icon.svg" alt="" width="22" height="22"> ${t('brand')} · LAQI</span>
      <h1>${t('slogan')}</h1><p class="hero-sub">${t('heroSub')}</p>
      <form id="heroSearch" class="hero-search">
        <span class="search-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></span>
        <input name="q" type="search" placeholder="${t('search')}" aria-label="${t('searchBtn')}" enterkeyhint="search">
        <button class="btn amber" type="submit">${t('searchBtn')}</button></form>
      <div class="cta-duo">
        <a class="cta-card lost-cta" href="#/new?type=lost">
          <span class="cta-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v3l2 2"/></svg></span>
          <span class="cta-text"><strong>${t('ctaLost')}</strong><small>${t('ctaLostDesc')}</small></span>
          <span class="cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-7-7 7 7 7"/></svg></span></a>
        <a class="cta-card found-cta" href="#/new?type=found">
          <span class="cta-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><path d="m9 10 2 2 4-4"/></svg></span>
          <span class="cta-text"><strong>${t('ctaFound')}</strong><small>${t('ctaFoundDesc')}</small></span>
          <span class="cta-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-7-7 7 7 7"/></svg></span></a>
      </div>
      <div class="stats-row">
        <div class="stat"><strong>${total||0}</strong><span>${t('statsReports')}</span></div>
        <div class="stat"><strong>${recovered||0}</strong><span>${t('statsRecovered')}</span></div>
        <div class="stat"><strong>${categories.length}</strong><span>${t('category')}</span></div>
      </div>
    </div></div></section>
  <section class="container page">
    <div class="section-head"><h2>${t('category')}</h2></div>
    <div class="cat-grid">${categories.map((c,i)=>`
      <a class="cat-tile" href="#/reports?category=${c.id}" style="--tile:${palette[i%palette.length]}">
        <span class="cat-ic">${c.icon||'📦'}</span>
        <span>${esc(lang==='ar'?c.name_ar:c.name_en)}</span></a>`).join('')}</div>
    <div class="section-head"><h2>${t('latest')}</h2><a class="view-all" href="#/reports">${t('viewAll')}</a></div>
    ${(latest&&latest.length)?`<div class="cards-grid">${latest.map(r=>reportCard(r)).join('')}</div>`:emptyState()}
    <div class="section-head"><h2>${t('howTitle')}</h2></div>
    <div class="steps-grid">
      ${[1,2,3].map(i=>`<div class="card step-card"><span class="step-num">${i}</span>
        <h3>${t('how'+i)}</h3><p class="muted">${t('how'+i+'d')}</p></div>`).join('')}
    </div>
    <div class="privacy-banner"><span class="privacy-ic">🔒</span><p>${t('privacyNote')}</p></div>
  </section>`;
  $('#heroSearch').addEventListener('submit',e=>{e.preventDefault();
    location.hash='#/reports?q='+encodeURIComponent(new FormData(e.target).get('q')||'');});
}

function filterForm(p){
  const sel=(name,opts,val)=>`<select name="${name}"><option value="">${t('all')}</option>${opts.map(o=>`<option value="${esc(o.v)}" ${String(o.v)===String(val||'')?'selected':''}>${esc(o.label)}</option>`).join('')}</select>`;
  return `<form id="filters" class="card pad filters">
    <div class="field grow"><label>${t('searchBtn')}</label><input name="q" type="search" value="${esc(p.get('q')||'')}" placeholder="${t('search')}"></div>
    <div class="field"><label>${t('type')}</label>${sel('type',[{v:'lost',label:t('lost')},{v:'found',label:t('found')}],p.get('type'))}</div>
    <div class="field"><label>${t('category')}</label>${sel('category',categories.map(c=>({v:c.id,label:(c.icon||'')+' '+(lang==='ar'?c.name_ar:c.name_en)})),p.get('category'))}</div>
    <div class="field"><label>${t('governorate')}</label>${sel('governorate',governorates().map(g=>({v:g,label:g})),p.get('governorate'))}</div>
    <div class="field"><label>${t('area')}</label>${sel('area',areas.map(a=>({v:a.id,label:(lang==='ar'?a.name_ar:a.name_en)+' — '+a.governorate})),p.get('area'))}</div>
    <div class="field"><label>${t('color')}</label><input name="color" value="${esc(p.get('color')||'')}"></div>
    <div class="field"><label>${t('brandName')}</label><input name="brand" value="${esc(p.get('brand')||'')}"></div>
    <div class="field"><label>${t('from')}</label><input name="from" type="date" value="${esc(p.get('from')||'')}"></div>
    <div class="field"><label>${t('to')}</label><input name="to" type="date" value="${esc(p.get('to')||'')}"></div>
    <div class="row gap"><button class="btn primary" type="submit">${t('apply')}</button>
    <a class="btn ghost" href="#/reports">${t('reset')}</a>
    <button class="btn amber" type="button" id="nearBtn">📍 ${t('nearMe')}</button></div></form>`;
}
async function queryReports(p){
  let q=sb.from('reports').select('*').eq('status','active').order('created_at',{ascending:false}).limit(100);
  const kw=(p.get('q')||'').trim().replace(/[%_,()]/g,' ');
  if(kw) q=q.or(`title.ilike.%${kw}%,description.ilike.%${kw}%,brand.ilike.%${kw}%,color.ilike.%${kw}%`);
  if(p.get('type')) q=q.eq('type',p.get('type'));
  if(p.get('category')) q=q.eq('category_id',p.get('category'));
  if(p.get('governorate')) q=q.eq('governorate',p.get('governorate'));
  if(p.get('area')) q=q.eq('area_id',p.get('area'));
  if(p.get('color')) q=q.ilike('color','%'+p.get('color')+'%');
  if(p.get('brand')) q=q.ilike('brand','%'+p.get('brand')+'%');
  if(p.get('from')) q=q.gte('event_date',p.get('from'));
  if(p.get('to')) q=q.lte('event_date',p.get('to'));
  const {data,error}=await q; if(error) throw error; return data||[];
}
async function pageReports(params){
  loading();
  const list=await queryReports(params);
  $('#app').innerHTML=`<section class="container page"><h1>${t('reports')}</h1>
    ${filterForm(params)}<div id="results">
    ${list.length?`<div class="cards-grid">${list.map(r=>reportCard(r)).join('')}</div>`:emptyState(t('noResults'))}</div></section>`;
  $('#filters').addEventListener('submit',e=>{e.preventDefault();
    const fd=new FormData(e.target), p=new URLSearchParams();
    for(const [k,v] of fd) if(v) p.set(k,v);
    location.hash='#/reports?'+p.toString();});
  $('#nearBtn').addEventListener('click',()=>{
    if(!navigator.geolocation) return toast(t('error'),'error');
    navigator.geolocation.getCurrentPosition(async pos=>{
      const {latitude:la,longitude:lo}=pos.coords;
      const withDist=list.filter(r=>r.approx_lat!=null)
        .map(r=>({r,d:haversine(la,lo,+r.approx_lat,+r.approx_lng)})).sort((a,b)=>a.d-b.d);
      $('#results').innerHTML = withDist.length
        ? `<div class="cards-grid">${withDist.map(x=>reportCard(x.r,x.d)).join('')}</div>` : emptyState(t('noResults'));
    },e=>fail(e),{timeout:10000});
  });
}

/* ================= الخريطة ================= */
let leafletMap=null;
async function pageMap(){
  loading();
  const {data}=await sb.from('reports').select('*').eq('status','active')
    .not('approx_lat','is',null).order('created_at',{ascending:false}).limit(300);
  $('#app').innerHTML=`<section class="container page"><div class="row between wrap">
    <h1>${t('map')}</h1><button class="btn amber" id="nearMapBtn">📍 ${t('nearMe')}</button></div>
    <p class="muted small">${t('approxNote')}</p><div id="map" class="map"></div>
    <div id="nearList" class="mt"></div></section>`;
  if(!window.L){ $('#map').innerHTML=emptyState(t('error')); return; }
  const center=cfg.DEFAULT_CENTER||[35.93,36.63];
  leafletMap=L.map('map').setView(center,cfg.DEFAULT_ZOOM||11);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {attribution:'© OpenStreetMap contributors',maxZoom:18}).addTo(leafletMap);
  (data||[]).forEach(r=>{
    L.marker([+r.approx_lat,+r.approx_lng]).addTo(leafletMap)
      .bindPopup(`<strong>${esc(r.title)}</strong><br>${t(r.type)} · ${esc(catName(r.category_id))}<br><a href="#/report/${r.id}">${t('details')}</a>`);
  });
  $('#nearMapBtn').addEventListener('click',()=>{
    if(!navigator.geolocation) return toast(t('error'),'error');
    navigator.geolocation.getCurrentPosition(pos=>{
      const {latitude:la,longitude:lo}=pos.coords;
      leafletMap.setView([la,lo],13);
      L.circle([la,lo],{radius:300}).addTo(leafletMap);
      const near=(data||[]).map(r=>({r,d:haversine(la,lo,+r.approx_lat,+r.approx_lng)}))
        .sort((a,b)=>a.d-b.d).slice(0,12);
      $('#nearList').innerHTML=near.length?`<div class="cards-grid">${near.map(x=>reportCard(x.r,x.d)).join('')}</div>`:emptyState(t('noResults'));
    },e=>fail(e),{timeout:10000});
  });
}

/* ================= تفاصيل البلاغ ================= */
async function pageReport(id){
  loading();
  const {data:r,error}=await sb.from('reports').select('*').eq('id',id).maybeSingle();
  if(error) throw error;
  if(!r){ $('#app').innerHTML=`<section class="container page">${emptyState(t('noResults'))}</section>`; return; }
  const {data:owner}=await sb.from('profiles').select('display_name,avatar_url').eq('id',r.user_id).maybeSingle();
  const mine=user && user.id===r.user_id, saved=savedIds.has(r.id);
  const imgs=(r.images||[]).map(u=>`<img class="gallery-img" src="${esc(u)}" alt="" loading="lazy">`).join('');
  $('#app').innerHTML=`<section class="container page">
    <div class="row gap wrap">${typeBadge(r)}${statusBadge(r)}
      <span class="chip">${catIcon(r.category_id)} ${esc(catName(r.category_id))}</span></div>
    <h1>${esc(r.title)}</h1>
    <p class="muted">${owner?esc(owner.display_name||''):''} · ${t('reportedOn')} ${fmtDate(r.created_at)}</p>
    ${imgs?`<div class="gallery">${imgs}</div>`:''}
    <div class="card pad"><p>${esc(r.description)}</p>
      <table class="kv">
      ${r.color?`<tr><td>${t('color')}</td><td>${esc(r.color)}</td></tr>`:''}
      ${r.brand?`<tr><td>${t('brandName')}</td><td>${esc(r.brand)}</td></tr>`:''}
      <tr><td>${t('eventDate')}</td><td>${fmtDate(r.event_date)}</td></tr>
      <tr><td>${t('area')}</td><td>${esc(r.governorate||'')}${r.area_id?' — '+esc(areaName(r.area_id)):''}</td></tr>
      ${r.extra&&r.extra.note?`<tr><td>${t('extra')}</td><td>${esc(r.extra.note)}</td></tr>`:''}
      </table>
      ${r.approx_lat!=null?`<div id="miniMap" class="map small-map"></div><p class="muted small">${t('approxNote')}</p>`:''}
    </div>
    <div class="row gap wrap mt">
      <button class="btn ghost" id="shareBtn">↗ ${t('share')}</button>
      ${user&&!mine?`<button class="btn ghost" id="favBtn">${saved?'★ '+t('unfav'):'☆ '+t('fav')}</button>
      <button class="btn primary" id="chatBtn">💬 ${t('startChat')}</button>
      ${r.status==='active'?`<button class="btn amber" id="recoverBtn">${t('requestRecovery')}</button>`:''}
      <button class="btn ghost danger-text" id="flagBtn">⚑ ${t('flag')}</button>`:''}
      ${mine?`<span class="chip">${t('ownReport')}</span>
      <a class="btn ghost" href="#/edit/${r.id}">${t('edit')}</a>
      ${r.status==='active'?`<button class="btn ghost" id="closeBtn">${t('close')}</button>
      <button class="btn primary" id="recoveredBtn">${t('markRecovered')}</button>`
      :`<button class="btn ghost" id="reopenBtn">${t('reopen')}</button>`}
      <button class="btn danger" id="deleteBtn">${t('del')}</button>`:''}
      ${!user?`<a class="btn primary" href="#/login">${t('login')}</a>`:''}
    </div>
    <div id="matchesBox" class="mt"></div>
  </section>`;
  if(r.approx_lat!=null && window.L){
    const m=L.map('miniMap',{scrollWheelZoom:false}).setView([+r.approx_lat,+r.approx_lng],13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(m);
    L.circle([+r.approx_lat,+r.approx_lng],{radius:800}).addTo(m);
  }
  $('#shareBtn').addEventListener('click',async()=>{
    const url=location.href, data={title:r.title,text:`${t(r.type)}: ${r.title} — LAQI`,url};
    try{
      const Cap=window.Capacitor?.Plugins?.Share;
      if(Cap) await Cap.share(data);
      else if(navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(url); toast(t('savedOk')); }
    }catch(e){ if(e.name!=='AbortError') fail(e); }
  });
  const on=(id,fn)=>{const el=$(id); if(el) el.addEventListener('click',()=>fn().catch(fail));};
  on('#favBtn',async()=>{
    if(savedIds.has(r.id)){ await sb.from('saved_reports').delete().eq('user_id',user.id).eq('report_id',r.id); savedIds.delete(r.id); }
    else { const {error}=await sb.from('saved_reports').insert({user_id:user.id,report_id:r.id}); if(error)throw error; savedIds.add(r.id); }
    pageReport(r.id);
  });
  on('#chatBtn',async()=>{ const cid=await startConversation(r); location.hash='#/chat/'+cid; });
  on('#flagBtn',async()=>{
    modal(`<h3>${t('flag')}</h3><form id="flagForm"><div class="field"><label>${t('flagReason')}</label>
      <textarea name="reason" required rows="3"></textarea></div>
      <div class="row gap"><button class="btn primary">${t('send')}</button>
      <button type="button" class="btn ghost" onclick="closeModal()">${t('cancel')}</button></div></form>`);
    $('#flagForm').addEventListener('submit',async e=>{e.preventDefault();
      const {error}=await sb.from('reports_flags').insert({report_id:r.id,reporter_id:user.id,
        reason:new FormData(e.target).get('reason')});
      if(error) return fail(error); closeModal(); toast(t('flagSent'));});
  });
  on('#recoverBtn',async()=>{
    modal(`<h3>${t('recoveryTitle')}</h3>
      ${r.verification_questions?`<p class="card pad">${esc(r.verification_questions)}</p>`:''}
      <form id="recForm">
      <div class="field"><label>${t('answers')}</label><textarea name="answers" rows="3" required></textarea></div>
      <div class="field"><label>${t('message')}</label><textarea name="message" rows="2"></textarea></div>
      <p class="muted small">${t('matchNote')}</p>
      <div class="row gap"><button class="btn amber">${t('sendRequest')}</button>
      <button type="button" class="btn ghost" onclick="closeModal()">${t('cancel')}</button></div></form>`);
    $('#recForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
      const {error}=await sb.from('recovery_requests').insert({report_id:r.id,requester_id:user.id,
        owner_id:r.user_id,answers:fd.get('answers'),message:fd.get('message')});
      if(error) return fail(error); closeModal(); toast(t('savedOk'));});
  });
  const setStatus=async s=>{ const {error}=await sb.from('reports').update({status:s}).eq('id',r.id);
    if(error)throw error; toast(t('savedOk')); pageReport(r.id); };
  on('#closeBtn',()=>setStatus('closed')); on('#reopenBtn',()=>setStatus('active'));
  on('#recoveredBtn',()=>setStatus('recovered'));
  on('#deleteBtn',async()=>{ if(!confirm(t('confirmDelete')))return;
    const {error}=await sb.from('reports').delete().eq('id',r.id); if(error)throw error;
    toast(t('deletedOk')); location.hash='#/reports'; });
  if(r.status==='active'){ try{ const ms=await findMatches(r);
    $('#matchesBox').innerHTML=`<h2>${t('matches')}</h2><p class="muted small">${t('matchNote')}</p>`+
      (ms.length?`<div class="cards-grid">${ms.map(matchHtml).join('')}</div>`:emptyState(t('noResults')));
  }catch(e){ console.warn(e); } }
}

/* ================= إنشاء / تعديل بلاغ ================= */
async function pageReportForm(params, editId){
  if(!requireAuth()) return;
  let r=null;
  if(editId){ const {data}=await sb.from('reports').select('*').eq('id',editId).maybeSingle();
    r=data; if(!r||r.user_id!==user.id){ toast(t('error'),'error'); location.hash='#/reports'; return; } }
  const type=r?r.type:(params.get('type')==='found'?'found':'lost');
  $('#app').innerHTML=`<section class="container page narrow">
    <h1>${r?t('edit'):t('newReport')}</h1>
    <form id="reportForm" class="card pad">
      <div class="field"><label>${t('type')} *</label>
        <div class="row gap">
          <label class="radio-chip"><input type="radio" name="type" value="lost" ${type==='lost'?'checked':''}> ${t('lost')}</label>
          <label class="radio-chip"><input type="radio" name="type" value="found" ${type==='found'?'checked':''}> ${t('found')}</label>
        </div></div>
      <div class="field"><label>${t('title')} *</label><input name="title" required maxlength="120" value="${esc(r?.title||'')}"></div>
      <div class="field"><label>${t('category')} *</label><select name="category_id" required>
        ${categories.map(c=>`<option value="${c.id}" ${r?.category_id===c.id?'selected':''}>${c.icon||''} ${esc(lang==='ar'?c.name_ar:c.name_en)}</option>`).join('')}</select></div>
      <div class="field"><label>${t('description')} *</label><textarea name="description" required rows="4">${esc(r?.description||'')}</textarea></div>
      <div class="form-grid">
        <div class="field"><label>${t('color')}</label><input name="color" value="${esc(r?.color||'')}"></div>
        <div class="field"><label>${t('brandName')}</label><input name="brand" value="${esc(r?.brand||'')}"></div>
        <div class="field"><label>${t('eventDate')} *</label><input name="event_date" type="date" required value="${esc(r?.event_date||new Date().toISOString().slice(0,10))}"></div>
        <div class="field"><label>${t('governorate')} *</label><select name="governorate" id="govSel" required>
          ${governorates().map(g=>`<option ${r?.governorate===g?'selected':''}>${esc(g)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('area')}</label><select name="area_id" id="areaSel"></select></div>
      </div>
      <div class="field"><label>${t('photos')}</label>
        ${r?.images?.length?`<div class="gallery">${r.images.map(u=>`<img class="gallery-img" src="${esc(u)}" alt="">`).join('')}</div>`:''}
        <input name="photos" type="file" accept="image/*" multiple></div>
      <div class="field"><label>${t('pickLocation')}</label><div id="pickMap" class="map small-map"></div>
        <p class="muted small">${t('approxNote')}</p></div>
      <div class="field"><label>${t('extra')}</label><textarea name="note" rows="2">${esc(r?.extra?.note||'')}</textarea></div>
      <div class="field"><label>${t('verifyQ')}</label><textarea name="verification_questions" rows="2">${esc(r?.verification_questions||'')}</textarea></div>
      <button class="btn primary lg block" type="submit">${r?t('save'):t('submit')}</button>
    </form></section>`;
  const govSel=$('#govSel'), areaSel=$('#areaSel');
  const fillAreas=()=>{ areaSel.innerHTML=`<option value="">—</option>`+areas.filter(a=>a.governorate===govSel.value)
    .map(a=>`<option value="${a.id}" ${r?.area_id===a.id?'selected':''}>${esc(lang==='ar'?a.name_ar:a.name_en)}</option>`).join(''); };
  govSel.addEventListener('change',fillAreas); fillAreas();
  let lat=r?.approx_lat!=null?+r.approx_lat:null, lng=r?.approx_lng!=null?+r.approx_lng:null;
  if(window.L){
    const center=lat!=null?[lat,lng]:(cfg.DEFAULT_CENTER||[35.93,36.63]);
    const m=L.map('pickMap').setView(center,12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(m);
    let marker=lat!=null?L.marker([lat,lng]).addTo(m):null;
    m.on('click',e=>{ lat=roundCoord(e.latlng.lat); lng=roundCoord(e.latlng.lng);
      if(marker) marker.setLatLng([lat,lng]); else marker=L.marker([lat,lng]).addTo(m); });
    const geoBtn=document.createElement('button'); geoBtn.type='button'; geoBtn.className='btn ghost sm';
    geoBtn.textContent='📍 '+t('nearMe');
    geoBtn.onclick=()=>navigator.geolocation?.getCurrentPosition(p=>{
      lat=roundCoord(p.coords.latitude); lng=roundCoord(p.coords.longitude);
      m.setView([lat,lng],13); if(marker)marker.setLatLng([lat,lng]); else marker=L.marker([lat,lng]).addTo(m);
    },fail);
    $('#pickMap').after(geoBtn);
  }
  $('#reportForm').addEventListener('submit',async e=>{
    e.preventDefault(); const fd=new FormData(e.target); const btn=e.target.querySelector('[type=submit]');
    btn.disabled=true;
    try{
      const files=fd.getAll('photos').filter(f=>f&&f.size>0);
      if(files.length>5) throw new Error(t('maxPhotos'));
      let images=r?.images||[];
      if(files.length) images=[...images,...await uploadImages(files,'report-images',5-images.length)].slice(0,5);
      const payload={user_id:user.id,type:fd.get('type'),title:fd.get('title').trim(),
        category_id:fd.get('category_id'),description:fd.get('description').trim(),
        color:fd.get('color')||null,brand:fd.get('brand')||null,event_date:fd.get('event_date'),
        governorate:fd.get('governorate'),area_id:fd.get('area_id')||null,
        approx_lat:lat,approx_lng:lng,images,
        extra:{note:fd.get('note')||''},verification_questions:fd.get('verification_questions')||null};
      let saved;
      if(r){ const {data,error}=await sb.from('reports').update(payload).eq('id',r.id).select().single();
        if(error)throw error; saved=data; }
      else{ const {data,error}=await sb.from('reports').insert(payload).select().single();
        if(error)throw error; saved=data; notifyMatches(saved); }
      toast(t('savedOk')); location.hash='#/report/'+saved.id;
    }catch(err){ fail(err); btn.disabled=false; }
  });
}

/* ================= المصادقة ================= */
function authShell(inner){ $('#app').innerHTML=`<section class="container auth-page">
  <div class="auth-hero">
    <span class="hero-orb h1" aria-hidden="true"></span><span class="hero-orb h2" aria-hidden="true"></span>
    <span class="hero-orb h3" aria-hidden="true"></span>
    <div class="auth-brand">
      <span class="auth-logo-tile"><img src="assets/icon.svg" alt="LAQI" class="auth-logo"></span>
      <h1>${t('brand')} <span class="auth-latin">LAQI</span></h1>
      <p>${t('slogan')}</p>
    </div>
  </div>
  <div class="card auth-card">${inner}
  <p class="privacy-line"><span>🔒</span> ${t('privacyNote')}</p></div></section>`; }
const inputWrap=(icon,input)=>`<div class="input-wrap"><span class="input-ic">${icon}</span>${input}</div>`;
const ICON_MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>', ICON_LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/></svg>', ICON_USER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>';
function googleBtn(){ return `<div class="divider"><span>${t('or')}</span></div>
  <button class="btn google-btn block" id="googleBtn" type="button"><svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg><span>${t('google')}</span></button>`; }
function bindGoogle(){ const b=$('#googleBtn'); if(b) b.addEventListener('click',async()=>{
  if(!window.LAQI_CONFIG?.GOOGLE_AUTH_ENABLED){ toast(t('googleSoon')); return; }
  const {error}=await sb.auth.signInWithOAuth({provider:'google',
    options:{redirectTo:location.origin+location.pathname}});
  if(error) fail(error); }); }
function pageLogin(){
  if(user){ location.hash='#/profile'; return; }
  authShell(`<form id="loginForm">
    <div class="field"><label>${t('email')}</label>${inputWrap(ICON_MAIL,`<input name="email" type="email" required autocomplete="email" placeholder="name@example.com" dir="ltr">`)}</div>
    <div class="field"><label>${t('password')}</label>${inputWrap(ICON_LOCK,`<input name="password" type="password" required autocomplete="current-password" placeholder="••••••••">`)}</div>
    <button class="btn primary block lg">${t('login')}</button></form>
    ${googleBtn()}
    <p class="auth-links"><a href="#/forgot">${t('forgot')}</a></p>
    <p class="auth-links muted">${t('noAccount')} <a href="#/register">${t('register')}</a></p>`);
  bindGoogle();
  $('#loginForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    const {error}=await sb.auth.signInWithPassword({email:fd.get('email'),password:fd.get('password')});
    if(error) return fail(error); toast(t('welcome')); location.hash='#/';});
}
function pageRegister(){
  if(user){ location.hash='#/profile'; return; }
  authShell(`<form id="regForm">
    <div class="field"><label>${t('name')}</label>${inputWrap(ICON_USER,`<input name="name" required autocomplete="name">`)}</div>
    <div class="field"><label>${t('email')}</label>${inputWrap(ICON_MAIL,`<input name="email" type="email" required autocomplete="email" placeholder="name@example.com" dir="ltr">`)}</div>
    <div class="field"><label>${t('password')}</label>${inputWrap(ICON_LOCK,`<input name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="••••••••">`)}</div>
    <button class="btn primary block lg">${t('register')}</button></form>
    ${googleBtn()}
    <p class="auth-links muted">${t('haveAccount')} <a href="#/login">${t('login')}</a></p>`);
  bindGoogle();
  $('#regForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    const {data,error}=await sb.auth.signUp({email:fd.get('email'),password:fd.get('password'),
      options:{data:{display_name:fd.get('name')},emailRedirectTo:location.origin+location.pathname}});
    if(error) return fail(error);
    toast(data.session?t('welcome'):t('checkEmail')); location.hash=data.session?'#/':'#/login';});
}
function pageForgot(){
  authShell(`<form id="forgotForm">
    <div class="field"><label>${t('email')}</label>${inputWrap(ICON_MAIL,`<input name="email" type="email" required placeholder="name@example.com" dir="ltr">`)}</div>
    <button class="btn primary block lg">${t('sendReset')}</button></form>
    <p class="auth-links"><a href="#/login">${t('login')}</a></p>`);
  $('#forgotForm').addEventListener('submit',async e=>{e.preventDefault();
    const {error}=await sb.auth.resetPasswordForEmail(new FormData(e.target).get('email'),
      {redirectTo:location.origin+location.pathname+'#/reset-password'});
    if(error) return fail(error); toast(t('resetSent')); location.hash='#/login';});
}
function pageResetPassword(){
  authShell(`<h2 class="text-center">${t('setNewPassword')}</h2><form id="resetForm">
    <div class="field"><label>${t('newPassword')}</label>${inputWrap(ICON_LOCK,`<input name="password" type="password" required minlength="8" autocomplete="new-password" placeholder="••••••••">`)}</div>
    <button class="btn primary block lg">${t('updatePassword')}</button></form>`);
  $('#resetForm').addEventListener('submit',async e=>{e.preventDefault();
    const {error}=await sb.auth.updateUser({password:new FormData(e.target).get('password')});
    if(error) return fail(error); toast(t('passwordUpdated')); location.hash='#/profile';});
}

/* ================= الملف الشخصي والمفضلة ================= */
async function pageProfile(){
  if(!requireAuth()) return; loading();
  const [{data:mine},{data:reqIn},{data:reqOut}] = await Promise.all([
    sb.from('reports').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
    sb.from('recovery_requests').select('*,reports(title)').eq('owner_id',user.id).order('created_at',{ascending:false}),
    sb.from('recovery_requests').select('*,reports(title)').eq('requester_id',user.id).order('created_at',{ascending:false})]);
  const reqRow=(q,incoming)=>`<div class="card pad">
    <div class="row between wrap"><a href="#/report/${q.report_id}"><strong>${esc(q.reports?.title||'')}</strong></a>
    <span class="badge status-${q.status}">${t(q.status)}</span></div>
    ${q.answers?`<p><strong>${t('answers')}:</strong> ${esc(q.answers)}</p>`:''}
    ${q.message?`<p class="muted">${esc(q.message)}</p>`:''}
    <div class="row gap wrap">
    ${incoming&&q.status==='pending'?`<button class="btn primary sm" data-req="${q.id}" data-act="accepted">${t('accept')}</button>
      <button class="btn danger sm" data-req="${q.id}" data-act="rejected">${t('reject')}</button>`:''}
    ${q.status==='accepted'&&!((incoming&&q.owner_confirmed)||(!incoming&&q.requester_confirmed))?
      `<button class="btn amber sm" data-confirm="${q.id}" data-side="${incoming?'owner':'requester'}">${t('confirmReceived')}</button>`:''}
    </div></div>`;
  $('#app').innerHTML=`<section class="container page">
    <div class="card pad profile-head">
      ${profile?.avatar_url?`<img class="avatar lg" src="${esc(profile.avatar_url)}" alt="">`:`<div class="avatar lg placeholder">${esc((profile?.display_name||'؟')[0])}</div>`}
      <div><h1>${esc(profile?.display_name||'')}</h1>
      <p class="muted">${esc(profile?.bio||'')}</p>
      ${profile?.is_suspended?`<span class="badge lost">${t('suspended')}</span>`:''}
      ${adminRole?`<span class="badge found">${t('admin')}: ${esc(adminRole)}</span>`:''}</div>
    </div>
    <form id="profileForm" class="card pad mt">
      <div class="form-grid">
        <div class="field"><label>${t('name')}</label><input name="display_name" value="${esc(profile?.display_name||'')}" required></div>
        <div class="field"><label>${t('governorate')}</label><select name="governorate">
          <option value="">—</option>${governorates().map(g=>`<option ${profile?.governorate===g?'selected':''}>${esc(g)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('area')}</label><select name="area_id"><option value="">—</option>
          ${areas.map(a=>`<option value="${a.id}" ${profile?.area_id===a.id?'selected':''}>${esc(lang==='ar'?a.name_ar:a.name_en)} — ${esc(a.governorate)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('avatar')}</label><input name="avatar" type="file" accept="image/*"></div>
      </div>
      <div class="field"><label>${t('bio')}</label><textarea name="bio" rows="2">${esc(profile?.bio||'')}</textarea></div>
      <button class="btn primary">${t('save')}</button></form>
    <div class="card pad mt"><h3>${t('session')}</h3>
      <div class="row gap wrap"><button class="btn ghost" id="logoutBtn">${t('logout')}</button>
      <button class="btn danger" id="logoutAllBtn">${t('logoutAll')}</button>
      ${adminRole?`<a class="btn amber" href="#/admin">${t('admin')}</a>`:''}</div></div>
    <h2>${t('incomingRequests')}</h2>
    ${(reqIn&&reqIn.length)?reqIn.map(q=>reqRow(q,true)).join(''):emptyState()}
    <h2>${t('myRequests')}</h2>
    ${(reqOut&&reqOut.length)?reqOut.map(q=>reqRow(q,false)).join(''):emptyState()}
    <div class="row between"><h2>${t('myReports')}</h2><a class="btn primary sm" href="#/new">+ ${t('newReport')}</a></div>
    ${(mine&&mine.length)?`<div class="cards-grid">${mine.map(r=>reportCard(r)).join('')}</div>`:emptyState()}
  </section>`;
  $('#profileForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    try{ let avatar_url=profile?.avatar_url||null;
      const f=fd.get('avatar');
      if(f&&f.size>0) avatar_url=(await uploadImages([f],'avatars',1))[0];
      const {error}=await sb.from('profiles').update({display_name:fd.get('display_name'),
        bio:fd.get('bio')||null,governorate:fd.get('governorate')||null,
        area_id:fd.get('area_id')||null,avatar_url}).eq('id',user.id);
      if(error)throw error; await loadMe(); toast(t('savedOk')); pageProfile();
    }catch(err){fail(err);} });
  $('#logoutBtn').addEventListener('click',async()=>{ await sb.auth.signOut(); location.hash='#/'; });
  $('#logoutAllBtn').addEventListener('click',async()=>{ await sb.auth.signOut({scope:'global'}); location.hash='#/'; });
  $$('[data-req]').forEach(b=>b.addEventListener('click',async()=>{
    const {error}=await sb.from('recovery_requests').update({status:b.dataset.act}).eq('id',b.dataset.req);
    if(error) return fail(error); toast(t('savedOk')); pageProfile(); }));
  $$('[data-confirm]').forEach(b=>b.addEventListener('click',async()=>{
    const patch=b.dataset.side==='owner'?{owner_confirmed:true}:{requester_confirmed:true};
    const {error}=await sb.from('recovery_requests').update(patch).eq('id',b.dataset.confirm);
    if(error) return fail(error); toast(t('savedOk')); pageProfile(); }));
}
async function pageFavorites(){
  if(!requireAuth()) return; loading();
  const {data}=await sb.from('saved_reports').select('reports(*)').eq('user_id',user.id)
    .order('created_at',{ascending:false});
  const list=(data||[]).map(x=>x.reports).filter(Boolean);
  $('#app').innerHTML=`<section class="container page"><h1>★ ${t('favorites')}</h1>
    ${list.length?`<div class="cards-grid">${list.map(r=>reportCard(r)).join('')}</div>`:emptyState()}</section>`;
}

/* ================= الإشعارات وقصص النجاح ================= */
async function pageNotifications(){
  if(!requireAuth()) return; loading();
  const {data}=await sb.from('notifications').select('*').eq('user_id',user.id)
    .order('created_at',{ascending:false}).limit(100);
  const icons={match:'🎯',message:'💬',recovery_request:'🤲',recovery_accepted:'✅',recovery_rejected:'✖',report_status:'🔔',system:'ℹ'};
  $('#app').innerHTML=`<section class="container page narrow">
    <div class="row between"><h1>${t('notifications')}</h1>
    <button class="btn ghost sm" id="readAll">${t('markAllRead')}</button></div>
    ${(data&&data.length)?data.map(n=>`<a class="card pad notif-row ${n.is_read?'':'unread-row'}" href="${esc(n.link||'#/notifications')}" data-notif="${n.id}">
      <span class="notif-icon">${icons[n.type]||'🔔'}</span>
      <span class="grow"><strong>${esc(n.title||'')}</strong><br><span class="muted">${esc(n.body||'')}</span>
      <br><small class="muted">${fmtDate(n.created_at)}</small></span>
      ${n.is_read?'':'<span class="dot"></span>'}</a>`).join(''):emptyState()}
  </section>`;
  $('#readAll').addEventListener('click',async()=>{
    await sb.from('notifications').update({is_read:true}).eq('user_id',user.id).eq('is_read',false);
    refreshUnread(); pageNotifications(); });
  $$('[data-notif]').forEach(a=>a.addEventListener('click',async()=>{
    await sb.from('notifications').update({is_read:true}).eq('id',a.dataset.notif); refreshUnread(); }));
}
async function pageStories(){
  loading();
  const {data}=await sb.from('success_stories').select('*').eq('status','published')
    .order('created_at',{ascending:false}).limit(50);
  $('#app').innerHTML=`<section class="container page"><h1>🎉 ${t('stories')}</h1>
    ${(data&&data.length)?`<div class="cards-grid">${data.map(s=>`<article class="card story-card">
      ${s.image_url?`<img class="report-img" src="${esc(s.image_url)}" alt="" loading="lazy">`:''}
      <div class="pad"><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p>
      <p class="muted small">${fmtDate(s.created_at)}</p></div></article>`).join('')}</div>`:emptyState()}
    ${user?`<form id="storyForm" class="card pad mt"><h2>${t('storyTitle')}</h2>
      <div class="field"><label>${t('title')}</label><input name="title" required></div>
      <div class="field"><label>${t('description')}</label><textarea name="body" required rows="4"></textarea></div>
      <div class="field"><label>${t('photos')}</label><input name="photo" type="file" accept="image/*"></div>
      <label class="check"><input type="checkbox" name="consent" required> ${t('consent')}</label>
      <button class="btn primary mt">${t('submitStory')}</button></form>`
    :`<p class="mt"><a class="btn primary" href="#/login">${t('login')}</a></p>`}
  </section>`;
  const f=$('#storyForm');
  if(f) f.addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    try{ let image_url=null; const ph=fd.get('photo');
      if(ph&&ph.size>0) image_url=(await uploadImages([ph],'report-images',1))[0];
      const {error}=await sb.from('success_stories').insert({user_id:user.id,title:fd.get('title'),
        body:fd.get('body'),image_url,consent:true,status:'pending'});
      if(error)throw error; toast(t('storyPending')); e.target.reset();
    }catch(err){fail(err);} });
}

/* ================= المحادثات (Realtime) ================= */
async function startConversation(report){
  const [a,b]=[user.id,report.user_id].sort();
  const {data:existing}=await sb.from('conversations').select('id')
    .eq('report_id',report.id).eq('user_a',a).eq('user_b',b).maybeSingle();
  if(existing) return existing.id;
  const {data,error}=await sb.from('conversations')
    .insert({report_id:report.id,user_a:a,user_b:b}).select('id').single();
  if(error) throw error; return data.id;
}
async function pageChats(){
  if(!requireAuth()) return; loading();
  const {data:convs}=await sb.from('conversations')
    .select('*,reports(title,type,images)').or(`user_a.eq.${user.id},user_b.eq.${user.id}`)
    .order('updated_at',{ascending:false});
  const rows=[];
  for(const c of convs||[]){
    const otherId=c.user_a===user.id?c.user_b:c.user_a;
    const [{data:other},{data:last},{count:unread}] = await Promise.all([
      sb.from('profiles').select('display_name,avatar_url').eq('id',otherId).maybeSingle(),
      sb.from('messages').select('*').eq('conversation_id',c.id).order('created_at',{ascending:false}).limit(1),
      sb.from('messages').select('*',{count:'exact',head:true}).eq('conversation_id',c.id)
        .neq('sender_id',user.id).eq('is_read',false)]);
    rows.push({c,other,last:last&&last[0],unread:unread||0});
  }
  $('#app').innerHTML=`<section class="container page narrow"><h1>${t('chats')}</h1>
    ${rows.length?rows.map(({c,other,last,unread})=>`
      <a class="card pad conv-row" href="#/chat/${c.id}">
        ${other?.avatar_url?`<img class="avatar" src="${esc(other.avatar_url)}" alt="">`:`<div class="avatar placeholder">${esc((other?.display_name||'؟')[0])}</div>`}
        <span class="grow"><strong>${esc(other?.display_name||'')}</strong>
        <br><span class="muted small">${t('chatAbout')}: ${esc(c.reports?.title||'')}</span>
        <br><span class="muted">${last?esc(last.body||'📷'):''}</span></span>
        ${unread?`<span class="badge lost">${unread}</span>`:''}
      </a>`).join(''):emptyState(t('noChats'))}
    <p class="muted small">🔒 ${t('privacyNote')}</p></section>`;
}
let chatChannel=null;
async function pageChat(id){
  if(!requireAuth()) return; loading();
  const {data:c}=await sb.from('conversations').select('*,reports(id,title,type)')
    .eq('id',id).maybeSingle();
  if(!c){ $('#app').innerHTML=`<section class="container page">${emptyState(t('noResults'))}</section>`; return; }
  const otherId=c.user_a===user.id?c.user_b:c.user_a;
  const {data:other}=await sb.from('profiles').select('display_name,avatar_url').eq('id',otherId).maybeSingle();
  $('#app').innerHTML=`<section class="container page narrow chat-page">
    <div class="card pad row gap">
      ${other?.avatar_url?`<img class="avatar" src="${esc(other.avatar_url)}" alt="">`:`<div class="avatar placeholder">${esc((other?.display_name||'؟')[0])}</div>`}
      <div class="grow"><strong>${esc(other?.display_name||'')}</strong>
      <br><a class="muted small" href="#/report/${c.reports?.id}">${t('chatAbout')}: ${esc(c.reports?.title||'')}</a></div>
    </div>
    <div id="msgs" class="chat-wrap"></div>
    <form id="composer" class="composer">
      <label class="btn ghost icon-btn" title="${t('attachImage')}">📷
        <input type="file" id="chatPhoto" accept="image/*" hidden></label>
      <input name="body" placeholder="${t('typeMessage')}" autocomplete="off" class="grow">
      <button class="btn primary">${t('send')}</button></form>
    <p class="muted small">🔒 ${t('privacyNote')}</p></section>`;
  const box=$('#msgs'); const seen=new Set();
  const render=m=>{ if(seen.has(m.id))return; seen.add(m.id);
    const mine=m.sender_id===user.id;
    box.insertAdjacentHTML('beforeend',`<div class="msg ${mine?'mine':'theirs'}">
      <div class="bubble">${m.image_url?`<img class="chat-img" src="${esc(m.image_url)}" alt="">`:''}
      ${m.body?`<p>${esc(m.body)}</p>`:''}
      <small>${new Date(m.created_at).toLocaleTimeString(lang==='ar'?'ar-SY':'en-GB',{hour:'2-digit',minute:'2-digit'})}${mine?(m.is_read?' ✓✓':' ✓'):''}</small>
      </div></div>`);
    box.scrollTop=box.scrollHeight; };
  const {data:msgs}=await sb.from('messages').select('*').eq('conversation_id',id)
    .order('created_at').limit(300);
  (msgs||[]).forEach(render);
  await sb.from('messages').update({is_read:true}).eq('conversation_id',id)
    .neq('sender_id',user.id).eq('is_read',false);
  if(chatChannel) sb.removeChannel(chatChannel);
  chatChannel=sb.channel('chat-'+id)
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',
      filter:'conversation_id=eq.'+id},async payload=>{
        render(payload.new);
        if(payload.new.sender_id!==user.id)
          await sb.from('messages').update({is_read:true}).eq('id',payload.new.id);
      }).subscribe();
  $('#composer').addEventListener('submit',async e=>{e.preventDefault();
    const input=e.target.body, body=input.value.trim(); if(!body)return; input.value='';
    const {data,error}=await sb.from('messages')
      .insert({conversation_id:id,sender_id:user.id,body}).select().single();
    if(error) return fail(error); render(data); });
  $('#chatPhoto').addEventListener('change',async e=>{
    const f=e.target.files[0]; if(!f)return;
    try{ const [url]=await uploadImages([f],'chat-images',1);
      const {data,error}=await sb.from('messages')
        .insert({conversation_id:id,sender_id:user.id,image_url:url}).select().single();
      if(error)throw error; render(data);
    }catch(err){fail(err);} e.target.value=''; });
}

/* ================= لوحة الإدارة ================= */
async function audit(action,targetType,targetId,details){
  await sb.from('audit_logs').insert({admin_id:user.id,action,target_type:targetType,
    target_id:String(targetId||''),details:details||{}});
}
async function pageAdmin(){
  if(!requireAuth()) return;
  if(!adminRole){ toast(t('error'),'error'); location.hash='#/'; return; }
  loading();
  const cnt=async(q)=>{const {count}=await q; return count||0;};
  const [users,repTotal,lost,found,recovered,convs,reqs,flags,stories,allReports,profiles,flagRows,storyRows,admins,logs]=await Promise.all([
    cnt(sb.from('profiles').select('*',{count:'exact',head:true})),
    cnt(sb.from('reports').select('*',{count:'exact',head:true})),
    cnt(sb.from('reports').select('*',{count:'exact',head:true}).eq('type','lost')),
    cnt(sb.from('reports').select('*',{count:'exact',head:true}).eq('type','found')),
    cnt(sb.from('reports').select('*',{count:'exact',head:true}).eq('status','recovered')),
    cnt(sb.from('conversations').select('*',{count:'exact',head:true})),
    cnt(sb.from('recovery_requests').select('*',{count:'exact',head:true})),
    cnt(sb.from('reports_flags').select('*',{count:'exact',head:true}).eq('status','open')),
    cnt(sb.from('success_stories').select('*',{count:'exact',head:true}).eq('status','pending')),
    sb.from('reports').select('*').order('created_at',{ascending:false}).limit(50),
    sb.from('profiles').select('*').order('created_at',{ascending:false}).limit(100),
    sb.from('reports_flags').select('*,reports(title)').order('created_at',{ascending:false}).limit(50),
    sb.from('success_stories').select('*').order('created_at',{ascending:false}).limit(50),
    sb.from('admin_roles').select('*'),
    sb.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(50)]);
  const stat=(v,l)=>`<div class="card stat-card"><strong>${v}</strong><span>${l}</span></div>`;
  $('#app').innerHTML=`<section class="container page"><h1>🛡 ${t('admin')}</h1>
    <div class="stats-grid">${stat(users,t('users'))}${stat(repTotal,t('reports'))}${stat(lost,t('lostCount'))}
    ${stat(found,t('foundCount'))}${stat(recovered,t('recoveredCount'))}${stat(convs,t('conversations'))}
    ${stat(reqs,t('requests'))}${stat(flags,t('flags'))}${stat(stories,t('stories'))}</div>

    <h2>${t('users')}</h2><div class="table-wrap"><table class="table">
      <tr><th>${t('name')}</th><th>${t('governorate')}</th><th>${t('reportedOn')}</th><th></th></tr>
      ${(profiles.data||[]).map(p=>`<tr><td>${esc(p.display_name||'')} ${p.is_suspended?`<span class="badge lost">${t('suspended')}</span>`:''}<br><small class="muted">${p.id}</small></td>
        <td>${esc(p.governorate||'')}</td><td>${fmtDate(p.created_at)}</td>
        <td>${p.id!==user.id?`<button class="btn sm ${p.is_suspended?'primary':'danger'}" data-suspend="${p.id}" data-val="${p.is_suspended?'0':'1'}">${p.is_suspended?t('activate'):t('suspend')}</button>`:''}</td></tr>`).join('')}
    </table></div>

    <h2>${t('reports')}</h2><div class="table-wrap"><table class="table">
      <tr><th>${t('title')}</th><th>${t('type')}</th><th>${t('area')}</th><th></th></tr>
      ${(allReports.data||[]).map(r=>`<tr><td><a href="#/report/${r.id}">${esc(r.title)}</a> ${statusBadge(r)}</td>
        <td>${t(r.type)}</td><td>${esc(r.governorate||'')}</td>
        <td class="row gap">${r.status==='active'?`<button class="btn sm ghost" data-close-report="${r.id}">${t('close')}</button>`:''}
        <button class="btn sm danger" data-del-report="${r.id}">${t('del')}</button></td></tr>`).join('')}
    </table></div>

    <h2>${t('flags')}</h2>
    ${(flagRows.data||[]).length?flagRows.data.map(f=>`<div class="card pad">
      <a href="#/report/${f.report_id}"><strong>${esc(f.reports?.title||'')}</strong></a>
      <span class="badge">${t(f.status)}</span><p>${esc(f.reason)}</p>
      ${f.status==='open'?`<div class="row gap">
        <button class="btn sm primary" data-flag="${f.id}" data-act="resolved">${t('resolve')}</button>
        <button class="btn sm ghost" data-flag="${f.id}" data-act="dismissed">${t('dismiss')}</button>
        <button class="btn sm danger" data-flag-del="${f.report_id}" data-flag-id="${f.id}">${t('del')}</button></div>`:''}
    </div>`).join(''):emptyState()}

    <h2>${t('stories')}</h2>
    ${(storyRows.data||[]).length?storyRows.data.map(s=>`<div class="card pad">
      <strong>${esc(s.title)}</strong> <span class="badge">${t(s.status==='published'?'published':s.status)}</span>
      <p>${esc(s.body)}</p>
      ${s.status==='pending'?`<div class="row gap">
        <button class="btn sm primary" data-story="${s.id}" data-act="published">${t('approve')}</button>
        <button class="btn sm danger" data-story="${s.id}" data-act="rejected">${t('rejectStory')}</button></div>`:''}
    </div>`).join(''):emptyState()}

    <h2>${t('category')} / ${t('area')}</h2>
    <div class="form-grid">
      <form id="catForm" class="card pad"><h3>${t('addCategory')}</h3>
        <div class="field"><label>${t('slug')}</label><input name="slug" required pattern="[a-z0-9-]+"></div>
        <div class="field"><label>${t('nameAr')}</label><input name="name_ar" required></div>
        <div class="field"><label>${t('nameEn')}</label><input name="name_en" required></div>
        <div class="field"><label>${t('icon')}</label><input name="icon" maxlength="4" placeholder="📦"></div>
        <button class="btn primary">${t('add')}</button>
        <div class="chips mt">${categories.map(c=>`<span class="chip">${c.icon||''} ${esc(c.name_ar)}
          <button type="button" class="chip-x" data-del-cat="${c.id}" title="${t('del')}">✕</button></span>`).join('')}</div>
      </form>
      <form id="areaForm" class="card pad"><h3>${t('addArea')}</h3>
        <div class="field"><label>${t('governorate')}</label><input name="governorate" required></div>
        <div class="field"><label>${t('nameAr')}</label><input name="name_ar" required></div>
        <div class="field"><label>${t('nameEn')}</label><input name="name_en"></div>
        <button class="btn primary">${t('add')}</button>
        <div class="chips mt">${areas.map(a=>`<span class="chip">${esc(a.name_ar)} — ${esc(a.governorate)}
          <button type="button" class="chip-x" data-del-area="${a.id}" title="${t('del')}">✕</button></span>`).join('')}</div>
      </form>
    </div>

    ${adminRole==='superadmin'?`<h2>${t('admins')}</h2>
    <div class="card pad">${(admins.data||[]).map(a=>`<div class="row between">
      <span><small>${a.user_id}</small> <span class="badge found">${esc(a.role)}</span></span>
      ${a.user_id!==user.id?`<button class="btn sm danger" data-del-admin="${a.user_id}">${t('remove')}</button>`:''}</div>`).join('')}
      <form id="adminForm" class="mt"><div class="form-grid">
        <div class="field"><label>${t('userId')}</label><input name="user_id" required></div>
        <div class="field"><label>${t('role')}</label><select name="role">
          <option value="admin">admin</option><option value="superadmin">superadmin</option></select></div></div>
        <button class="btn primary">${t('add')}</button></form></div>`:''}

    <h2>${t('audit')}</h2><div class="table-wrap"><table class="table">
      <tr><th>${t('reportedOn')}</th><th>Action</th><th>Target</th></tr>
      ${(logs.data||[]).map(l=>`<tr><td>${fmtDate(l.created_at)}</td><td>${esc(l.action)}</td>
        <td>${esc(l.target_type||'')} <small class="muted">${esc(l.target_id||'')}</small></td></tr>`).join('')}
    </table></div>
  </section>`;
  const act=(sel,fn)=>$$(sel).forEach(b=>b.addEventListener('click',()=>fn(b).catch(fail)));
  act('[data-suspend]',async b=>{ const v=b.dataset.val==='1';
    const {error}=await sb.from('profiles').update({is_suspended:v}).eq('id',b.dataset.suspend);
    if(error)throw error; await audit(v?'suspend_user':'activate_user','profile',b.dataset.suspend);
    toast(t('savedOk')); pageAdmin(); });
  act('[data-close-report]',async b=>{
    const {error}=await sb.from('reports').update({status:'closed'}).eq('id',b.dataset.closeReport);
    if(error)throw error; await audit('close_report','report',b.dataset.closeReport); pageAdmin(); });
  act('[data-del-report]',async b=>{ if(!confirm(t('confirmDelete')))return;
    const {error}=await sb.from('reports').delete().eq('id',b.dataset.delReport);
    if(error)throw error; await audit('delete_report','report',b.dataset.delReport); pageAdmin(); });
  act('[data-flag]',async b=>{
    const {error}=await sb.from('reports_flags').update({status:b.dataset.act}).eq('id',b.dataset.flag);
    if(error)throw error; await audit('flag_'+b.dataset.act,'reports_flag',b.dataset.flag); pageAdmin(); });
  act('[data-flag-del]',async b=>{ if(!confirm(t('confirmDelete')))return;
    await sb.from('reports').delete().eq('id',b.dataset.flagDel);
    await sb.from('reports_flags').update({status:'resolved'}).eq('id',b.dataset.flagId);
    await audit('delete_flagged_report','report',b.dataset.flagDel); pageAdmin(); });
  act('[data-story]',async b=>{
    const {error}=await sb.from('success_stories').update({status:b.dataset.act}).eq('id',b.dataset.story);
    if(error)throw error; await audit('story_'+b.dataset.act,'success_story',b.dataset.story); pageAdmin(); });
  act('[data-del-cat]',async b=>{ if(!confirm(t('confirmDelete')))return;
    const {error}=await sb.from('categories').delete().eq('id',b.dataset.delCat);
    if(error)throw error; await audit('delete_category','category',b.dataset.delCat);
    await loadRefs(); pageAdmin(); });
  act('[data-del-area]',async b=>{ if(!confirm(t('confirmDelete')))return;
    const {error}=await sb.from('areas').delete().eq('id',b.dataset.delArea);
    if(error)throw error; await audit('delete_area','area',b.dataset.delArea);
    await loadRefs(); pageAdmin(); });
  act('[data-del-admin]',async b=>{ if(!confirm(t('confirmDelete')))return;
    const {error}=await sb.from('admin_roles').delete().eq('user_id',b.dataset.delAdmin);
    if(error)throw error; await audit('remove_admin','admin_role',b.dataset.delAdmin); pageAdmin(); });
  $('#catForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    const {data,error}=await sb.from('categories').insert({slug:fd.get('slug'),name_ar:fd.get('name_ar'),
      name_en:fd.get('name_en'),icon:fd.get('icon')||'📦',sort_order:categories.length+1}).select().single();
    if(error) return fail(error); await audit('add_category','category',data.id);
    await loadRefs(); pageAdmin(); });
  $('#areaForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    const {data,error}=await sb.from('areas').insert({governorate:fd.get('governorate'),
      name_ar:fd.get('name_ar'),name_en:fd.get('name_en')||fd.get('name_ar')}).select().single();
    if(error) return fail(error); await audit('add_area','area',data.id);
    await loadRefs(); pageAdmin(); });
  const af=$('#adminForm');
  if(af) af.addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    const {error}=await sb.from('admin_roles').upsert({user_id:fd.get('user_id').trim(),
      role:fd.get('role'),created_by:user.id});
    if(error) return fail(error); await audit('add_admin','admin_role',fd.get('user_id')); pageAdmin(); });
}

/* ================= إشعارات Push (Capacitor/FCM) ================= */
async function initPush(){
  try{
    const Push=window.Capacitor?.Plugins?.PushNotifications;
    if(!Push||!user) return;
    const perm=await Push.requestPermissions();
    if(perm.receive!=='granted') return;
    await Push.register();
    Push.addListener('registration',async token=>{
      await sb.from('device_tokens').upsert(
        {user_id:user.id,token:token.value,platform:window.Capacitor.getPlatform()},
        {onConflict:'token'});
    });
    Push.addListener('pushNotificationActionPerformed',a=>{
      const link=a.notification?.data?.link; if(link) location.hash=link.replace(/^#?\/?/,'#/');
    });
  }catch(e){ console.warn('push',e); }
}
function subscribeNotifications(){
  realtimeChannels.forEach(ch=>sb.removeChannel(ch)); realtimeChannels=[];
  if(!user) return;
  realtimeChannels.push(sb.channel('notif-'+user.id)
    .on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',
      filter:'user_id=eq.'+user.id},payload=>{
        refreshUnread(); toast('🔔 '+(payload.new.title||'')+' '+(payload.new.body||''));
      }).subscribe());
}

/* ================= التوجيه والتهيئة ================= */
function setupScreen(){
  $('#app').innerHTML=`<section class="container page narrow"><div class="card pad setup-screen">
    <img src="assets/icon.svg" alt="LAQI" class="auth-logo">
    <h1>${t('setupTitle')}</h1><p>${t('setupBody')}</p>
    <pre dir="ltr">js/config.js
window.LAQI_CONFIG = {
  SUPABASE_URL: 'https://xxxx.supabase.co',
  SUPABASE_ANON_KEY: 'eyJ… (anon public key)'
}</pre></div></section>`;
}
async function route(){
  closeModal();
  if(chatChannel&&sb){ sb.removeChannel(chatChannel); chatChannel=null; }
  if(leafletMap){ leafletMap.remove(); leafletMap=null; }
  const hash=location.hash.replace(/^#\/?/,'');
  const [path,query]=hash.split('?'); const params=new URLSearchParams(query||'');
  const seg=path.split('/').filter(Boolean);
  $$('#bottomNav a, #topbar nav a').forEach(a=>{
    const r=(a.getAttribute('href')||'').replace(/^#\/?/,'').split('?')[0];
    a.classList.toggle('active', r===seg[0]||(r===''&&seg.length===0)); });
  if(!configured){ setupScreen(); return; }
  try{
    if(seg.length===0) await pageHome();
    else if(seg[0]==='reports') await pageReports(params);
    else if(seg[0]==='report'&&seg[1]) await pageReport(seg[1]);
    else if(seg[0]==='map') await pageMap();
    else if(seg[0]==='new') await pageReportForm(params);
    else if(seg[0]==='edit'&&seg[1]) await pageReportForm(params,seg[1]);
    else if(seg[0]==='chats') await pageChats();
    else if(seg[0]==='chat'&&seg[1]) await pageChat(seg[1]);
    else if(seg[0]==='notifications') await pageNotifications();
    else if(seg[0]==='favorites') await pageFavorites();
    else if(seg[0]==='stories') await pageStories();
    else if(seg[0]==='profile'||seg[0]==='account') await pageProfile();
    else if(seg[0]==='admin') await pageAdmin();
    else if(seg[0]==='login') pageLogin();
    else if(seg[0]==='register') pageRegister();
    else if(seg[0]==='forgot') pageForgot();
    else if(seg[0]==='reset-password') pageResetPassword();
    else await pageHome();
  }catch(e){ fail(e); }
  window.scrollTo({top:0});
}
function renderDeveloperContact(){
  const box=$('#developerContactLinks'); if(!box) return;
  const d=window.LAQI_CONFIG?.DEVELOPER||{};
  const links=[];
  if(d.whatsapp) links.push(`<a href="https://wa.me/${String(d.whatsapp).replace(/[^0-9]/g,'')}" target="_blank" rel="noopener">واتساب <span dir="ltr">+963 944 349 692</span></a>`);
  if(d.telegram) links.push(`<a href="https://t.me/${String(d.telegram).replace(/^@/,'')}" target="_blank" rel="noopener">تيليغرام</a>`);
  if(d.facebook) links.push(`<a href="${d.facebook}" target="_blank" rel="noopener">فيسبوك · محمد الشيخ</a>`);
  if(d.instagram) links.push(`<a href="https://www.instagram.com/${String(d.instagram).replace(/^@/,'')}" target="_blank" rel="noopener">إنستغرام <span dir="ltr">${d.instagram}</span></a>`);
  if(d.email) links.push(`<a href="mailto:${d.email}">البريد الإلكتروني</a>`);
  box.innerHTML=links.join('');
  const wrap=$('#developerContact'); if(wrap) wrap.style.display=links.length?'':'none';
}
async function init(){
  applyTheme(); applyLang(); applyOffline(); renderDeveloperContact();
  const tb=$('#themeBtn'); if(tb) tb.addEventListener('click',()=>{
    const cur=document.documentElement.dataset.theme==='dark'?'light':'dark';
    localStorage.setItem('laqi_theme',cur); applyTheme(); });
  const sbtn=$('#searchBtn'); if(sbtn) sbtn.addEventListener('click',()=>{location.hash='#/reports';});
  const lb=$('#langBtn'); if(lb) lb.addEventListener('click',()=>{
    lang=lang==='ar'?'en':'ar'; localStorage.setItem('laqi_lang',lang); applyLang(); route(); });
  if('serviceWorker' in navigator && location.protocol.startsWith('http'))
    navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw',e));
  addEventListener('hashchange',route);
  if(!configured){ route(); return; }
  const {data:{session}}=await sb.auth.getSession();
  user=session?.user||null;
  await loadRefs(); await loadMe(); await loadSaved(); await refreshUnread();
  subscribeNotifications(); initPush();
  sb.auth.onAuthStateChange(async(event,session)=>{
    const prev=user?.id; user=session?.user||null;
    if(event==='PASSWORD_RECOVERY'){ location.hash='#/reset-password'; }
    if(prev!==user?.id){ await loadMe(); await loadSaved(); await refreshUnread();
      subscribeNotifications(); initPush(); route(); }
  });
  route();
}
document.addEventListener('DOMContentLoaded',init);
