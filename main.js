document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. أكواد الـ HTML للهيدر والفوتر والشات العائم (Components)
    // ==========================================
    // فحص حالة تسجيل الدخول
    // فحص حالة تسجيل الدخول
    const isLoggedIn = localStorage.getItem('adala_logged_in') === 'true';
    
    // تصميم الأزرار (مع إضافة كلاسات للتحكم في النص على الموبايل)
    const authButtons = isLoggedIn 
        ? `<div class="auth-buttons-wrapper">
             <a href="dashboard.html" class="btn-login dash-btn">
                <i class="bi bi-grid-1x2-fill"></i> 
                <span class="desktop-text" style="margin-right: 5px;">لوحة التحكم</span>
             </a>
             <button onclick="logout()" class="btn-logout" title="تسجيل خروج">
                <i class="bi bi-box-arrow-right"></i>
             </button>
           </div>`
        : `<a href="login.html" class="btn-login">
             <i class="bi bi-shield-lock"></i> 
             <span class="desktop-text" style="margin-right: 5px;">دخول / تسجيل</span>
             <span class="mobile-text" style="margin-right: 5px; font-size: 24px; display: none;">دخول</span>
           </a>`;

    const headerHTML = `
    <style>
        /* ================= ستايل الشاشات الكبيرة (Desktop) ================= */
        .nav-dropdown { position: relative; display: inline-block; }
        .nav-dropdown::after { content: ''; position: absolute; top: 100%; left: 0; width: 100%; height: 15px; background: transparent; }
        .dropdown-menu { display: none; position: absolute; top: calc(100% + 15px); right: 0; background: white; min-width: 180px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); border-radius: 12px; z-index: 100; border: 1px solid #e2e8f0; overflow: hidden; }
        .nav-dropdown:hover .dropdown-menu { display: block; animation: fadeIn 0.3s ease; }
        .dropdown-menu a { display: block; padding: 12px 20px; color: var(--primary-dark); font-size: 14px; font-weight: 600; border-bottom: 1px solid #f1f5f9; transition: 0.3s; }
        .dropdown-menu a:hover { background: #f8fafc; color: var(--accent-gold); padding-right: 25px; }
        .dropdown-menu a:last-child { border-bottom: none; }
        
        .auth-buttons-wrapper { display: flex; gap: 10px; align-items: center; }
        .dash-btn { background: var(--accent-gold) !important; color: var(--primary-dark) !important; border: none !important; }
        .btn-logout { background: transparent; color: #ef4444; border: 1px solid #ef4444; width: 40px; height: 40px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.3s; }
        .btn-logout:hover { background: #ef4444; color: white; }

        /* ================= إصلاحات الموبايل (Mobile Fixes) ================= */
        @media (max-width: 992px) {
            /* 1. إصلاح زرار تسجيل الدخول عشان مياخدش سطرين */
            .desktop-text { display: none !important; } /* إخفاء النص الطويل */
            .mobile-text { display: inline !important; } /* إظهار كلمة "دخول" فقط */
            
            .btn-login { 
                padding: 8px 12px !important; 
                font-size: 13px !important; 
                white-space: nowrap; /* يمنع نزول النص لسطر تاني نهائياً */
            }
            .auth-buttons-wrapper { gap: 5px; }
            .btn-logout { width: 35px; height: 35px; font-size: 16px; }
            
            /* تصغير اللوجو قليلاً لتوفير مساحة للزراير */
            .logo { font-size: 20px !important; }
            .logo span { font-size: 12px !important; }

            /* 2. إصلاح قائمة "المزيد" (الدروب داون) عشان متختفيش برا الشاشة */
            .dropdown-menu {
                position: static !important; /* يلغي الطفو ويخليها تزق المحتوى لتحت */
                box-shadow: none !important;
                border: none !important;
                border-right: 3px solid var(--accent-gold) !important; /* خط دهبي شيك عاليمين */
                border-radius: 0 !important;
                background: #f8fafc !important;
                margin-top: 10px;
                width: 100%;
            }
            .dropdown-menu a { padding: 10px 20px !important; border-bottom: 1px solid #e2e8f0; }
            
            /* 3. ضبط محاذاة الهيدر */
            .header-content { 
                align-items: center !important; 
                gap: 10px; 
            }
        }
    </style>
    
    <header id="main-header">
        <div class="container header-content" style="display: flex; justify-content: space-between; align-items: center;">
            <div class="logo"><i class="bi bi-bank"></i> عدالة <span>TECH</span></div>
            
            ${authButtons}
            
            <i class="bi bi-list mobile-toggle" id="mobile-menu-btn" style="font-size: 28px; cursor: pointer;"></i>
            
            <nav>
                <ul class="nav-links" id="nav-links">
                    <li><a href="index.html">الرئيسية</a></li>
                    <li><a href="services.html">الخدمات</a></li>
                    <li><a href="lawyers.html">المحامين</a></li>
                    <li><a href="index.html#plans" class="scroll-link">الأسعار</a></li>
                    
                    <li class="nav-dropdown">
                        <a href="#" style="cursor: default;">المزيد <i class="bi bi-chevron-down" style="font-size: 12px; margin-right: 5px;"></i></a>
                        <div class="dropdown-menu">
                            <a href="academy.html"><i class="bi bi-mortarboard" style="margin-left:8px;"></i> أكاديمية التدريب</a>
                            <a href="library.html"><i class="bi bi-book" style="margin-left:8px;"></i> المكتبة الرقمية</a>
                            <a href="about.html"><i class="bi bi-info-circle" style="margin-left:8px;"></i> عن المنصة</a>
                            <a href="help.html"><i class="bi bi-question-circle" style="margin-left:8px;"></i> المساعدة</a>
                        </div>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
    `;

    // دالة تسجيل الخروج (يتم إضافتها في نفس الملف `main.js`)
    window.logout = function () {
        localStorage.removeItem('adala_logged_in');
        window.location.href = 'index.html'; // ترجعه للرئيسية وتعمل ريفريش للناف بار
    }

    const footerHTML = `
    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <div class="logo" style="margin-bottom: 20px;"><i class="bi bi-bank"></i> عدالة <span>TECH</span></div>
                    <p>أول منصة قانونية رقمية متكاملة تدمج بين خبرات المحامين المتخصصين وقوة الذكاء الاصطناعي.</p>
                    <div style="display: flex; gap: 15px; font-size: 20px;">
                        <a href="#" style="color: var(--accent-gold);"><i class="bi bi-facebook"></i></a>
                        <a href="#" style="color: var(--accent-gold);"><i class="bi bi-twitter-x"></i></a>
                        <a href="#" style="color: var(--accent-gold);"><i class="bi bi-linkedin"></i></a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>روابط سريعة</h4>
                    <ul class="footer-links">
                        <li><a href="about.html">عن المنصة</a></li>
                        <li><a href="services.html">الخدمات</a></li>
                        <li><a href="index.html#plans" class="scroll-link">الباقات</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>قانوني</h4>
                    <ul class="footer-links">
                        <li><a href="privacy.html">سياسة الخصوصية</a></li>
                        <li><a href="terms.html">شروط الاستخدام</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>النشرة القانونية</h4>
                    <input type="email" class="newsletter-input" placeholder="البريد الإلكتروني...">
                    <button class="btn-subscribe">اشتراك الآن</button>
                </div>
            </div>
            <div class="footer-bottom">
                &copy; 2026 جميع الحقوق محفوظة لمنصة عدالة TECH.
            </div>
        </div>
    </footer>
    `;

    // كود الشات والأزرار العائمة ليتم حقنه في كل الصفحات
    const chatHTML = `
    <div class="fab-container">
        <button class="fab-btn fab-ai" onclick="toggleChat()"><i class="bi bi-robot"></i></button>
        <a href="whatsapp.html" class="fab-btn fab-whatsapp"><i class="bi bi-whatsapp"></i></a>
    </div>

    <div class="chat-drawer" id="chatDrawer">
        <div class="chat-header">
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="width: 40px; height: 40px; background: var(--accent-gold); border-radius: 50%; display: flex; align-items: center; justify-content: center;"><i class="bi bi-robot" style="color: #0f172a; font-size: 20px;"></i></div>
                <div><h3 style="font-size: 16px; margin: 0;">المستشار الذكي</h3><p style="font-size: 12px; margin: 0; color: #cbd5e1;">متصل الآن</p></div>
            </div>
            <button onclick="toggleChat()" style="background:none; border:none; color:white; font-size:24px; cursor:pointer;"><i class="bi bi-x-lg"></i></button>
        </div>
        <div class="chat-body" id="chatBody">
            <div class="message msg-ai">أهلاً بك في <strong>عدالة TECH</strong>. ⚖️<br>أنا المساعد القانوني، كيف يمكنني مساعدتك اليوم؟</div>
        </div>
        <div class="chat-footer">
            <input type="text" class="chat-input" placeholder="اكتب استشارتك هنا..." id="chatInput">
            <button class="chat-send" onclick="sendMockMessage()"><i class="bi bi-send-fill"></i></button>
        </div>
    </div>
    `;

    // ==========================================
    // 2. حقن الأكواد في الـ DOM
    // ==========================================
    document.body.insertAdjacentHTML('afterbegin', headerHTML);
    document.body.insertAdjacentHTML('beforeend', footerHTML);
    document.body.insertAdjacentHTML('beforeend', chatHTML);

    // ==========================================
    // 3. تشغيل تفاعلات الصفحة
    // ==========================================
    initAppLogic();
});

