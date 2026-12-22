/* LAQI (لاقِي) — لأن لكل مفقود صاحبًا يبحث عنه
   SPA أصلي HTML/CSS/JS + Supabase (Auth/PostgreSQL/Storage/Realtime/RLS) + Leaflet.
   لا بيانات تجريبية: عند غياب إعداد Supabase تظهر شاشة إعداد واضحة. */
'use strict';

/* ================= i18n ================= */
const I18N = {
ar:{dir:'rtl',brand:'لاقِي',slogan:'لاقِي... لأن لكل مفقود صاحبًا يبحث عنه',home:'الرئيسية',reports:'البلاغات',map:'الخريطة',stories:'قصص النجاح',chats:'المحادثات',notifications:'الإشعارات',favorites:'المفضلة',profile:'حسابي',admin:'الإدارة',newReport:'بلاغ جديد',login:'تسجيل الدخول',register:'إنشاء حساب',logout:'تسجيل الخروج',logoutAll:'الخروج من كل الأجهزة',search:'ابحث عن غرض مفقود أو موجود…',searchBtn:'بحث',lost:'مفقود',found:'موجود',all:'الكل',nearMe:'القريبة مني',latest:'أحدث البلاغات',viewAll:'عرض الكل',howTitle:'كيف يعمل لاقِي؟',how1:'أنشئ بلاغًا',how1d:'صِف الغرض المفقود أو الموجود مع صورة وموقع تقريبي.',how2:'طابِق وتواصل',how2d:'نقترح البلاغات المتشابهة وتتواصل داخليًا دون كشف بياناتك.',how3:'استعِد بأمان',how3d:'تحقق من الملكية بأسئلة خاصة ثم أكّد الاستعادة من الطرفين.',statsReports:'بلاغ',statsRecovered:'غرض مستعاد',statsUsers:'مستخدم',title:'العنوان',description:'الوصف التفصيلي',category:'التصنيف',color:'اللون',brandName:'العلامة التجارية',eventDate:'تاريخ الفقد / العثور',governorate:'المحافظة',area:'المنطقة',photos:'الصور (حتى 5، كل صورة ≤ 5MB)',extra:'بيانات إضافية (اختياري)',verifyQ:'أسئلة التحقق من الملكية (اختياري — لا تُعرض للعامة في التفاصيل؟ تُعرض للطالب ليجيب عنها)',pickLocation:'حدّد الموقع التقريبي على الخريطة',approxNote:'نقرّب الإحداثيات قبل الحفظ فلا يُحفظ موقعك الدقيق أبدًا.',submit:'نشر البلاغ',save:'حفظ',cancel:'إلغاء',edit:'تعديل',del:'حذف',close:'إغلاق البلاغ',reopen:'إعادة فتح',markRecovered:'تعليم كمستعاد',active:'نشط',closed:'مغلق',recovered:'مستعاد',share:'مشاركة',fav:'حفظ في المفضلة',unfav:'إزالة من المفضلة',flag:'إبلاغ عن محتوى',startChat:'مراسلة صاحب البلاغ',requestRecovery:'طلب استعادة',matches:'بلاغات محتملة المطابقة',matchNote:'نسبة التشابه اقتراح للمساعدة فقط وليست إثباتًا للملكية.',similarity:'التشابه',email:'البريد الإلكتروني',password:'كلمة المرور',newPassword:'كلمة المرور الجديدة',name:'الاسم',bio:'نبذة',avatar:'الصورة الشخصية',google:'المتابعة عبر Google',googleSoon:'تسجيل الدخول عبر Google قيد التفعيل قريبًا — استخدم البريد الإلكتروني حاليًا.',forgot:'نسيت كلمة المرور؟',sendReset:'إرسال رابط الاستعادة',noAccount:'ليس لديك حساب؟',haveAccount:'لديك حساب؟',checkEmail:'تحقق من بريدك لتفعيل الحساب ثم سجّل الدخول.',resetSent:'أُرسل رابط استعادة كلمة المرور إلى بريدك.',welcome:'مرحبًا بعودتك',myReports:'بلاغاتي',filters:'تصفية',from:'من تاريخ',to:'إلى تاريخ',type:'النوع',apply:'تطبيق',reset:'تصفير',noResults:'لا نتائج مطابقة.',empty:'لا شيء هنا بعد.',loading:'جارٍ التحميل…',error:'حدث خطأ',loginRequired:'سجّل الدخول للمتابعة.',offline:'أنت غير متصل بالإنترنت — ستعمل بعض الميزات عند عودة الاتصال.',setupTitle:'إعداد Supabase مطلوب',setupBody:'لم يُربط المشروع بعد بقاعدة بيانات. أنشئ مشروع Supabase، شغّل supabase/schema.sql في SQL Editor، ثم املأ SUPABASE_URL و SUPABASE_ANON_KEY في js/config.js. التفاصيل في docs/EXTERNAL-SETUP.md. لا نعرض بيانات وهمية.',send:'إرسال',typeMessage:'اكتب رسالة…',attachImage:'إرفاق صورة',noChats:'لا محادثات بعد. ابدأ من صفحة بلاغ.',unread:'غير مقروء',markAllRead:'تعليم الكل كمقروء',recoveryTitle:'طلب استعادة',answers:'إجابات أسئلة التحقق',message:'رسالة لصاحب البلاغ',sendRequest:'إرسال الطلب',accept:'قبول',reject:'رفض',confirmReceived:'أؤكد الاستعادة',pending:'قيد الانتظار',accepted:'مقبول',rejected:'مرفوض',completed:'مكتمل',cancelled:'ملغي',incomingRequests:'طلبات استعادة واردة',myRequests:'طلباتي',storyTitle:'شارك قصة نجاح',consent:'أوافق صراحة على نشر قصتي بعد مراجعة الإدارة.',submitStory:'إرسال القصة',storyPending:'أُرسلت قصتك وستُنشر بعد موافقة الإدارة.',users:'المستخدمون',suspend:'إيقاف',activate:'تفعيل',suspended:'موقوف',flags:'بلاغات المحتوى',resolve:'حلّ',dismiss:'تجاهل',admins:'المشرفون',audit:'سجل العمليات',addCategory:'إضافة تصنيف',addArea:'إضافة منطقة',slug:'المعرّف (slug)',nameAr:'الاسم بالعربية',nameEn:'الاسم بالإنجليزية',icon:'أيقونة (رمز)',role:'الدور',userId:'معرّف المستخدم (UUID)',add:'إضافة',remove:'إزالة',distance:'يبعد',km:'كم',details:'التفاصيل',reportedOn:'نُشر',confirmDelete:'حذف نهائي؟ لا يمكن التراجع.',savedOk:'تم الحفظ بنجاح.',deletedOk:'تم الحذف.',imageTooBig:'صورة أكبر من 5MB أو نوع غير مدعوم.',maxPhotos:'الحد الأقصى 5 صور.',fillRequired:'املأ الحقول المطلوبة.',privacyNote:'لا نعرض بريدك أو هاتفك أو موقعك الدقيق لأي مستخدم آخر.',session:'الجلسة',published:'منشورة',approve:'اعتماد',rejectStory:'رفض',open:'مفتوح',resolved:'محلول',dismissed:'متجاهل',conversations:'المحادثات',requests:'طلبات الاستعادة',lostCount:'مفقودة',foundCount:'موجودة',recoveredCount:'مستعادة',flagReason:'سبب الإبلاغ',flagSent:'شكرًا، سيُراجع البلاغ.',ownReport:'هذا بلاغك',chatAbout:'محادثة حول',you:'أنت',setNewPassword:'تعيين كلمة مرور جديدة',updatePassword:'تحديث كلمة المرور',passwordUpdated:'حُدّثت كلمة المرور.',heroSub:'منصة خدمية للمفقودات والموجودات — تبدأ في إدلب، سوريا، وقابلة للتوسع لكل المناطق والدول.',ctaLost:'فقدت شيئًا',ctaFound:'وجدت شيئًا',or:'أو',ctaLostDesc:'انشر بلاغًا وسنطابقه مع الموجودات',ctaFoundDesc:'ساعد صاحبها بالعثور عليها',matchBreakdown:'تفصيل التشابه',catScore:'التصنيف',descScore:'الوصف',locScore:'الموقع',colorScore:'اللون',dateScore:'التاريخ',brandScore:'العلامة',editProfile:'تعديل البيانات',appearance:'المظهر',language:'اللغة',lightMode:'فاتح',darkMode:'داكن',activity:'نشاطي',accountSettings:'إعدادات الحساب',support:'الدعم والتواصل',contactDeveloper:'التواصل مع المطوّر',contactDeveloperSub:'واتساب · فيسبوك · إنستغرام',developerCredit:'برمجة وتطوير',whatsapp:'واتساب',facebook:'فيسبوك',instagram:'إنستغرام',telegram:'تيليغرام',privacyPolicy:'سياسة الخصوصية',verifiedEmail:'بريد مفعّل',memberSince:'عضو منذ',chooseContact:'اختر وسيلة التواصل المناسبة',developerRole:'مطوّر منصة لاقِي',recoveredMine:'استُعيدت',backToProfile:'عودة إلى حسابي',brandLoc:'إدلب، سوريا',homeHeroTitle:'ضاع منك غرض؟ أو لقيت شيئًا؟',homeHeroSub:'ابحث فورًا أو أنشئ بلاغًا مجانيًا في دقيقة',searchPh:'ابحث: هاتف، محفظة، مفاتيح...',ctaLostSub:'أنشئ بلاغ فقد',ctaFoundSub:'ساعد صاحبه',categories:'التصنيفات',showAll:'عرض الكل',showLess:'إظهار أقل',statsCat:'تصنيف',emptyHomeTitle:'لا توجد بلاغات هنا بعد',emptyHomeSub:'كن أول من يضيف بلاغًا مفقودًا أو موجودًا لمساعدة الآخرين.',emptyHomeCta:'أضف أول بلاغ',noMatchTitle:'لا توجد نتائج مطابقة',noMatchSub:'جرّب تغيير التصنيف أو كلمات البحث.',step1Sub:'وصف وصورة وموقع تقريبي',step2Sub:'محادثة آمنة داخل التطبيق',step3Sub:'تحقق من الملكية وأكّد',privacyStrip:'خصوصيتك محمية: لا نعرض بريدك أو هاتفك أو موقعك الدقيق لأي مستخدم آخر.',justNow:'الآن',minutesAgo:'قبل {n} دقيقة',hoursAgo:'قبل {n} ساعة',daysAgo:'قبل {n} يوم',yesterday:'أمس',adminPanelSub:'إدارة المستخدمين والبلاغات والمحتوى من مكان واحد',searchUsers:'ابحث بالاسم أو المحافظة أو المنطقة…',editUser:'تعديل المستخدم',activeAccount:'نشط',makeAdmin:'ترقية لمشرف',removeAdminRole:'إزالة الإشراف',confirmSuspend:'إيقاف هذا المستخدم؟ لن يتمكن من استخدام حسابه حتى إعادة تفعيله.',confirmMakeAdmin:'ترقية هذا المستخدم إلى مشرف؟',confirmRemoveAdmin:'إزالة صلاحية الإشراف عن هذا المستخدم؟',noUsersFound:'لا مستخدمين مطابقين لبحثك.',loginTitle:'تسجيل الدخول إلى لاقي',loginSub:'مرحبًا بعودتك! ساعد في إعادة المفقودات لأصحابها',registerTitle:'إنشاء حساب جديد',registerSub:'انضم إلى لاقي وساعد في إعادة المفقودات لأصحابها',forgotTitle:'استعادة كلمة المرور',forgotSub:'أدخل بريدك وسنرسل لك رابطًا لتعيين كلمة مرور جديدة',resetSub:'اختر كلمة مرور جديدة لحسابك',rememberMe:'تذكرني',showPassword:'إظهار كلمة المرور',hidePassword:'إخفاء كلمة المرور',createAccount:'إنشاء حساب جديد',authPrivacy:'لا نعرض بريدك أو هاتفك لأي مستخدم آخر',errEmailRequired:'يرجى إدخال البريد الإلكتروني',errEmailInvalid:'يرجى إدخال بريد إلكتروني صحيح',errPasswordRequired:'يرجى إدخال كلمة المرور',errPasswordShort:'كلمة المرور قصيرة — 8 أحرف على الأقل',errNameRequired:'يرجى إدخال الاسم',errWrongCredentials:'البريد الإلكتروني أو كلمة المرور غير صحيحة',errEmailNotConfirmed:'بريدك غير مؤكد بعد — تحقق من رسالة التفعيل في بريدك ثم سجّل الدخول',errRateLimit:'محاولات كثيرة — يرجى الانتظار قليلًا ثم المحاولة مجددًا',errServer:'تعذّر الاتصال بالخادم حاليًا، يرجى المحاولة بعد قليل',errAlreadyRegistered:'يوجد حساب بهذا البريد — جرّب تسجيل الدخول',errWeakPassword:'كلمة المرور ضعيفة — اختر كلمة أطول وأقوى',errSamePassword:'كلمة المرور الجديدة مطابقة للقديمة — اختر كلمة مختلفة',errLinkExpired:'انتهت صلاحية الرابط — اطلب رابطًا جديدًا',errGeneric:'حدث خطأ غير متوقع، يرجى المحاولة بعد قليل',reportsSub:'ابحث وصفِّ بين بلاغات المفقودات والموجودات',results:'نتيجة',advancedFilters:'تصفية متقدمة',mapSub:'مواقع تقريبية للبلاغات النشطة حولك',nearbyReports:'بلاغات قريبة',onMap:'على الخريطة',reportDetails:'تفاصيل البلاغ',back:'رجوع',descriptionLabel:'الوصف',owner:'صاحب البلاغ',formTypeTitle:'نوع البلاغ',formDetailsTitle:'تفاصيل الغرض',formPhotosTitle:'الصور',formLocationTitle:'الموقع والتوقيت',formExtraTitle:'بيانات إضافية',addPhotos:'إضافة صور',photosHint:'حتى 5 صور، كل صورة 5MB كحد أقصى',publishing:'جارٍ النشر…',saving:'جارٍ الحفظ…',chatsSub:'محادثاتك الآمنة داخل لاقي',noMessages:'لا رسائل بعد — ابدأ المحادثة',photoMessage:'صورة',notificationsSub:'آخر تحديثات بلاغاتك ومحادثاتك',favoritesSub:'البلاغات التي حفظتها للرجوع إليها',noFavorites:'لا مفضلة بعد — احفظ بلاغًا من صفحة تفاصيله',storiesSub:'أغراض عادت إلى أصحابها بمساعدة المجتمع',noStories:'لا قصص منشورة بعد',shareStorySub:'شارك تجربتك بعد استعادة غرضك',matchDisclaimer:'نسبة التشابه اقتراح للمساعدة فقط وليست إثباتًا للملكية — تحقق دائمًا بأسئلة الملكية قبل التسليم.',approxLocation:'الموقع التقريبي',allTypes:'كل الأنواع',showMore:'عرض المزيد',overview:'نظرة عامة',content:'المحتوى',settings:'الإعدادات',tabAccount:'حسابي',tabSupport:'الدعم',tabAudit:'السجل',qrCard:'بطاقة مشاركة QR',qrCardTitle:'بطاقة مشاركة البلاغ',qrScan:'امسح الرمز لفتح البلاغ في لاقي',qrDownload:'تنزيل الصورة',qrShare:'مشاركة البطاقة',qrPreparing:'جارٍ تجهيز البطاقة…',qrFailed:'تعذّر تجهيز بطاقة المشاركة حاليًا — تحقق من الاتصال وحاول مجددًا.',qrPrivacy:'البطاقة لا تتضمن أي بيانات شخصية — المنطقة التقريبية فقط.',drafts:'مسودات بانتظار الإرسال',draftsSub:'بلاغات محفوظة على جهازك ستُنشر عند عودة الاتصال',draftSaved:'حُفظ البلاغ كمسودة على جهازك — سيُنشر عند عودة الاتصال.',draftPublish:'نشر الآن',draftEmpty:'لا مسودات بانتظار الإرسال.',draftPublished:'نُشرت المسودة بنجاح.',draftFailed:'تعذّر نشر المسودة الآن — ستبقى محفوظة لإعادة المحاولة.',saveDraft:'حفظ كمسودة',watchTitle:'راقب منطقتي',watchSub:'يصلك إشعار داخل التطبيق عند نشر بلاغ جديد يطابق منطقتك أو تصنيفك',watchAdd:'إضافة تنبيه',watchAnyArea:'كل المناطق',watchAnyCat:'كل التصنيفات',watchEmpty:'لا تنبيهات مراقبة بعد — أضف منطقة أو تصنيفًا يهمّك.',watchAdded:'أُضيف تنبيه المراقبة.',watchRemoved:'حُذف تنبيه المراقبة.',watchExists:'هذا التنبيه موجود أصلًا.',watchNeedPick:'اختر منطقة أو تصنيفًا على الأقل.',watchUnavailable:'ميزة المراقبة تُفعَّل قريبًا على الخادم — حاول لاحقًا.',blurTool:'طمس معلومات حساسة',blurHint:'مرّر الفرشاة فوق الرقم أو المعلومة الحساسة قبل الرفع — تُرفع النسخة المطموسة فقط.',blurUndo:'تراجع',blurReset:'إعادة الأصل',blurApply:'حفظ الصورة المطموسة',blurBrush:'حجم الفرشاة',blurDone:'طُمست الصورة — ستُرفع النسخة المطموسة فقط.',blurFailed:'تعذّر فتح الصورة للطمس.',onlineBack:'عاد الاتصال بالإنترنت.',watch:'تنبيه منطقة'},
en:{dir:'ltr',brand:'LAQI',slogan:'LAQI… because every lost item has an owner searching for it',home:'Home',reports:'Reports',map:'Map',stories:'Success stories',chats:'Chats',notifications:'Notifications',favorites:'Favorites',profile:'My account',admin:'Admin',newReport:'New report',login:'Sign in',register:'Create account',logout:'Sign out',logoutAll:'Sign out everywhere',search:'Search for a lost or found item…',searchBtn:'Search',lost:'Lost',found:'Found',all:'All',nearMe:'Near me',latest:'Latest reports',viewAll:'View all',howTitle:'How LAQI works',how1:'Post a report',how1d:'Describe the lost or found item with a photo and approximate location.',how2:'Match & chat',how2d:'We suggest similar reports; chat internally without exposing your details.',how3:'Recover safely',how3d:'Verify ownership with private questions, then both sides confirm.',statsReports:'Reports',statsRecovered:'Recovered items',statsUsers:'Users',title:'Title',description:'Detailed description',category:'Category',color:'Color',brandName:'Brand',eventDate:'Date lost / found',governorate:'Governorate',area:'Area',photos:'Photos (up to 5, each ≤ 5MB)',extra:'Extra details (optional)',verifyQ:'Ownership verification questions (optional — shown to the claimant to answer)',pickLocation:'Pick the approximate location on the map',approxNote:'Coordinates are rounded before saving; your exact location is never stored.',submit:'Publish report',save:'Save',cancel:'Cancel',edit:'Edit',del:'Delete',close:'Close report',reopen:'Reopen',markRecovered:'Mark recovered',active:'Active',closed:'Closed',recovered:'Recovered',share:'Share',fav:'Save to favorites',unfav:'Remove from favorites',flag:'Report content',startChat:'Message the reporter',requestRecovery:'Request recovery',matches:'Possible matches',matchNote:'Similarity is a helpful suggestion only, not proof of ownership.',similarity:'Similarity',email:'Email',password:'Password',newPassword:'New password',name:'Name',bio:'Bio',avatar:'Profile photo',google:'Continue with Google',googleSoon:'Google sign-in is being enabled soon — please use email for now.',forgot:'Forgot password?',sendReset:'Send reset link',noAccount:'No account yet?',haveAccount:'Already have an account?',checkEmail:'Check your email to confirm your account, then sign in.',resetSent:'A password reset link was sent to your email.',welcome:'Welcome back',myReports:'My reports',filters:'Filters',from:'From date',to:'To date',type:'Type',apply:'Apply',reset:'Reset',noResults:'No matching results.',empty:'Nothing here yet.',loading:'Loading…',error:'Something went wrong',loginRequired:'Please sign in to continue.',offline:'You are offline — some features resume when connection returns.',setupTitle:'Supabase setup required',setupBody:'This deployment is not connected to a database yet. Create a Supabase project, run supabase/schema.sql in the SQL Editor, then fill SUPABASE_URL and SUPABASE_ANON_KEY in js/config.js. See docs/EXTERNAL-SETUP.md. We never show fake data.',send:'Send',typeMessage:'Type a message…',attachImage:'Attach image',noChats:'No chats yet. Start from a report page.',unread:'Unread',markAllRead:'Mark all read',recoveryTitle:'Recovery request',answers:'Answers to verification questions',message:'Message to the reporter',sendRequest:'Send request',accept:'Accept',reject:'Reject',confirmReceived:'I confirm recovery',pending:'Pending',accepted:'Accepted',rejected:'Rejected',completed:'Completed',cancelled:'Cancelled',incomingRequests:'Incoming recovery requests',myRequests:'My requests',storyTitle:'Share a success story',consent:'I explicitly consent to publishing my story after admin review.',submitStory:'Submit story',storyPending:'Your story was sent and will be published after admin approval.',users:'Users',suspend:'Suspend',activate:'Activate',suspended:'Suspended',flags:'Content flags',resolve:'Resolve',dismiss:'Dismiss',admins:'Admins',audit:'Audit log',addCategory:'Add category',addArea:'Add area',slug:'Slug',nameAr:'Arabic name',nameEn:'English name',icon:'Icon (symbol)',role:'Role',userId:'User ID (UUID)',add:'Add',remove:'Remove',distance:'away',km:'km',details:'Details',reportedOn:'Posted',confirmDelete:'Delete permanently? This cannot be undone.',savedOk:'Saved successfully.',deletedOk:'Deleted.',imageTooBig:'Image over 5MB or unsupported type.',maxPhotos:'Maximum 5 photos.',fillRequired:'Please fill required fields.',privacyNote:'We never show your email, phone, or exact location to other users.',session:'Session',published:'Published',approve:'Approve',rejectStory:'Reject',open:'Open',resolved:'Resolved',dismissed:'Dismissed',conversations:'Conversations',requests:'Recovery requests',lostCount:'Lost',foundCount:'Found',recoveredCount:'Recovered',flagReason:'Reason for flagging',flagSent:'Thanks, this will be reviewed.',ownReport:'This is your report',chatAbout:'Chat about',you:'You',setNewPassword:'Set a new password',updatePassword:'Update password',passwordUpdated:'Password updated.',heroSub:'A community service for lost & found — starting in Idlib, Syria, ready to expand everywhere.',ctaLost:'Lost item',ctaFound:'Found item',or:'or',ctaLostDesc:'Post a report and we will match it with found items',ctaFoundDesc:'Help its owner find it',matchBreakdown:'Similarity breakdown',catScore:'Category',descScore:'Description',locScore:'Location',colorScore:'Color',dateScore:'Date',brandScore:'Brand',editProfile:'Edit details',appearance:'Appearance',language:'Language',lightMode:'Light',darkMode:'Dark',activity:'My activity',accountSettings:'Account settings',support:'Support & contact',contactDeveloper:'Contact the developer',contactDeveloperSub:'WhatsApp · Facebook · Instagram',developerCredit:'Designed & developed by',whatsapp:'WhatsApp',facebook:'Facebook',instagram:'Instagram',telegram:'Telegram',privacyPolicy:'Privacy policy',verifiedEmail:'Verified email',memberSince:'Member since',chooseContact:'Choose how to reach us',developerRole:'Developer of the LAQI platform',recoveredMine:'Recovered',backToProfile:'Back to my account',brandLoc:'Idlib, Syria',homeHeroTitle:'Lost something? Or found an item?',homeHeroSub:'Search fast or post a free report in under a minute',searchPh:'Search: phone, wallet, keys...',ctaLostSub:'Report lost',ctaFoundSub:'Help return it',categories:'Categories',showAll:'Show all',showLess:'Show less',statsCat:'categories',emptyHomeTitle:'No reports yet',emptyHomeSub:'Be the first to post a lost or found item to help your community.',emptyHomeCta:'Post first report',noMatchTitle:'No matching reports',noMatchSub:'Try clearing filters or using a different keyword.',step1Sub:'Photo, notes & rough area',step2Sub:'Private in-app messaging',step3Sub:'Verify & confirm handover',privacyStrip:'Your privacy is protected: email, phone, and exact location are never shown.',justNow:'Just now',minutesAgo:'{n}m ago',hoursAgo:'{n}h ago',daysAgo:'{n}d ago',yesterday:'Yesterday',adminPanelSub:'Manage users, reports, and content in one place',searchUsers:'Search by name, governorate, or area…',editUser:'Edit user',activeAccount:'Active',makeAdmin:'Make admin',removeAdminRole:'Remove admin',confirmSuspend:'Suspend this user? They will not be able to use their account until reactivated.',confirmMakeAdmin:'Promote this user to admin?',confirmRemoveAdmin:'Remove admin access from this user?',noUsersFound:'No users match your search.',loginTitle:'Sign in to LAQI',loginSub:'Welcome back! Help return lost items to their owners',registerTitle:'Create a new account',registerSub:'Join LAQI and help return lost items to their owners',forgotTitle:'Reset your password',forgotSub:'Enter your email and we will send you a link to set a new password',resetSub:'Choose a new password for your account',rememberMe:'Remember me',showPassword:'Show password',hidePassword:'Hide password',createAccount:'Create a new account',authPrivacy:'We never show your email or phone to any other user',errEmailRequired:'Please enter your email',errEmailInvalid:'Please enter a valid email address',errPasswordRequired:'Please enter your password',errPasswordShort:'Password is too short — at least 8 characters',errNameRequired:'Please enter your name',errWrongCredentials:'Incorrect email or password',errEmailNotConfirmed:'Your email is not confirmed yet — check the activation message in your inbox, then sign in',errRateLimit:'Too many attempts — please wait a little and try again',errServer:'Could not reach the server right now, please try again shortly',errAlreadyRegistered:'An account with this email already exists — try signing in',errWeakPassword:'Password is too weak — choose a longer, stronger one',errSamePassword:'The new password matches the old one — choose a different password',errLinkExpired:'This link has expired — request a new one',errGeneric:'Something unexpected happened, please try again shortly',reportsSub:'Search and filter lost & found reports',results:'results',advancedFilters:'Advanced filters',mapSub:'Approximate locations of active reports around you',nearbyReports:'Nearby reports',onMap:'on the map',reportDetails:'Report details',back:'Back',descriptionLabel:'Description',owner:'Reporter',formTypeTitle:'Report type',formDetailsTitle:'Item details',formPhotosTitle:'Photos',formLocationTitle:'Location & date',formExtraTitle:'Extra details',addPhotos:'Add photos',photosHint:'Up to 5 photos, 5MB each max',publishing:'Publishing…',saving:'Saving…',chatsSub:'Your safe in-app conversations',noMessages:'No messages yet — start the conversation',photoMessage:'Photo',notificationsSub:'Latest updates on your reports and chats',favoritesSub:'Reports you saved to revisit',noFavorites:'No favorites yet — save a report from its details page',storiesSub:'Items returned to their owners with community help',noStories:'No published stories yet',shareStorySub:'Share your experience after recovering your item',matchDisclaimer:'Similarity is a helpful suggestion only, not proof of ownership — always verify with ownership questions before handover.',approxLocation:'Approximate location',allTypes:'All types',showMore:'Show more',overview:'Overview',content:'Content',settings:'Settings',tabAccount:'Account',tabSupport:'Support',tabAudit:'Audit',qrCard:'QR share card',qrCardTitle:'Report share card',qrScan:'Scan to open this report in LAQI',qrDownload:'Download image',qrShare:'Share card',qrPreparing:'Preparing card…',qrFailed:'Could not prepare the share card right now — check your connection and try again.',qrPrivacy:'The card contains no personal data — approximate area only.',drafts:'Drafts awaiting sending',draftsSub:'Reports saved on your device, published when connection returns',draftSaved:'Report saved as a draft on your device — it will publish when connection returns.',draftPublish:'Publish now',draftEmpty:'No drafts awaiting sending.',draftPublished:'Draft published successfully.',draftFailed:'Could not publish the draft now — it stays saved for retry.',saveDraft:'Save as draft',watchTitle:'Watch my area',watchSub:'Get an in-app notification when a new report matches your area or category',watchAdd:'Add alert',watchAnyArea:'All areas',watchAnyCat:'All categories',watchEmpty:'No watch alerts yet — add an area or category you care about.',watchAdded:'Watch alert added.',watchRemoved:'Watch alert removed.',watchExists:'This alert already exists.',watchNeedPick:'Pick at least an area or a category.',watchUnavailable:'Watch alerts are being enabled on the server soon — try again later.',blurTool:'Blur sensitive info',blurHint:'Brush over the number or sensitive detail before uploading — only the blurred copy is uploaded.',blurUndo:'Undo',blurReset:'Restore original',blurApply:'Save blurred photo',blurBrush:'Brush size',blurDone:'Photo blurred — only the blurred copy will be uploaded.',blurFailed:'Could not open this photo for blurring.',onlineBack:'Back online.',watch:'Area alert'}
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
/* «تذكرني»: مفعّل = جلسة دائمة (localStorage)، غير مفعّل = جلسة تبويب (sessionStorage)
   تنتهي بإغلاق التبويب/التطبيق. العلم يُضبط قبل تسجيل الدخول (بريد أو Google). */
const rememberOn = () => localStorage.getItem('laqi_remember') !== '0';
const authStorage = {
  getItem(k){ try{ return rememberOn()
    ? (localStorage.getItem(k) ?? sessionStorage.getItem(k))
    : sessionStorage.getItem(k); }catch(e){ return null; } },
  setItem(k,v){ try{ const store = rememberOn() ? localStorage : sessionStorage;
    const other = rememberOn() ? sessionStorage : localStorage;
    store.setItem(k,v); other.removeItem(k); }catch(e){} },
  removeItem(k){ try{ localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){} }
};
if (configured) sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY,
  {auth:{persistSession:true, autoRefreshToken:true, detectSessionInUrl:true, storage:authStorage}});

