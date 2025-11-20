// --- Translations Dictionary ---
const translations = {
    en: {
        nav_home: "Home", nav_about: "About Me", nav_services: "Services", nav_work: "Portfolio", nav_contact: "Contact Me",
        hero_greeting: "Hello, I am",
        hero_title: "Building Digital <br> <span class='highlight'>Experiences</span> That Matter.",
        hero_desc: "Senior Full-Stack Developer specializing in modern UI/UX, PHP architecture, and high-performance WordPress solutions.",
        btn_view_work: "View My Work", btn_contact: "Contact Me",
        about_title: "About Me", about_subtitle: "My Professional Journey",
        about_headline: "Bridging the gap between design and logic.",
        about_bio: "With over 3 years of experience, I don't just write code; I solve problems. My approach combines clean, efficient back-end logic with pixel-perfect front-end design.",
        tech_stack: "Tech Stack", exp_1_role: "Senior Full-Stack Dev", exp_1_comp: "TechSolutions Inc.",
        exp_2_role: "WordPress Developer", exp_2_comp: "Creative Agency",
        services_title: "My Services", services_subtitle: "What I Bring to the Table",
        srv_1_title: "Custom Development", srv_1_desc: "Clean, semantic HTML/CSS/JS websites optimized for speed.",
        srv_2_title: "WordPress", srv_2_desc: "Custom themes, plugins, and headless architectures.",
        srv_3_title: "PHP Backend", srv_3_desc: "Secure, scalable backend systems and API integrations.",
        srv_4_title: "UI/UX Design", srv_4_desc: "Translating designs into responsive web interfaces.",
        work_title: "Selected Works", work_subtitle: "Recent Projects",
        prj_1_title: "Coffee Shop Website", prj_1_desc: "Modern coffee website built with HTML, CSS, JS, PHP.",
        prj_2_title: "Kuwaiti Car Wash", prj_2_desc: "Professional WordPress car wash website with modern design.",
        prj_3_title: "Fils Company", prj_3_desc: "Dynamic company website built with PHP, HTML, CSS, JS.",
        prj_4_title: "DigitPrime Bookstore", prj_4_desc: "E-commerce bookstore built with WordPress and WooCommerce for online sales.",
        view_project: "View Project <i class='fas fa-arrow-right'></i>",
        test_title: "Client Testimonials", test_subtitle: "Trusted by Professionals",
        test_1_text: '"One of the most talented developers I\'ve worked with. The attention to detail and code quality is unmatched."',
        test_1_role: "CEO, TechStart",
        test_2_text: '"Exceptional work on our custom WordPress theme. Pixel-perfect and responsive."',
        test_2_role: "Manager, Creative Agency",
        test_3_text: '"The PHP API integration was secure and well-documented. Highly recommended."',
        test_3_role: "CTO, FinTech Solutions",
        contact_title: "Get In Touch", contact_desc: "Have a project in mind? Let's build something great together.",
        location: "Mascara, ALG", btn_send: "Send Message"
    },
    ar: {
        nav_home: "الرئيسية", nav_about: "من أنا", nav_services: "خدماتي", nav_work: "معرض الأعمال", nav_contact: "تواصل معي",
        hero_greeting: "مرحباً، أنا",
        hero_title: "بناء تجارب رقمية <br> <span class='highlight'>ذات قيمة</span> وأثر.",
        hero_desc: "مطور ويب شامل (Full-Stack) متخصص في واجهات المستخدم الحديثة، وهندسة PHP، وحلول ووردبريس عالية الأداء.",
        btn_view_work: "تصفح أعمالي", btn_contact: "تواصل معي",
        about_title: "نبذة عني", about_subtitle: "رحلتي المهنية",
        about_headline: "سد الفجوة بين جمال التصميم ومنطق البرمجة.",
        about_bio: "مع أكثر من 5 سنوات من الخبرة، أنا لا أكتب الكود فحسب؛ بل أوجد الحلول. نهجي يجمع بين الكفاءة البرمجية العالية في الخلفية ودقة التصميم في الواجهة الأمامية.",
        tech_stack: "المهارات التقنية", exp_1_role: "مطور ويب شامل أول", exp_1_comp: "شركة الحلول التقنية",
        exp_2_role: "مطور ووردبريس", exp_2_comp: "وكالة إبداعية",
        services_title: "خدماتي التقنية", services_subtitle: "ماذا أقدم لك",
        srv_1_title: "تطوير الويب", srv_1_desc: "مواقع نظيفة وسريعة باستخدام HTML/CSS/JS.",
        srv_2_title: "ووردبريس", srv_2_desc: "قوالب مخصصة، إضافات، وحلول متقدمة.",
        srv_3_title: "تطبيقات PHP", srv_3_desc: "أنظمة خلفية آمنة وقابلة للتوسع.",
        srv_4_title: "تكامل UI/UX", srv_4_desc: "تحويل التصاميم إلى واجهات ويب متجاوبة.",
        work_title: "أعمال مختارة", work_subtitle: "أحدث المشاريع",
        prj_1_title: "موقع مقهى احترافي", prj_1_desc: "موقع قهوة حديث بتقنيات HTML وCSS وJS وPHP.",
        prj_2_title: "شركة غسيل سيارات كويتية", prj_2_desc: "موقع غسيل سيارات احترافي بالووردبريس بتصميم عصري.",
        prj_3_title: "موقع شركة Fils", prj_3_desc: "موقع شركة ديناميكي مبني بـ PHP وHTML وCSS وJS.",
        prj_4_title: "متجر DigitPrime للكتب", prj_4_desc: "متجر كتب إلكتروني مبني بالووردبريس وووكومرس للبيع أونلاين.",
        view_project: "عرض المشروع <i class='fas fa-arrow-left'></i>",
        test_title: "آراء العملاء", test_subtitle: "شركاء النجاح",
        test_1_text: '"من أفضل المطورين الذين عملت معهم. الاهتمام بالتفاصيل وجودة الكود لا مثيل لها."',
        test_1_role: "المدير التنفيذي، تيك ستارت",
        test_2_text: '"عمل استثنائي في تطوير قالب ووردبريس الخاص بنا. متجاوب ودقيق للغاية."',
        test_2_role: "مدير مشروع، الوكالة الإبداعية",
        test_3_text: '"تكامل API كان آمناً وموثقاً بشكل جيد. أنصح بالتعامل معه بشدة."',
        test_3_role: "المدير التقني، فينتيك",
        contact_title: "تواصل معي", contact_desc: "هل لديك مشروع في ذهنك؟ دعنا نبني شيئاً رائعاً معاً.",
        location: "معسكر الجزائر", btn_send: "إرسال الرسالة"
    }
};

