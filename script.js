/* ==========================================================================
   بيانات الترجمة ومحاكاة المحتوى (Localization & Mock Data)
   ========================================================================== */
const translations = {
    ar: {
        // الشريط الجانبي والقوائم
        tab_dashboard: "الرئيسية",
        tab_quran: "المصحف التفاعلي",
        tab_planner: "خطط الحفظ",
        tab_quizzes: "الاختبارات",
        tab_tajweed: "أكاديمية التجويد",
        tab_halaqat: "الحلقات المباشرة",
        tab_rewards: "التحفيز والجوائز",
        user_name: "طالب العلم",
        user_level: "المستوى الثاني (قارئ مبادر)",
        
        // الشريط العلوي والتحكم
        header_dashboard: "لوحة التحكم والتقدم",
        header_quran: "المصحف التفاعلي الصوتي",
        header_planner: "خطط الحفظ والمتابعة الذكية",
        header_quizzes: "الاختبارات والتسميع الذاتي",
        header_tajweed: "أكاديمية التجويد ومخارج الحروف",
        header_halaqat: "الحلقات والتعليم المباشر",
        header_rewards: "التحفيز والجوائز الفخرية",
        
        // لوحة التحكم الرئيسية
        sub_dash_stats: "لوحة الإنجاز السريع",
        lbl_streak: "الالتزام اليومي",
        lbl_memorized: "السور المحفوظة",
        lbl_current_target: "الهدف الحالي",
        val_target: "سورة الكهف",
        lbl_total_xp: "إجمالي النقاط",
        sub_dash_daily: "الورد اليومي التفاعلي",
        lbl_today: "اليوم",
        daily_portion_surah: "سورة الملك - الآيات (1 - 10)",
        daily_portion_desc: "يرجى قراءة الآيات وتكرار الاستماع وتأكيد الحفظ اليومي.",
        btn_mark_done: "تم إنجاز الورد اليومي (+50 XP)",
        sub_dash_news: "أخبار وفعاليات المنصة",
        news_event_1: "بدء التسجيل في مسابقة الماهر بالقرآن السنوية كبري الجوائز.",
        news_event_2: "لقاء تفاعلي مفتوح اليوم مع فضيلة الشيخ عبد الرحمن الغامدي بعد صلاة العشاء.",
        news_event_3: "إطلاق قسم أطلس مخارج الحروف التفاعلي الجديد كلياً.",
        
        // المصحف التفاعلي
        lbl_select_surah: "اختر السورة:",
        lbl_select_reciter: "اختر القارئ:",
        lbl_player_idle: "المشغل جاهز",
        lbl_player_playing: "جاري تشغيل تلاوة الآيات...",
        lbl_player_paused: "تم إيقاف التشغيل مؤقتاً",
        title_tafseer: "التفسير والمفردات",
        tafseer_instruction: "اضغط على أي آية في المصحف ليظهر لك تفسيرها الميسر ومعاني كلماتها فوراً هنا.",
        quran_loading: "جاري تحميل آيات الذكر الحكيم...",
        quran_load_error: "حدث خطأ أثناء تحميل السورة. تأكد من اتصالك بالإنترنت.",
        
        // خطة الحفظ
        title_plan_calc: "حاسبة خطة الحفظ الذكية",
        desc_plan_calc: "قم بتحديد هدفك ومعدل طاقتك اليومية، وسيقوم النظام ببناء خطة محكمة تناسبك.",
        lbl_target_surah_num: "حدد السورة المستهدفة:",
        lbl_daily_pages: "معدل الحفظ اليومي (بالصفحات):",
        btn_generate_plan: "إنشاء الخطة التفاعلية",
        title_results: "نتائج التخطيط:",
        lbl_duration: "المدة المقدرة لإتمام الحفظ:",
        lbl_days: "يوم",
        lbl_review_rate: "المراجعة اليومية المقترحة:",
        lbl_pages: "صفحة / صفحات",
        title_daily_schedule: "المفكرة اليومية للحفظ والمراجعة",
        tbl_day: "اليوم",
        tbl_memorize: "مهمة الحفظ",
        tbl_review: "مهمة المراجعة",
        tbl_status: "الحالة",
        tbl_status_done: "مكتمل",
        tbl_status_pending: "قيد الحفظ",
        title_progress_history: "سجل التقدم التاريخي",
        desc_progress_history: "رصد بياني تقريبي لعدد الصفحات التي قمت بحفظها ومراجعتها بمرور الوقت.",
        
        // الاختبارات
        title_quiz_levels: "الاختبارات والتسميع الذاتي",
        desc_quiz_levels: "اختبر مدى تمكنك من الآيات والسور مع أسئلة اختيار من متعدد فورية التقييم.",
        btn_start_quiz: "ابدأ اختبار جزء عم",
        quiz_finished: "تم إنهاء الاختبار بنجاح!",
        lbl_your_score: "درجتك:",
        btn_retry: "إعادة الاختبار",
        title_writing_test: "التسميع والكتابة التفاعلية",
        desc_writing_test: "اكتب الآية التالية للآية المعروضة، وسيقوم النظام فوراً بفحص كتابتك وتحديد أي نقص.",
        lbl_given_verse: "الآية السابقة:",
        lbl_type_next: "اكتب الآية التالية هنا بالرسم الإملائي:",
        btn_check_accuracy: "تحقق من دقة الحفظ",
        lbl_checking_result: "نتيجة الفحص:",
        title_challenges: "تحديات الحفظ النشطة",
        challenge_1: "تحدي سورة الرحمن (السرعة والدقة)",
        challenge_2: "سباق حفظ جزء تبارك الأسبوعي",
        challenge_desc_1: "50 مشارك | متبقي يومان",
        challenge_desc_2: "120 مشارك | متبقي 5 أيام",
        btn_join_challenge: "انضم للتحدي",
        
        // أكاديمية التجويد
        title_exits_atlas: "أطلس مخارج الحروف التفاعلي",
        desc_exits_atlas: "اضغط على المخرج الصوتي من اللوحة التوضيحية لتتعرف على حروفه وطريقة نطقها بشكل صحيح عملياً.",
        atlas_select_prompt: "اضغط على أحد المخارج الملونة لمعرفة التفاصيل",
        btn_hear_pronounce: "اسمع النطق النموذجي",
        title_tajweed_rules: "الدليل المصور لأحكام التجويد",
        rule_nun: "أحكام النون الساكنة والتنوين",
        rule_nun_desc: "الإظهار، الإدغام، الإقلاب، والإخفاء.",
        rule_mim: "أحكام الميم الساكنة",
        rule_mim_desc: "الإخفاء الشفوي، الإدغام الشفوي، والإظهار الشفوي.",
        rule_mudood: "أحكام المدود المتنوعة",
        rule_mudood_desc: "المد الطبيعي، المد المتصل، المد المنفصل، والعارض للسكون.",
        rule_qalqalah: "أحكام القلقلة ومراتبها",
        rule_qalqalah_desc: "اضطراب الصوت عند نطق الحرف الساكن (قطب جد).",
        title_practical_lessons: "دروس التجويد الصوتية والعملية",
        lesson_1: "الدرس الأول: مقدمة في علم التجويد والاستعاذة والبسملة",
        lesson_2: "الدرس الثاني: التطبيق العملي لمخارج الحروف الأساسية",
        lesson_3: "الدرس الثالث: تدريبات عملية على أحكام الغنة والقلقلة",
        btn_play_lesson: "استمع للدرس",
        
        // الحلقات المباشرة
        title_live_halaqat: "حلقات التسميع المباشرة الجارية",
        desc_live_halaqat: "انضم فوراً إلى أي من الحلقات الجماعية الجارية للتسميع التفاعلي مع معلم معتمد ومجموعة من زملائك.",
        btn_join_now: "انضم الآن",
        room_title_1: "حلقة تصحيح التلاوة (جزء عم)",
        room_title_2: "حلقة المراجعة السريعة (البقرة وآل عمران)",
        room_meta_1: "المعلم: الشيخ أحمد | 8 طلاب متصلين حالياً",
        room_meta_2: "المعلم: الشيخ عبد الرحمن | 5 طلاب متصلين حالياً",
        title_one_to_one: "حجز جلسة تسميع فردية (1:1)",
        desc_one_to_one: "اختر معلمك المفضل واحجز موعداً خاصاً لتصحيح تلاوتك بدقة وسرية تامة.",
        lbl_select_teacher: "اختر الشيخ/المعلم:",
        lbl_select_date: "اختر التاريخ:",
        lbl_select_time: "اختر الفترة الزمنية المتاحة:",
        btn_confirm_booking: "تأكيد حجز الجلسة",
        title_teacher_portal: "بوابة المعلمين وإدارة الطلاب",
        desc_teacher_portal: "خاص بالمعلمين المسجلين لتقييم أداء الطلاب ومتابعة إنجازاتهم في حلقات التسميع.",
        title_apply_teacher: "تقديم طلب انضمام كمعلم",
        desc_apply_teacher: "هل أنت متقن للقرآن الكريم وحاصل على إجازة؟ تقدم للانضمام إلينا كمعلم متطوع أو بمقابل مادي.",
        btn_apply_now: "تقديم الطلب الآن",
        title_students_list: "إدارة تقييمات الطلاب",
        desc_students_list: "تتبع حضور طلاب حلقتك وتدوين درجات الحفظ والملاحظات الخاصة بالتجويد لهم.",
        btn_manage_now: "لوحة الإشراف",
        btn_leave_room: "مغادرة الحلقة",
        
        // التحفيز والجوائز
        title_leaderboard: "لوحة الصدارة لهذا الأسبوع",
        desc_leaderboard: "تحدَّ زملائك في الحفظ والمواظبة للحصول على الصدارة الأسبوعية واللقب الشرفي.",
        title_badges_gallery: "معرض الأوسمة الرقمية",
        desc_badges_gallery: "إنجازاتك تترجم إلى أوسمة شرفية متميزة. احرص على فتحها جميعاً!",
        badge_name_1: "المبتدئ المثابر",
        badge_name_2: "حارس جزء عم",
        badge_name_3: "صاحب الحنجرة الذهبية",
        badge_name_4: "الملتزم الشغوف",
        title_ai_reports: "تقارير الأداء الذكية وإصدار الشهادات",
        desc_ai_reports: "يقوم محرك الذكاء الاصطناعي بتحليل سرعة حفظك ليقدم لك نصائح مخصصة، مع إمكانية إصدار وثيقة إنجاز معتمدة.",
        title_ai_rec: "توصية الذكاء الاصطناعي الحالية:",
        ai_rec_text: "رائع! التزامك اليومي ممتاز. نلاحظ أنك تواجه صعوبة طفيفة في أحكام المدود في سورة الملك. ننصحك بزيارة قسم أكاديمية التجويد والتركيز على درس 'المدود' لتحسين جودة القراءة.",
        title_cert_gen: "مستند إتمام الحفظ الرقمي",
        desc_cert_gen: "بإمكانك الآن توليد شهادة فخرية معتمدة من المنصة بمجرد إتمام حفظ جزء من القرآن الكريم.",
        btn_generate_cert: "توليد وعرض الشهادة الفخرية",
        title_cert_viewer: "معاينة الشهادة الرقمية",
        cert_title: "شَهَادَةُ إِتْمَامِ حِفْظٍ",
        cert_intro: "يَسُرُّ إِدَارَةَ مَنَصَّةِ تَاجِ الْوَقَارِ التَّعْلِيمِيَّةِ أَنْ تَشْهَدَ بِأَنَّ الطَّالِبَ/الْطَّالِبَةَ",
        cert_accomplishment: "قَدْ أَتَمَّ بِفَضْلِ اللَّهِ وَتَوْفِيقِهِ حِفْظَ وَإِتْقَانَ \"جُزْءِ عَمَّ\" مِنَ الْقُرْآنِ الْكَرِيمِ",
        cert_praise: "تَقْديراً لِجُهْدِهِ الْمُبَارَكِ وَتَفَانِيهِ فِي حِفْظِ كِتَابِ اللَّهِ تَعَالَى، دَاعِينَ اللَّهَ لَهُ بِالتَّوْفِيقِ وَالسَّدَادِ.",
        cert_signature_title: "إدارة المقارئ والتعليم",
        cert_date_lbl: "تاريخ الإصدار:",
        btn_print_cert: "طباعة الشهادة"
    },
    en: {
        // Sidebar & Menu
        tab_dashboard: "Dashboard",
        tab_quran: "Interactive Quran",
        tab_planner: "Smart Planner",
        tab_quizzes: "Quizzes",
        tab_tajweed: "Tajweed Academy",
        tab_halaqat: "Live Circles",
        tab_rewards: "Rewards & Badges",
        user_name: "Student of Quran",
        user_level: "Level 2 (Initiator Reciter)",
        
        // Topbar
        header_dashboard: "Dashboard & Analytics",
        header_quran: "Interactive Audio Quran",
        header_planner: "Smart Memorization Plans",
        header_quizzes: "Evaluation & Recitation Quizzes",
        header_tajweed: "Tajweed & Pronunciation Academy",
        header_halaqat: "Live Circles & Virtual Halaqat",
        header_rewards: "Motivation & Honor Certificates",
        
        // Dashboard
        sub_dash_stats: "Quick Achievement Board",
        lbl_streak: "Daily Streak",
        lbl_memorized: "Memorized Surahs",
        lbl_current_target: "Current Target",
        val_target: "Surah Al-Kahf",
        lbl_total_xp: "Total Points",
        sub_dash_daily: "Interactive Daily Portion",
        lbl_today: "Today",
        daily_portion_surah: "Surah Al-Mulk - Verses (1 - 10)",
        daily_portion_desc: "Please read the verses, repeat listening, and confirm your daily memorization.",
        btn_mark_done: "Mark Daily Portion as Done (+50 XP)",
        sub_dash_news: "Platform News & Announcements",
        news_event_1: "Registration has started for the Annual Quran Competition with grand prizes.",
        news_event_2: "An interactive open session today with Sheikh Abdul Rahman Al-Ghamdi after Isha prayer.",
        news_event_3: "We have launched the all-new interactive Letter Exits Atlas section.",
        
        // Quran Reader
        lbl_select_surah: "Select Surah:",
        lbl_select_reciter: "Select Reciter:",
        lbl_player_idle: "Player Ready",
        lbl_player_playing: "Playing recitation...",
        lbl_player_paused: "Recitation paused",
        title_tafseer: "Tafseer & Meaning",
        tafseer_instruction: "Click on any verse in the Quran to see its simplified Tafseer and translation here instantly.",
        quran_loading: "Loading Quranic verses...",
        quran_load_error: "Failed to load Surah. Please check your internet connection.",
        
        // Planner
        title_plan_calc: "Smart Plan Calculator",
        desc_plan_calc: "Define your goal and daily energy rate, and our smart system will build a custom plan for you.",
        lbl_target_surah_num: "Select Target Surah:",
        lbl_daily_pages: "Daily Memorization (Pages):",
        btn_generate_plan: "Generate Interactive Plan",
        title_results: "Planning Results:",
        lbl_duration: "Estimated Duration:",
        lbl_days: "Days",
        lbl_review_rate: "Suggested Daily Review:",
        lbl_pages: "Page / Pages",
        title_daily_schedule: "Daily Memorization & Review Diary",
        tbl_day: "Day",
        tbl_memorize: "Memorize Task",
        tbl_review: "Review Task",
        tbl_status: "Status",
        tbl_status_done: "Completed",
        tbl_status_pending: "In Progress",
        title_progress_history: "Historical Progress Log",
        desc_progress_history: "Approximate graphical tracking of the pages you have memorized and reviewed over time.",
        
        // Quizzes
        title_quiz_levels: "Interactive Evaluation Quizzes",
        desc_quiz_levels: "Test your mastery of verses and Surahs with instant multiple-choice questions.",
        btn_start_quiz: "Start Juz Amma Quiz",
        quiz_finished: "Quiz finished successfully!",
        lbl_your_score: "Your Score:",
        btn_retry: "Restart Quiz",
        title_writing_test: "Interactive Writing Recitation",
        desc_writing_test: "Type the next verse for the displayed verse, and the system will instantly check your accuracy.",
        lbl_given_verse: "Previous Verse:",
        lbl_type_next: "Type the next verse here:",
        btn_check_accuracy: "Check Accuracy",
        lbl_checking_result: "Verification Result:",
        title_challenges: "Active Memorization Challenges",
        challenge_1: "Surah Ar-Rahman Challenge (Speed & Precision)",
        challenge_2: "Weekly Juz Tabarak Competition",
        challenge_desc_1: "50 participants | 2 days left",
        challenge_desc_2: "120 participants | 5 days left",
        btn_join_challenge: "Join Challenge",
        
        // Tajweed
        title_exits_atlas: "Interactive Letter Exits Atlas",
        desc_exits_atlas: "Click on any vocal exit in the diagram to learn its letters and correct pronunciation in practice.",
        atlas_select_prompt: "Click on one of the colored vocal exits to view details",
        btn_hear_pronounce: "Hear Standard Pronunciation",
        title_tajweed_rules: "Visual Guide to Tajweed Rules",
        rule_nun: "Rules of Nun Sakinah & Tanween",
        rule_nun_desc: "Izhar, Idgham, Iqlab, and Ikhfa' rules.",
        rule_mim: "Rules of Mim Sakinah",
        rule_mim_desc: "Ikhfa' Shafawi, Idgham Shafawi, and Izhar Shafawi.",
        rule_mudood: "Rules of Various Mudood (Lengthening)",
        rule_mudood_desc: "Natural, connected, separated, and accidental lengthening.",
        rule_qalqalah: "Rules of Qalqalah (Echoing)",
        rule_qalqalah_desc: "Vibration of the sound when pronouncing silent letters.",
        title_practical_lessons: "Practical Audio Tajweed Lessons",
        lesson_1: "Lesson 1: Introduction to Tajweed & Basmalah rules",
        lesson_2: "Lesson 2: Practical exits of basic Arabic letters",
        lesson_3: "Lesson 3: Practical exercises on Ghunnah and Qalqalah",
        btn_play_lesson: "Listen to Lesson",
        
        // Live Halaqat
        title_live_halaqat: "Active Live Memorization Circles",
        desc_live_halaqat: "Instantly join group circles for interactive recitation with a certified teacher and peers.",
        btn_join_now: "Join Now",
        room_title_1: "Recitation Correction Circle (Juz Amma)",
        room_title_2: "Quick Review Circle (Al-Baqarah & Al-Imran)",
        room_meta_1: "Teacher: Sheikh Ahmed | 8 active students",
        room_meta_2: "Teacher: Sheikh Abdul Rahman | 5 active students",
        title_one_to_one: "Book 1-on-1 Recitation Session",
        desc_one_to_one: "Select your preferred teacher and book a private session to correct your recitation confidentially.",
        lbl_select_teacher: "Select Teacher:",
        lbl_select_date: "Select Date:",
        lbl_select_time: "Select Time Slot:",
        btn_confirm_booking: "Confirm Booking Slot",
        title_teacher_portal: "Teachers Portal & Student Management",
        desc_teacher_portal: "Dedicated portal for registered teachers to grade students and track their progress.",
        title_apply_teacher: "Apply to Join as a Quran Teacher",
        desc_apply_teacher: "Are you a Quran expert with a certification? Apply to join us as an online teacher.",
        btn_apply_now: "Apply Now",
        title_students_list: "Manage Student Evaluations",
        desc_students_list: "Track your circle student attendance and log their memorization grades and notes.",
        btn_manage_now: "Supervision Board",
        btn_leave_room: "Leave Circle Room",
        
        // Rewards
        title_leaderboard: "Weekly Competition Leaderboard",
        desc_leaderboard: "Challenge your peers in memorization and consistency to win the weekly honor title.",
        title_badges_gallery: "Digital Badge Gallery",
        desc_badges_gallery: "Your accomplishments are translated into gorgeous badges. Unlock them all!",
        badge_name_1: "Persistent Beginner",
        badge_name_2: "Guardian of Juz Amma",
        badge_name_3: "Golden Voice Champion",
        badge_name_4: "Passionate Achiever",
        title_ai_reports: "AI Performance Analytics & Certificates",
        desc_ai_reports: "Our AI engine analyzes your learning speed to offer personalized tips, and generates official completion certificates.",
        title_ai_rec: "Current AI Smart Recommendation:",
        ai_rec_text: "Great job! Your daily commitment is outstanding. We noticed a slight difficulty in the Mudood rules of Surah Al-Mulk. We advise you to visit the Tajweed section to master these rules.",
        title_cert_gen: "Digital Memorization Certificate",
        desc_cert_gen: "You can now generate a certified honorary certificate once you complete memorizing a Quran portion.",
        btn_generate_cert: "Generate & View Honorary Certificate",
        title_cert_viewer: "Preview Digital Certificate",
        cert_title: "CERTIFICATE OF COMPLETION",
        cert_intro: "The Administration of Taj Al-Waqar Academy hereby certifies that the student",
        cert_accomplishment: "has successfully memorized and mastered the \"JUZ AMMA\" of the Holy Quran",
        cert_praise: "in recognition of their blessed efforts and devotion to mastering the book of Allah. We wish them success.",
        cert_signature_title: "Recitation & Education Board",
        cert_date_lbl: "Issue Date:",
        btn_print_cert: "Print Certificate"
    }
};