function toast(msg, type=''){ const w=$('#toastWrap'); if(!w) return;
  const el=document.createElement('div'); el.className='toast '+type;
  el.innerHTML=`<span class="toast-ic">${icon(type==='error'?'info':'check')}</span><span>${esc(msg)}</span>`;
  w.appendChild(el); setTimeout(()=>el.remove(), 4200); }
function friendlyError(e){
  const m=String(e?.message||'');
  if(!m) return t('errGeneric');
  if(/[\u0600-\u06FF]/.test(m) && !/https?:|localhost|\b\d{3}\b/.test(m)) return m;
  if(/failed to fetch|network|load failed|timeout/i.test(m)) return t('errServer');
  if(/imageTooBig|maxPhotos/.test(m)) return m;
  const known=[t('imageTooBig'),t('maxPhotos'),t('fillRequired'),t('loginRequired')];
  if(known.includes(m)) return m;
  return t('errGeneric');
}
function fail(e){ console.error(e); toast(friendlyError(e), 'error'); }
function loading(){ $('#app').innerHTML = `<section class="container page"><div class="skeleton-hero"></div>
  <div class="cards-grid">${'<div class="skeleton-card"><div class="skeleton-media"></div><div class="skeleton-line w70"></div><div class="skeleton-line w45"></div></div>'.repeat(6)}</div></section>`; }
function requireAuth(){ if(!user){ toast(t('loginRequired')); location.hash='#/login'; return false;} return true; }

/* ================= الثيم واللغة والشبكة ================= */
function applyTheme(){ const th=localStorage.getItem('laqi_theme')|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  document.documentElement.dataset.theme=th;
  const m=$('meta[name=theme-color]'); if(m) m.content = th==='dark' ? '#0A1413' : '#08322D'; }