// دالة تشغيل التفاعلات
function initAppLogic() {

    // --- Header Scroll Effect ---
    const header = document.getElementById('main-header');
    if (header) {
        // الفحص عند تحميل الصفحة (لحل مشكلة الريفريش)
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        }

        // الفحص عند عمل سكرول
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        });
    }

    // --- Mobile Menu Toggle ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                mobileBtn.classList.replace('bi-list', 'bi-x-lg');
            } else {
                mobileBtn.classList.replace('bi-x-lg', 'bi-list');
            }
        });
    }

    // Cookie Consent Logic
    if (!localStorage.getItem('cookieConsent')) {
        const cookieHTML = `
        <div id="cookieBanner" style="position: fixed; bottom: 0; left: 0; width: 100%; background: var(--primary-dark); color: white; padding: 20px; z-index: 9998; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px; box-shadow: 0 -10px 20px rgba(0,0,0,0.1); font-family: 'Tajawal', sans-serif;">
            <div style="flex: 1; min-width: 300px;">
                <h4 style="color: var(--accent-gold); margin-bottom: 5px;"><i class="bi bi-shield-lock"></i> خصوصيتك تهمنا</h4>
                <p style="font-size: 14px; color: #cbd5e1; margin: 0;">نستخدم ملفات تعريف الارتباط لتحسين تجربتك، وتحليل حركة المرور، وتقديم خدمات مخصصة. بالاستمرار في استخدام المنصة، فإنك توافق على <a href="privacy.html" style="color: var(--accent-gold); text-decoration: underline;">سياسة الخصوصية</a> الخاصة بنا.</p>
            </div>
            <div style="display: flex; gap: 10px;">
                <button onclick="acceptCookies()" style="background: var(--accent-gold); color: var(--primary-dark); border: none; padding: 10px 24px; border-radius: 8px; font-weight: bold; cursor: pointer;">موافق</button>
                <button onclick="document.getElementById('cookieBanner').style.display='none'" style="background: transparent; color: white; border: 1px solid #cbd5e1; padding: 10px 24px; border-radius: 8px; cursor: pointer;">إغلاق</button>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', cookieHTML);
    }

    window.acceptCookies = function () {
        localStorage.setItem('cookieConsent', 'true');
        document.getElementById('cookieBanner').style.display = 'none';
        showToast('شكراً لك', 'تم حفظ تفضيلات الخصوصية الخاصة بك بنجاح.');
    }

    // --- السكرول الذكي مع تعويض مساحة الهيدر (عشان الكلام ميتاكلش) ---
    // 1. عند الضغط على الروابط في نفس الصفحة
    document.querySelectorAll('.scroll-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // التأكد إننا في نفس الصفحة قبل عمل السكرول
            if (href.includes('#') && window.location.pathname.includes(href.split('#')[0] || 'index.html')) {
                e.preventDefault();
                const targetId = href.split('#')[1];
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const headerHeight = document.getElementById('main-header').offsetHeight;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20; // 20px مساحة إضافية تنفس

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // 2. عند تحميل الصفحة جاية من صفحة تانية (مثلاً من help.html إلى index.html#plans)
    if (window.location.hash) {
        setTimeout(() => {
            const targetElement = document.querySelector(window.location.hash);
            if (targetElement) {
                const headerHeight = document.getElementById('main-header').offsetHeight || 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }, 150); // تأخير بسيط لضمان تحميل الهيدر والـ CSS
    }

    // --- FAQ Accordion ---
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) item.classList.remove('active');
            });
            faqItem.classList.toggle('active');
        });
    });

    // --- Scroll Reveal ---
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // --- Chat Enter Key ---
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') window.sendMockMessage();
        });
    }
}

// ==========================================
// 4. دوال الشات الجانبي (Global Functions)
// ==========================================

window.toggleChat = function () {
    const drawer = document.getElementById('chatDrawer');
    if (drawer) drawer.classList.toggle('open');
}

window.sendMockMessage = function () {
    const input = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');
    if (!input || !chatBody) return;

    const text = input.value.trim();
    if (text !== "") {
        chatBody.innerHTML += `<div class="message msg-user">${text}</div>`;
        input.value = "";
        chatBody.scrollTop = chatBody.scrollHeight;

        setTimeout(() => {
            chatBody.innerHTML += `<div class="message msg-ai">جاري تحليل استشارتك... ⏳<br><span style='font-size: 12px; color: gray;'>النظام متصل وجاهز.</span></div>`;
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 1000);
    }
}

// حقن حاوية الإشعارات في الـ Body
document.body.insertAdjacentHTML('beforeend', '<div class="toast-container" id="toastContainer"></div>');

window.showToast = function (title, message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill';

    const toastHTML = `
        <div class="toast toast-${type} show">
            <i class="bi ${icon} toast-icon"></i>
            <div class="toast-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', toastHTML);
    const newToast = container.lastElementChild;

    // إخفاء الإشعار بعد 4 ثوانٍ
    setTimeout(() => {
        newToast.classList.remove('show');
        setTimeout(() => newToast.remove(), 400); // حذفه من الـ DOM
    }, 4000);
}

// مثال للاستخدام في صفحة الدخول: بدلاً من alert()
// showToast('تم بنجاح', 'تم تسجيل الدخول، جاري توجيهك للوحة التحكم.', 'success');