// مخارج الحروف بالـ SVG والتفاصيل
const exitsData = {
    jawf: {
        ar: {
            name: "الجوف (The Oral Cavity)",
            desc: "هو خلاء الفم والحلق، ويخرج منه حروف المد الثلاثة. مخرج مقدر لا يقع في نقطة محددة.",
            letters: ["أ (المدية)", "و (المدية)", "ي (المدية)"]
        },
        en: {
            name: "Al-Jawf (The Oral Cavity)",
            desc: "The empty space in the mouth and throat. It is the exit for the three lengthening (Madd) letters.",
            letters: ["A (Madd)", "W (Madd)", "Y (Madd)"]
        }
    },
    halq: {
        ar: {
            name: "الحلق (The Throat)",
            desc: "مخرج محقق ينقسم إلى أقصى الحلق، وسط الحلق، وأدنى الحلق.",
            letters: ["ء", "هـ", "ع", "ح", "غ", "خ"]
        },
        en: {
            name: "Al-Halq (The Throat)",
            desc: "Divided into three areas: Deepest throat, Mid-throat, and Closest throat.",
            letters: ["Hamzah", "Ha", "Ayn", "Haa", "Ghayn", "Khaa"]
        }
    },
    lisan: {
        ar: {
            name: "اللسان (The Tongue)",
            desc: "أوسع المخارج ويخرج منه 18 حرفاً من عشرة مواضع مختلفة تفصيلية.",
            letters: ["ق", "ك", "ج", "ش", "ي", "ض", "ل", "ن", "ر", "ط", "د", "ت", "ص", "ز", "س", "ظ", "ذ", "ث"]
        },
        en: {
            name: "Al-Lisan (The Tongue)",
            desc: "The largest exit area, producing 18 letters from ten distinct positions on the tongue.",
            letters: ["Qaf", "Kaf", "Jeem", "Sheen", "Ya", "Dad", "Lam", "Noon", "Ra", "Ta", "Dal", "Taa", "Sad", "Zay", "Seen", "Zha", "Thal", "Thaa"]
        }
    },
    shafatan: {
        ar: {
            name: "الشفتان (The Lips)",
            desc: "مخرج لأربعة حروف محددة، تخرج إما بانطباق الشفتين أو بملامسة الأسنان للشرفة.",
            letters: ["ف", "م", "ب", "و (غير المدية)"]
        },
        en: {
            name: "Al-Shafataan (The Lips)",
            desc: "The exit for four specific letters, produced either by closing the lips or touching teeth to lip.",
            letters: ["Fa", "Meem", "Ba", "Waw (non-Madd)"]
        }
    },
    khayshoom: {
        ar: {
            name: "الخيشوم (The Nasal Cavity)",
            desc: "هو التجويف الأنفي من الداخل، وهو مخرج صفة الغنة المصاحبة للنون والميم المشددتين.",
            letters: ["الغنة (صفة للنون والميم)"]
        },
        en: {
            name: "Al-Khayshoom (Nasal Cavity)",
            desc: "The inner nasal passage, which is the source of the Ghunnah (nasal sound) accompanying Noon and Meem.",
            letters: ["Ghunnah (Nasalization)"]
        }
    }
};