function applyLang(){ document.documentElement.lang=lang; document.documentElement.dir=I18N[lang].dir;
  const map={'app.name':'brand','app.offline':'offline','nav.home':'home','nav.reports':'reports','nav.map':'map','nav.stories':'stories','nav.chats':'chats','nav.account':'profile','nav.newReport':'newReport','nav.notifications':'notifications','nav.search':'searchBtn','nav.language':'profile','nav.theme':'profile','app.slogan':'slogan','app.location':'brandLoc'};
  $$('[data-i18n]').forEach(el=>{ el.textContent=t(map[el.dataset.i18n]||el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el=>{ el.setAttribute('aria-label',t(map[el.dataset.i18nAria]||el.dataset.i18nAria)); });
  const b=$('#langBtn'); if(b) b.textContent = lang==='ar' ? 'EN' : 'عربي'; }
/* شريط عدم الاتصال: لا يظهر عند التحميل الأولي قبل أول استجابة ناجحة،
   ويُغلق بنعومة، وعند عودة الاتصال يُخفى مع إعادة محاولة المسودات. */
let offlineReady=false, offlineDismissed=false, offlineTimer=null;
function applyOffline(){
  const b=$('#offlineBanner'); if(!b) return;
  const sp=b.querySelector('span'); if(sp) sp.textContent=t('offline');
  if(!offlineReady){ b.hidden=true; return; }
  if(navigator.onLine){ offlineDismissed=false;
    if(!b.hidden){ b.classList.add('leaving');
      setTimeout(()=>{ b.hidden=true; b.classList.remove('leaving'); },260); }
    return; }
  if(offlineDismissed){ b.hidden=true; return; }
  b.classList.remove('leaving'); b.hidden=false;
}
addEventListener('offline',()=>{ clearTimeout(offlineTimer);
  offlineTimer=setTimeout(applyOffline,600); });
addEventListener('online',()=>{ clearTimeout(offlineTimer);
  const wasVisible=!$('#offlineBanner')?.hidden;
  applyOffline();
  if(wasVisible||offlineReady) toast(t('onlineBack'));
  retryDrafts(); refreshUnread(); });


/* ================= أيقونات SVG خطية موحّدة ================= */
const ICON_PATHS={
  pin:'<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4"/>',
  star:'<path d="m12 3.6 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  chat:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  flag:'<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
  share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  check:'<path d="m4.5 12.5 5 5 10-11"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".6"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
shield:'<path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4.5"/>',
  file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  key:'<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M17 6l3 3M14.5 8.5l2.5 2.5"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 15h.01"/>',
  gem:'<path d="M7 3h10l4 6-9 12L3 9z"/><path d="M3 9h18M12 21 8.5 9 12 3l3.5 6z"/>',
  shirt:'<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
  paw:'<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6.5" r="1.9"/><circle cx="14.5" cy="6.5" r="1.9"/><circle cx="18" cy="10" r="1.8"/><path d="M12 11c3 0 5.5 2.4 5.5 5 0 1.9-1.5 3-3.4 3-1.3 0-2.9 0-4.2 0-1.9 0-3.4-1.1-3.4-3 0-2.6 2.5-5 5.5-5z"/>',
  car:'<path d="M5 16 6.5 8.5A2 2 0 0 1 8.5 7h7a2 2 0 0 1 2 1.5L19 16"/><path d="M4 16h16v4h-2.5M4 20h2.5M9.5 20h5"/><circle cx="7.5" cy="17.5" r=".6"/><circle cx="16.5" cy="17.5" r=".6"/>',
  package:'<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
  headset:'<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/><path d="M19 20a3 3 0 0 1-3 2h-3"/>',
  logout:'<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  chev:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  list:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  hand:'<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5V4.5a1.5 1.5 0 0 1 3 0V11V5a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-.6a7 7 0 0 1-5.6-3.2L2.6 12a1.6 1.6 0 0 1 2.7-1.6L7 12.5"/>',
  heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.8c0 5.7-8 10.7-8 10.7z"/>',
  whatsapp:'<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2.5 1c-.3 1.5-1.5 2.5-3 2.5C10.5 16.5 7.5 13.5 7 9c0-1.5 1-2.7 2.5-3l1 2.5z"/>',
  facebook:'<path d="M15 4h2.5v3.5H15c-.6 0-1 .4-1 1V11h3.5l-.5 3.5h-3V21h-3.5v-6.5H8V11h2.5V8.5C10.5 6 12.5 4 15 4z"/>',
  instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".7"/>',
  send:'<path d="m21 3-9.5 9.5M21 3l-6.8 18-2.7-8.5L3 9.8z"/>',
  searchX:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="m8.5 8.5 5 5M13.5 8.5l-5 5"/>',
  pinCheck:'<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><path d="m9 10 2 2 4-4"/>',
  inbox:'<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17.6 17.6 0 0 1-3.2 3.7M6.6 6.9A16.9 16.9 0 0 0 2.5 12S6 18 12 18c1.2 0 2.3-.2 3.3-.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  qr:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M18 18h3v3h-3z"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19h16"/>',
  eraser:'<path d="m7 20-3.5-3.5a2 2 0 0 1 0-2.8L13 4.2a2 2 0 0 1 2.8 0l4 4a2 2 0 0 1 0 2.8L13 17.8"/><path d="M7 20h13M9.5 11.5l5 5"/>',
  trash:'<path d="M4 7h16M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'
};
const icon=(name,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]||ICON_PATHS.package}</svg>`;
const CAT_ICONS={phones:'phone',bags:'wallet',documents:'file',keys:'key',jewelry:'gem',clothes:'shirt',animals:'paw',vehicles:'car',misc:'package'};

/* ================= تحميل مرجعي ================= */
async function loadRefs(){
  const [c,a] = await Promise.all([
    sb.from('categories').select('*').eq('is_active',true).order('sort_order'),
    sb.from('areas').select('*').eq('is_active',true).order('governorate').order('name_ar')]);
  categories = c.data||[]; areas = a.data||[];
}
const catName = id => { const c=categories.find(x=>x.id===id); return c ? (lang==='ar'?c.name_ar:c.name_en) : '—'; };
const catIcon = id => { const c=categories.find(x=>x.id===id); return icon(CAT_ICONS[c?.slug]||'package'); };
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
const emptyState = (msg,ic='inbox',cta='') => `<div class="empty-state"><div class="empty-icon">${icon(ic)}</div><p>${esc(msg||t('empty'))}</p>${cta}</div>`;
const avatarHtml=(name,url,cls='')=>url
  ? `<img class="avatar ${cls}" src="${esc(url)}" alt="">`
  : `<span class="avatar ${cls} placeholder">${esc(((name||'؟').trim()||'؟')[0])}</span>`;
const pageHead=(ic,title,sub='',actions='')=>`<div class="page-head">
  <span class="page-head-ic">${icon(ic)}</span>
  <div class="page-head-txt"><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>
  ${actions?`<div class="page-head-actions">${actions}</div>`:''}</div>`;
const rowsList=(rows,cls='')=>`<div class="rows-card ${cls}">${rows}</div>`;
/* تبويبات داخل الصفحة لاختصار التمرير */
function tabify(anchor,panels){
  if(!anchor||!panels.length) return ()=>{};
  const bar=document.createElement('div'); bar.className='page-tabs'; bar.setAttribute('role','tablist');
  const wrap=document.createElement('div'); wrap.className='tab-panels';
  anchor.after(bar); bar.after(wrap);
  const btns=[],secs=[];
  panels.forEach((pn,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='page-tab'+(i===0?' active':'');
    b.innerHTML=(pn.icon?icon(pn.icon):'')+`<span>${pn.label}</span>`; bar.appendChild(b); btns.push(b);
    const sec=document.createElement('div'); sec.className='tab-panel'; sec.hidden=i!==0;
    (pn.nodes||[]).forEach(n=>{ if(n) sec.appendChild(n); });
    wrap.appendChild(sec); secs.push(sec);
    b.addEventListener('click',()=>activate(i));
  });
  function activate(i){ btns.forEach((b,j)=>b.classList.toggle('active',j===i));
    secs.forEach((sec,j)=>sec.hidden=j!==i); }
  return activate;
}
/* ترقيم خفيف: عرض أول N ثم «عرض المزيد» */
function paginate(boxId,items,renderItem,pageSize=8,wrapCls='rows-card'){
  const box=document.getElementById(boxId); if(!box) return;
  let shown=Math.min(pageSize,items.length);
  const draw=()=>{
    box.innerHTML=items.length
      ? `<div class="${wrapCls}">${items.slice(0,shown).map(item=>renderItem(item)).join('')}</div>`+
        (shown<items.length?`<button type="button" class="btn ghost show-more-btn" data-more>${icon('list')} ${t('showMore')} (${items.length-shown})</button>`:'')
      : '';
    const btn=box.querySelector('[data-more]');
    if(btn) btn.addEventListener('click',()=>{ shown=Math.min(items.length,shown+pageSize); draw(); });
  };
  draw();
}
function modal(html){ const r=$('#modalRoot'); r.innerHTML=`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><button type="button" class="modal-x" aria-label="${t('cancel')}" onclick="closeModal()">${icon('x')}</button>${html}</div></div>`;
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
  /* المطابقة على الخادم عبر RPC إن نُشرت الدالة، وإلا الحساب المحلي نفسه */
  if(report.id){ try{
    const {data,error}=await sb.rpc('find_report_matches',
      {p_report_id:report.id,p_limit:limit});
    if(!error&&Array.isArray(data))
      return data.map(row=>({report:row.report,total:row.total,parts:row.parts}));
  }catch(e){ console.warn('match rpc fallback',e); } }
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
  return `<div class="card match-card">${homeReportRow(m.report)}
    <div class="match-foot">
      <div class="match-ring" style="--pct:${m.total}"><span>${m.total}%</span></div>
      <div class="match-detail"><strong>${t('similarity')}</strong>
      ${row(t('catScore'),p.category,25)}${row(t('descScore'),p.description,25)}
      ${row(t('locScore'),p.location,20)}${row(t('colorScore'),p.color,10)}
      ${row(t('dateScore'),p.date,10)}${row(t('brandScore'),p.brand,10)}
      </div></div></div>`;
}

/* ================= مسودات دون إنترنت (IndexedDB — الصور كـ Blob) ================= */
const DRAFT_DB='laqi-drafts';
function draftDb(){ return new Promise((resolve,reject)=>{
  const req=indexedDB.open(DRAFT_DB,1);
  req.onupgradeneeded=()=>{ req.result.createObjectStore('drafts',{keyPath:'id'}); };
  req.onsuccess=()=>resolve(req.result); req.onerror=()=>reject(req.error); }); }
async function draftStore(mode,fn){ const db=await draftDb();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('drafts',mode), store=tx.objectStore('drafts');
    const req=fn(store);
    tx.oncomplete=()=>resolve(req?.result); tx.onerror=()=>reject(tx.error); }); }
const saveDraftRecord=d=>draftStore('readwrite',s=>s.put(d));
const deleteDraftRecord=id=>draftStore('readwrite',s=>s.delete(id));
async function listDrafts(){ if(!user) return [];
  try{ const all=await draftStore('readonly',s=>s.getAll())||[];
    return all.filter(d=>d.user_id===user.id)
      .sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  }catch(e){ console.warn('drafts',e); return []; } }
async function saveDraft(payload,files){
  const draft={id:crypto.randomUUID(),user_id:user.id,
    client_ref:crypto.randomUUID(),payload,
    photos:(files||[]).map(f=>({name:f.name,type:f.type,blob:f})),
    created_at:new Date().toISOString(),attempts:0};
  await saveDraftRecord(draft); return draft; }
const publishingDrafts=new Set();
async function publishDraft(draft){
  if(publishingDrafts.has(draft.id)) return null;
  publishingDrafts.add(draft.id);
  try{
    /* منع النشر المكرر: إن وصل البلاغ سابقًا (انقطع الرد بعد الحفظ) لا نكرّره */
    const {data:existing}=await sb.from('reports').select('id')
      .eq('user_id',user.id).eq('extra->>client_ref',draft.client_ref).maybeSingle();
    if(existing){ await deleteDraftRecord(draft.id); return existing; }
    const files=draft.photos.map(p=>new File([p.blob],p.name,{type:p.type}));
    const images=files.length?await uploadImages(files,'report-images',5):[];
    const payload={...draft.payload,user_id:user.id,images,
      extra:{...(draft.payload.extra||{}),client_ref:draft.client_ref}};
    const {data,error}=await sb.from('reports').insert(payload).select().single();
    if(error) throw error;
    await deleteDraftRecord(draft.id);
    notifyMatches(data);
    return data;
  }finally{ publishingDrafts.delete(draft.id); } }
async function retryDrafts(){
  if(!user||!navigator.onLine||!sb) return;
  const drafts=await listDrafts(); let published=0;
  for(const d of drafts){ try{ if(await publishDraft(d)) published++; }
    catch(e){ console.warn('draft retry',e); break; } }
  if(published){ toast(t('draftPublished'));
    if(location.hash.startsWith('#/profile')||location.hash.startsWith('#/account')) route(); } }

/* ================= بطاقة مشاركة QR ================= */
let qrLibPromise=null;
function loadQrLib(){ if(window.qrcode) return Promise.resolve();
  if(qrLibPromise) return qrLibPromise;
  qrLibPromise=new Promise((resolve,reject)=>{
    const sc=document.createElement('script');
    sc.src='https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
    sc.onload=()=>window.qrcode?resolve():reject(new Error('qr'));
    sc.onerror=()=>{ qrLibPromise=null; reject(new Error('qr')); };
    document.head.appendChild(sc); });
  return qrLibPromise; }
function reportPublicUrl(id){
  const base=(cfg.SITE_URL||cfg.PUBLIC_URL||
    (/^https?:$/.test(location.protocol)&&!/localhost|127\.0\.0\.1/.test(location.hostname)
      ? location.origin+location.pathname : 'https://mohammadlap.github.io/LAQI/'));
  return base.replace(/#.*$/,'')+'#/report/'+id; }
function rr(ctx,x,y,w,h,r){ ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function wrapCanvasText(ctx,text,maxWidth,maxLines){
  const words=String(text||'').split(/\s+/).filter(Boolean), lines=[]; let line='';
  for(const w of words){ const test=line?line+' '+w:w;
    if(ctx.measureText(test).width>maxWidth&&line){ lines.push(line); line=w;
      if(lines.length===maxLines) break; } else line=test; }
  if(lines.length<maxLines&&line) lines.push(line);
  if(lines.length===maxLines&&words.join(' ').length>lines.join(' ').length)
    lines[maxLines-1]=lines[maxLines-1].replace(/\s*\S*$/,'')+'…';
  return lines; }
function loadCardImage(url){ return new Promise(resolve=>{
  if(!url) return resolve(null);
  const img=new Image(); img.crossOrigin='anonymous';
  const to=setTimeout(()=>resolve(null),7000);
  img.onload=()=>{ clearTimeout(to); resolve(img); };
  img.onerror=()=>{ clearTimeout(to); resolve(null); };
  img.src=url; }); }
async function drawShareCard(r){
  await loadQrLib();
  const W=1080,H=1350,canvas=document.createElement('canvas');
  canvas.width=W; canvas.height=H;
  const ctx=canvas.getContext('2d');
  const grad=ctx.createLinearGradient(0,0,W,H);
  grad.addColorStop(0,'#0D4B43'); grad.addColorStop(.65,'#08322D'); grad.addColorStop(1,'#05221E');
  ctx.fillStyle=grad; ctx.fillRect(0,0,W,H);
  /* شبكة نقاط خفيفة بهوية صفحة الدخول */
  ctx.strokeStyle='rgba(196,155,78,.18)'; ctx.lineWidth=2;
  const pts=[[90,120],[300,60],[520,140],[760,70],[980,150],[120,1240],[420,1290],[820,1230],[1010,1100],[60,700],[1020,640]];
  for(let i=0;i<pts.length-1;i++){ ctx.beginPath();
    ctx.moveTo(pts[i][0],pts[i][1]); ctx.lineTo(pts[i+1][0],pts[i+1][1]); ctx.stroke(); }
  pts.forEach((p,i)=>{ ctx.beginPath();
    ctx.fillStyle=i%3?'rgba(213,234,229,.5)':'rgba(196,155,78,.75)';
    ctx.arc(p[0],p[1],7,0,7); ctx.fill(); });
  /* البطاقة البيضاء */
  ctx.save(); ctx.shadowColor='rgba(0,0,0,.35)'; ctx.shadowBlur=48; ctx.shadowOffsetY=18;
  rr(ctx,60,56,W-120,H-112,48); ctx.fillStyle='#FFFFFF'; ctx.fill(); ctx.restore();
  const cx=W/2, rtl=lang==='ar';
  ctx.textAlign='center'; ctx.direction=rtl?'rtl':'ltr';
  /* الترويسة: شعار + حالة */
  rr(ctx,cx-64,96,128,128,34);
  const lg=ctx.createLinearGradient(cx-64,96,cx+64,224);
  lg.addColorStop(0,'#166B60'); lg.addColorStop(1,'#08322D');
  ctx.fillStyle=lg; ctx.fill();
  ctx.strokeStyle='rgba(196,155,78,.8)'; ctx.lineWidth=3; ctx.stroke();
  ctx.fillStyle='#FFFFFF';
  ctx.beginPath(); ctx.arc(cx,148,30,Math.PI*.75,Math.PI*2.25);
  ctx.lineTo(cx,196); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#0D4B43'; ctx.beginPath(); ctx.arc(cx,148,14,0,7); ctx.fill();
  ctx.fillStyle='#C49B4E'; ctx.beginPath(); ctx.arc(cx,148,6,0,7); ctx.fill();
  ctx.fillStyle='#08322D'; ctx.font='800 46px Cairo, Inter, sans-serif';
  ctx.fillText(rtl?'لاقِي | LAQI':'LAQI | لاقِي',cx,282);
  const lost=r.type==='lost';
  ctx.font='800 34px Cairo, Inter, sans-serif';
  const statusTxt=t(r.type), sw=ctx.measureText(statusTxt).width+72;
  rr(ctx,cx-sw/2,306,sw,58,29);
  ctx.fillStyle=lost?'#FEF2F2':'#ECFDF5'; ctx.fill();
  ctx.strokeStyle=lost?'rgba(220,76,87,.4)':'rgba(13,148,104,.4)'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle=lost?'#DC4C57':'#0D9468';
  ctx.fillText(statusTxt,cx,346);
  /* صورة الغرض أو بديل أيقوني */
  const px=120,py=392,pw=W-240,ph=330;
  ctx.save(); rr(ctx,px,py,pw,ph,34); ctx.clip();
  const img=await loadCardImage(r.images&&r.images[0]);
  if(img){ const scale=Math.max(pw/img.width,ph/img.height);
    const dw=img.width*scale,dh=img.height*scale;
    ctx.drawImage(img,px+(pw-dw)/2,py+(ph-dh)/2,dw,dh); }
  else{ const pg=ctx.createLinearGradient(px,py,px+pw,py+ph);
    pg.addColorStop(0,lost?'#FEF2F2':'#ECFDF5'); pg.addColorStop(1,'#EEF6F4');
    ctx.fillStyle=pg; ctx.fillRect(px,py,pw,ph);
    ctx.fillStyle=lost?'#DC4C57':'#0D9468';
    ctx.beginPath(); ctx.arc(cx,py+128,54,Math.PI*.75,Math.PI*2.25);
    ctx.lineTo(cx,py+216); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#FFFFFF'; ctx.beginPath(); ctx.arc(cx,py+128,25,0,7); ctx.fill();
    ctx.fillStyle='#08322D'; ctx.font='800 40px Cairo, Inter, sans-serif';
    ctx.fillText(catName(r.category_id),cx,py+282); }
  ctx.restore();
  ctx.strokeStyle='rgba(8,50,45,.10)'; ctx.lineWidth=2; rr(ctx,px,py,pw,ph,34); ctx.stroke();
  /* العنوان والبيانات التقريبية فقط */
  ctx.fillStyle='#112421'; ctx.font='800 54px Cairo, Inter, sans-serif';
  const lines=wrapCanvasText(ctx,r.title,W-260,2);
  lines.forEach((ln,i)=>ctx.fillText(ln,cx,792+i*68));
  const place=[r.governorate,r.area_id?areaName(r.area_id):''].filter(Boolean).join(' · ');
  const meta=[catName(r.category_id),place,fmtDate(r.event_date)].filter(Boolean).join('  •  ');
  ctx.fillStyle='#6B7F7A'; ctx.font='700 34px Cairo, Inter, sans-serif';
  ctx.fillText(meta,cx,792+lines.length*68+16);
  /* رمز QR */
  const qr=qrcode(0,'M'); qr.addData(reportPublicUrl(r.id),'Byte'); qr.make();
  const count=qr.getModuleCount(), box=232, qx=cx-box/2, qy=982;
  rr(ctx,qx-20,qy-20,box+40,box+40,28); ctx.fillStyle='#FFFFFF'; ctx.fill();
  ctx.strokeStyle='rgba(196,155,78,.55)'; ctx.lineWidth=3; ctx.stroke();
  const cell=box/count; ctx.fillStyle='#08322D';
  for(let row=0;row<count;row++) for(let col=0;col<count;col++)
    if(qr.isDark(row,col)) ctx.fillRect(qx+col*cell,qy+row*cell,Math.ceil(cell),Math.ceil(cell));
  ctx.fillStyle='#33524C'; ctx.font='700 30px Cairo, Inter, sans-serif';
  ctx.fillText(t('qrScan'),cx,qy+box+56);
  return canvas; }
async function openQrCard(r){
  modal(`<h3 class="modal-title">${icon('qr')} ${t('qrCardTitle')}</h3>
    <div class="qr-card-box"><span class="spinner"></span><p class="muted">${t('qrPreparing')}</p></div>`);
  try{
    const canvas=await drawShareCard(r);
    const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));
    if(!blob) throw new Error('qr');
    const url=URL.createObjectURL(blob), link=reportPublicUrl(r.id);
    const shareText=`${t(r.type)}: ${r.title} — LAQI`;
    modal(`<h3 class="modal-title">${icon('qr')} ${t('qrCardTitle')}</h3>
      <div class="qr-card-box"><img class="qr-card-img" src="${url}" alt="">
      <p class="muted small">${icon('shield')} ${t('qrPrivacy')}</p></div>
      <div class="qr-card-actions">
        <a class="btn primary" href="${url}" download="laqi-report-${r.id.slice(0,8)}.png">${icon('download')} ${t('qrDownload')}</a>
        <button type="button" class="btn amber" id="qrShareBtn">${icon('share')} ${t('qrShare')}</button>
        <a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(shareText+' '+link)}">${icon('whatsapp')} ${t('whatsapp')}</a>
        <a class="btn ghost" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}">${icon('facebook')} ${t('facebook')}</a>
      </div>`);
    $('#qrShareBtn').addEventListener('click',async()=>{
      const file=new File([blob],'laqi-report.png',{type:'image/png'});
      try{
        if(navigator.canShare&&navigator.canShare({files:[file]}))
          await navigator.share({files:[file],title:r.title,text:shareText});
        else if(window.Capacitor?.Plugins?.Share)
          await window.Capacitor.Plugins.Share.share({title:r.title,text:shareText,url:link});
        else if(navigator.share) await navigator.share({title:r.title,text:shareText,url:link});
        else { await navigator.clipboard.writeText(link); toast(t('savedOk')); }
      }catch(e){ if(e.name!=='AbortError') fail(e); } });
  }catch(e){ console.warn('qr card',e); closeModal(); toast(t('qrFailed'),'error'); } }

/* ================= طمس الصور الحساسة قبل الرفع ================= */
function openBlurTool(entry,onDone){
  modal(`<h3 class="modal-title">${icon('eraser')} ${t('blurTool')}</h3>
    <p class="muted small">${t('blurHint')}</p>
    <div class="blur-stage"><canvas id="blurCanvas"></canvas></div>
    <div class="blur-tools">
      <label class="blur-brush">${t('blurBrush')}
        <input type="range" id="blurSize" min="14" max="110" value="56"></label>
      <button type="button" class="btn ghost sm" id="blurUndoBtn">${icon('chev')} ${t('blurUndo')}</button>
      <button type="button" class="btn ghost sm" id="blurResetBtn">${t('blurReset')}</button>
    </div>
    <div class="row gap wrap mt">
      <button type="button" class="btn primary" id="blurApplyBtn">${icon('check')} ${t('blurApply')}</button>
      <button type="button" class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
    </div>`);
  const canvas=$('#blurCanvas'), ctx=canvas.getContext('2d');
  const img=new Image(); let original=null; const undoStack=[];
  img.onload=()=>{
    const scale=Math.min(1,1000/Math.max(img.width,img.height));
    canvas.width=Math.round(img.width*scale); canvas.height=Math.round(img.height*scale);
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    original=canvas.toDataURL('image/png');
  };
  img.onerror=()=>{ closeModal(); toast(t('blurFailed'),'error'); };
  img.src=entry.url;
  const stamp=(x,y,radius)=>{
    const size=radius*2, tmp=document.createElement('canvas');
    tmp.width=tmp.height=4;
    const tctx=tmp.getContext('2d');
    tctx.drawImage(canvas,x-radius,y-radius,size,size,0,0,4,4);
    ctx.save(); ctx.beginPath(); ctx.arc(x,y,radius,0,7); ctx.clip();
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(tmp,x-radius,y-radius,size,size);
    ctx.restore(); ctx.imageSmoothingEnabled=true; };
  let drawing=false,last=null;
  const pos=e=>{ const rect=canvas.getBoundingClientRect();
    return {x:(e.clientX-rect.left)*canvas.width/rect.width,
            y:(e.clientY-rect.top)*canvas.height/rect.height,
            r:+$('#blurSize').value*canvas.width/rect.width/2}; };
  canvas.addEventListener('pointerdown',e=>{ e.preventDefault();
    try{ canvas.setPointerCapture(e.pointerId); }catch(err){} drawing=true;
    if(original){ undoStack.push(canvas.toDataURL('image/png'));
      if(undoStack.length>8) undoStack.shift(); }
    const p=pos(e); last=p; stamp(p.x,p.y,p.r); });
  canvas.addEventListener('pointermove',e=>{ if(!drawing) return;
    const p=pos(e), steps=Math.max(1,Math.round(Math.hypot(p.x-last.x,p.y-last.y)/(p.r/2||1)));
    for(let i=1;i<=steps;i++)
      stamp(last.x+(p.x-last.x)*i/steps,last.y+(p.y-last.y)*i/steps,p.r);
    last=p; });
  const stop=()=>{ drawing=false; };
  canvas.addEventListener('pointerup',stop); canvas.addEventListener('pointercancel',stop);
  const restore=dataUrl=>{ const im=new Image();
    im.onload=()=>ctx.drawImage(im,0,0,canvas.width,canvas.height); im.src=dataUrl; };
  $('#blurUndoBtn').addEventListener('click',()=>{
    const prev=undoStack.pop(); if(prev) restore(prev); });
  $('#blurResetBtn').addEventListener('click',()=>{ if(original) restore(original); });
  $('#blurApplyBtn').addEventListener('click',()=>{
    canvas.toBlob(blob=>{ if(!blob){ toast(t('blurFailed'),'error'); return; }
      const name=(entry.file.name||'photo').replace(/\.[^.]+$/,'')+'-blurred.jpg';
      onDone(new File([blob],name,{type:'image/jpeg'}));
      closeModal(); toast(t('blurDone')); },'image/jpeg',.92); }); }

/* ================= راقب منطقتي ================= */
async function renderWatchSection(box){
  if(!box) return;
  box.innerHTML=`<div class="row between section-head-row">
      <h2 class="group-title">${icon('pin')} ${t('watchTitle')}</h2></div>
    <p class="muted small">${t('watchSub')}</p><div id="watchBody">
    <div class="home-rows-loading"><span class="spinner sm"></span></div></div>`;
  const body=$('#watchBody',box);
  const {data,error}=await sb.from('watch_subscriptions').select('*')
    .eq('user_id',user.id).order('created_at',{ascending:false});
  if(error){ body.innerHTML=`<div class="empty-state compact">
    <p>${t('watchUnavailable')}</p></div>`; return; }
  const subs=data||[];
  const areaOpts=governorates().map(g=>`<optgroup label="${esc(g)}">${
    areas.filter(a=>a.governorate===g).map(a=>
      `<option value="${a.id}">${esc(lang==='ar'?a.name_ar:a.name_en)}</option>`).join('')}</optgroup>`).join('');
  body.innerHTML=`
    <form id="watchForm" class="watch-form">
      <div class="field"><label>${t('area')}</label>
        <select name="area_id"><option value="">${t('watchAnyArea')}</option>${areaOpts}</select></div>
      <div class="field"><label>${t('category')}</label>
        <select name="category_id"><option value="">${t('watchAnyCat')}</option>
        ${categories.map(c=>`<option value="${c.id}">${esc(lang==='ar'?c.name_ar:c.name_en)}</option>`).join('')}</select></div>
      <button class="btn primary sm" type="submit">${icon('plus')} ${t('watchAdd')}</button>
    </form>
    <div class="watch-list">${subs.length?subs.map(w=>`
      <div class="watch-row">
        <span class="watch-ic">${icon(w.area_id?'pin':'list')}</span>
        <span class="grow"><strong>${esc(w.area_id?areaName(w.area_id):t('watchAnyArea'))}</strong>
        <small class="muted">${esc(w.category_id?catName(w.category_id):t('watchAnyCat'))}</small></span>
        <button type="button" class="btn ghost sm danger-text" data-watch-del="${w.id}">${icon('trash')} ${t('del')}</button>
      </div>`).join(''):`<p class="muted small">${t('watchEmpty')}</p>`}</div>`;
  $('#watchForm',body).addEventListener('submit',async e=>{
    e.preventDefault(); const fd=new FormData(e.target);
    const area_id=fd.get('area_id')||null, category_id=fd.get('category_id')||null;
    if(!area_id&&!category_id){ toast(t('watchNeedPick'),'error'); return; }
    const {error:err}=await sb.from('watch_subscriptions')
      .insert({user_id:user.id,area_id,category_id});
    if(err){ toast(err.code==='23505'?t('watchExists'):t('watchUnavailable'),'error'); return; }
    toast(t('watchAdded')); renderWatchSection(box); });
  $$('[data-watch-del]',body).forEach(b=>b.addEventListener('click',async()=>{
    const {error:err}=await sb.from('watch_subscriptions').delete().eq('id',b.dataset.watchDel);
    if(err) return fail(err); toast(t('watchRemoved')); renderWatchSection(box); })); }

/* ================= الصفحات: الرئيسية والبحث ================= */
/* وقت نسبي خفيف لبطاقات الرئيسية */
function fmtRelative(d){
  if(!d) return '';
  const mins=Math.max(0,Math.round((Date.now()-new Date(d))/60000));
  if(mins<2) return t('justNow');
  if(mins<60) return t('minutesAgo').replace('{n}',mins);
  const hrs=Math.round(mins/60);
  if(hrs<24) return t('hoursAgo').replace('{n}',hrs);
  const days=Math.round(hrs/24);
  if(days===1) return t('yesterday');
  if(days<30) return t('daysAgo').replace('{n}',days);
  return fmtDate(d);
}
/* أسماء تصنيفات قصيرة لشبكة الرئيسية (الاسم الكامل من قاعدة البيانات) */
const CAT_SHORT={phones:['هواتف','Phones'],bags:['محافظ','Wallets'],documents:['وثائق','Docs'],
  keys:['مفاتيح','Keys'],jewelry:['مجوهرات','Jewelry'],clothes:['ملابس','Clothes'],
  animals:['حيوانات','Pets'],vehicles:['مركبات','Vehicles'],misc:['متنوعة','Other']};
const catShort=c=>{ const s=CAT_SHORT[c.slug]; return s?(lang==='ar'?s[0]:s[1]):(lang==='ar'?c.name_ar:c.name_en); };
/* صف بلاغ مضغوط للرئيسية على مبدأ المرجع */
function homeReportRow(r,dist){
  const place=[r.governorate, r.area_id?areaName(r.area_id):''].filter(Boolean).join(' · ');
  const thumb=(r.images&&r.images[0])
    ? `<img class="home-row-thumb" src="${esc(r.images[0])}" alt="" loading="lazy">`
    : `<span class="home-row-ic ${r.type}">${catIcon(r.category_id)}</span>`;
  return `<a class="home-row" href="#/report/${r.id}">
    ${thumb}
    <span class="home-row-main">
      <span class="home-row-top">${typeBadge(r)}${statusBadge(r)}<span class="home-row-time">${fmtRelative(r.created_at)}</span></span>
      <span class="home-row-title">${esc(r.title)}</span>
      <span class="home-row-place">${icon('pin')}<span>${esc(place||'—')}</span>${dist!=null?`<span class="row-dist">${dist.toFixed(1)} ${t('km')}</span>`:''}</span>
    </span>
    <span class="home-row-chev">${icon('chev')}</span></a>`;
}
async function pageHome(){
  loading();
  const [{count:total},{count:recovered}] = await Promise.all([
    sb.from('reports').select('*',{count:'exact',head:true}),
    sb.from('reports').select('*',{count:'exact',head:true}).eq('status','recovered')]);
  const state={type:'all',cat:null,showAllCats:false};
  $('#app').innerHTML=`
  <div class="container home-wrap">
    <section class="hero">
      <div class="hero-head">
        <h1>${t('homeHeroTitle')}</h1>
        <p class="hero-sub">${t('homeHeroSub')}</p>
      </div>
      <form id="heroSearch" class="hero-search">
        <span class="search-ic">${icon('search')}</span>
        <input name="q" type="search" placeholder="${t('searchPh')}" aria-label="${t('searchBtn')}" enterkeyhint="search">
        <button class="btn amber" type="submit">${t('searchBtn')}</button>
      </form>
      <div class="cta-duo">
        <a class="cta-card lost-cta" href="#/new?type=lost">
          <span class="cta-ic">${icon('searchX')}</span>
          <span class="cta-text"><strong>${t('ctaLost')}</strong><small>${t('ctaLostSub')}</small></span></a>
        <a class="cta-card found-cta" href="#/new?type=found">
          <span class="cta-ic">${icon('pinCheck')}</span>
          <span class="cta-text"><strong>${t('ctaFound')}</strong><small>${t('ctaFoundSub')}</small></span></a>
      </div>
      <div class="stats-row">
        <div class="stat"><strong>${total||0}</strong><span>${t('statsReports')}</span></div>
        <div class="stat"><strong>${recovered||0}</strong><span>${t('recovered')}</span></div>
        <div class="stat"><strong>${categories.length}</strong><span>${t('statsCat')}</span></div>
      </div>
    </section>

    <section class="home-section">
      <div class="section-head"><h2>${t('categories')}</h2>
        <button type="button" class="view-all link-btn" id="toggleCatsBtn"></button></div>
      <div class="cat-grid" id="homeCatGrid"></div>
    </section>

    <section class="home-section" id="latestSection">
      <div class="section-head"><h2>${t('latest')}</h2><a class="view-all" href="#/reports">${t('viewAll')}</a></div>
      <div class="status-pills" role="tablist" aria-label="${t('type')}">
        <button type="button" class="status-pill active" data-type="all">${t('all')}</button>
        <button type="button" class="status-pill" data-type="lost">${t('lost')}</button>
        <button type="button" class="status-pill" data-type="found">${t('found')}</button>
        <button type="button" class="status-pill cat-filter-pill" id="clearCatBtn" hidden></button>
      </div>
      <div class="home-rows" id="homeRows" aria-live="polite"></div>
    </section>

    <section class="card how-card">
      <div class="section-head in-card"><h2 class="gold-bar">${t('howTitle')}</h2></div>
      <div class="steps-grid">
        ${[1,2,3].map(i=>`<div class="step-cell">
          <span class="step-num tone-${i}">${i}</span>
          <h3>${t('how'+i)}</h3><p>${t('step'+i+'Sub')}</p></div>`).join('')}
      </div>
    </section>

    <section class="privacy-banner">
      <span class="privacy-ic">${icon('shield')}</span><p>${t('privacyStrip')}</p>
    </section>
  </div>`;
  $('#heroSearch').addEventListener('submit',e=>{e.preventDefault();
    location.hash='#/reports?q='+encodeURIComponent(new FormData(e.target).get('q')||'');});

  const grid=$('#homeCatGrid'), toggleBtn=$('#toggleCatsBtn');
  function renderCats(){
    const list=state.showAllCats?categories:categories.slice(0,8);
    grid.innerHTML=list.map(c=>`
      <button type="button" class="cat-tile${state.cat===c.id?' active':''}" data-cat="${c.id}"
        aria-pressed="${state.cat===c.id}" title="${esc(lang==='ar'?c.name_ar:c.name_en)}">
        <span class="cat-ic">${icon(CAT_ICONS[c.slug]||'package')}</span>
        <span class="cat-label">${esc(catShort(c))}</span></button>`).join('');
    toggleBtn.textContent=state.showAllCats?t('showLess'):`${t('showAll')} (${categories.length})`;
    toggleBtn.hidden=categories.length<=8;
    $$('.cat-tile',grid).forEach(b=>b.addEventListener('click',()=>{
      state.cat=state.cat===b.dataset.cat?null:b.dataset.cat;
      renderCats(); renderRows();
      $('#latestSection').scrollIntoView({behavior:'smooth',block:'start'});
    }));
  }
  toggleBtn.addEventListener('click',()=>{state.showAllCats=!state.showAllCats;renderCats();});

  const rowsEl=$('#homeRows'), clearBtn=$('#clearCatBtn');
  async function renderRows(){
    $$('.status-pill[data-type]').forEach(b=>b.classList.toggle('active',b.dataset.type===state.type));
    const cat=categories.find(c=>c.id===state.cat);
    clearBtn.hidden=!cat;
    if(cat) clearBtn.innerHTML=`${esc(catShort(cat))} ${icon('x')}`;
    rowsEl.innerHTML=`<div class="home-rows-loading"><span class="spinner sm"></span></div>`;
    let q=sb.from('reports').select('*').eq('status','active')
      .order('created_at',{ascending:false}).limit(8);
    if(state.type!=='all') q=q.eq('type',state.type);
    if(state.cat) q=q.eq('category_id',state.cat);
    const {data,error}=await q;
    if(error){ rowsEl.innerHTML=emptyState(t('error')); return; }
    if(data&&data.length){ rowsEl.innerHTML=data.map(r=>homeReportRow(r)).join(''); return; }
    rowsEl.innerHTML=(state.type==='all'&&!state.cat)
      ? `<div class="empty-state home-empty"><div class="empty-icon">${icon('inbox')}</div>
           <h3>${t('emptyHomeTitle')}</h3><p>${t('emptyHomeSub')}</p>
           <a class="btn primary" href="#/new?type=lost">${icon('plus')} ${t('emptyHomeCta')}</a></div>`
      : `<div class="empty-state home-empty compact"><h3>${t('noMatchTitle')}</h3><p>${t('noMatchSub')}</p></div>`;
  }
  $$('.status-pill[data-type]').forEach(b=>b.addEventListener('click',()=>{
    state.type=b.dataset.type; renderRows(); }));
  clearBtn.addEventListener('click',()=>{ state.cat=null; renderCats(); renderRows(); });
  renderCats();
  await renderRows();
}

function filterForm(p){
  const sel=(name,opts,val)=>`<select name="${name}"><option value="">${t('all')}</option>${opts.map(o=>`<option value="${esc(o.v)}" ${String(o.v)===String(val||'')?'selected':''}>${esc(o.label)}</option>`).join('')}</select>`;
  const type=p.get('type')||'';
  const seg=(v,label)=>`<label class="seg-opt ${v}"><input type="radio" name="type" value="${v}" ${type===v?'checked':''}><span>${label}</span></label>`;
  return `<form id="filters" class="card filters-card">
    <div class="filters-top">
      <div class="field grow search-field"><label>${t('searchBtn')}</label>
        <div class="input-wrap"><span class="input-ic">${icon('search')}</span>
        <input name="q" type="search" value="${esc(p.get('q')||'')}" placeholder="${t('searchPh')}"></div></div>
      <div class="field seg-field"><label>${t('type')}</label>
        <div class="seg-control">${seg('',t('all'))}${seg('lost',t('lost'))}${seg('found',t('found'))}</div></div>
    </div>
    <details class="filters-more" ${(p.get('category')||p.get('governorate')||p.get('area')||p.get('color')||p.get('brand')||p.get('from')||p.get('to'))?'open':''}>
      <summary>${icon('list')} ${t('advancedFilters')}</summary>
      <div class="filters-grid">
        <div class="field"><label>${t('category')}</label>${sel('category',categories.map(c=>({v:c.id,label:(lang==='ar'?c.name_ar:c.name_en)})),p.get('category'))}</div>
        <div class="field"><label>${t('governorate')}</label>${sel('governorate',governorates().map(g=>({v:g,label:g})),p.get('governorate'))}</div>
        <div class="field"><label>${t('area')}</label>${sel('area',areas.map(a=>({v:a.id,label:(lang==='ar'?a.name_ar:a.name_en)+' — '+a.governorate})),p.get('area'))}</div>
        <div class="field"><label>${t('color')}</label><input name="color" value="${esc(p.get('color')||'')}"></div>
        <div class="field"><label>${t('brandName')}</label><input name="brand" value="${esc(p.get('brand')||'')}"></div>
        <div class="field"><label>${t('from')}</label><input name="from" type="date" value="${esc(p.get('from')||'')}"></div>
        <div class="field"><label>${t('to')}</label><input name="to" type="date" value="${esc(p.get('to')||'')}"></div>
      </div>
    </details>
    <div class="filters-actions">
      <button class="btn primary" type="submit">${icon('search')} ${t('apply')}</button>
      <a class="btn ghost" href="#/reports">${t('reset')}</a>
      <button class="btn amber" type="button" id="nearBtn">${icon('pin')} ${t('nearMe')}</button>
    </div></form>`;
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
  $('#app').innerHTML=`<section class="container page">
    ${pageHead('list',t('reports'),t('reportsSub'),`<a class="btn primary sm" href="#/new">${icon('plus')} ${t('newReport')}</a>`)}
    ${filterForm(params)}
    <div class="section-head results-head"><h2>${t('latest')}</h2>
      <span class="results-count" id="resultsCount">${list.length} ${t('results')}</span></div>
    <div id="results"></div></section>`;
  if(list.length) paginate('results',list,r=>homeReportRow(r),8,'rows-card rows-grid');
  else $('#results').innerHTML=emptyState(t('noResults'),'searchX',`<a class="btn primary sm" href="#/reports">${t('reset')}</a>`);
  $('#filters').addEventListener('submit',e=>{e.preventDefault();
    const fd=new FormData(e.target), p=new URLSearchParams();
    for(const [k,v] of fd) if(v) p.set(k,v);
    location.hash='#/reports?'+p.toString();});
  $$('#filters .seg-opt input').forEach(r=>r.addEventListener('change',()=>{
    $('#filters').requestSubmit(); }));
  $('#nearBtn').addEventListener('click',()=>{
    if(!navigator.geolocation) return toast(t('errGeneric'),'error');
    const btn=$('#nearBtn'); btn.disabled=true;
    navigator.geolocation.getCurrentPosition(async pos=>{
      btn.disabled=false;
      const {latitude:la,longitude:lo}=pos.coords;
      const withDist=list.filter(r=>r.approx_lat!=null)
        .map(r=>({r,d:haversine(la,lo,+r.approx_lat,+r.approx_lng)})).sort((a,b)=>a.d-b.d);
      $('#resultsCount').textContent=`${withDist.length} ${t('results')}`;
      if(withDist.length) paginate('results',withDist,x=>homeReportRow(x.r,x.d),8,'rows-card rows-grid');
      else $('#results').innerHTML=emptyState(t('noResults'),'pin');
    },e=>{btn.disabled=false;fail(e);},{timeout:10000});
  });
}

/* ================= الخريطة ================= */
let leafletMap=null;
async function pageMap(){
  loading();
  const {data}=await sb.from('reports').select('*').eq('status','active')
    .not('approx_lat','is',null).order('created_at',{ascending:false}).limit(300);
  const all=data||[];
  $('#app').innerHTML=`<section class="container page">
    ${pageHead('pin',t('map'),t('mapSub'),`<button class="btn amber sm" id="nearMapBtn">${icon('target')} ${t('nearMe')}</button>`)}
    <div class="map-toolbar">
      <div class="seg-control" id="mapTypeSeg" role="tablist" aria-label="${t('type')}">
        <button type="button" class="seg-btn active" data-mtype="all">${t('all')}</button>
        <button type="button" class="seg-btn lost" data-mtype="lost">${t('lost')}</button>
        <button type="button" class="seg-btn found" data-mtype="found">${t('found')}</button>
      </div>
      <span class="results-count" id="mapCount"></span>
    </div>
    <div class="map-frame"><div id="map" class="map"></div>
      <p class="map-note">${icon('shield')} ${t('approxNote')}</p></div>
    <div class="section-head results-head"><h2 id="nearTitle">${t('nearbyReports')}</h2></div>
    <div id="nearList"></div></section>`;
  if(!window.L){ $('#map').innerHTML=emptyState(t('errServer'),'pin'); return; }
  const center=cfg.DEFAULT_CENTER||[35.93,36.63];
  leafletMap=L.map('map').setView(center,cfg.DEFAULT_ZOOM||11);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {attribution:'© OpenStreetMap contributors',maxZoom:18}).addTo(leafletMap);
  const layer=L.layerGroup().addTo(leafletMap);
  const pinIcon=type=>L.divIcon({className:'laqi-pin-wrap',
    html:`<span class="laqi-pin ${type}"><span></span></span>`,iconSize:[30,38],iconAnchor:[15,36],popupAnchor:[0,-34]});
  let nearPos=null;
  function renderMap(type='all'){
    const list=all.filter(r=>type==='all'||r.type===type);
    layer.clearLayers();
    list.forEach(r=>{
      L.marker([+r.approx_lat,+r.approx_lng],{icon:pinIcon(r.type)}).addTo(layer)
        .bindPopup(`<div class="map-pop"><span class="badge ${r.type}">${t(r.type)}</span>
          <strong>${esc(r.title)}</strong>
          <span>${esc(catName(r.category_id))} · ${esc(r.governorate||'')}</span>
          <a class="btn primary sm" href="#/report/${r.id}">${t('details')}</a></div>`);
    });
    $('#mapCount').textContent=`${list.length} ${t('statsReports')} ${t('onMap')}`;
    const shown=nearPos
      ? list.map(r=>({r,d:haversine(nearPos[0],nearPos[1],+r.approx_lat,+r.approx_lng)})).sort((a,b)=>a.d-b.d).slice(0,6)
      : list.slice(0,6).map(r=>({r,d:null}));
    $('#nearList').innerHTML=shown.length
      ? rowsList(shown.map(x=>homeReportRow(x.r,x.d)).join(''),'rows-grid')
      : emptyState(t('noResults'),'pin');
  }
  renderMap();
  $$('#mapTypeSeg .seg-btn').forEach(b=>b.addEventListener('click',()=>{
    $$('#mapTypeSeg .seg-btn').forEach(x=>x.classList.toggle('active',x===b));
    renderMap(b.dataset.mtype); }));
  $('#nearMapBtn').addEventListener('click',()=>{
    if(!navigator.geolocation) return toast(t('errGeneric'),'error');
    const btn=$('#nearMapBtn'); btn.disabled=true;
    navigator.geolocation.getCurrentPosition(pos=>{
      btn.disabled=false;
      const {latitude:la,longitude:lo}=pos.coords;
      nearPos=[la,lo];
      leafletMap.setView([la,lo],13);
      L.circle([la,lo],{radius:300,color:'#C49B4E',weight:2,fillColor:'#C49B4E',fillOpacity:.15}).addTo(leafletMap);
      const active=$('#mapTypeSeg .seg-btn.active')?.dataset.mtype||'all';
      renderMap(active);
    },e=>{btn.disabled=false;fail(e);},{timeout:10000});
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
  const imgs=r.images||[];
  const place=[r.governorate, r.area_id?areaName(r.area_id):''].filter(Boolean).join(' — ');
  const infoRow=(ic,label,val)=>val?`<div class="info-row"><span class="info-ic">${icon(ic)}</span>
    <span class="info-txt"><small>${label}</small><strong>${val}</strong></span></div>`:'';
  $('#app').innerHTML=`<section class="container page narrow detail-page">
    <a class="back-link" href="#/reports">${icon('chev')} ${t('back')}</a>
    <article class="card detail-card">
      ${imgs.length?`<div class="gallery-main"><img id="galleryMain" src="${esc(imgs[0])}" alt="">
        <span class="media-badges">${typeBadge(r)}${statusBadge(r)}</span></div>
        ${imgs.length>1?`<div class="gallery-thumbs">${imgs.map((u,i)=>`<button type="button" class="gallery-thumb${i===0?' active':''}" data-img="${esc(u)}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}`
      :`<div class="gallery-main placeholder"><span class="detail-placeholder-ic ${r.type}">${catIcon(r.category_id)}</span>
        <span class="media-badges">${typeBadge(r)}${statusBadge(r)}</span></div>`}
      <div class="detail-body">
        <div class="row gap wrap">${typeBadge(r)}${statusBadge(r)}
          <span class="chip">${catIcon(r.category_id)} ${esc(catName(r.category_id))}</span>
          ${mine?`<span class="chip chip-gold">${icon('check')} ${t('ownReport')}</span>`:''}</div>
        <h1>${esc(r.title)}</h1>
        <div class="owner-row">
          ${avatarHtml(owner?.display_name,owner?.avatar_url,'sm')}
          <span class="grow"><strong>${esc(owner?.display_name||t('owner'))}</strong>
          <small>${t('reportedOn')} ${fmtDate(r.created_at)} · ${fmtRelative(r.created_at)}</small></span>
        </div>
        <div class="detail-desc"><h2 class="detail-h">${t('descriptionLabel')}</h2><p>${esc(r.description)}</p></div>
        <div class="info-grid">
          ${infoRow('list',t('category'),esc(catName(r.category_id)))}
          ${infoRow('pin',t('area'),esc(place||'—'))}
          ${infoRow('calendar',t('eventDate'),fmtDate(r.event_date))}
          ${infoRow('star',t('color'),esc(r.color||''))}
          ${infoRow('package',t('brandName'),esc(r.brand||''))}
          ${infoRow('info',t('extra'),esc(r.extra?.note||''))}
        </div>
        ${r.approx_lat!=null?`<h2 class="detail-h">${t('approxLocation')}</h2>
          <div class="map-frame"><div id="miniMap" class="map small-map"></div>
          <p class="map-note">${icon('shield')} ${t('approxNote')}</p></div>`:''}
      </div>
    </article>
    <div class="detail-actions">
      ${user&&!mine?`
      <button class="btn primary" id="chatBtn">${icon('chat')} ${t('startChat')}</button>
      ${r.status==='active'?`<button class="btn amber" id="recoverBtn">${icon('hand')} ${t('requestRecovery')}</button>`:''}
      <button class="btn ghost" id="favBtn">${icon('star')} ${saved?t('unfav'):t('fav')}</button>`:''}
      <button class="btn ghost" id="shareBtn">${icon('share')} ${t('share')}</button>
      <button class="btn ghost" id="qrCardBtn">${icon('qr')} ${t('qrCard')}</button>
      ${user&&!mine?`<button class="btn ghost danger-text" id="flagBtn">${icon('flag')} ${t('flag')}</button>`:''}
      ${mine?`<a class="btn ghost" href="#/edit/${r.id}">${icon('edit')} ${t('edit')}</a>
      ${r.status==='active'?`<button class="btn ghost" id="closeBtn">${t('close')}</button>
      <button class="btn primary" id="recoveredBtn">${icon('check')} ${t('markRecovered')}</button>`
      :`<button class="btn ghost" id="reopenBtn">${t('reopen')}</button>`}
      <button class="btn danger" id="deleteBtn">${t('del')}</button>`:''}
      ${!user?`<a class="btn primary" href="#/login">${t('login')}</a>`:''}
    </div>
    <div id="matchesBox" class="mt"></div>
  </section>`;
  $$('.gallery-thumb').forEach(b=>b.addEventListener('click',()=>{
    const main=$('#galleryMain'); if(main) main.src=b.dataset.img;
    $$('.gallery-thumb').forEach(x=>x.classList.toggle('active',x===b)); }));
  if(r.approx_lat!=null && window.L){
    const m=L.map('miniMap',{scrollWheelZoom:false}).setView([+r.approx_lat,+r.approx_lng],13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(m);
    L.circle([+r.approx_lat,+r.approx_lng],{radius:800,color:'#166B60',weight:2,fillColor:'#C49B4E',fillOpacity:.18}).addTo(m);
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
  on('#qrCardBtn',async()=>openQrCard(r));
  on('#favBtn',async()=>{
    if(savedIds.has(r.id)){ await sb.from('saved_reports').delete().eq('user_id',user.id).eq('report_id',r.id); savedIds.delete(r.id); }
    else { const {error}=await sb.from('saved_reports').insert({user_id:user.id,report_id:r.id}); if(error)throw error; savedIds.add(r.id); }
    pageReport(r.id);
  });
  on('#chatBtn',async()=>{ const cid=await startConversation(r); location.hash='#/chat/'+cid; });
  on('#flagBtn',async()=>{
    modal(`<h3 class="modal-title">${icon('flag')} ${t('flag')}</h3><form id="flagForm"><div class="field"><label>${t('flagReason')}</label>
      <textarea name="reason" required rows="3"></textarea></div>
      <div class="row gap"><button class="btn primary">${t('send')}</button>
      <button type="button" class="btn ghost" onclick="closeModal()">${t('cancel')}</button></div></form>`);
    $('#flagForm').addEventListener('submit',async e=>{e.preventDefault();
      const {error}=await sb.from('reports_flags').insert({report_id:r.id,reporter_id:user.id,
        reason:new FormData(e.target).get('reason')});
      if(error) return fail(error); closeModal(); toast(t('flagSent'));});
  });
  on('#recoverBtn',async()=>{
    modal(`<h3 class="modal-title">${icon('hand')} ${t('recoveryTitle')}</h3>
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
    $('#matchesBox').innerHTML=`<div class="section-head"><h2 class="gold-bar">${t('matches')}</h2>
      <span class="results-count">${ms.length} ${t('results')}</span></div>
      <p class="privacy-banner match-note">${icon('shield')}<span>${t('matchDisclaimer')}</span></p>`+
      (ms.length?`<div class="match-grid">${ms.map(matchHtml).join('')}</div>`:emptyState(t('noResults'),'target'));
  }catch(e){ console.warn(e); } }
}

