export type Lang = "ar" | "en";

export const translations = {
  // ─── Navigation ──────────────────────────────────────────────────────────
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.reservations": { ar: "الحجوزات", en: "Reservations" },
  "nav.dashboard": { ar: "لوحة التحكم", en: "Dashboard" },
  "nav.login": { ar: "تسجيل الدخول", en: "Login" },
  "nav.register": { ar: "إنشاء حساب", en: "Register" },
  "nav.logout": { ar: "تسجيل الخروج", en: "Logout" },
  "nav.welcome": { ar: "مرحبا،", en: "Welcome," },
  "nav.menu": { ar: "القائمة", en: "Menu" },
  "nav.openMenu": { ar: "افتح القائمة", en: "Open menu" },
  "nav.closeMenu": { ar: "أغلق القائمة", en: "Close menu" },
  "nav.signInHint": {
    ar: "سجل الدخول لحجز القاعات وإدارة حجوزاتك.",
    en: "Sign in to reserve rooms and manage your bookings.",
  },
  "nav.role.member": { ar: "عضو", en: "member" },
  "nav.role.admin": { ar: "مسؤول", en: "admin" },
  "lang.toggle": { ar: "English", en: "العربية" },
  "lang.label": { ar: "اللغة", en: "Language" },

  // ─── Brand / Common ──────────────────────────────────────────────────────
  "brand.fullName": { ar: "كنيسة مارجرجس بالظاهر", en: "Saint George Church – El Daher" },
  "brand.shortName": { ar: "مارجرجس بالظاهر", en: "Saint George – El Daher" },
  "common.viewAll": { ar: "عرض الكل", en: "View all rooms" },
  "common.learnMore": { ar: "المزيد", en: "Learn More" },
  "common.back": { ar: "رجوع", en: "Back" },
  "common.close": { ar: "إغلاق", en: "Close" },
  "common.cancel": { ar: "إلغاء", en: "Cancel" },
  "common.confirm": { ar: "تأكيد", en: "Confirm" },
  "common.loading": { ar: "جاري التحميل...", en: "Loading..." },

  // ─── Home: Hero ──────────────────────────────────────────────────────────
  "home.hero.title": { ar: "احجز قاعات الكنيسة", en: "Reserve Church Rooms" },
  "home.hero.verse": {
    ar: "«لِأَنَّهُ حَيْثُمَا اجْتَمَعَ اثْنَانِ أَوْ ثَلاَثَةٌ بِاسْمِي، فَهُنَاكَ أَكُونُ فِي وَسْطِهِمْ»",
    en: "«For where two or three are gathered together in My name, there am I in the midst of them»",
  },
  "home.hero.verseRef": { ar: "(متى ١٨:٢٠)", en: "(Matthew 18:20)" },
  "home.hero.cta": { ar: "احجز الآن", en: "Reserve Now" },

  // ─── Home: Features ──────────────────────────────────────────────────────
  "home.features.heading": { ar: "بساطة وروحانية", en: "Simple & Spiritual" },
  "home.features.subheading": {
    ar: "نظام الحجز يساعدك تختار وتحجز المساحة المناسبة لخدمات كنيستك بسهولة.",
    en: "Our reservation system makes it easy to find and book the perfect space for your church activities.",
  },
  "home.features.easy.title": { ar: "حجز سهل", en: "Easy Booking" },
  "home.features.easy.copy": {
    ar: "اختر التاريخ والوقت والقاعة من خلال نظام تقويم بسيط.",
    en: "Select your date, time, and room with our intuitive calendar system.",
  },
  "home.features.rooms.title": { ar: "قاعات متنوعة", en: "Room Options" },
  "home.features.rooms.copy": {
    ar: "اختر من قاعات الصلاة، غرف الاجتماعات، الفصول، والقاعات الكبرى.",
    en: "Choose from prayer halls, meeting rooms, classrooms, and event spaces.",
  },
  "home.features.realtime.title": {
    ar: "توافر فوري",
    en: "Real-Time Availability",
  },
  "home.features.realtime.copy": {
    ar: "شاهد القاعات المتاحة فوراً واحصل على التأكيد في الحال.",
    en: "See available rooms instantly and get confirmation right away.",
  },

  // ─── Home: Featured Rooms ────────────────────────────────────────────────
  "home.rooms.heading": { ar: "أبرز القاعات", en: "Featured Spaces" },
  "home.rooms.subheading": {
    ar: "نظرة سريعة على القاعات والغرف التي يستخدمها مجتمعنا يومياً.",
    en: "A glimpse of the halls and rooms our community uses every day.",
  },
  "home.rooms.popeKirollos.desc": {
    ar: "قاعة كبرى ممتازة للمناسبات الكبيرة",
    en: "Large gathering hall — perfect for major events",
  },
  "home.rooms.omElNoor.desc": {
    ar: "قاعة واسعة ومضيئة لاجتماعات الخدمة",
    en: "Bright, spacious hall for community meetings",
  },
  "home.rooms.batool.desc": {
    ar: "قاعة هادئة مناسبة للاجتماعات الصغيرة",
    en: "Intimate hall ideal for smaller gatherings",
  },

  // ─── Home: CTA ───────────────────────────────────────────────────────────
  "home.cta.heading": { ar: "جاهز للحجز؟", en: "Ready to Reserve?" },
  "home.cta.sub": {
    ar: "شاركنا في صنع لقاءات هادفة وروحية.",
    en: "Join our community in creating meaningful gatherings.",
  },
  "home.cta.button": { ar: "ابدأ حجزك الآن", en: "Start Your Reservation" },

  // ─── Footer ──────────────────────────────────────────────────────────────
  "footer.quote": {
    ar: "«ليس بيت الله بين الجدران، بل حيث يجتمع شعبه بمحبة».",
    en: "“God’s home is not confined to walls; it lives wherever His people gather in love.”",
  },
  "footer.contact": { ar: "للتواصل", en: "Contact Info" },
  "footer.contactHelp": { ar: "لأي مشكلة:", en: "For any problems:" },
  "footer.rights": {
    ar: "© 2025 كنيسة مارجرجس بالظاهر. جميع الحقوق محفوظة.",
    en: "© 2025 Saint George Church – El Daher. All rights reserved.",
  },

  // ─── Login ───────────────────────────────────────────────────────────────
  "login.welcome": { ar: "مرحباً بعودتك", en: "Welcome back" },
  "login.subtitle": {
    ar: "سجل الدخول للوصول إلى حسابك",
    en: "Sign in to access your church account",
  },
  "login.email": { ar: "البريد الإلكتروني", en: "Email address" },
  "login.emailPlaceholder": { ar: "you@example.com", en: "you@example.com" },
  "login.password": { ar: "كلمة المرور", en: "Password" },
  "login.passwordPlaceholder": {
    ar: "أدخل كلمة المرور",
    en: "Enter your password",
  },
  "login.forgot": { ar: "نسيت كلمة المرور؟", en: "Forgot password?" },
  "login.signIn": { ar: "تسجيل الدخول", en: "Sign In" },
  "login.signingIn": { ar: "جاري الدخول...", en: "Signing in…" },
  "login.or": { ar: "أو", en: "or" },
  "login.createAccount": { ar: "إنشاء حساب جديد", en: "Create a new account" },
  "login.approvalNote": {
    ar: "الحسابات الجديدة تتطلب موافقة المسؤول قبل تفعيلها.",
    en: "New accounts require admin approval before access is granted.",
  },
  "login.fillAll": { ar: "يرجى ملء جميع الحقول", en: "Please fill in all fields" },
  "login.welcomeToast": { ar: "أهلاً بعودتك!", en: "Welcome back!" },
  "login.pendingMsg": {
    ar: "حسابك في انتظار الموافقة.",
    en: "Your account is pending approval.",
  },
  "login.failed": { ar: "فشل تسجيل الدخول. حاول مرة أخرى.", en: "Failed to login. Please try again." },
  "login.tagline": {
    ar: "احجز المساحات لاجتماعاتك الهادفة",
    en: "Reserve spaces for meaningful gatherings",
  },
  "login.forgotTitle": { ar: "إعادة تعيين كلمة المرور", en: "Reset your password" },
  "login.forgotDesc": {
    ar: "إعادة التعيين الذاتية ستتوفر قريباً. حالياً، يرجى التواصل مع المسؤول لإعادة تعيين كلمة المرور.",
    en: "Self-service password reset is coming soon. In the meantime, please contact a church administrator and they can reset it for you.",
  },
  "login.showPassword": { ar: "عرض كلمة المرور", en: "Show password" },
  "login.hidePassword": { ar: "إخفاء كلمة المرور", en: "Hide password" },

  // ─── Register ────────────────────────────────────────────────────────────
  "register.title": { ar: "انضم إلى مجتمعنا", en: "Join Our Community" },
  "register.subtitle": {
    ar: "أنشئ حساباً للوصول إلى مرافق وخدمات الكنيسة",
    en: "Create an account to access church facilities and services",
  },
  "register.personal": { ar: "البيانات الشخصية", en: "Personal Information" },
  "register.fullName": { ar: "الاسم الكامل", en: "Full Name" },
  "register.fullNamePlaceholder": { ar: "محمد أحمد", en: "John Doe" },
  "register.email": { ar: "البريد الإلكتروني", en: "Email Address" },
  "register.emailPlaceholder": {
    ar: "your.email@example.com",
    en: "your.email@example.com",
  },
  "register.phone": { ar: "رقم الموبايل", en: "Phone Number" },
  "register.phonePlaceholder": { ar: "01XXXXXXXXX", en: "01XXXXXXXXX" },
  "register.service": { ar: "الخدمة", en: "Service" },
  "register.servicePlaceholder": { ar: "اختر الخدمة", en: "Select your service" },
  "register.security": { ar: "أمان الحساب", en: "Account Security" },
  "register.password": { ar: "كلمة المرور", en: "Password" },
  "register.passwordPlaceholder": {
    ar: "٨ أحرف على الأقل",
    en: "At least 8 characters",
  },
  "register.confirmPassword": { ar: "تأكيد كلمة المرور", en: "Confirm Password" },
  "register.confirmPasswordPlaceholder": {
    ar: "أعد إدخال كلمة المرور",
    en: "Re-enter your password",
  },
  "register.create": { ar: "إنشاء الحساب", en: "Create Account" },
  "register.creating": { ar: "جاري إنشاء الحساب...", en: "Creating Account…" },
  "register.haveAccount": { ar: "لديك حساب بالفعل؟", en: "Already have an account?" },
  "register.signIn": { ar: "تسجيل الدخول", en: "Sign In" },
  "register.backHome": { ar: "العودة للرئيسية", en: "Back to Home" },
  "register.fillAll": {
    ar: "يرجى ملء جميع الحقول المطلوبة",
    en: "Please fill in all required fields",
  },
  "register.phoneInvalid": {
    ar: "يجب أن يكون الرقم 11 رقم ويبدأ بـ 01 (مثال: 01211890115)",
    en: "Phone must be 11 digits and start with 01 (e.g. 01211890115)",
  },
  "register.passwordsMismatch": {
    ar: "كلمتا المرور غير متطابقتين",
    en: "Passwords do not match",
  },
  "register.passwordShort": {
    ar: "يجب أن تكون كلمة المرور ٨ أحرف على الأقل",
    en: "Password must be at least 8 characters long",
  },
  "register.success": {
    ar: "تم التسجيل بنجاح! حسابك قيد المراجعة من المسؤول.",
    en: "Registration successful! Your account is pending approval by an administrator.",
  },
  "register.failed": {
    ar: "فشل التسجيل. حاول مرة أخرى.",
    en: "Failed to register. Please try again.",
  },
  "register.required": { ar: "*", en: "*" },

  // ─── Pending Approval ────────────────────────────────────────────────────
  "pending.thanks": {
    ar: "شكراً لتسجيلك في",
    en: "Thank you for registering with",
  },
  "pending.headline": {
    ar: "انتظر الموافقة لتتمكن من الدخول والحجز",
    en: "Please wait for admin approval before you can log in and book.",
  },
  "pending.tryLogin": { ar: "حاول تسجيل الدخول", en: "Try Logging In" },
  "pending.contactAdmin": { ar: "التواصل مع المسؤول", en: "Contact admin" },
  "pending.returnHome": { ar: "العودة للرئيسية", en: "Return to Home" },
  "pending.help": { ar: "تحتاج مساعدة؟ تواصل معنا:", en: "Need help? Contact us at:" },

  // ─── Reservation Page ────────────────────────────────────────────────────
  "res.title": { ar: "احجز قاعة", en: "Reserve a Room" },
  "res.subtitle": {
    ar: "اختر التاريخ والوقت لعرض القاعات المتاحة.",
    en: "Select your preferred date and time to see available rooms.",
  },
  "res.selectDate": { ar: "اختر التاريخ", en: "Select Date" },
  "res.pickDate": { ar: "اختر التاريخ", en: "Pick a date" },
  "res.startTime": { ar: "وقت البداية", en: "Start Time" },
  "res.endTime": { ar: "وقت النهاية", en: "End Time" },
  "res.startPlaceholder": { ar: "وقت البداية", en: "Select start time" },
  "res.endPlaceholder": { ar: "وقت النهاية", en: "Select end time" },
  "res.permanent": { ar: "حجز دائم", en: "Permanent" },
  "res.checkAvailability": { ar: "اعرض القاعات المتاحة", en: "Check Availability" },
  "res.availableRooms": { ar: "القاعات المتاحة", en: "Available Rooms" },
  "res.showingFor": { ar: "النتائج لـ", en: "Showing availability for" },
  "res.from": { ar: "من", en: "from" },
  "res.to": { ar: "إلى", en: "to" },
  "res.empty": {
    ar: "اختر التاريخ والوقت لعرض القاعات المتاحة",
    en: "Select date and time to view available rooms",
  },
  "res.failedAvail": {
    ar: "فشل التحقق من التوافر",
    en: "Failed to check availability",
  },
  "res.errorPickAll": {
    ar: "اختر التاريخ والوقت قبل الحجز.",
    en: "Please select a date, start time, and end time before reserving.",
  },
  "res.errorRoomNotFound": {
    ar: "خطأ: لم يتم العثور على بيانات القاعة.",
    en: "Error: Selected room data not found.",
  },

  // ─── Confirmation Page ───────────────────────────────────────────────────
  "conf.title": { ar: "تأكيد الحجز", en: "Confirm Your Reservation" },
  "conf.subtitle": {
    ar: "راجع تفاصيل الحجز قبل التأكيد.",
    en: "Please review your reservation details before confirming.",
  },
  "conf.summary": { ar: "ملخص الحجز", en: "Reservation Summary" },
  "conf.room": { ar: "القاعة", en: "Room" },
  "conf.date": { ar: "التاريخ", en: "Date" },
  "conf.time": { ar: "الوقت", en: "Time" },
  "conf.features": { ar: "مميزات القاعة:", en: "Room Features:" },
  "conf.confirm": { ar: "تأكيد الحجز", en: "Confirm Reservation" },
  "conf.confirming": { ar: "جاري التأكيد...", en: "Confirming..." },
  "conf.edit": { ar: "تعديل البيانات", en: "Edit Details" },
  "conf.agreement": {
    ar: "بتأكيدك، أنت توافق على استخدام المكان بمسؤولية والالتزام بقواعد الكنيسة.",
    en: "By confirming, you agree to use the space responsibly and follow church guidelines.",
  },
  "conf.successTitle": { ar: "تم تأكيد الحجز!", en: "Reservation Confirmed!" },
  "conf.successSub": {
    ar: "تم حجز القاعة بنجاح. ننتظر لقاءكم!",
    en: "Your room has been successfully reserved. We look forward to seeing you!",
  },
  "conf.saveDetails": {
    ar: "احفظ هذه التفاصيل أو خذ لقطة شاشة كسجل لك.",
    en: "Please save or screenshot these details for your records.",
  },
  "conf.another": { ar: "حجز آخر", en: "Make Another Reservation" },
  "conf.returnHome": { ar: "العودة للرئيسية", en: "Return Home" },
  "conf.failed": {
    ar: "حدث خطأ أثناء إنشاء الحجز",
    en: "An error occurred while creating the reservation",
  },

  // ─── Pending Reservation ─────────────────────────────────────────────────
  "presv.title": { ar: "تم تقديم طلب الحجز", en: "Reservation Request Submitted" },
  "presv.sub": { ar: "في انتظار موافقة المسؤول", en: "Waiting for admin approval" },
  "presv.details": { ar: "تفاصيل الحجز", en: "Reservation Details" },
  "presv.another": { ar: "حجز جديد", en: "Make Another Reservation" },
  "presv.home": { ar: "العودة للرئيسية", en: "Return to Home" },
  "presv.help": { ar: "تحتاج مساعدة؟ تواصل معنا:", en: "Need help? Contact us at:" },

  // ─── Dashboard ───────────────────────────────────────────────────────────
  "dash.preparing": { ar: "جاري تجهيز لوحة التحكم...", en: "Preparing your dashboard…" },
  "dash.brand.short": { ar: "مارجرجس بالظاهر", en: "Saint George – El Daher" },
  "dash.brand.tagline": { ar: "لوحة المسؤول", en: "Admin Console" },
  "dash.workspace": { ar: "مساحة العمل", en: "Workspace" },
  "dash.quickLinks": { ar: "روابط سريعة", en: "Quick Links" },
  "dash.administrator": { ar: "مسؤول", en: "Administrator" },
  "dash.collapse": { ar: "طي", en: "Collapse" },
  "dash.menuLabel": { ar: "قائمة المسؤول", en: "Admin menu" },
  "dash.openMenu": { ar: "افتح القائمة", en: "Open admin menu" },
  "dash.closeMenu": { ar: "أغلق القائمة", en: "Close menu" },

  // Sidebar items
  "dash.tab.overview": { ar: "نظرة عامة", en: "Overview" },
  "dash.tab.reservations": { ar: "حجوزات معلقة", en: "Pending Bookings" },
  "dash.tab.users": { ar: "مستخدمون معلقون", en: "Pending Users" },
  "dash.tab.overview.short": { ar: "نظرة", en: "Overview" },
  "dash.tab.reservations.short": { ar: "حجوزات", en: "Bookings" },
  "dash.tab.users.short": { ar: "مستخدمون", en: "Users" },

  // Quick links
  "dash.link.schedules": { ar: "جداول القاعات", en: "Room Schedules" },
  "dash.link.directory": { ar: "دليل المستخدمين", en: "User Directory" },
  "dash.link.backToSite": { ar: "العودة للموقع", en: "Back to Site" },

  // Greeting
  "dash.greeting.morning": { ar: "صباح الخير،", en: "Good morning," },
  "dash.greeting.afternoon": { ar: "نهارك سعيد،", en: "Good afternoon," },
  "dash.greeting.evening": { ar: "مساء الخير،", en: "Good evening," },
  "dash.greeting.night": { ar: "تصبح على خير،", en: "Good night," },
  "dash.adminFallback": { ar: "المسؤول", en: "Admin" },

  // Top bar
  "dash.pendingChip": { ar: "{n} معلق", en: "{n} pending" },
  "dash.refresh": { ar: "تحديث", en: "Refresh" },

  // Welcome banner
  "dash.banner.kicker": { ar: "نظرة عامة للمسؤول", en: "ADMIN OVERVIEW" },
  "dash.banner.headlineSome": {
    ar: "لديك {n} {item} في انتظار المراجعة",
    en: "You have {n} {item} awaiting review",
  },
  "dash.banner.itemSingular": { ar: "عنصر", en: "item" },
  "dash.banner.itemPlural": { ar: "عناصر", en: "items" },
  "dash.banner.headlineNone": {
    ar: "كل شيء تحت السيطرة — عمل ممتاز!",
    en: "Everything's caught up — well done!",
  },
  "dash.banner.subSome": {
    ar: "{r} حجز و {u} حساب يحتاجون متابعة.",
    en: "{r} reservations and {u} user accounts need your attention.",
  },
  "dash.banner.subNone": {
    ar: "لا توجد طلبات معلقة الآن. سنعلمك حين يصل أي طلب جديد.",
    en: "No pending requests right now. We'll keep an eye out and notify you when something comes in.",
  },
  "dash.banner.review": { ar: "راجع الآن", en: "Review now" },

  // KPIs
  "dash.kpi.pending": { ar: "معلق", en: "Pending" },
  "dash.kpi.pendingSub": { ar: "{r} حجز · {u} مستخدم", en: "{r} bookings · {u} users" },
  "dash.kpi.users": { ar: "المستخدمون", en: "Users" },
  "dash.kpi.usersSub": { ar: "أعضاء مسجلون", en: "Registered members" },
  "dash.kpi.bookings": { ar: "الحجوزات", en: "Bookings" },
  "dash.kpi.bookingsSub": { ar: "كل الأوقات", en: "All time" },
  "dash.kpi.today": { ar: "اليوم", en: "Today" },
  "dash.kpi.todaySub": { ar: "مقابل {n} أمس", en: "vs {n} yesterday" },

  // Charts
  "dash.weekly.title": { ar: "حجوزات الأسبوع", en: "Weekly Bookings" },
  "dash.weekly.sub": { ar: "الحجوزات الموافق عليها هذا الأسبوع", en: "Approved reservations this week" },
  "dash.weekly.total": { ar: "{n} الإجمالي", en: "{n} total" },
  "dash.rooms.title": { ar: "أعلى القاعات", en: "Top Rooms" },
  "dash.rooms.sub": { ar: "أكثر القاعات حجزاً", en: "Most reserved spaces" },
  "dash.rooms.empty": { ar: "لا توجد بيانات حجز بعد", en: "No booking data yet" },

  // Today's schedule
  "dash.today.title": { ar: "جدول اليوم", en: "Today's Schedule" },
  "dash.today.sub": { ar: "الحجوزات الموافق عليها لليوم", en: "Approved bookings for today" },
  "dash.today.freeTitle": { ar: "يوم خالٍ", en: "Free day" },
  "dash.today.freeSub": { ar: "لا توجد حجوزات موافق عليها لليوم", en: "No approved bookings for today" },
  "dash.today.to": { ar: "إلى", en: "to" },

  // Activity feed
  "dash.activity.title": { ar: "النشاط", en: "Activity" },
  "dash.activity.updated": { ar: "تم التحديث {t}", en: "Updated {t}" },
  "dash.activity.quietTitle": { ar: "كل شيء هادئ", en: "All quiet" },
  "dash.activity.quietSub": { ar: "لا يوجد نشاط حديث", en: "No recent activity" },
  "dash.activity.requested": { ar: "{u} طلب {r}", en: "{u} requested {r}" },
  "dash.activity.registered": { ar: "{u} سجل للوصول", en: "{u} registered for access" },
  "dash.activity.approved": { ar: "تمت الموافقة على حجز {r}", en: "{r} booking approved" },
  "dash.activity.rejected": { ar: "تم رفض حجز {r}", en: "{r} booking rejected" },

  // Time-ago labels
  "dash.timeAgo.now": { ar: "الآن", en: "just now" },
  "dash.timeAgo.m": { ar: "منذ {n} د", en: "{n}m ago" },
  "dash.timeAgo.h": { ar: "منذ {n} س", en: "{n}h ago" },
  "dash.timeAgo.d": { ar: "منذ {n} يوم", en: "{n}d ago" },

  // Pending reservations panel
  "dash.pendres.title": { ar: "الحجوزات المعلقة", en: "Pending Reservations" },
  "dash.pendres.sub": { ar: "في انتظار موافقتك", en: "Waiting for your approval" },
  "dash.pendres.search": { ar: "ابحث بالقاعة أو المستخدم...", en: "Search room or user..." },
  "dash.pendres.emptyTitle": { ar: "كل شيء مرتب", en: "All caught up" },
  "dash.pendres.emptySub": { ar: "لا توجد حجوزات معلقة للمراجعة.", en: "No pending reservations to review." },
  "dash.pendres.approve": { ar: "موافقة", en: "Approve" },
  "dash.pendres.reject": { ar: "رفض", en: "Reject" },

  // Pending users panel
  "dash.pendusers.title": { ar: "الحسابات المعلقة", en: "Pending Accounts" },
  "dash.pendusers.sub": { ar: "تسجيلات جديدة في انتظار الموافقة", en: "New user registrations awaiting approval" },
  "dash.pendusers.search": { ar: "ابحث بالاسم أو الخدمة...", en: "Search name or service..." },
  "dash.pendusers.emptyTitle": { ar: "كل شيء حديث", en: "Up to date" },
  "dash.pendusers.emptySub": { ar: "لا توجد طلبات حسابات جديدة.", en: "No new account requests pending." },
  "dash.pendusers.approveUser": { ar: "موافقة على المستخدم", en: "Approve user" },
  "dash.pendusers.rejectUser": { ar: "رفض المستخدم", en: "Reject user" },

  // Sort
  "dash.sort.label": { ar: "ترتيب", en: "Sort" },
  "dash.sort.oldest": { ar: "الأقدم أولاً", en: "Oldest first" },
  "dash.sort.newest": { ar: "الأحدث أولاً", en: "Newest first" },
  "dash.sort.reservations": { ar: "ترتيب الحجوزات", en: "Sort reservations" },
  "dash.sort.users": { ar: "ترتيب المستخدمين", en: "Sort users" },

  // Confirm modal
  "dash.confirm.approveTitle": { ar: "تأكيد الموافقة", en: "Confirm Approval" },
  "dash.confirm.rejectTitle": { ar: "تأكيد الرفض", en: "Confirm Rejection" },
  "dash.confirm.warning": { ar: "هذا الإجراء لا يمكن التراجع عنه", en: "This action cannot be undone" },
  "dash.confirm.cancel": { ar: "إلغاء", en: "Cancel" },
  "dash.confirm.yesApprove": { ar: "نعم، الموافقة", en: "Yes, approve" },
  "dash.confirm.yesReject": { ar: "نعم، الرفض", en: "Yes, reject" },

  // Toasts
  "dash.toast.failedLoad": { ar: "فشل تحميل بيانات لوحة التحكم", en: "Failed to load dashboard data" },
  "dash.toast.failedRes": { ar: "فشل تحديث الحجز", en: "Failed to update reservation" },
  "dash.toast.failedUser": { ar: "فشل تحديث المستخدم", en: "Failed to update user" },
  "dash.toast.resApproved": { ar: "تمت الموافقة على الحجز بنجاح", en: "Reservation approved successfully" },
  "dash.toast.resRejected": { ar: "تم رفض الحجز بنجاح", en: "Reservation rejected successfully" },
  "dash.toast.userApproved": { ar: "تمت الموافقة على المستخدم بنجاح", en: "User approved successfully" },
  "dash.toast.userRejected": { ar: "تم رفض المستخدم بنجاح", en: "User rejected successfully" },

  // ─── Accepted Reservations (Room Schedules) ──────────────────────────────
  "rooms.back": { ar: "العودة للوحة التحكم", en: "Back to Dashboard" },
  "rooms.title": { ar: "جداول القاعات", en: "Room Schedules" },
  "rooms.sub": { ar: "كل الحجوزات الموافق عليها حسب القاعة", en: "All approved reservations by room" },
  "rooms.chip.rooms": { ar: "{n} قاعة", en: "{n} Rooms" },
  "rooms.chip.approved": { ar: "{n} موافق عليه", en: "{n} Approved" },
  "rooms.search": { ar: "ابحث في القاعات أو الأسماء أو الخدمات...", en: "Search rooms, names, or services..." },
  "rooms.emptyTitle": { ar: "لا توجد حجوزات موافق عليها", en: "No accepted reservations found" },
  "rooms.emptySub": { ar: "ستظهر الحجوزات الموافق عليها هنا.", en: "Approved bookings will appear here once processed." },
  "rooms.unknown": { ar: "قاعة غير معروفة", en: "Unknown Room" },
  "rooms.loading": { ar: "جاري تحميل الحجوزات...", en: "Loading Reservations..." },
  "rooms.failed": { ar: "فشل تحميل الحجوزات الموافق عليها", en: "Failed to load accepted reservations" },

  // ─── Users Page (Directory) ──────────────────────────────────────────────
  "udir.title": { ar: "دليل المستخدمين", en: "User Directory" },
  "udir.sub": { ar: "إدارة {n} عضو في المجتمع", en: "Managing {n} community members" },
  "udir.chip.members": { ar: "{n} عضو", en: "{n} Members" },
  "udir.refresh": { ar: "تحديث", en: "Refresh" },
  "udir.search": { ar: "ابحث بالاسم أو البريد أو الخدمة...", en: "Search by name, email, or service grade…" },
  "udir.emptyResults": { ar: "لا نتائج لـ \"{q}\"", en: "No results for \"{q}\"" },
  "udir.emptyAll": { ar: "لا يوجد أعضاء", en: "No members found" },
  "udir.clear": { ar: "مسح البحث", en: "Clear Search" },
  "udir.col.name": { ar: "اسم العضو", en: "Member Name" },
  "udir.col.service": { ar: "فرع الخدمة", en: "Service Branch" },
  "udir.col.role": { ar: "الدور", en: "Role" },
  "udir.col.phone": { ar: "الهاتف", en: "Phone" },
  "udir.col.registered": { ar: "تاريخ التسجيل", en: "Registered" },
  "udir.details": { ar: "تفاصيل", en: "Details" },
  "udir.role.admin": { ar: "مسؤول", en: "Admin" },
  "udir.role.servant": { ar: "خادم", en: "Servant" },
  "udir.modal.serviceLevel": { ar: "مستوى الخدمة", en: "Service Level" },
  "udir.modal.systemRole": { ar: "الدور في النظام", en: "System Role" },
  "udir.modal.phone": { ar: "رقم الهاتف", en: "Phone Number" },
  "udir.modal.joined": { ar: "تاريخ الانضمام", en: "Join Date" },
  "udir.modal.status": { ar: "حالة الحساب", en: "Account Status" },
  "udir.modal.memberId": { ar: "رقم العضو", en: "Member ID" },
  "udir.modal.close": { ar: "إغلاق الملف", en: "Close Profile" },
  "udir.noPhone": { ar: "لا يوجد هاتف", en: "No phone listed" },
  "udir.loading": { ar: "جاري تحميل الدليل...", en: "Loading directory…" },
  "udir.failed": { ar: "فشل تحميل المستخدمين", en: "Failed to load users" },
  "udir.status.approved": { ar: "موافق عليه", en: "approved" },
} as const;

export type TranslationKey = keyof typeof translations;