// أسئلة الاختبار
const quizQuestions = {
    ar: [
        {
            q: "أكمل الآية التالية: 'عَمَّ يَتَسَاءَلُونَ (1) عَنِ ...'",
            opts: ["النَّبَإِ الْعَظِيمِ", "النَّشَاطِ الْكَبِيرِ", "الْيَوْمِ الْمَوْعُودِ"],
            correct: 0
        },
        {
            q: "ما هي أول سورة في جزء عم؟",
            opts: ["سورة النبأ", "سورة النازعات", "سورة التكوير"],
            correct: 0
        },
        {
            q: "في سورة النصر: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ ...'",
            opts: ["أَفْوَاجًا", "زُمَرًا", "أَشْتَاتًا"],
            correct: 0
        }
    ],
    en: [
        {
            q: "Complete the verse: 'About what are they asking one another? (1) About the...'",
            opts: ["Great News", "Great Event", "Promised Day"],
            correct: 0
        },
        {
            q: "What is the first Surah of Juz Amma?",
            opts: ["Surah An-Naba", "Surah An-Naziat", "Surah At-Takwir"],
            correct: 0
        },
        {
            q: "In Surah An-Nasr: 'And you see the people entering into the religion of Allah in...'",
            opts: ["Crowds / Multitudes", "Groups", "Individuals"],
            correct: 0
        }
    ]
};