/* ================= إنشاء / تعديل بلاغ ================= */
async function pageReportForm(params, editId){
  if(!requireAuth()) return;
  let r=null;
  if(editId){ const {data}=await sb.from('reports').select('*').eq('id',editId).maybeSingle();
    r=data; if(!r||r.user_id!==user.id){ toast(t('error'),'error'); location.hash='#/reports'; return; } }
  const type=r?r.type:(params.get('type')==='found'?'found':'lost');
  $('#app').innerHTML=`<section class="container page narrow form-page">
    ${pageHead(type==='found'?'pinCheck':'searchX', r?t('edit'):t('newReport'), t('homeHeroSub'))}
    <form id="reportForm" novalidate>
      <section class="card form-section">
        <div class="section-head in-card"><h2>${t('formTypeTitle')}</h2></div>
        <div class="type-duo" role="radiogroup" aria-label="${t('type')}">
          <label class="type-card lost"><input type="radio" name="type" value="lost" ${type==='lost'?'checked':''}>
            <span class="type-ic">${icon('searchX')}</span>
            <span class="type-txt"><strong>${t('ctaLost')}</strong><small>${t('ctaLostSub')}</small></span>
            <span class="type-check">${icon('check')}</span></label>
          <label class="type-card found"><input type="radio" name="type" value="found" ${type==='found'?'checked':''}>
            <span class="type-ic">${icon('pinCheck')}</span>
            <span class="type-txt"><strong>${t('ctaFound')}</strong><small>${t('ctaFoundSub')}</small></span>
            <span class="type-check">${icon('check')}</span></label>
        </div>
      </section>
      <section class="card form-section">
        <div class="section-head in-card"><h2>${t('formDetailsTitle')}</h2></div>
        <div class="field"><label>${t('title')} *</label><input name="title" required maxlength="120" value="${esc(r?.title||'')}" placeholder="${t('searchPh')}"></div>
        <div class="field"><label>${t('category')} *</label><select name="category_id" required>
          ${categories.map(c=>`<option value="${c.id}" ${r?.category_id===c.id?'selected':''}>${esc(lang==='ar'?c.name_ar:c.name_en)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('description')} *</label><textarea name="description" required rows="4">${esc(r?.description||'')}</textarea></div>
        <div class="form-grid">
          <div class="field"><label>${t('color')}</label><input name="color" value="${esc(r?.color||'')}"></div>
          <div class="field"><label>${t('brandName')}</label><input name="brand" value="${esc(r?.brand||'')}"></div>
        </div>
      </section>
      <section class="card form-section">
        <div class="section-head in-card"><h2>${t('formPhotosTitle')}</h2><span class="results-count">${t('photosHint')}</span></div>
        ${r?.images?.length?`<div class="photo-previews">${r.images.map(u=>`<span class="photo-thumb"><img src="${esc(u)}" alt=""></span>`).join('')}</div>`:''}
        <label class="upload-drop" for="photosInput">${icon('camera')}
          <strong>${t('addPhotos')}</strong><small>${t('photos')}</small></label>
        <input id="photosInput" name="photos" type="file" accept="image/*" multiple hidden>
        <div class="photo-previews" id="photoPreviews"></div>
      </section>
      <section class="card form-section">
        <div class="section-head in-card"><h2>${t('formLocationTitle')}</h2></div>
        <div class="form-grid">
          <div class="field"><label>${t('eventDate')} *</label><input name="event_date" type="date" required value="${esc(r?.event_date||new Date().toISOString().slice(0,10))}"></div>
          <div class="field"><label>${t('governorate')} *</label><select name="governorate" id="govSel" required>
            ${governorates().map(g=>`<option ${r?.governorate===g?'selected':''}>${esc(g)}</option>`).join('')}</select></div>
          <div class="field"><label>${t('area')}</label><select name="area_id" id="areaSel"></select></div>
        </div>
        <div class="field"><label>${t('pickLocation')}</label>
          <div class="map-frame"><div id="pickMap" class="map small-map"></div>
          <p class="map-note">${icon('shield')} ${t('approxNote')}</p></div>
          <span id="geoBtnSlot"></span></div>
      </section>
      <section class="card form-section">
        <div class="section-head in-card"><h2 class="gold-bar">${t('formExtraTitle')}</h2></div>
        <div class="field"><label>${t('extra')}</label><textarea name="note" rows="2">${esc(r?.extra?.note||'')}</textarea></div>
        <div class="field"><label>${t('verifyQ')}</label><textarea name="verification_questions" rows="2">${esc(r?.verification_questions||'')}</textarea></div>
      </section>
      <div class="form-submit-bar">
        ${r?'':`<button class="btn ghost lg pill-btn" type="button" id="saveDraftBtn">${icon('file')} ${t('saveDraft')}</button>`}
        <button class="btn primary lg block pill-btn" type="submit" id="reportSubmitBtn">
          <span class="btn-label">${r?t('save'):t('submit')}</span></button>
      </div>
    </form></section>`;
  /* صور مختارة محليًا: قابلة للطمس/الإزالة قبل أي رفع */
  const selectedPhotos=[];
  const maxNew=5-(r?.images?.length||0);
  function renderPhotoPreviews(){
    const box=$('#photoPreviews');
    box.innerHTML=selectedPhotos.map((ph,i)=>`
      <span class="photo-thumb-wrap">
        <span class="photo-thumb"><img src="${ph.url}" alt=""></span>
        <span class="photo-thumb-actions">
          <button type="button" class="photo-act" data-blur="${i}">${icon('eraser')} ${t('blurTool')}</button>
          <button type="button" class="photo-act danger" data-remove-photo="${i}" aria-label="${t('del')}">${icon('trash')}</button>
        </span></span>`).join('');
    $$('[data-blur]',box).forEach(b=>b.addEventListener('click',()=>{
      const entry=selectedPhotos[+b.dataset.blur];
      openBlurTool(entry,newFile=>{ URL.revokeObjectURL(entry.url);
        entry.file=newFile; entry.url=URL.createObjectURL(newFile);
        renderPhotoPreviews(); }); }));
    $$('[data-remove-photo]',box).forEach(b=>b.addEventListener('click',()=>{
      const [gone]=selectedPhotos.splice(+b.dataset.removePhoto,1);
      if(gone) URL.revokeObjectURL(gone.url); renderPhotoPreviews(); }));
  }
  $('#photosInput').addEventListener('change',e=>{
    [...e.target.files].forEach(f=>{
      if(!f.type.startsWith('image/')) return;
      if(selectedPhotos.length>=maxNew){ toast(t('maxPhotos'),'error'); return; }
      selectedPhotos.push({file:f,url:URL.createObjectURL(f)}); });
    e.target.value=''; renderPhotoPreviews();
  });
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
    geoBtn.innerHTML=icon('pin')+' '+t('nearMe');
    geoBtn.onclick=()=>navigator.geolocation?.getCurrentPosition(p=>{
      lat=roundCoord(p.coords.latitude); lng=roundCoord(p.coords.longitude);
      m.setView([lat,lng],13); if(marker)marker.setLatLng([lat,lng]); else marker=L.marker([lat,lng]).addTo(m);
    },fail);
    $('#geoBtnSlot').appendChild(geoBtn);
  }
  const buildPayload=fd=>({user_id:user.id,type:fd.get('type'),title:fd.get('title').trim(),
    category_id:fd.get('category_id'),description:fd.get('description').trim(),
    color:fd.get('color')||null,brand:fd.get('brand')||null,event_date:fd.get('event_date'),
    governorate:fd.get('governorate'),area_id:fd.get('area_id')||null,
    approx_lat:lat,approx_lng:lng,
    extra:{note:fd.get('note')||''},verification_questions:fd.get('verification_questions')||null});
  const validateForm=form=>{ const fd=new FormData(form);
    const missing=['title','category_id','description','event_date','governorate']
      .filter(k=>!String(fd.get(k)||'').trim());
    $$('#reportForm [name]').forEach(el=>el.classList.toggle('field-invalid',missing.includes(el.name)));
    if(missing.length){ toast(t('fillRequired'),'error');
      form.querySelector(`[name="${missing[0]}"]`)?.focus(); return null; }
    return fd; };
  const draftBtn=$('#saveDraftBtn');
  if(draftBtn) draftBtn.addEventListener('click',async()=>{
    const fd=validateForm($('#reportForm')); if(!fd) return;
    try{ await saveDraft(buildPayload(fd),selectedPhotos.map(ph=>ph.file));
      toast(t('draftSaved')); location.hash='#/profile';
    }catch(err){ fail(err); } });
  $('#reportForm').addEventListener('submit',async e=>{
    e.preventDefault(); const fd=validateForm(e.target); if(!fd) return;
    const btn=e.target.querySelector('[type=submit]');
    /* دون اتصال: احفظ مسودة محلية بدل فقدان البلاغ */
    if(!r&&!navigator.onLine){
      try{ await saveDraft(buildPayload(fd),selectedPhotos.map(ph=>ph.file));
        toast(t('draftSaved')); location.hash='#/profile';
      }catch(err){ fail(err); } return; }
    btn.disabled=true; btn.classList.add('is-loading');
    btn.innerHTML=`<span class="btn-spinner"></span><span>${r?t('saving'):t('publishing')}</span>`;
    try{
      const files=selectedPhotos.map(ph=>ph.file);
      if(files.length>5) throw new Error(t('maxPhotos'));
      let images=r?.images||[];
      if(files.length) images=[...images,...await uploadImages(files,'report-images',5-images.length)].slice(0,5);
      const payload={...buildPayload(fd),images};
      let saved;
      if(r){ const {data,error}=await sb.from('reports').update(payload).eq('id',r.id).select().single();
        if(error)throw error; saved=data; }
      else{ const {data,error}=await sb.from('reports').insert(payload).select().single();
        if(error)throw error; saved=data; notifyMatches(saved); }
      toast(t('savedOk')); location.hash='#/report/'+saved.id;
    }catch(err){
      /* فشل شبكة أثناء نشر بلاغ جديد: مسودة محلية لا فقدان بيانات */
      const netFail=!r&&(!navigator.onLine||
        /failed to fetch|network|load failed|timeout/i.test(String(err?.message||'')));
      if(netFail){ try{ await saveDraft(buildPayload(fd),selectedPhotos.map(ph=>ph.file));
          toast(t('draftSaved')); location.hash='#/profile'; return;
        }catch(e2){ console.warn('draft save',e2); } }
      fail(err); btn.disabled=false; btn.classList.remove('is-loading');
      btn.innerHTML=`<span class="btn-label">${r?t('save'):t('submit')}</span>`; }
  });
}

/* ================= المصادقة ================= */
/* خلفية شبكية تفاعلية (Canvas 2D): نقاط ودبابيس موقع بخطوط ربط رفيعة،
   انجراف هادئ وتفاعل لطيف مع الماوس، مع تنظيف كامل عند مغادرة الصفحة. */
let authNetCleanup = null;
function stopAuthNet(){ if(authNetCleanup){ authNetCleanup(); authNetCleanup=null; } }
function startAuthNet(canvas){
  stopAuthNet();
  if(!canvas) return;
  const ctx = canvas.getContext('2d'); if(!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dark = document.documentElement.dataset.theme === 'dark';
  const GREEN = dark ? '94,178,164' : '13,75,67';
  const GOLD = '196,155,78';
  let w=0, h=0, pts=[], raf=0, mx=-9999, my=-9999, running=true;
  const LINK = 118;
  function resize(){
    const dpr = Math.min(devicePixelRatio||1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w*dpr; canvas.height = h*dpr;
    canvas.style.width = w+'px'; canvas.style.height = h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const target = w < 640 ? 44 : Math.min(115, Math.round(w*h/15000));
    while(pts.length < target) pts.push(spawn());
    pts.length = target;
  }
  function spawn(){ return { x:Math.random()*w, y:Math.random()*h,
    vx:(Math.random()-.5)*.22, vy:(Math.random()-.5)*.22,
    r:1.4+Math.random()*1.9, gold:Math.random()<.38, pin:Math.random()<.16,
    a:.24+Math.random()*.14 }; }
  function drawPin(x,y,s,color,a){
    ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
    ctx.globalAlpha=a; ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=1.6;
    ctx.beginPath();
    ctx.moveTo(0,7); ctx.bezierCurveTo(-5,1.5,-5,-1,-5,-3);
    ctx.arc(0,-3,5,Math.PI,0); ctx.bezierCurveTo(5,-1,5,1.5,0,7);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-3,1.7,0,Math.PI*2); ctx.fill();
    ctx.restore(); ctx.globalAlpha=1;
  }
  function frame(){
    ctx.clearRect(0,0,w,h);
    for(const p of pts){
      if(!reduced){
        p.x+=p.vx; p.y+=p.vy;
        const dx=p.x-mx, dy=p.y-my, d2=dx*dx+dy*dy;
        if(d2<14400 && d2>1){ const d=Math.sqrt(d2), f=(120-d)/120*.35;
          p.x+=dx/d*f; p.y+=dy/d*f; }
        if(p.x<-20)p.x=w+20; if(p.x>w+20)p.x=-20;
        if(p.y<-20)p.y=h+20; if(p.y>h+20)p.y=-20;
      }
    }
    ctx.lineWidth=1;
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const a=pts[i], b=pts[j], dx=a.x-b.x, dy=a.y-b.y, d2=dx*dx+dy*dy;
      if(d2<LINK*LINK){
        ctx.strokeStyle=`rgba(${GREEN},${(1-Math.sqrt(d2)/LINK)*.30})`;
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
      }
    }
    for(const p of pts){
      const rgb = p.gold ? GOLD : GREEN;
      if(p.pin) drawPin(p.x,p.y,.85,`rgb(${rgb})`,Math.min(.42,p.a+.12));
      else { ctx.globalAlpha=p.a; ctx.fillStyle=`rgb(${rgb})`;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=1; }
    }
    if(running && !reduced) raf=requestAnimationFrame(frame);
  }
  const onMove = e=>{ mx=e.clientX; my=e.clientY; };
  const onLeave = ()=>{ mx=-9999; my=-9999; };
  const onResize = ()=>{ resize(); if(reduced) frame(); };
  const onVis = ()=>{ if(document.hidden){ cancelAnimationFrame(raf); }
    else if(running && !reduced){ cancelAnimationFrame(raf); raf=requestAnimationFrame(frame); } };
  resize(); frame();
  addEventListener('resize',onResize);
  addEventListener('pointermove',onMove,{passive:true});
  document.documentElement.addEventListener('pointerleave',onLeave);
  document.addEventListener('visibilitychange',onVis);
  authNetCleanup = ()=>{ running=false; cancelAnimationFrame(raf);
    removeEventListener('resize',onResize);
    removeEventListener('pointermove',onMove);
    document.documentElement.removeEventListener('pointerleave',onLeave);
    document.removeEventListener('visibilitychange',onVis); };
}

/* رسائل خطأ مصادقة واضحة بلغة المستخدم — لا نصوص تقنية خام أبدًا */
function authErrorMessage(error){
  const msg = String((error && (error.message||error.code)) || '').toLowerCase();
  const status = error && (error.status || error.statusCode);
  if(/invalid login credentials|invalid email or password|invalid_grant/.test(msg)) return t('errWrongCredentials');
  if(/email not confirmed|not confirmed|confirm your email/.test(msg)) return t('errEmailNotConfirmed');
  if(status===429 || /rate limit|too many|over_.*rate/.test(msg)) return t('errRateLimit');
  if(/already registered|already exists|user_already_exists/.test(msg)) return t('errAlreadyRegistered');
  if(/weak password|password.*(weak|short|least)/.test(msg)) return t('errWeakPassword');
  if(/same password|different from the old/.test(msg)) return t('errSamePassword');
  if(/expired|invalid.*(token|link|otp)|otp_expired/.test(msg)) return t('errLinkExpired');
  if(status>=500 || /fetch|network|failed to|502|503|504|bad gateway|timeout|load failed/.test(msg)) return t('errServer');
  return t('errGeneric');
}
function showAuthAlert(message){
  const box=$('#authAlert'); if(!box) return;
  box.innerHTML=`<span>${esc(message)}</span>
    <button type="button" class="auth-alert-x" aria-label="×">${icon('x')}</button>`;
  box.hidden=false;
  box.querySelector('.auth-alert-x').addEventListener('click',()=>{ box.hidden=true; box.innerHTML=''; });
}
function hideAuthAlert(){ const box=$('#authAlert'); if(box){ box.hidden=true; box.innerHTML=''; } }
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function fieldError(input, message){
  const wrap=input.closest('.field'); if(!wrap) return !message;
  let err=wrap.querySelector('.field-error');
  if(!err){ err=document.createElement('p'); err.className='field-error'; wrap.appendChild(err); }
  err.textContent=message||''; err.hidden=!message;
  input.setAttribute('aria-invalid', message?'true':'false');
  wrap.classList.toggle('has-error', !!message);
  return !message;
}
function validateEmail(input){
  const v=input.value.trim();
  if(!v) return fieldError(input,t('errEmailRequired'));
  if(!EMAIL_RE.test(v)) return fieldError(input,t('errEmailInvalid'));
  return fieldError(input,'');
}
function validatePassword(input,min=0){
  if(!input.value) return fieldError(input,t('errPasswordRequired'));
  if(min && input.value.length<min) return fieldError(input,t('errPasswordShort'));
  return fieldError(input,'');
}
function bindFieldValidation(form){
  /* منع إزاحة التخطيط عند ظهور خطأ blur قبل اكتمال نقرة الإرسال */
  const submitBtn=form.querySelector('.auth-submit');
  if(submitBtn) submitBtn.addEventListener('mousedown',e=>e.preventDefault());
  form.querySelectorAll('input').forEach(inp=>{
    inp.addEventListener('input',()=>{ if(inp.closest('.field')?.classList.contains('has-error'))
      fieldError(inp,''); hideAuthAlert(); });
    inp.addEventListener('blur',()=>{
      if(inp.name==='email' && inp.value) validateEmail(inp);
    });
  });
}
function setBtnLoading(btn,on){
  if(!btn) return;
  if(on){ btn.dataset.label=btn.innerHTML; btn.disabled=true;
    btn.innerHTML=`<span class="btn-spinner" aria-hidden="true"></span><span>${t('loading')}</span>`; }
  else { btn.disabled=false; if(btn.dataset.label) btn.innerHTML=btn.dataset.label; }
}
function passwordField(name,label,autocomplete){
  return `<div class="field"><label for="auth-${name}">${label}</label>
    <div class="input-wrap"><span class="input-ic">${ICON_LOCK}</span>
    <input id="auth-${name}" name="${name}" type="password" autocomplete="${autocomplete}" placeholder="••••••••">
    <button type="button" class="pw-toggle" data-pw-toggle aria-label="${t('showPassword')}">${icon('eye')}</button></div></div>`;
}
function bindPasswordToggles(root=document){
  root.querySelectorAll('[data-pw-toggle]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const inp=btn.parentElement.querySelector('input'); if(!inp) return;
      const show=inp.type==='password';
      inp.type=show?'text':'password';
      btn.innerHTML=icon(show?'eyeOff':'eye');
      btn.setAttribute('aria-label', show?t('hidePassword'):t('showPassword'));
      inp.focus();
    });
  });
}
function emailField(){
  return `<div class="field"><label for="auth-email">${t('email')}</label>
    ${inputWrap(ICON_MAIL,`<input id="auth-email" name="email" type="email" autocomplete="email" placeholder="name@example.com" dir="ltr">`)}</div>`;
}
function authShell(inner,{title,sub}={}){
  document.body.classList.add('auth-view');
  $('#app').innerHTML=`<section class="auth-page">
  <canvas class="auth-net" id="authNet" aria-hidden="true"></canvas>
  <div class="auth-topbar">
    <a class="auth-brandmark" href="#/login" aria-label="LAQI">
      <img src="assets/icon.svg" alt="" width="30" height="30">
      <span>${lang==='ar'?`لاقي <span class="auth-brand-sep">|</span> <span class="auth-latin">LAQI</span>`:'<span class="auth-latin">LAQI</span>'}</span></a>
    <div class="auth-prefs" role="group">
      <button type="button" class="auth-pref-btn" data-auth-lang>${lang==='ar'?'EN':'عربي'}</button>
      <span class="auth-pref-sep" aria-hidden="true"></span>
      <button type="button" class="auth-pref-btn auth-pref-icon" data-auth-theme aria-label="${t('appearance')}">${icon('moon')}</button>
    </div>
  </div>
  <div class="auth-center">
    <div class="auth-card">
      <span class="auth-logo-tile"><img src="assets/icon.svg" alt="LAQI" class="auth-logo"></span>
      <h1 class="auth-title">${title||t('loginTitle')}</h1>
      <p class="auth-sub">${sub||t('loginSub')}</p>
      <div class="auth-alert" id="authAlert" role="alert" hidden></div>
      ${inner}
      <p class="privacy-line"><span class="privacy-ic">${icon('shield')}</span> ${t('authPrivacy')}</p>
    </div>
  </div></section>`;
  startAuthNet($('#authNet'));
  const langBtn=$('[data-auth-lang]');
  if(langBtn) langBtn.addEventListener('click',()=>{
    lang=lang==='ar'?'en':'ar'; localStorage.setItem('laqi_lang',lang); applyLang(); route(); });
  const themeBtn=$('[data-auth-theme]');
  if(themeBtn) themeBtn.addEventListener('click',()=>{
    const cur=document.documentElement.dataset.theme==='dark'?'light':'dark';
    localStorage.setItem('laqi_theme',cur); applyTheme(); startAuthNet($('#authNet')); });
  bindPasswordToggles();
}
const inputWrap=(icon,input)=>`<div class="input-wrap"><span class="input-ic">${icon}</span>${input}</div>`;
const ICON_MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>', ICON_LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4" fill="currentColor"/></svg>', ICON_USER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>';
function googleBtn(){ return `<div class="divider"><span>${t('or')}</span></div>
  <button class="btn google-btn block" id="googleBtn" type="button"><svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.7-.4-3.9z"/></svg><span>${t('google')}</span></button>`; }
function bindGoogle(){ const b=$('#googleBtn'); if(b) b.addEventListener('click',async()=>{
  if(!window.LAQI_CONFIG?.GOOGLE_AUTH_ENABLED){ showAuthAlert(t('googleSoon')); return; }
  const remember=$('#rememberMe'); if(remember)
    localStorage.setItem('laqi_remember', remember.checked?'1':'0');
  setBtnLoading(b,true);
  const {error}=await sb.auth.signInWithOAuth({provider:'google',
    options:{redirectTo:location.origin+location.pathname}});
  if(error){ setBtnLoading(b,false); showAuthAlert(authErrorMessage(error)); } }); }
function pageLogin(){
  if(user){ location.hash='#/profile'; return; }
  authShell(`<form id="loginForm" novalidate>
    ${emailField()}
    ${passwordField('password',t('password'),'current-password')}
    <div class="auth-row">
      <label class="remember-check"><input type="checkbox" id="rememberMe" ${rememberOn()?'checked':''}>
        <span class="remember-box" aria-hidden="true">${icon('check')}</span>${t('rememberMe')}</label>
      <a class="auth-forgot" href="#/forgot">${t('forgot')}</a>
    </div>
    <button class="btn auth-submit block" type="submit">${icon('send','auth-submit-ic')}<span>${t('login')}</span></button></form>
    ${googleBtn()}
    <p class="auth-links muted">${t('noAccount')} <a href="#/register">${t('createAccount')}</a></p>`,
    {title:t('loginTitle'),sub:t('loginSub')});
  bindGoogle();
  const form=$('#loginForm'); bindFieldValidation(form);
  form.addEventListener('submit',async e=>{e.preventDefault(); hideAuthAlert();
    const emailInp=form.elements.email, pwInp=form.elements.password;
    const okEmail=validateEmail(emailInp), okPw=validatePassword(pwInp);
    if(!okEmail||!okPw){ (okEmail?pwInp:emailInp).focus(); return; }
    localStorage.setItem('laqi_remember', $('#rememberMe').checked?'1':'0');
    const btn=form.querySelector('.auth-submit'); setBtnLoading(btn,true);
    try{
      const {error}=await sb.auth.signInWithPassword({email:emailInp.value.trim(),password:pwInp.value});
      if(error){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(error)); return; }
      toast(t('welcome')); location.hash='#/';
    }catch(err){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(err)); }
  });
}
function pageRegister(){
  if(user){ location.hash='#/profile'; return; }
  authShell(`<form id="regForm" novalidate>
    <div class="field"><label for="auth-name">${t('name')}</label>${inputWrap(ICON_USER,`<input id="auth-name" name="name" autocomplete="name">`)}</div>
    ${emailField()}
    ${passwordField('password',t('password'),'new-password')}
    <button class="btn auth-submit block" type="submit">${icon('send','auth-submit-ic')}<span>${t('register')}</span></button></form>
    ${googleBtn()}
    <p class="auth-links muted">${t('haveAccount')} <a href="#/login">${t('login')}</a></p>`,
    {title:t('registerTitle'),sub:t('registerSub')});
  bindGoogle();
  const form=$('#regForm'); bindFieldValidation(form);
  form.addEventListener('submit',async e=>{e.preventDefault(); hideAuthAlert();
    const nameInp=form.elements.name, emailInp=form.elements.email, pwInp=form.elements.password;
    const okName=fieldError(nameInp, nameInp.value.trim()?'':t('errNameRequired'));
    const okEmail=validateEmail(emailInp), okPw=validatePassword(pwInp,8);
    if(!okName||!okEmail||!okPw){ (!okName?nameInp:!okEmail?emailInp:pwInp).focus(); return; }
    localStorage.setItem('laqi_remember','1');
    const btn=form.querySelector('.auth-submit'); setBtnLoading(btn,true);
    try{
      const {data,error}=await sb.auth.signUp({email:emailInp.value.trim(),password:pwInp.value,
        options:{data:{display_name:nameInp.value.trim()},emailRedirectTo:location.origin+location.pathname}});
      if(error){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(error)); return; }
      toast(data.session?t('welcome'):t('checkEmail')); location.hash=data.session?'#/':'#/login';
    }catch(err){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(err)); }
  });
}
function pageForgot(){
  authShell(`<form id="forgotForm" novalidate>
    ${emailField()}
    <button class="btn auth-submit block" type="submit">${icon('send','auth-submit-ic')}<span>${t('sendReset')}</span></button></form>
    <p class="auth-links"><a href="#/login">${t('login')}</a></p>`,
    {title:t('forgotTitle'),sub:t('forgotSub')});
  const form=$('#forgotForm'); bindFieldValidation(form);
  form.addEventListener('submit',async e=>{e.preventDefault(); hideAuthAlert();
    const emailInp=form.elements.email;
    if(!validateEmail(emailInp)){ emailInp.focus(); return; }
    const btn=form.querySelector('.auth-submit'); setBtnLoading(btn,true);
    try{
      const {error}=await sb.auth.resetPasswordForEmail(emailInp.value.trim(),
        {redirectTo:location.origin+location.pathname+'#/reset-password'});
      if(error){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(error)); return; }
      toast(t('resetSent')); location.hash='#/login';
    }catch(err){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(err)); }
  });
}
function pageResetPassword(){
  authShell(`<form id="resetForm" novalidate>
    ${passwordField('password',t('newPassword'),'new-password')}
    <button class="btn auth-submit block" type="submit">${icon('send','auth-submit-ic')}<span>${t('updatePassword')}</span></button></form>`,
    {title:t('setNewPassword'),sub:t('resetSub')});
  const form=$('#resetForm'); bindFieldValidation(form);
  form.addEventListener('submit',async e=>{e.preventDefault(); hideAuthAlert();
    const pwInp=form.elements.password;
    if(!validatePassword(pwInp,8)){ pwInp.focus(); return; }
    const btn=form.querySelector('.auth-submit'); setBtnLoading(btn,true);
    try{
      const {error}=await sb.auth.updateUser({password:pwInp.value});
      if(error){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(error)); return; }
      toast(t('passwordUpdated')); location.hash='#/profile';
    }catch(err){ setBtnLoading(btn,false); showAuthAlert(authErrorMessage(err)); }
  });
}