// --- Global Vars ---
const htmlTag = document.documentElement;
const bodyTag = document.body;

// --- 1. Theme Switcher ---
const themeSwitchBtn = document.getElementById('theme-switch');
const themeIcon = themeSwitchBtn.querySelector('i');
const savedTheme = localStorage.getItem('theme') || 'dark';

function applyTheme(theme) {
    if (theme === 'light') {
        bodyTag.classList.add('light-mode');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        bodyTag.classList.remove('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
}
applyTheme(savedTheme);

themeSwitchBtn.addEventListener('click', () => {
    const newTheme = bodyTag.classList.contains('light-mode') ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
});

// --- 2. Language Switcher ---
const langSwitchBtn = document.getElementById('lang-switch');
const currentLangSpan = document.querySelector('.current-lang');
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    if (lang === 'ar') {
        htmlTag.setAttribute('dir', 'rtl');
        bodyTag.classList.add('lang-ar');
        currentLangSpan.textContent = "EN";
    } else {
        htmlTag.setAttribute('dir', 'ltr');
        bodyTag.classList.remove('lang-ar');
        currentLangSpan.textContent = "AR";
    }
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });

    localStorage.setItem('lang', lang);
    currentLang = lang;
    
    // Trigger Slider Update (to fix RTL/LTR direction)
    if (typeof updatePortfolioSlider === "function") updatePortfolioSlider();
}

langSwitchBtn.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
});

// --- 3. Main Init ---
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);

    // Mobile Menu
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('active'));

    // --- Portfolio Slider Logic ---
    const track = document.querySelector('.portfolio-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('proj-next');
    const prevBtn = document.getElementById('proj-prev');
    let slideIndex = 0;

    // Expose function globally for Language Switcher
    window.updatePortfolioSlider = function() {
        // 1. Determine items per view
        let itemsPerView = 1;
        if (window.innerWidth >= 1024) itemsPerView = 3;
        else if (window.innerWidth >= 768) itemsPerView = 2;

        // 2. Clamp Index
        const maxIndex = slides.length - itemsPerView;
        if (slideIndex > maxIndex) slideIndex = maxIndex;
        if (slideIndex < 0) slideIndex = 0;

        // 3. Calculate Movement
        // Since flex-basis handles sizing, we move by (100 / itemsPerView) * index
        const movePercent = slideIndex * (100 / itemsPerView);
        const direction = currentLang === 'ar' ? 1 : -1; // Reverse for RTL
        
        track.style.transform = `translateX(${direction * movePercent}%)`;

        // 4. Button States
        prevBtn.disabled = slideIndex === 0;
        nextBtn.disabled = slideIndex >= maxIndex;
    };

    nextBtn.addEventListener('click', () => { slideIndex++; updatePortfolioSlider(); });
    prevBtn.addEventListener('click', () => { slideIndex--; updatePortfolioSlider(); });
    window.addEventListener('resize', updatePortfolioSlider);
    updatePortfolioSlider(); // Init

    // --- Testimonials Slider ---
    const testTrack = document.querySelector('.testimonial-track');
    const testSlides = Array.from(testTrack.children);
    const dotsContainer = document.querySelector('.slider-dots');
    let testIndex = 0;
    let autoPlayInterval;

    // Create Dots
    testSlides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToTestSlide(i));
        dotsContainer.appendChild(dot);
    });
    const dots = Array.from(dotsContainer.children);
    testSlides[0].classList.add('active-slide');

    function goToTestSlide(index) {
        testIndex = index;
        const direction = currentLang === 'ar' ? 1 : -1;
        testTrack.style.transform = `translateX(${direction * index * 100}%)`;
        
        testSlides.forEach(s => s.classList.remove('active-slide'));
        testSlides[index].classList.add('active-slide');
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
        
        resetAutoPlay();
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            let next = testIndex + 1;
            if (next >= testSlides.length) next = 0;
            goToTestSlide(next);
        }, 5000);
    }
    function resetAutoPlay() { clearInterval(autoPlayInterval); startAutoPlay(); }
    startAutoPlay();

    // --- AJAX Contact Form ---
    const contactForm = document.getElementById('contactForm');
    const formResponse = document.getElementById('formResponse');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);

        fetch('assets/php/contact.php', { method: 'POST', body: formData })
        .then(response => response.json())
        .then(data => {
            formResponse.textContent = data.message;
            formResponse.style.color = data.success ? 'var(--primary-color)' : '#ff5555';
            if(data.success) contactForm.reset();
        })
        .catch(() => formResponse.textContent = "Error sending message.");
    });
});