/* ==========================================================================
   إدارة حالة التطبيق (App State Management)
   ========================================================================== */
let currentLang = localStorage.getItem("lang") || "ar";
let currentTheme = localStorage.getItem("theme") || "dark";
let currentFontSize = parseInt(localStorage.getItem("fontSize")) || 24;
let activeTab = "dashboard";

// بيانات محاكاة تفاعلية
let userXP = parseInt(localStorage.getItem("xp")) || 650;
let userStreak = 12;

// مشغل الصوت
let audioObj = null;
let isAudioPlaying = false;
let currentPlayingVerseIndex = -1;

/* ==========================================================================
   تهيئة التطبيق وتشغيل الأحداث (App Initialization & Event Listeners)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // 1. تطبيق المظهر واللغة الافتراضية المحفوظة
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    
    // 2. تفعيل التنقل بين التبويبات
    setupTabs();
    
    // 3. تشغيل ميزات لوحة التحكم الرئيسية
    renderNews();
    
    // 4. تشغيل وتجهيز قارئ المصحف الشريف
    loadSurahList();
    setupQuranReaderEvents();
    
    // 5. تشغيل حاسبة خطط الحفظ
    setupPlannerEvents();
    
    // 6. تشغيل منصة الاختبارات التفاعلية
    setupQuizEvents();
    
    // 7. تشغيل أطلس مخارج الحروف وأكاديمية التجويد
    setupTajweedEvents();
    
    // 8. تشغيل الحلقات المباشرة والحجوزات
    setupHalaqatEvents();
    
    // 9. تشغيل الجوائز واللوحة الصدارة والشهادة
    setupRewardsEvents();
    
    // 10. تشغيل شريط التنقل المتجاوب للجوال واللغة والمظهر
    setupGlobalControls();
});

/* ==========================================================================
   التحكم العام (اللغة والمظهر والقائمة)
   ========================================================================== */
function setupGlobalControls() {
    const btnTheme = document.getElementById("btnThemeToggle");
    const btnLang = document.getElementById("btnLangToggle");
    const btnMenu = document.getElementById("btnMenuToggle");
    const sidebar = document.getElementById("mainSidebar");
    
    // تبديل المظهر
    btnTheme.addEventListener("click", () => {
        const targetTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
        applyTheme(targetTheme);
    });
    
    // تبديل اللغة
    btnLang.addEventListener("click", () => {
        const targetLang = currentLang === "ar" ? "en" : "ar";
        applyLanguage(targetLang);
    });
    
    // إظهار وإخفاء قائمة الجوال الجانبية
    btnMenu.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });
    
    // إغلاق قائمة الجوال عند النقر خارجها أو على عنصر فيها
    document.addEventListener("click", (e) => {
        if (!sidebar.contains(e.target) && !btnMenu.contains(e.target) && sidebar.classList.contains("active")) {
            sidebar.classList.remove("active");
        }
    });
}

function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem("theme", theme);
    if (theme === "light") {
        document.body.classList.add("light-theme");
        document.body.classList.remove("dark-theme");
    } else {
        document.body.classList.remove("light-theme");
        document.body.classList.add("dark-theme");
    }
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("lang", lang);
    
    // ضبط اللغة والاتجاه بالمتصفح
    document.documentElement.lang = lang;
    if (lang === "ar") {
        document.body.classList.remove("ltr-dir");
        document.body.dir = "rtl";
        document.getElementById("btnLangToggle").querySelector(".lang-text").textContent = "EN";
    } else {
        document.body.classList.add("ltr-dir");
        document.body.dir = "ltr";
        document.getElementById("btnLangToggle").querySelector(".lang-text").textContent = "AR";
    }
    
    // ترجمة عناصر الواجهة بالكامل التي تحتوي على data-key
    document.querySelectorAll("[data-key]").forEach(elem => {
        const key = elem.getAttribute("data-key");
        if (translations[lang] && translations[lang][key]) {
            // التحقق من نوع العنصر للترجمة المناسبة
            if (elem.tagName === "INPUT" || elem.tagName === "TEXTAREA") {
                elem.placeholder = translations[lang][key];
            } else {
                elem.textContent = translations[lang][key];
            }
        }
    });
    
    // تحديث عنوان الصفحة النشط بالشريط العلوي
    updateHeaderTitle();
    
    // إعادة رصد المحتويات التفاعلية المترجمة
    renderNews();
    renderChallenges();
    renderTajweedRules();
    renderTajweedLessons();
    renderLiveHalaqat();
    renderLeaderboard();
    renderBadges();
    
    // تحديث تفاصيل مخارج الحروف الحالية
    const activePath = document.querySelector(".exit-path.active");
    if (activePath) {
        showExitDetails(activePath.getAttribute("data-exit"));
    }
}