/* ================= الملف الشخصي والمفضلة ================= */
async function pageProfile(){
  if(!requireAuth()) return; loading();
  const [{data:mine},{data:reqIn},{data:reqOut},{count:convCount}] = await Promise.all([
    sb.from('reports').select('*').eq('user_id',user.id).order('created_at',{ascending:false}),
    sb.from('recovery_requests').select('*,reports(title)').eq('owner_id',user.id).order('created_at',{ascending:false}),
    sb.from('recovery_requests').select('*,reports(title)').eq('requester_id',user.id).order('created_at',{ascending:false}),
    sb.from('conversations').select('*',{count:'exact',head:true}).or(`user_a.eq.${user.id},user_b.eq.${user.id}`)]);
  const myReports=mine||[];
  const recoveredMine=myReports.filter(r=>r.status==='recovered').length;
  const reqRow=(q,incoming)=>`<article class="card req-card">
    <span class="req-ic ${q.status}">${icon(incoming?'hand':'send')}</span>
    <div class="grow">
    <div class="row between wrap gap"><a href="#/report/${q.report_id}"><strong>${esc(q.reports?.title||'')}</strong></a>
    <span class="badge status-${q.status}">${t(q.status)}</span></div>
    <small class="muted">${fmtDate(q.created_at)}</small>
    ${q.answers?`<p><strong>${t('answers')}:</strong> ${esc(q.answers)}</p>`:''}
    ${q.message?`<p class="muted">${esc(q.message)}</p>`:''}
    <div class="row gap wrap req-actions">
    ${incoming&&q.status==='pending'?`<button class="btn primary sm" data-req="${q.id}" data-act="accepted">${icon('check')} ${t('accept')}</button>
      <button class="btn danger-outline sm" data-req="${q.id}" data-act="rejected">${t('reject')}</button>`:''}
    ${q.status==='accepted'&&!((incoming&&q.owner_confirmed)||(!incoming&&q.requester_confirmed))?
      `<button class="btn amber sm" data-confirm="${q.id}" data-side="${incoming?'owner':'requester'}">${icon('check')} ${t('confirmReceived')}</button>`:''}
    </div></div></article>`;
  const d=cfg.DEVELOPER||{};
  const devRows=[];
  if(d.whatsapp) devRows.push({ic:'whatsapp',label:t('whatsapp'),sub:'+963 944 349 692',href:`https://wa.me/${String(d.whatsapp).replace(/[^0-9]/g,'')}`,cls:'wa'});
  if(d.facebook) devRows.push({ic:'facebook',label:t('facebook'),sub:d.name||'',href:d.facebook,cls:'fb'});
  if(d.instagram) devRows.push({ic:'instagram',label:t('instagram'),sub:d.instagram,href:`https://www.instagram.com/${String(d.instagram).replace(/^@/,'')}`,cls:'ig'});
  if(d.telegram) devRows.push({ic:'send',label:t('telegram'),sub:d.telegram,href:`https://t.me/${String(d.telegram).replace(/^@/,'')}`,cls:'tg'});
  if(d.email) devRows.push({ic:'send',label:t('email'),sub:d.email,href:`mailto:${d.email}`,cls:'mail'});
  const displayName=profile?.display_name||user.email?.split('@')[0]||'';
  const place=[profile?.governorate,profile?.area_id?areaName(profile.area_id):''].filter(Boolean).join(' — ');
  const row=(ic,label,sub,attrs='')=>`<button type="button" class="menu-row" ${attrs}>
      <span class="menu-ic">${icon(ic)}</span>
      <span class="menu-txt"><strong>${label}</strong>${sub?`<small>${sub}</small>`:''}</span>
      <span class="menu-chev">${icon('chev')}</span></button>`;
  const linkRow=(ic,label,sub,href,badge='')=>`<a class="menu-row" href="${href}">
      <span class="menu-ic">${icon(ic)}</span>
      <span class="menu-txt"><strong>${label}</strong>${sub?`<small>${sub}</small>`:''}</span>
      ${badge}<span class="menu-chev">${icon('chev')}</span></a>`;
  const isDark=document.documentElement.dataset.theme==='dark';
  $('#app').innerHTML=`<section class="container page narrow profile-page">
    <div class="profile-hero">
      <div class="profile-hero-top">
        <span class="profile-avatar-wrap">
          ${profile?.avatar_url?`<img class="avatar xl" src="${esc(profile.avatar_url)}" alt="">`:`<span class="avatar xl placeholder">${esc((displayName||'؟')[0])}</span>`}
          <span class="profile-avatar-badge">${icon('check')}</span>
        </span>
        <div class="profile-hero-info">
          <h1>${esc(displayName)}</h1>
          <p class="profile-email" dir="ltr">${esc(user.email||'')}</p>
          <div class="profile-badges">
            ${user.email_confirmed_at?`<span class="pill pill-gold">${icon('check')} ${t('verifiedEmail')}</span>`:''}
            ${adminRole?`<span class="pill pill-light">${t('admin')}: ${esc(adminRole)}</span>`:''}
            ${profile?.is_suspended?`<span class="pill pill-danger">${t('suspended')}</span>`:''}
            ${place?`<span class="pill pill-light">${icon('pin')} ${esc(place)}</span>`:''}
          </div>
          ${profile?.bio?`<p class="profile-bio">${esc(profile.bio)}</p>`:''}
        </div>
      </div>
      <div class="profile-stats">
        <div><strong>${myReports.length}</strong><span>${t('myReports')}</span></div>
        <div><strong>${recoveredMine}</strong><span>${t('recoveredMine')}</span></div>
        <div><strong>${savedIds.size}</strong><span>${t('favorites')}</span></div>
        <div><strong>${convCount||0}</strong><span>${t('chats')}</span></div>
      </div>
    </div>

    <h2 class="group-title">${t('activity')}</h2>
    <div class="card menu-card">
      ${row('list',t('myReports'),`${myReports.length} ${t('statsReports')}`,'data-scroll="myReportsSection"')}
      ${linkRow('star',t('favorites'),'', '#/favorites')}
      ${linkRow('chat',t('chats'),'', '#/chats')}
      ${linkRow('bell',t('notifications'),'', '#/notifications', unreadCount?`<span class="menu-badge">${unreadCount>99?'99+':unreadCount}</span>`:'')}
      ${row('hand',t('requests'),`${(reqIn||[]).length+(reqOut||[]).length}`,'data-scroll="requestsSection"')}
      ${linkRow('heart',t('stories'),'', '#/stories')}
      ${adminRole?linkRow('shield',t('admin'),esc(adminRole),'#/admin'):''}
    </div>

    <h2 class="group-title">${t('accountSettings')}</h2>
    <div class="card menu-card">
      ${row('edit',t('editProfile'),esc(displayName),'data-scroll="editProfileSection"')}
      ${row('moon',t('appearance'),isDark?t('darkMode'):t('lightMode'),'id="profileThemeBtn"')}
      ${row('globe',t('language'),lang==='ar'?'العربية':'English','id="profileLangBtn"')}
      <a class="menu-row" href="privacy.html">
        <span class="menu-ic">${icon('shield')}</span>
        <span class="menu-txt"><strong>${t('privacyPolicy')}</strong></span>
        <span class="menu-chev">${icon('chev')}</span></a>
    </div>

    <h2 class="group-title">${t('support')}</h2>
    <div class="card menu-card">
      ${row('headset',t('contactDeveloper'),t('contactDeveloperSub'),'data-scroll="developerSection"')}
    </div>

    <div id="developerSection" class="developer-card">
      <div class="developer-head">
        <img src="assets/icon.svg" alt="" width="72" height="72">
        <div><h2>${esc(d.name||'محمد الشيخ')}</h2>
        <p>${t('developerRole')}</p>
        <p class="developer-credit">${t('developerCredit')}: <strong>${esc(d.name||'محمد الشيخ')}</strong></p></div>
      </div>
      <p class="muted small">${t('chooseContact')}</p>
      <div class="developer-rows">
        ${devRows.map(r=>`<a class="menu-row dev-row" href="${esc(r.href)}" target="_blank" rel="noopener">
          <span class="menu-ic dev-ic ${r.cls}">${icon(r.ic)}</span>
          <span class="menu-txt"><strong>${r.label}</strong><small dir="auto">${esc(r.sub)}</small></span>
          <span class="menu-chev">${icon('chev')}</span></a>`).join('')}
      </div>
    </div>

    <div id="editProfileSection">
    <h2 class="group-title">${t('editProfile')}</h2>
    <form id="profileForm" class="card pad">
      <div class="form-grid">
        <div class="field"><label>${t('name')}</label><input name="display_name" value="${esc(profile?.display_name||'')}" required></div>
        <div class="field"><label>${t('governorate')}</label><select name="governorate">
          <option value="">—</option>${governorates().map(g=>`<option ${profile?.governorate===g?'selected':''}>${esc(g)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('area')}</label><select name="area_id"><option value="">—</option>
          ${areas.map(a=>`<option value="${a.id}" ${profile?.area_id===a.id?'selected':''}>${esc(lang==='ar'?a.name_ar:a.name_en)} — ${esc(a.governorate)}</option>`).join('')}</select></div>
        <div class="field"><label>${t('avatar')}</label><input name="avatar" type="file" accept="image/*"></div>
      </div>
      <div class="field"><label>${t('bio')}</label><textarea name="bio" rows="2">${esc(profile?.bio||'')}</textarea></div>
      <button class="btn primary pill-btn">${icon('check')} ${t('save')}</button></form>
    </div>

    <div id="requestsSection">
    <h2 class="group-title">${t('incomingRequests')}</h2>
    ${(reqIn&&reqIn.length)?reqIn.map(q=>reqRow(q,true)).join(''):emptyState(t('empty'),'hand')}
    <h2 class="group-title">${t('myRequests')}</h2>
    ${(reqOut&&reqOut.length)?reqOut.map(q=>reqRow(q,false)).join(''):emptyState(t('empty'),'send')}
    </div>

    <div id="draftsSection" hidden>
    <div class="row between section-head-row"><h2 class="group-title">${icon('file')} ${t('drafts')}</h2>
      <span class="results-count" id="draftsCount"></span></div>
    <p class="muted small">${t('draftsSub')}</p>
    <div id="draftsList"></div>
    </div>

    <div id="myReportsSection">
    <div class="row between section-head-row"><h2 class="group-title">${t('myReports')}</h2><a class="btn primary sm" href="#/new">${icon('list')} ${t('newReport')}</a></div>
    <div id="myReportsList"></div>
    </div>

    <div id="watchSection" class="card pad watch-card"></div>

    <div class="card pad session-card"><h3>${t('session')}</h3>
      <div class="row gap wrap">
      <button class="btn danger-outline" id="logoutAllBtn">${t('logoutAll')}</button></div></div>
    <button type="button" class="signout-bar" id="logoutBtn">${icon('logout')} ${t('logout')}</button>
  </section>`;
  /* تبويبات الملف: نشاطي/حسابي/الدعم — الشاشة الأولى بلا تمرير طويل */
  const sec=$('.profile-page');
  const groups=$$('.group-title',sec);
  const menuCards=$$('.menu-card',sec);
  const activateProfile=tabify($('.profile-hero',sec),[
    {label:t('activity'),icon:'list',nodes:[groups[0],menuCards[0],$('#draftsSection'),$('#myReportsSection'),$('#requestsSection')]},
    {label:t('tabAccount'),icon:'user',nodes:[groups[1],menuCards[1],$('#watchSection'),$('.session-card',sec),$('#logoutBtn')]},
    {label:t('tabSupport'),icon:'headset',nodes:[groups[2],menuCards[2],$('#developerSection')]},
  ]);
  if(myReports.length) paginate('myReportsList',myReports,r=>homeReportRow(r),6,'rows-card');
  else $('#myReportsList').innerHTML=emptyState(t('emptyHomeTitle'),'inbox',`<a class="btn primary sm" href="#/new">${icon('plus')} ${t('newReport')}</a>`);
  renderWatchSection($('#watchSection'));
  (async()=>{ const drafts=await listDrafts();
    const sec2=$('#draftsSection'); if(!sec2) return;
    if(!drafts.length){ sec2.hidden=true; return; }
    sec2.hidden=false; $('#draftsCount').textContent=drafts.length;
    $('#draftsList').innerHTML=`<div class="rows-card">${drafts.map(d=>{
      const thumb=d.photos&&d.photos[0]
        ? `<img class="home-row-thumb" src="${URL.createObjectURL(d.photos[0].blob)}" alt="">`
        : `<span class="home-row-ic ${d.payload.type}">${catIcon(d.payload.category_id)}</span>`;
      return `<div class="draft-row">${thumb}
        <span class="grow"><span class="home-row-top">${typeBadge(d.payload)}
          <span class="home-row-time">${fmtRelative(d.created_at)}</span></span>
          <span class="home-row-title">${esc(d.payload.title)}</span>
          <small class="muted">${esc([d.payload.governorate,
            d.payload.area_id?areaName(d.payload.area_id):''].filter(Boolean).join(' · '))}</small></span>
        <span class="draft-actions">
          <button type="button" class="btn primary sm" data-draft-publish="${d.id}">${icon('send')} ${t('draftPublish')}</button>
          <button type="button" class="btn ghost sm danger-text" data-draft-del="${d.id}">${icon('trash')} ${t('del')}</button>
        </span></div>`; }).join('')}</div>`;
    $$('[data-draft-publish]').forEach(b=>b.addEventListener('click',async()=>{
      b.disabled=true;
      try{ const draft=drafts.find(x=>x.id===b.dataset.draftPublish);
        const saved=await publishDraft(draft);
        toast(t('draftPublished'));
        if(saved) location.hash='#/report/'+saved.id; else pageProfile();
      }catch(err){ console.warn(err); toast(t('draftFailed'),'error'); b.disabled=false; } }));
    $$('[data-draft-del]').forEach(b=>b.addEventListener('click',async()=>{
      if(!confirm(t('confirmDelete'))) return;
      await deleteDraftRecord(b.dataset.draftDel); toast(t('deletedOk')); pageProfile(); }));
  })();
  $$('[data-scroll]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.scroll;
    if(id==='editProfileSection'){
      const holder=$('#editProfileSection');
      modal(`<h3 class="modal-title">${icon('edit')} ${t('editProfile')}</h3><div id="editProfileSlot"></div>`);
      $('#editProfileSlot').appendChild($('#profileForm'));
      const obs=new MutationObserver(()=>{ if(!document.getElementById('modalRoot')?.children.length){
        holder.appendChild($('#profileForm')); obs.disconnect(); }});
      obs.observe(document.getElementById('modalRoot'),{childList:true});
      return;
    }
    if(id==='developerSection') activateProfile(2);
    else activateProfile(0);
    document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'}); }));
  $('#profileThemeBtn').addEventListener('click',()=>{
    const cur=document.documentElement.dataset.theme==='dark'?'light':'dark';
    localStorage.setItem('laqi_theme',cur); applyTheme(); pageProfile(); });
  $('#profileLangBtn').addEventListener('click',()=>{
    lang=lang==='ar'?'en':'ar'; localStorage.setItem('laqi_lang',lang); applyLang(); pageProfile(); });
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
  $('#app').innerHTML=`<section class="container page">
    ${pageHead('star',t('favorites'),t('favoritesSub'))}
    <div id="favResults"></div></section>`;
  if(list.length) paginate('favResults',list,r=>homeReportRow(r),8,'rows-card rows-grid');
  else $('#favResults').innerHTML=emptyState(t('noFavorites'),'star',`<a class="btn primary sm" href="#/reports">${t('reports')}</a>`);
}

/* ================= الإشعارات وقصص النجاح ================= */
async function pageNotifications(){
  if(!requireAuth()) return; loading();
  const {data}=await sb.from('notifications').select('*').eq('user_id',user.id)
    .order('created_at',{ascending:false}).limit(100);
  const icons={match:'target',message:'chat',recovery_request:'hand',recovery_accepted:'check',recovery_rejected:'x',report_status:'bell',system:'info',watch:'pin'};
  $('#app').innerHTML=`<section class="container page narrow">
    ${pageHead('bell',t('notifications'),t('notificationsSub'),
      `<button class="btn ghost sm" id="readAll">${icon('check')} ${t('markAllRead')}</button>`)}
    <div id="notifResults"></div>
  </section>`;
  if(data&&data.length) paginate('notifResults',data,n=>`<a class="notif-row ${n.is_read?'':'unread-row'}" href="${esc(n.link||'#/notifications')}" data-notif="${n.id}">
      <span class="notif-icon tone-${esc(n.type||'system')}">${icon(icons[n.type]||'bell')}</span>
      <span class="grow"><strong>${esc(n.title||'')}</strong>
      ${n.body?`<span class="notif-body">${esc(n.body)}</span>`:''}
      <small class="muted">${fmtRelative(n.created_at)} · ${fmtDate(n.created_at)}</small></span>
      ${n.is_read?'':'<span class="dot"></span>'}</a>`,12,'rows-card');
  else $('#notifResults').innerHTML=emptyState(t('empty'),'bell');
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
  $('#app').innerHTML=`<section class="container page">
    ${pageHead('heart',t('stories'),t('storiesSub'))}
    <div id="storyResults"></div>
    ${user?`<form id="storyForm" class="card form-section mt">
      <div class="section-head in-card"><h2 class="gold-bar">${t('storyTitle')}</h2>
      <span class="results-count">${t('shareStorySub')}</span></div>
      <div class="field"><label>${t('title')}</label><input name="title" required></div>
      <div class="field"><label>${t('description')}</label><textarea name="body" required rows="4"></textarea></div>
      <div class="field"><label>${t('photos')}</label>
        <label class="upload-drop" for="storyPhoto">${icon('camera')}<strong>${t('addPhotos')}</strong><small>${t('photosHint')}</small></label>
        <input id="storyPhoto" name="photo" type="file" accept="image/*" hidden>
        <div class="photo-previews" id="storyPreview"></div></div>
      <label class="check"><input type="checkbox" name="consent" required> ${t('consent')}</label>
      <button class="btn primary pill-btn mt" id="storySubmit">${icon('send')} ${t('submitStory')}</button></form>`
    :`<p class="mt"><a class="btn primary" href="#/login">${t('login')}</a></p>`}
  </section>`;
  if(data&&data.length) paginate('storyResults',data,st=>`<article class="card story-card">
      ${st.image_url?`<img class="report-img" src="${esc(st.image_url)}" alt="" loading="lazy">`
        :`<div class="story-placeholder">${icon('heart')}</div>`}
      <div class="pad story-body"><span class="badge found">${icon('check')} ${t('recovered')}</span>
      <h3>${esc(st.title)}</h3><p>${esc(st.body)}</p>
      <p class="muted small">${icon('calendar')} ${fmtDate(st.created_at)}</p></div></article>`,6,'stories-grid');
  else $('#storyResults').innerHTML=emptyState(t('noStories'),'heart');
  const f=$('#storyForm');
  if(f){
    $('#storyPhoto').addEventListener('change',e=>{
      const file=e.target.files[0]; const box=$('#storyPreview'); box.innerHTML='';
      if(file&&file.type.startsWith('image/'))
        box.innerHTML=`<span class="photo-thumb"><img src="${URL.createObjectURL(file)}" alt=""></span>`;
    });
    f.addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
      const btn=$('#storySubmit'); btn.disabled=true; btn.classList.add('is-loading');
      try{ let image_url=null; const ph=fd.get('photo');
        if(ph&&ph.size>0) image_url=(await uploadImages([ph],'report-images',1))[0];
        const {error}=await sb.from('success_stories').insert({user_id:user.id,title:fd.get('title'),
          body:fd.get('body'),image_url,consent:true,status:'pending'});
        if(error)throw error; toast(t('storyPending')); e.target.reset(); $('#storyPreview').innerHTML='';
      }catch(err){fail(err);} btn.disabled=false; btn.classList.remove('is-loading'); });
  }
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
  $('#app').innerHTML=`<section class="container page narrow">
    ${pageHead('chat',t('chats'),t('chatsSub'))}
    <div id="chatResults"></div>
    <p class="privacy-banner mt">${icon('shield')}<span>${t('privacyNote')}</span></p></section>`;
  if(rows.length) paginate('chatResults',rows,({c,other,last,unread})=>`
      <a class="conv-row ${unread?'has-unread':''}" href="#/chat/${c.id}">
        ${avatarHtml(other?.display_name,other?.avatar_url)}
        <span class="grow conv-main">
          <span class="conv-top"><strong>${esc(other?.display_name||'')}</strong>
            ${last?`<small class="conv-time">${fmtRelative(last.created_at)}</small>`:''}</span>
          <span class="conv-report">${c.reports?.type?`<span class="badge ${c.reports.type}">${t(c.reports.type)}</span>`:''}
            <span>${esc(c.reports?.title||'')}</span></span>
          <span class="conv-last">${last?esc(last.body||t('photoMessage')):t('noMessages')}</span>
        </span>
        ${unread?`<span class="menu-badge">${unread>99?'99+':unread}</span>`:''}
      </a>`,10,'rows-card');
  else $('#chatResults').innerHTML=emptyState(t('noChats'),'chat',`<a class="btn primary sm" href="#/reports">${t('reports')}</a>`);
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
    <a class="back-link" href="#/chats">${icon('chev')} ${t('chats')}</a>
    <div class="card chat-head">
      ${avatarHtml(other?.display_name,other?.avatar_url)}
      <div class="grow"><strong>${esc(other?.display_name||'')}</strong>
      <br><a class="muted small chat-about" href="#/report/${c.reports?.id}">
        ${c.reports?.type?`<span class="badge ${c.reports.type}">${t(c.reports.type)}</span>`:''}
        <span>${t('chatAbout')}: ${esc(c.reports?.title||'')}</span></a></div>
      <span class="chat-head-ic">${icon('shield')}</span>
    </div>
    <div id="msgs" class="chat-wrap" aria-live="polite"></div>
    <form id="composer" class="composer">
      <label class="btn ghost icon-btn attach-btn" title="${t('attachImage')}" aria-label="${t('attachImage')}">${icon('camera')}
        <input type="file" id="chatPhoto" accept="image/*" hidden></label>
      <input name="body" placeholder="${t('typeMessage')}" autocomplete="off" class="grow">
      <button class="btn primary send-btn" aria-label="${t('send')}">${icon('send')}<span>${t('send')}</span></button></form>
    <p class="privacy-banner chat-privacy">${icon('shield')}<span>${t('privacyNote')}</span></p></section>`;
  const box=$('#msgs'); const seen=new Set();
  const clearEmpty=()=>{ const e=box.querySelector('.empty-state'); if(e)e.remove(); };
  const render=m=>{ if(seen.has(m.id))return; seen.add(m.id); clearEmpty();
    const mine=m.sender_id===user.id;
    box.insertAdjacentHTML('beforeend',`<div class="msg ${mine?'mine':'theirs'}">
      <div class="bubble">${m.image_url?`<img class="chat-img" src="${esc(m.image_url)}" alt="">`:''}
      ${m.body?`<p>${esc(m.body)}</p>`:''}
      <small>${new Date(m.created_at).toLocaleTimeString(lang==='ar'?'ar-SY':'en-GB',{hour:'2-digit',minute:'2-digit'})}${mine?(m.is_read?' ✓✓':' ✓'):''}</small>
      </div></div>`);
    box.scrollTop=box.scrollHeight; };
  const {data:msgs}=await sb.from('messages').select('*').eq('conversation_id',id)
    .order('created_at').limit(300);
  if(msgs&&msgs.length) msgs.forEach(render);
  else box.innerHTML=emptyState(t('noMessages'),'chat');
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
let adminUserQuery='';
async function pageAdmin(){
  if(!requireAuth()) return;
  if(!adminRole){ toast(t('error'),'error'); location.hash='#/'; return; }
  loading();
  const cnt=async(q)=>{const {count}=await q; return count||0;};
  const [users,repTotal,lost,found,recovered,convs,reqs,flags,stories,allReports,profiles,flagRows,storyRows,admins,logs,reportOwners]=await Promise.all([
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
    sb.from('profiles').select('*').order('created_at',{ascending:false}).limit(200),
    sb.from('reports_flags').select('*,reports(title)').order('created_at',{ascending:false}).limit(50),
    sb.from('success_stories').select('*').order('created_at',{ascending:false}).limit(50),
    sb.from('admin_roles').select('*'),
    sb.from('audit_logs').select('*').order('created_at',{ascending:false}).limit(50),
    sb.from('reports').select('user_id').limit(10000)]);
  const profileRows=profiles.data||[];
  const adminMap=new Map((admins.data||[]).map(a=>[a.user_id,a.role]));
  const profileMap=new Map(profileRows.map(p=>[p.id,p]));
  const reportCounts=new Map();
  (reportOwners.data||[]).forEach(r=>reportCounts.set(r.user_id,(reportCounts.get(r.user_id)||0)+1));
  const avatarOf=(p,cls='')=>p?.avatar_url
    ? `<img class="avatar ${cls}" src="${esc(p.avatar_url)}" alt="">`
    : `<span class="avatar ${cls} placeholder">${esc(((p?.display_name||'؟').trim()||'؟')[0])}</span>`;
  const roleBadge=p=>{ const r=adminMap.get(p.id); if(!r) return '';
    return `<span class="badge ${r==='superadmin'?'badge-super':'badge-admin'}">${icon('shield')} ${esc(r)}</span>`; };
  const placeOf=p=>[p.governorate,p.area_id?areaName(p.area_id):''].filter(Boolean).join(' — ');
  const stat=(v,l,ic,cls='')=>`<div class="card admin-stat ${cls}"><span class="admin-stat-ic">${icon(ic)}</span><strong>${v}</strong><span>${l}</span></div>`;
  const sectionHead=(title,sub='')=>`<div class="section-head admin-section-head"><h2>${title}</h2>${sub?`<span class="admin-section-sub">${sub}</span>`:''}</div>`;

  const userRow=p=>{
    const isSelf=p.id===user.id, role=adminMap.get(p.id);
    const place=placeOf(p);
    return `<article class="admin-user ${p.is_suspended?'is-suspended':''}">
      <div class="admin-user-main">
        ${avatarOf(p)}
        <div class="admin-user-info">
          <div class="admin-user-name"><strong>${esc(p.display_name||t('users'))}</strong>
            ${isSelf?`<span class="badge badge-you">${t('you')}</span>`:''}
            ${roleBadge(p)}
            ${p.is_suspended?`<span class="badge lost">${t('suspended')}</span>`:`<span class="badge found">${t('activeAccount')}</span>`}
          </div>
          <p class="admin-meta">
            ${place?`<span>${icon('pin')} ${esc(place)}</span>`:''}
            <span>${icon('calendar')} ${t('memberSince')} ${fmtDate(p.created_at)}</span>
            <span>${icon('list')} ${reportCounts.get(p.id)||0} ${t('statsReports')}</span>
          </p>
          ${p.bio?`<p class="admin-user-bio">${esc(p.bio)}</p>`:''}
          <small class="admin-id" dir="ltr">${p.id}</small>
        </div>
      </div>
      <div class="admin-user-actions">
        <button class="btn sm ghost" data-edit-user="${p.id}">${icon('edit')} ${t('editUser')}</button>
        ${!isSelf?`<button class="btn sm ${p.is_suspended?'primary':'danger-outline'}" data-suspend="${p.id}" data-val="${p.is_suspended?'0':'1'}">${p.is_suspended?t('activate'):t('suspend')}</button>`:''}
        ${adminRole==='superadmin'&&!isSelf?(role
          ? `<button class="btn sm ghost" data-role-remove="${p.id}">${icon('shield')} ${t('removeAdminRole')}</button>`
          : `<button class="btn sm amber" data-role-add="${p.id}">${icon('shield')} ${t('makeAdmin')}</button>`):''}
      </div>
    </article>`;
  };
  let userLimit=10;
  const renderUsers=()=>{
    const q=adminUserQuery.trim().toLowerCase();
    const rows=profileRows.filter(p=>!q||[p.display_name,p.governorate,placeOf(p),p.id]
      .some(v=>String(v||'').toLowerCase().includes(q)));
    const list=$('#adminUserList'); if(!list) return;
    list.innerHTML=rows.length?rows.slice(0,userLimit).map(userRow).join('')+
      (rows.length>userLimit?`<button type="button" class="btn ghost show-more-btn" id="adminUsersMore">${icon('list')} ${t('showMore')} (${rows.length-userLimit})</button>`:'')
      :emptyState(t('noUsersFound'));
    const more=$('#adminUsersMore');
    if(more) more.addEventListener('click',()=>{ userLimit+=10; renderUsers(); });
    const c=$('#adminUserCount'); if(c) c.textContent=`${rows.length} / ${profileRows.length}`;
    bindUserActions();
  };

  $('#app').innerHTML=`<section class="container page admin-page">
    <div class="admin-hero">
      <span class="admin-hero-ic">${icon('shield')}</span>
      <div class="admin-hero-txt"><h1>${t('admin')}</h1><p>${t('adminPanelSub')}</p></div>
      <span class="badge badge-super admin-hero-role">${esc(adminRole)}</span>
    </div>
    <div class="admin-stats">
      ${stat(users,t('users'),'user')}${stat(repTotal,t('reports'),'list')}
      ${stat(lost,t('lostCount'),'searchX','is-lost')}${stat(found,t('foundCount'),'pinCheck','is-found')}
      ${stat(recovered,t('recoveredCount'),'check','is-gold')}${stat(convs,t('conversations'),'chat')}
      ${stat(reqs,t('requests'),'hand')}${stat(flags,t('flags'),'flag','is-lost')}
      ${stat(stories,t('stories'),'heart','is-gold')}
    </div>

    <section class="admin-section" id="adminUsersSection">
      ${sectionHead(t('users'),`<span id="adminUserCount"></span>`)}
      <div class="admin-search">${icon('search')}
        <input id="adminUserSearch" type="search" value="${esc(adminUserQuery)}" placeholder="${t('searchUsers')}" autocomplete="off">
      </div>
      <div class="admin-user-list" id="adminUserList"></div>
    </section>

    <section class="admin-section">
      ${sectionHead(t('reports'))}
      <div class="admin-list">
      ${(allReports.data||[]).length?(allReports.data||[]).map(r=>`<article class="card admin-item">
        <div class="admin-item-main">
          <a class="admin-item-title" href="#/report/${r.id}">${esc(r.title)}</a>
          <span class="admin-badges">${typeBadge(r)}${statusBadge(r)}</span>
          <p class="admin-meta">
            <span>${icon('pin')} ${esc([r.governorate,r.area_id?areaName(r.area_id):''].filter(Boolean).join(' — ')||'—')}</span>
            <span>${icon('calendar')} ${fmtDate(r.created_at)}</span>
            ${profileMap.get(r.user_id)?`<span>${icon('user')} ${esc(profileMap.get(r.user_id).display_name||'')}</span>`:''}
          </p>
        </div>
        <div class="admin-item-actions">
          ${r.status==='active'?`<button class="btn sm ghost" data-close-report="${r.id}">${t('close')}</button>`:''}
          <button class="btn sm danger-outline" data-del-report="${r.id}">${t('del')}</button>
        </div></article>`).join(''):emptyState()}
      </div>
    </section>

    <section class="admin-section">
      ${sectionHead(t('flags'))}
      <div class="admin-list">
      ${(flagRows.data||[]).length?flagRows.data.map(f=>`<article class="card admin-item">
        <div class="admin-item-main">
          <a class="admin-item-title" href="#/report/${f.report_id}">${esc(f.reports?.title||'')}</a>
          <span class="admin-badges"><span class="badge status-${f.status}">${t(f.status)}</span></span>
          <p>${esc(f.reason)}</p>
          <p class="admin-meta"><span>${icon('calendar')} ${fmtDate(f.created_at)}</span></p>
        </div>
        ${f.status==='open'?`<div class="admin-item-actions">
          <button class="btn sm primary" data-flag="${f.id}" data-act="resolved">${t('resolve')}</button>
          <button class="btn sm ghost" data-flag="${f.id}" data-act="dismissed">${t('dismiss')}</button>
          <button class="btn sm danger-outline" data-flag-del="${f.report_id}" data-flag-id="${f.id}">${t('del')}</button>
        </div>`:''}</article>`).join(''):emptyState()}
      </div>
    </section>

    <section class="admin-section">
      ${sectionHead(t('stories'))}
      <div class="admin-list">
      ${(storyRows.data||[]).length?storyRows.data.map(s=>`<article class="card admin-item">
        <div class="admin-item-main">
          <strong class="admin-item-title">${esc(s.title)}</strong>
          <span class="admin-badges"><span class="badge status-${s.status}">${t(s.status==='published'?'published':s.status)}</span></span>
          <p>${esc(s.body)}</p>
          <p class="admin-meta"><span>${icon('calendar')} ${fmtDate(s.created_at)}</span></p>
        </div>
        ${s.status==='pending'?`<div class="admin-item-actions">
          <button class="btn sm primary" data-story="${s.id}" data-act="published">${t('approve')}</button>
          <button class="btn sm danger-outline" data-story="${s.id}" data-act="rejected">${t('rejectStory')}</button>
        </div>`:''}</article>`).join(''):emptyState()}
      </div>
    </section>

    <section class="admin-section">
      ${sectionHead(t('category')+' / '+t('area'))}
      <div class="form-grid admin-forms">
        <form id="catForm" class="card pad admin-form"><h3>${t('addCategory')}</h3>
          <div class="field"><label>${t('slug')}</label><input name="slug" required pattern="[a-z0-9-]+"></div>
          <div class="field"><label>${t('nameAr')}</label><input name="name_ar" required></div>
          <div class="field"><label>${t('nameEn')}</label><input name="name_en" required></div>
          <div class="field"><label>${t('icon')}</label><input name="icon" maxlength="4" placeholder=""></div>
          <button class="btn primary">${t('add')}</button>
          <div class="chips mt">${categories.map(c=>`<span class="chip">${esc(lang==='ar'?c.name_ar:c.name_en)}
            <button type="button" class="chip-x" data-del-cat="${c.id}" title="${t('del')}">✕</button></span>`).join('')}</div>
        </form>
        <form id="areaForm" class="card pad admin-form"><h3>${t('addArea')}</h3>
          <div class="field"><label>${t('governorate')}</label><input name="governorate" required></div>
          <div class="field"><label>${t('nameAr')}</label><input name="name_ar" required></div>
          <div class="field"><label>${t('nameEn')}</label><input name="name_en"></div>
          <button class="btn primary">${t('add')}</button>
          <div class="chips mt">${areas.map(a=>`<span class="chip">${esc(lang==='ar'?a.name_ar:a.name_en)} — ${esc(a.governorate)}
            <button type="button" class="chip-x" data-del-area="${a.id}" title="${t('del')}">✕</button></span>`).join('')}</div>
        </form>
      </div>
    </section>

    ${adminRole==='superadmin'?`<section class="admin-section">
      ${sectionHead(t('admins'))}
      <div class="card pad admin-form">
        <div class="admin-list">
        ${(admins.data||[]).map(a=>{ const p=profileMap.get(a.user_id); return `<div class="admin-admin-row">
          ${p?avatarOf(p,'sm'):`<span class="avatar sm placeholder">؟</span>`}
          <div class="admin-user-info"><strong>${esc(p?.display_name||t('users'))}</strong>
            <small class="admin-id" dir="ltr">${a.user_id}</small></div>
          <span class="badge ${a.role==='superadmin'?'badge-super':'badge-admin'}">${icon('shield')} ${esc(a.role)}</span>
          ${a.user_id!==user.id?`<button class="btn sm danger-outline" data-del-admin="${a.user_id}">${t('remove')}</button>`:''}
        </div>`;}).join('')}
        </div>
        <form id="adminForm" class="mt"><div class="form-grid">
          <div class="field"><label>${t('userId')}</label><input name="user_id" required dir="ltr"></div>
          <div class="field"><label>${t('role')}</label><select name="role">
            <option value="admin">admin</option><option value="superadmin">superadmin</option></select></div></div>
          <button class="btn primary">${t('add')}</button></form>
      </div>
    </section>`:''}

    <section class="admin-section">
      ${sectionHead(t('audit'))}
      <div class="admin-list">
      ${(logs.data||[]).length?(logs.data||[]).map(l=>`<article class="card admin-audit-row">
        <span class="admin-audit-ic">${icon('list')}</span>
        <div class="admin-user-info"><strong dir="ltr">${esc(l.action)}</strong>
          <small class="admin-id">${esc(l.target_type||'')} · <span dir="ltr">${esc(l.target_id||'')}</span></small></div>
        <span class="admin-audit-date">${fmtDate(l.created_at)}</span>
      </article>`).join(''):emptyState()}
      </div>
    </section>
  </section>`;

  /* تبويبات الإدارة: مستخدمون/محتوى/إعدادات/سجل */
  const adminSecs=$$('.admin-section');
  if(adminSecs.length>=6){
    const labels=[t('users'),t('content'),t('settings'),t('tabAudit')];
    const icons=['user','list','settings','shield'];
    const groups=[[adminSecs[0]],[adminSecs[1],adminSecs[2],adminSecs[3]],
      adminSecs.slice(4,-1),[adminSecs[adminSecs.length-1]]];
    tabify($('.admin-stats'),groups.map((nodes,i)=>({label:labels[i],icon:icons[i],nodes})));
  }
  const act=(sel,fn,root=document)=>$$(sel,root).forEach(b=>b.addEventListener('click',()=>fn(b).catch(fail)));

  function openEditUser(p){
    const govs=governorates();
    if(p.governorate&&!govs.includes(p.governorate)) govs.unshift(p.governorate);
    const areaOptions=gov=>areas.filter(a=>!gov||a.governorate===gov)
      .map(a=>`<option value="${a.id}" ${a.id===p.area_id?'selected':''}>${esc(lang==='ar'?a.name_ar:a.name_en)} — ${esc(a.governorate)}</option>`).join('');
    modal(`<div class="admin-edit-head">
        ${avatarOf(p,'lg')}
        <div class="admin-user-info">
          <h3>${t('editUser')}</h3>
          <strong>${esc(p.display_name||'')}</strong>
          <div class="admin-badges">${roleBadge(p)}
            ${p.is_suspended?`<span class="badge lost">${t('suspended')}</span>`:`<span class="badge found">${t('activeAccount')}</span>`}</div>
          <small class="admin-id" dir="ltr">${p.id}</small>
        </div>
        <button type="button" class="icon-btn admin-modal-x" onclick="closeModal()" aria-label="${t('cancel')}">${icon('x')}</button>
      </div>
      <div class="admin-edit-meta">
        <span>${icon('calendar')} ${t('memberSince')} ${fmtDate(p.created_at)}</span>
        <span>${icon('list')} ${reportCounts.get(p.id)||0} ${t('statsReports')}</span>
        ${placeOf(p)?`<span>${icon('pin')} ${esc(placeOf(p))}</span>`:''}
      </div>
      <form id="adminEditUserForm">
        <div class="field"><label>${t('name')}</label>
          <input name="display_name" maxlength="80" value="${esc(p.display_name||'')}"></div>
        <div class="field"><label>${t('bio')}</label>
          <textarea name="bio" maxlength="500" rows="3">${esc(p.bio||'')}</textarea></div>
        <div class="form-grid">
          <div class="field"><label>${t('governorate')}</label>
            <select name="governorate" id="adminEditGov">
              <option value="">—</option>
              ${govs.map(g=>`<option value="${esc(g)}" ${g===p.governorate?'selected':''}>${esc(g)}</option>`).join('')}
            </select></div>
          <div class="field"><label>${t('area')}</label>
            <select name="area_id" id="adminEditArea">
              <option value="">—</option>${areaOptions(p.governorate||'')}
            </select></div>
        </div>
        <label class="check admin-suspend-check">
          <input type="checkbox" name="is_suspended" ${p.is_suspended?'checked':''} ${p.id===user.id?'disabled':''}>
          <span>${t('suspended')}</span></label>
        <div class="row gap wrap mt">
          <button class="btn primary grow">${t('save')}</button>
          <button type="button" class="btn ghost" onclick="closeModal()">${t('cancel')}</button>
        </div>
      </form>`);
    const govSel=$('#adminEditGov'), areaSel=$('#adminEditArea');
    govSel.addEventListener('change',()=>{
      areaSel.innerHTML=`<option value="">—</option>`+areaOptions(govSel.value); });
    areaSel.addEventListener('change',()=>{
      const a=areas.find(x=>x.id===areaSel.value);
      if(a&&govSel.value!==a.governorate){ govSel.value=a.governorate;
        areaSel.innerHTML=`<option value="">—</option>`+areaOptions(govSel.value);
        areaSel.value=a.id; } });
    $('#adminEditUserForm').addEventListener('submit',async e=>{
      e.preventDefault(); const fd=new FormData(e.target);
      const btn=e.target.querySelector('button.primary'); btn.disabled=true;
      const patch={
        display_name:String(fd.get('display_name')||'').trim()||null,
        bio:String(fd.get('bio')||'').trim()||null,
        governorate:fd.get('governorate')||null,
        area_id:fd.get('area_id')||null,
        is_suspended:p.id===user.id?p.is_suspended:!!fd.get('is_suspended')};
      const {error}=await sb.from('profiles').update(patch).eq('id',p.id);
      if(error){ btn.disabled=false; return fail(error); }
      await audit('edit_user','profile',p.id,{fields:Object.keys(patch)});
      closeModal(); toast(t('savedOk')); pageAdmin();
    });
  }

  function bindUserActions(){
    const list=$('#adminUserList'); if(!list) return;
    act('[data-edit-user]',async b=>{
      const p=profileMap.get(b.dataset.editUser); if(p) openEditUser(p); },list);
    act('[data-suspend]',async b=>{ const v=b.dataset.val==='1';
      if(v&&!confirm(t('confirmSuspend'))) return;
      const {error}=await sb.from('profiles').update({is_suspended:v}).eq('id',b.dataset.suspend);
      if(error)throw error; await audit(v?'suspend_user':'activate_user','profile',b.dataset.suspend);
      toast(t('savedOk')); pageAdmin(); },list);
    act('[data-role-add]',async b=>{ if(!confirm(t('confirmMakeAdmin'))) return;
      const {error}=await sb.from('admin_roles').upsert(
        {user_id:b.dataset.roleAdd,role:'admin',created_by:user.id});
      if(error)throw error; await audit('add_admin','admin_role',b.dataset.roleAdd);
      toast(t('savedOk')); pageAdmin(); },list);
    act('[data-role-remove]',async b=>{ if(!confirm(t('confirmRemoveAdmin'))) return;
      const {error}=await sb.from('admin_roles').delete().eq('user_id',b.dataset.roleRemove);
      if(error)throw error; await audit('remove_admin','admin_role',b.dataset.roleRemove);
      toast(t('savedOk')); pageAdmin(); },list);
  }

  const searchInput=$('#adminUserSearch');
  searchInput.addEventListener('input',()=>{ adminUserQuery=searchInput.value; renderUsers(); });
  renderUsers();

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
  act('[data-del-admin]',async b=>{ if(!confirm(t('confirmRemoveAdmin')))return;
    const {error}=await sb.from('admin_roles').delete().eq('user_id',b.dataset.delAdmin);
    if(error)throw error; await audit('remove_admin','admin_role',b.dataset.delAdmin); pageAdmin(); });
  $('#catForm').addEventListener('submit',async e=>{e.preventDefault(); const fd=new FormData(e.target);
    const {data,error}=await sb.from('categories').insert({slug:fd.get('slug'),name_ar:fd.get('name_ar'),
      name_en:fd.get('name_en'),icon:fd.get('icon')||'',sort_order:categories.length+1}).select().single();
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
        refreshUnread(); toast((payload.new.title||'')+' '+(payload.new.body||''));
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
  closeModal(); stopAuthNet(); document.body.classList.remove('auth-view');
  if(chatChannel&&sb){ sb.removeChannel(chatChannel); chatChannel=null; }
  if(leafletMap){ leafletMap.remove(); leafletMap=null; }
  const hash=location.hash.replace(/^#\/?/,'');
  const [path,query]=hash.split('?'); const params=new URLSearchParams(query||'');
  const seg=path.split('/').filter(Boolean);
  $$('#bottomNav a, #topbar nav a').forEach(a=>{
    const r=(a.getAttribute('href')||'').replace(/^#\/?/,'').split('?')[0];
    a.classList.toggle('active', r===seg[0]||(r===''&&seg.length===0)); });
  if(!configured){ setupScreen(); return; }
  const publicRoutes=['login','register','forgot','reset-password'];
  document.body.classList.toggle('auth-gate', !user);
  if(!user && !publicRoutes.includes(seg[0])){
    if(seg.length) sessionStorage.setItem('laqi_after_login', location.hash);
    if(location.hash!=='#/login') location.hash='#/login';
    pageLogin(); window.scrollTo({top:0}); return;
  }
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
async function init(){
  applyTheme(); applyLang(); applyOffline();
  const oc=$('#offlineClose'); if(oc) oc.addEventListener('click',()=>{
    offlineDismissed=true; const b=$('#offlineBanner');
    if(b){ b.classList.add('leaving');
      setTimeout(()=>{ b.hidden=true; b.classList.remove('leaving'); },260); } });
  /* إن لم تصل أي استجابة (انقطاع فعلي من البداية) أظهر الشريط بعد مهلة قصيرة */
  setTimeout(()=>{ if(!offlineReady){ offlineReady=true; applyOffline(); } },4000);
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
  offlineReady=true; applyOffline(); retryDrafts();
  subscribeNotifications(); initPush();
  sb.auth.onAuthStateChange(async(event,session)=>{
    const prev=user?.id; user=session?.user||null;
    if(event==='PASSWORD_RECOVERY'){ location.hash='#/reset-password'; }
    if(prev!==user?.id){ await loadMe(); await loadSaved(); await refreshUnread();
      subscribeNotifications(); initPush();
      const intended=sessionStorage.getItem('laqi_after_login');
      if(user && intended){ sessionStorage.removeItem('laqi_after_login'); location.hash=intended; }
      route(); }
  });
  route();
}
document.addEventListener('DOMContentLoaded',init);