function updateHeaderTitle() {
    const titleElem = document.getElementById("txtHeaderTitle");
    const key = "header_" + activeTab;
    if (translations[currentLang] && translations[currentLang][key]) {
        titleElem.textContent = translations[currentLang][key];
    }
}

/* ==========================================================================
   إدارة تبويبات الصفحة (Tab Navigation)
   ========================================================================== */
function setupTabs() {
    const navItems = document.querySelectorAll(".nav-item");
    const pages = document.querySelectorAll(".tab-page");
    const sidebar = document.getElementById("mainSidebar");
    
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const tab = item.getAttribute("data-tab");
            activeTab = tab;
            
            // تحديث الشريط الجانبي
            navItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            // إظهار الصفحة المطلوبة
            pages.forEach(p => p.classList.remove("active"));
            const targetPage = document.getElementById("page" + tab.charAt(0).toUpperCase() + tab.slice(1));
            if (targetPage) targetPage.classList.add("active");
            
            // إغلاق قائمة الجوال تلقائياً
            sidebar.classList.remove("active");
            
            // تحديث شريط العنوان العلوي
            updateHeaderTitle();
        });
    });
}

/* ==========================================================================
   محتويات لوحة التحكم (القسم الفرعي 1.2 و 1.3)
   ========================================================================== */
function renderNews() {
    const newsContainer = document.getElementById("newsListContainer");
    if (!newsContainer) return;
    
    const newsData = [
        { date: "2026-06-24", textKey: "news_event_1" },
        { date: "2026-06-23", textKey: "news_event_2" },
        { date: "2026-06-22", textKey: "news_event_3" }
    ];
    
    newsContainer.innerHTML = newsData.map(item => `
        <div class="news-item">
            <span class="news-date">${item.date}</span>
            <p class="news-title">${translations[currentLang][item.textKey]}</p>
        </div>
    `).join("");
}

// زر إنجاز الورد اليومي
const btnCompleteDaily = document.getElementById("btnCompleteDailyPortion");
if (btnCompleteDaily) {
    btnCompleteDaily.addEventListener("click", () => {
        addXP(50);
        btnCompleteDaily.disabled = true;
        btnCompleteDaily.classList.add("btn-secondary");
        btnCompleteDaily.querySelector("span[data-key]").textContent = currentLang === "ar" ? "أحسنت! تم الإنجاز بنجاح" : "Great! Completed successfully";
        
        // زيادة شريط الالتزام
        userStreak += 1;
        document.getElementById("valStreak").textContent = currentLang === "ar" ? `${userStreak} يوم` : `${userStreak} Days`;
    });
}

function addXP(amount) {
    userXP += amount;
    localStorage.setItem("xp", userXP);
    document.getElementById("valTotalXP").textContent = `${userXP} XP`;
    
    // تحديث الشريط السريع
    const xpFill = document.querySelector(".xp-fill");
    if (xpFill) {
        let percentage = (userXP % 1000) / 10;
        xpFill.style.width = `${percentage}%`;
        document.querySelector(".xp-stats span:first-child").textContent = `${userXP % 1000} XP`;
    }
}

/* ==========================================================================
   المصحف التفاعلي (القسم الفرعي 2.1، 2.2، 2.3)
   ========================================================================== */
// جلب قائمة السور وتعبئة قائمة الاختيار
async function loadSurahList() {
    const selSurah = document.getElementById("selSurah");
    if (!selSurah) return;
    
    try {
        const res = await fetch("https://api.alquran.cloud/v1/surah");
        if (!res.ok) throw new Error("API Failure");
        const data = await res.json();
        
        selSurah.innerHTML = data.data.map(surah => `
            <option value="${surah.number}">${surah.number}. ${surah.name} (${surah.englishName})</option>
        `).join("");
        
        // جلب السورة الأولى تلقائياً
        loadSurahContent(1);
    } catch (err) {
        // في حال عدم وجود إنترنت - محاكاة سورة الفاتحة والإخلاص
        console.warn("Using Offline Fallback for Surahs List");
        selSurah.innerHTML = `
            <option value="1">1. الفاتحة (Al-Fatiha)</option>
            <option value="112">112. الإخلاص (Al-Ikhlas)</option>
            <option value="67" selected>67. الملك (Al-Mulk)</option>
        `;
        loadSurahContent(67);
    }
}

// جلب تفاصيل السورة وآياتها
async function loadSurahContent(surahNumber) {
    const container = document.getElementById("quranTextContainer");
    const readerTitle = document.getElementById("lblQuranReaderTitle");
    if (!container) return;
    
    container.innerHTML = `<div class="loading-spinner">${translations[currentLang].quran_loading}</div>`;
    
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
        if (!res.ok) throw new Error("API Content Failure");
        const data = await res.json();
        
        readerTitle.textContent = data.data.name;
        renderVerses(data.data.ayahs);
    } catch (err) {
        // Fallback أوفلاين لسورة الملك
        if (surahNumber == 67) {
            readerTitle.textContent = "سُورَةُ المُلۡكِ";
            const mockAyahs = [
                { numberInSurah: 1, text: "تَبَٰرَكَ ٱلَّذِي بِيَدِهِ ٱلۡمُلۡكُ وَهُوَ عَلَىٰ كُلِّ شَيۡءٖ قَدِيرٌ" },
                { numberInSurah: 2, text: "ٱلَّذِي خَلَقَ ٱلۡمَوۡتَ وَٱلۡحَيَٰوةَ لِيَبۡلُوَكُمۡ أَيُّكُمۡ أَحۡسَنُ عَمَلٗاۚ وَهُوَ ٱلۡعَزِيزُ ٱلۡغَفُورُ" },
                { numberInSurah: 3, text: "ٱلَّذِي خَلَقَ سَبۡعَ سَمَٰوَٰتٖ طِبَاقٗاۖ مَّا تَرَىٰ فِي خَلۡقِ ٱلرَّحۡمَٰنِ مِن تَفَٰوُتٖۖ فَٱرۡجِعِ ٱلۡبَصَرَ هَلۡ تَرَىٰ مِن فُطُورٖ" }
            ];
            renderVerses(mockAyahs);
        } else if (surahNumber == 1) {
            readerTitle.textContent = "سُورَةُ الفَاتِحَةِ";
            const mockAyahs = [
                { numberInSurah: 1, text: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ" },
                { numberInSurah: 2, text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ" },
                { numberInSurah: 3, text: "الرَّحْمَنِ الرَّحِيمِ" },
                { numberInSurah: 4, text: "مَالِكِ يَوْمِ الدِّينِ" }
            ];
            renderVerses(mockAyahs);
        } else {
            container.innerHTML = `<div class="error-text">${translations[currentLang].quran_load_error}</div>`;
        }
    }
}

function renderVerses(ayahs) {
    const container = document.getElementById("quranTextContainer");
    container.innerHTML = ayahs.map((ayah, idx) => `
        <span class="quran-verse" data-verse-num="${ayah.numberInSurah}" data-index="${idx}">
            ${ayah.text}
            <span class="verse-number">${ayah.numberInSurah}</span>
        </span>
    `).join("");
    
    // تفعيل حدث الضغط على الآية لعرض التفسير
    document.querySelectorAll(".quran-verse").forEach(verse => {
        verse.addEventListener("click", () => {
            const verseNum = verse.getAttribute("data-verse-num");
            const text = verse.textContent.trim().replace(/\d+$/, '');
            showTafseer(verseNum, text);
            
            // تمييز بصري للآية النشطة
            document.querySelectorAll(".quran-verse").forEach(v => v.classList.remove("highlighted"));
            verse.classList.add("highlighted");
        });
    });
}

// عرض التفسير التفاعلي والمفردات
function showTafseer(verseNum, text) {
    const content = document.getElementById("tafseerContent");
    if (!content) return;
    
    // محاكاة تفسير السور بناءً على رقم الآية
    const tafseerMock = currentLang === "ar" 
        ? `هذا تفسير تفصيلي ميسر للآية الكريمة رقم [${verseNum}]: تبين الآيات عظمة الخالق وقدرته المطلقة في تسيير ملكوت السماوات والأرض وهي دعوة للتفكر والتدبر في بديع صنع الله تعالى.`
        : `This is a simplified Tafseer/translation for Verse [${verseNum}]: The verse highlights the supreme power and majesty of Allah, the Creator of the heavens and earth, urging mankind to contemplate His creations.`;
        
    content.innerHTML = `
        <div class="tafseer-verse-text">${text}</div>
        <p class="tafseer-explanation">${tafseerMock}</p>
    `;
}

// التحكم بحجم الخط بالمصحف
function setupQuranReaderEvents() {
    const selSurah = document.getElementById("selSurah");
    const btnInc = document.getElementById("btnFontInc");
    const btnDec = document.getElementById("btnFontDec");
    const textContainer = document.getElementById("quranTextContainer");
    
    selSurah.addEventListener("change", (e) => {
        loadSurahContent(e.target.value);
        if (isAudioPlaying) stopQuranAudio();
    });
    
    btnInc.addEventListener("click", () => {
        if (currentFontSize < 40) {
            currentFontSize += 2;
            textContainer.style.fontSize = `${currentFontSize}px`;
            localStorage.setItem("fontSize", currentFontSize);
        }
    });
    
    btnDec.addEventListener("click", () => {
        if (currentFontSize > 16) {
            currentFontSize -= 2;
            textContainer.style.fontSize = `${currentFontSize}px`;
            localStorage.setItem("fontSize", currentFontSize);
        }
    });
    
    // تطبيق الخط المخزن
    textContainer.style.fontSize = `${currentFontSize}px`;
    
    // تشغيل الصوت التفاعلي
    const btnPlay = document.getElementById("btnPlayQuran");
    btnPlay.addEventListener("click", () => {
        if (isAudioPlaying) {
            pauseQuranAudio();
        } else {
            playQuranAudio();
        }
    });
}

// مشغل الصوت للقرآن الكريم
function playQuranAudio() {
    const btnPlay = document.getElementById("btnPlayQuran");
    const playIconSvg = document.getElementById("playIconSvg");
    const statusText = document.getElementById("playerStatusText");
    const surahNum = document.getElementById("selSurah").value;
    const reciter = document.getElementById("selReciter").value;
    
    isAudioPlaying = true;
    statusText.textContent = translations[currentLang].lbl_player_playing;
    
    // تغيير الأيقونة إلى إيقاف مؤقت
    playIconSvg.innerHTML = `<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>`;
    
    // جلب رابط الصوت الحقيقي من API
    const audioUrl = `https://cdn.islamic.network/quran/audio-surah/128/${reciter}/${surahNum}.mp3`;
    
    if (!audioObj) {
        audioObj = new Audio(audioUrl);
        audioObj.addEventListener("ended", () => {
            stopQuranAudio();
        });
    }
    audioObj.play();
}

function pauseQuranAudio() {
    const playIconSvg = document.getElementById("playIconSvg");
    const statusText = document.getElementById("playerStatusText");
    
    isAudioPlaying = false;
    statusText.textContent = translations[currentLang].lbl_player_paused;
    playIconSvg.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
    
    if (audioObj) audioObj.pause();
}

function stopQuranAudio() {
    const playIconSvg = document.getElementById("playIconSvg");
    const statusText = document.getElementById("playerStatusText");
    
    isAudioPlaying = false;
    statusText.textContent = translations[currentLang].lbl_player_idle;
    playIconSvg.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"></polygon>`;
    
    if (audioObj) {
        audioObj.pause();
        audioObj = null;
    }
}

/* ==========================================================================
   خطط الحفظ الذكية (القسم الفرعي 3.1، 3.2، 3.3)
   ========================================================================== */
function setupPlannerEvents() {
    const btnCalc = document.getElementById("btnCalculatePlan");
    if (!btnCalc) return;
    
    btnCalc.addEventListener("click", () => {
        const dailyPages = parseInt(document.getElementById("numDailyPages").value) || 1;
        const target = document.getElementById("numTargetSurah").value;
        
        // حساب تقريبي للخطط
        let totalPages = 20; // الافتراضي
        if (target == "1") totalPages = 48; // البقرة
        if (target == "30") totalPages = 23; // جزء عم
        if (target == "29") totalPages = 20; // جزء تبارك
        
        const daysRequired = Math.ceil(totalPages / dailyPages);
        const reviewRate = Math.ceil(dailyPages * 1.5);
        
        // عرض النتائج بصرياً
        document.getElementById("resDays").textContent = daysRequired;
        document.getElementById("resReview").textContent = reviewRate;
        document.getElementById("calcResultsBox").style.display = "block";
        
        // توليد جدول المفكرة التفاعلي
        generateSchedule(daysRequired, dailyPages, reviewRate);
        
        // توليد الرسم البياني
        renderProgressChart(totalPages, dailyPages);
    });
}

function generateSchedule(days, dailyPages, reviewPages) {
    const tbody = document.getElementById("plannerScheduleBody");
    if (!tbody) return;
    
    let html = "";
    for (let i = 1; i <= Math.min(days, 7); i++) {
        html += `
            <tr>
                <td>${translations[currentLang].tbl_day} ${i}</td>
                <td>${dailyPages} ${translations[currentLang].lbl_pages}</td>
                <td>${reviewPages} ${translations[currentLang].lbl_pages}</td>
                <td>
                    <button class="btn btn-small btn-primary" onclick="markScheduleItemDone(this)">
                        ${translations[currentLang].tbl_status_pending}
                    </button>
                </td>
            </tr>
        `;
    }
    tbody.innerHTML = html;
}

window.markScheduleItemDone = function(btn) {
    btn.disabled = true;
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-secondary");
    btn.textContent = translations[currentLang].tbl_status_done;
    addXP(20);
};

function renderProgressChart(totalPages, dailyPages) {
    const chartContainer = document.getElementById("progressChartBars");
    if (!chartContainer) return;
    
    let html = "";
    const steps = 5;
    for (let i = 1; i <= steps; i++) {
        let heightPercent = Math.min(100, (i * dailyPages * 100) / totalPages);
        html += `
            <div class="chart-bar-container">
                <div class="chart-bar" style="height: ${heightPercent}%;"></div>
                <span class="chart-label">${translations[currentLang].tbl_day} ${i}</span>
            </div>
        `;
    }
    chartContainer.innerHTML = html;
}

/* ==========================================================================
   منصة الاختبارات التفاعلية (القسم الفرعي 4.1، 4.2، 4.3)
   ========================================================================== */
let currentQuestionIndex = 0;
let quizScoreValue = 0;

function setupQuizEvents() {
    const btnStart = document.getElementById("btnStartQuiz");
    const btnRestart = document.getElementById("btnRestartQuiz");
    
    if (btnStart) {
        btnStart.addEventListener("click", startQuiz);
    }
    if (btnRestart) {
        btnRestart.addEventListener("click", startQuiz);
    }
    
    // اختبار الكتابة والتسميع التفاعلي
    const btnCheck = document.getElementById("btnCheckWriting");
    if (btnCheck) {
        btnCheck.addEventListener("click", checkWritingRecitation);
    }
    
    renderChallenges();
}

function startQuiz() {
    document.querySelector(".quiz-intro").style.display = "none";
    document.getElementById("quizResultBox").style.display = "none";
    document.getElementById("quizQuestionBox").style.display = "block";
    currentQuestionIndex = 0;
    quizScoreValue = 0;
    showQuizQuestion();
}

function showQuizQuestion() {
    const qList = quizQuestions[currentLang];
    if (currentQuestionIndex >= qList.length) {
        finishQuiz();
        return;
    }
    
    const qData = qList[currentQuestionIndex];
    document.getElementById("quizQNum").textContent = `${translations[currentLang].tbl_day} ${currentQuestionIndex + 1} / ${qList.length}`;
    document.getElementById("quizQText").textContent = qData.q;
    
    const optionsBox = document.getElementById("quizOptions");
    optionsBox.innerHTML = qData.opts.map((opt, idx) => `
        <button class="quiz-opt-btn" onclick="submitAnswer(${idx})">${opt}</button>
    `).join("");
}

window.submitAnswer = function(selectedIdx) {
    const qList = quizQuestions[currentLang];
    const qData = qList[currentQuestionIndex];
    const options = document.querySelectorAll(".quiz-opt-btn");
    
    // تجميد الضغط
    options.forEach(btn => btn.disabled = true);
    
    if (selectedIdx === qData.correct) {
        options[selectedIdx].classList.add("correct");
        quizScoreValue++;
        addXP(15);
    } else {
        options[selectedIdx].classList.add("wrong");
        options[qData.correct].classList.add("correct");
    }
    
    setTimeout(() => {
        currentQuestionIndex++;
        showQuizQuestion();
    }, 1500);
}

function finishQuiz() {
    document.getElementById("quizQuestionBox").style.display = "none";
    document.getElementById("quizResultBox").style.display = "block";
    document.getElementById("quizScore").textContent = quizScoreValue;
    if (quizScoreValue === 3) addXP(50); // بونص الإجابة الكاملة
}

// اختبار التسميع بالكتابة وفحص الكلمات بدقة
function checkWritingRecitation() {
    const input = document.getElementById("txtUserVerseInput").value.trim();
    const feedbackBox = document.getElementById("writingFeedbackBox");
    const feedbackText = document.getElementById("writingFeedbackText");
    
    if (!input) return;
    
    // الآية الصحيحة المطلوبة: "فَصَلِّ لِرَبِّكَ وَانْحَرْ"
    const correctVerseWords = ["فصلي", "لربك", "وانحر"];
    const userWords = input.replace(/[^\u0621-\u064A\s]/g, "").split(/\s+/); // فلترة التشكيل
    
    let html = "";
    userWords.forEach((word, idx) => {
        if (correctVerseWords[idx] && word === correctVerseWords[idx]) {
            html += `<span class="correct-word">${word}</span> `;
        } else {
            html += `<span class="wrong-word">${word}</span> `;
        }
    });
    
    // إضافة الكلمات الناقصة إن وجدت
    if (userWords.length < correctVerseWords.length) {
        for (let i = userWords.length; i < correctVerseWords.length; i++) {
            html += `<span class="wrong-word">(${correctVerseWords[i]}?)</span> `;
        }
    }
    
    feedbackText.innerHTML = html;
    feedbackBox.style.display = "block";
    
    // حساب الدقة المئوية وإعطاء نقاط
    if (input.includes("فصل") && input.includes("لربك") && input.includes("انحر")) {
        addXP(30);
    }
}

function renderChallenges() {
    const container = document.getElementById("challengesGrid");
    if (!container) return;
    
    const challengesData = [
        { titleKey: "challenge_1", descKey: "challenge_desc_1", points: "+150 XP" },
        { titleKey: "challenge_2", descKey: "challenge_desc_2", points: "+300 XP" }
    ];
    
    container.innerHTML = challengesData.map(item => `
        <div class="challenge-card">
            <span class="badge gold challenge-badge">${item.points}</span>
            <h4 class="challenge-title">${translations[currentLang][item.titleKey]}</h4>
            <p class="challenge-participants">${translations[currentLang][item.descKey]}</p>
            <button class="btn btn-small btn-primary" onclick="joinChallenge(this)">
                ${translations[currentLang].btn_join_challenge}
            </button>
        </div>
    `).join("");
}

window.joinChallenge = function(btn) {
    btn.disabled = true;
    btn.classList.add("btn-secondary");
    btn.textContent = currentLang === "ar" ? "مشارك حالياً" : "Joined";
    addXP(20);
};

/* ==========================================================================
   أكاديمية التجويد وأطلس مخارج الحروف (القسم الفرعي 5.1، 5.2، 5.3)
   ========================================================================== */
function setupTajweedEvents() {
    // تفعيل حدث النقر على أطلس مخارج الحروف
    const exits = document.querySelectorAll(".exit-path");
    exits.forEach(exit => {
        exit.addEventListener("click", () => {
            exits.forEach(e => e.classList.remove("active"));
            exit.classList.add("active");
            
            const exitKey = exit.getAttribute("data-exit");
            showExitDetails(exitKey);
        });
    });
    
    // تشغيل الصوت النموذجي للمخارج
    const btnPlayExit = document.getElementById("btnPlayExitAudio");
    if (btnPlayExit) {
        btnPlayExit.addEventListener("click", () => {
            // محاكاة نطق الحروف بصوت نموذجي مبسط
            const synth = window.speechSynthesis;
            if (synth) {
                const activeExit = document.querySelector(".exit-path.active");
                if (activeExit) {
                    const key = activeExit.getAttribute("data-exit");
                    const letters = exitsData[key][currentLang].letters.join(", ");
                    const utterance = new SpeechSynthesisUtterance(letters);
                    utterance.lang = "ar";
                    synth.speak(utterance);
                }
            }
        });
    }
}

function showExitDetails(key) {
    const nameElem = document.getElementById("lblExitName");
    const descElem = document.getElementById("lblExitDesc");
    const lettersPool = document.getElementById("exitLetters");
    const audioBox = document.getElementById("exitAudioBox");
    
    const data = exitsData[key][currentLang];
    nameElem.textContent = data.name;
    descElem.textContent = data.desc;
    
    // رصد الحروف
    lettersPool.innerHTML = data.letters.map(l => `
        <span class="letter-bubble">${l}</span>
    `).join("");
    
    audioBox.style.display = "block";
}

function renderTajweedRules() {
    const container = document.getElementById("tajweedRulesGrid");
    if (!container) return;
    
    const rules = [
        { titleKey: "rule_nun", descKey: "rule_nun_desc" },
        { titleKey: "rule_mim", descKey: "rule_mim_desc" },
        { titleKey: "rule_mudood", descKey: "rule_mudood_desc" },
        { titleKey: "rule_qalqalah", descKey: "rule_qalqalah_desc" }
    ];
    
    container.innerHTML = rules.map(rule => `
        <div class="rule-card" onclick="openRuleDetails('${rule.titleKey}')">
            <h4 class="rule-card-title">${translations[currentLang][rule.titleKey]}</h4>
            <p class="rule-card-desc">${translations[currentLang][rule.descKey]}</p>
        </div>
    `).join("");
}

window.openRuleDetails = function(ruleKey) {
    alert(`${translations[currentLang][ruleKey]}\n\n${currentLang === 'ar' ? 'سيتم عرض المخططات والوسائط التعليمية الكاملة للقاعدة قريباً.' : 'Visual and educational content for this rule will be unlocked shortly.'}`);
};

function renderTajweedLessons() {
    const container = document.getElementById("tajweedLessonsList");
    if (!container) return;
    
    const lessons = ["lesson_1", "lesson_2", "lesson_3"];
    container.innerHTML = lessons.map(lesson => `
        <div class="lesson-item">
            <span class="lesson-item-title">${translations[currentLang][lesson]}</span>
            <button class="btn btn-small" onclick="playLessonAudio(this)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px; margin-left: 5px;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                ${translations[currentLang].btn_play_lesson}
            </button>
        </div>
    `).join("");
}

window.playLessonAudio = function(btn) {
    const playIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px; margin-left: 5px;"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
    const stopIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 14px; height: 14px; margin-left: 5px;"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
    
    if (btn.classList.contains("playing")) {
        btn.classList.remove("playing");
        btn.innerHTML = playIcon + translations[currentLang].btn_play_lesson;
        addXP(5);
    } else {
        // إطفاء الأزرار الأخرى
        document.querySelectorAll(".lesson-item button").forEach(b => {
            b.classList.remove("playing");
            b.innerHTML = playIcon + translations[currentLang].btn_play_lesson;
        });
        btn.classList.add("playing");
        btn.innerHTML = stopIcon + (currentLang === "ar" ? "جاري الاستماع..." : "Listening...");
        addXP(10);
    }
};

/* ==========================================================================
   الحلقات المباشرة والتنسيق الافتراضي (القسم الفرعي 6.1، 6.2، 6.3)
   ========================================================================== */
function setupHalaqatEvents() {
    const btnBook = document.getElementById("btnBookSession");
    if (btnBook) {
        btnBook.addEventListener("click", () => {
            const teacherSelect = document.getElementById("selTeacher");
            const teacherName = teacherSelect.options[teacherSelect.selectedIndex].text;
            const date = document.getElementById("dateBooking").value;
            const time = document.getElementById("selTimeSlot").value;
            
            if (!date) {
                alert(currentLang === "ar" ? "يرجى تحديد التاريخ المناسب أولاً." : "Please select a date first.");
                return;
            }
            
            alert(currentLang === "ar" 
                ? `تم حجز الجلسة بنجاح مع ${teacherName} بتاريخ ${date}. يرجى التواجد في الموعد المحدد.`
                : `Booking confirmed with ${teacherName} on ${date}. Please be ready at the scheduled time.`);
                
            addXP(20);
        });
    }
    
    // بوابة المعلمين
    const btnApply = document.getElementById("btnApplyTeacher");
    const btnManage = document.getElementById("btnManageStudents");
    
    if (btnApply) {
        btnApply.addEventListener("click", () => {
            alert(currentLang === "ar" ? "تم استلام طلبك للانضمام كمعلم وسنتواصل معك قريباً لإجراء المقابلة الشخصية." : "Your teacher application has been received. We will contact you soon for an interview.");
        });
    }
    
    if (btnManage) {
        btnManage.addEventListener("click", () => {
            alert(currentLang === "ar" ? "لوحة الإشراف تتطلب تسجيل دخول حساب معلّم معتمد." : "Supervision board requires a certified teacher account login.");
        });
    }
    
    // إغلاق الحلقات الحية المفتوحة (النافذة المنبثقة)
    const btnCloseModal = document.getElementById("btnCloseModal");
    const btnLeave = document.getElementById("btnLeaveMeeting");
    const modal = document.getElementById("meetingModal");
    
    if (btnCloseModal) btnCloseModal.addEventListener("click", closeHalaqahRoom);
    if (btnLeave) btnLeave.addEventListener("click", closeHalaqahRoom);
}

function renderLiveHalaqat() {
    const container = document.getElementById("liveHalaqatGrid");
    if (!container) return;
    
    const rooms = [
        { titleKey: "room_title_1", metaKey: "room_meta_1" },
        { titleKey: "room_title_2", metaKey: "room_meta_2" }
    ];
    
    container.innerHTML = rooms.map((room, idx) => `
        <div class="room-card">
            <h4 class="room-teacher">${translations[currentLang][room.titleKey]}</h4>
            <p class="room-meta">${translations[currentLang][room.metaKey]}</p>
            <button class="btn btn-small btn-secondary" onclick="openHalaqahRoom(${idx})">
                ${translations[currentLang].btn_join_now}
            </button>
        </div>
    `).join("");
}

window.openHalaqahRoom = function(roomIdx) {
    const modal = document.getElementById("meetingModal");
    if (!modal) return;
    
    modal.classList.add("active");
    
    // محاكاة الاتصال الصوتي والكاميرا للغرفة
    addXP(15);
};

function closeHalaqahRoom() {
    const modal = document.getElementById("meetingModal");
    if (modal) modal.classList.remove("active");
}

/* ==========================================================================
   التحفيز والجوائز والشهادات التفاعلية (القسم الفرعي 7.1، 7.2، 7.3)
   ========================================================================== */
function setupRewardsEvents() {
    const btnCert = document.getElementById("btnGenerateCertificate");
    const btnCloseCert = document.getElementById("btnCloseCertModal");
    const certModal = document.getElementById("certModal");
    
    if (btnCert) {
        btnCert.addEventListener("click", () => {
            // تحديث اسم الطالب والتاريخ بالشهادة
            document.getElementById("lblCertStudentName").textContent = currentLang === "ar" ? "طالب العلم بن عبد الله" : "Student of Quran Ibn Abdullah";
            document.getElementById("lblCertDate").textContent = new Date().toLocaleDateString(currentLang === "ar" ? "ar-EG" : "en-US", {
                year: "numeric", month: "long", day: "numeric"
            });
            
            certModal.classList.add("active");
        });
    }
    
    if (btnCloseCert) {
        btnCloseCert.addEventListener("click", () => {
            certModal.classList.remove("active");
        });
    }
}

function renderLeaderboard() {
    const container = document.getElementById("leaderboardList");
    if (!container) return;
    
    const leaders = [
        { rank: 1, name: currentLang === "ar" ? "عبد الله العتيبي" : "Abdullah Al-Otaibi", xp: "4850 XP" },
        { rank: 2, name: currentLang === "ar" ? "فاطمة أحمد" : "Fatima Ahmed", xp: "3920 XP" },
        { rank: 3, name: currentLang === "ar" ? "أنت (طالب العلم)" : "You (Student of Quran)", xp: `${userXP} XP`, isUser: true }
    ];
    
    container.innerHTML = leaders.map(l => `
        <div class="leaderboard-item ${l.rank === 1 ? 'top-rank' : ''}">
            <div class="rank-user-info">
                <span class="rank-number">#${l.rank}</span>
                <div class="rank-avatar">${l.name.charAt(0)}</div>
                <span class="rank-name">${l.name}</span>
            </div>
            <span class="rank-xp">${l.xp}</span>
        </div>
    `).join("");
}

function renderBadges() {
    const container = document.getElementById("badgesGrid");
    if (!container) return;
    
    const badges = [
        { nameKey: "badge_name_1", icon: "🌱", locked: false },
        { nameKey: "badge_name_2", icon: "🕌", locked: false },
        { nameKey: "badge_name_3", icon: "👑", locked: true },
        { nameKey: "badge_name_4", icon: "🔥", locked: false }
    ];
    
    container.innerHTML = badges.map(b => `
        <div class="badge-item ${b.locked ? 'locked' : ''}">
            <div class="badge-icon-3d">${b.icon}</div>
            <span class="badge-name">${translations[currentLang][b.nameKey]}</span>
        </div>
    `).join("");
}
