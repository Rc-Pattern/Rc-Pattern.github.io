// ============================
// App: Rc-Pattern Main Logic
// ============================
(function () {
    'use strict';

    // ============================
    // Navigation Scroll Effect
    // ============================
    const mainNav = document.getElementById('mainNav');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }

        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================
    // Active Navigation Link
    // ============================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // ============================
    // Burger Menu
    // ============================
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================
    // Theme Toggle
    // ============================
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        html.setAttribute('data-theme', savedTheme);

        themeToggle.addEventListener('click', () => {
            const current = html.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            html.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        });
    }

    // ============================
    // Language Toggle
    // ============================
    const translations = {
        ru: {
            'nav.about': 'О нас',
            'nav.team': 'Команда',
            'nav.services': 'Услуги',
            'nav.contact': 'Связь',
            'hero.tagline': 'Студия дизайна',
            'hero.description': 'Создаём логотипы, баннеры и визуальные решения для бизнеса и личных брендов',
            'about.title': 'О нас',
            'about.subtitle': 'Rc-Pattern - это...',
            'about.intro': 'Студия графического дизайна, специализирующаяся на создании логотипов, баннеров и визуальной айдентики.',
            'about.description': 'Мы работаем с малым и средним бизнесом, стартапами и креаторами, помогая им выстраивать узнаваемый и целостный образ бренда.',
            'about.inspiration': 'Нас вдохновляют нестандартные идеи, современные тренды и поиск визуальных решений, которые передают характер проекта.',
            'about.values': 'Наша команда гордится качеством работы, ответственностью к каждому проекту и ценит креативность, честность и развитие как главную мотивацию.',
            'about.clients': 'Довольных клиентов',
            'about.experience': 'Года опыта',
            'about.works': 'Работ',
            'about.creativity': 'Креативности',
            'team.title': 'Наша команда',
            'team.subtitle': 'Эти люди работают каждый день, чтобы сделать наших клиентов счастливыми',
            'team.owner': 'Владелец',
            'team.marketing_director': 'Директор по маркетингу',
            'team.design_director': 'Дизайн-директор',
            'team.clarise007_desc': 'Руководит дизайнерским процессом и создаёт уникальные визуальные решения',
            'team.ray_desc': 'Отвечает за маркетинг, продвижение и развитие студии',
            'partners.title': 'Наши партнёры',
            'partners.subtitle': 'Если вас интересует партнерство или спонсорство, пожалуйста, свяжитесь с нами',
            'partners.designer': 'Дизайнер',
            'services.title': 'Наши услуги',
            'services.subtitle': 'Что мы предлагаем',
            'services.logos': 'Логотипы',
            'services.logos_desc': 'Создание уникальных логотипов, которые отражают суть вашего бренда и запоминаются клиентам',
            'services.banners': 'Баннеры',
            'services.banners_desc': 'Профессиональные баннеры для социальных сетей, сайтов и рекламных кампаний',
            'services.branding': 'Визуальная айдентика',
            'services.branding_desc': 'Комплексное оформление бренда: от визиток до фирменного стиля',
            'services.discord': 'Дизайн для Discord',
            'services.discord_desc': 'Оформление серверов, эмодзи, стикеры и другие элементы для Discord',
            'services.social': 'Социальные сети',
            'services.social_desc': 'Оформление профилей, постов и обложек для всех популярных платформ',
            'services.previews': 'Превью и обложки',
            'services.previews_desc': 'Яркие и привлекательные обложки для видео, подкаотов и других проектов',
            'contact.title': 'Связаться с нами',
            'contact.heading': 'Давайте работать вместе',
            'contact.description': 'Мы открыты для сотрудничества, новых проектов и интересных идей. Свяжитесь с нами любым удобным способом.',
            'footer.copyright': '© 2026 Rc-Pattern. Все права защищены.',
            'page.title': 'Rc-Pattern',
            'page.description': 'Rc-Pattern - студия дизайна, специализирующаяся на создании логотипов, баннеров и визуальных решений для бизнеса и личных брендов.',
            'page.lang_label': 'EN'
        },
        en: {
            'nav.about': 'About',
            'nav.team': 'Team',
            'nav.services': 'Services',
            'nav.contact': 'Contact',
            'hero.tagline': 'Design Studio',
            'hero.description': 'Creating logos, banners and visual solutions for business and personal brands',
            'about.title': 'About Us',
            'about.subtitle': 'Rc-Pattern is...',
            'about.intro': 'A graphic design studio specializing in creating logos, banners and visual identity.',
            'about.description': 'We work with small and medium businesses, startups and creators, helping them build a recognizable and cohesive brand image.',
            'about.inspiration': 'We are inspired by unconventional ideas, modern trends and the search for visual solutions that convey the character of the project.',
            'about.values': 'Our team is proud of the quality of work, responsibility to each project and values creativity, honesty and development as the main motivation.',
            'about.clients': 'Happy Clients',
            'about.experience': 'Years of Experience',
            'about.works': 'Works',
            'about.creativity': 'Creativity',
            'team.title': 'Our Team',
            'team.subtitle': 'These people work every day to make our clients happy',
            'team.owner': 'Owner',
            'team.marketing_director': 'Marketing Director',
            'team.design_director': 'Design Director',
            'team.clarise007_desc': 'Leads the design process and creates unique visual solutions',
            'team.ray_desc': 'Responsible for marketing, promotion and studio development',
            'partners.title': 'Our Partners',
            'partners.subtitle': 'If you are interested in partnership or sponsorship, please contact us',
            'partners.designer': 'Designer',
            'services.title': 'Our Services',
            'services.subtitle': 'What we offer',
            'services.logos': 'Logos',
            'services.logos_desc': 'Creating unique logos that reflect the essence of your brand and are memorable to customers',
            'services.banners': 'Banners',
            'services.banners_desc': 'Professional banners for social media, websites and advertising campaigns',
            'services.branding': 'Visual Identity',
            'services.branding_desc': 'Comprehensive brand design: from business cards to corporate style',
            'services.discord': 'Discord Design',
            'services.discord_desc': 'Server design, emojis, stickers and other elements for Discord',
            'services.social': 'Social Media',
            'services.social_desc': 'Profile design, posts and covers for all popular platforms',
            'services.previews': 'Previews and Covers',
            'services.previews_desc': 'Bright and attractive covers for videos, podcasts and other projects',
            'contact.title': 'Contact Us',
            'contact.heading': "Let's work together",
            'contact.description': 'We are open to collaboration, new projects and interesting ideas. Contact us in any convenient way.',
            'footer.copyright': '© 2026 Rc-Pattern. All rights reserved.',
            'page.title': 'Rc-Pattern',
            'page.description': 'Rc-Pattern - design studio specializing in creating logos, banners and visual solutions for business and personal brands.',
            'page.lang_label': 'RU'
        }
    };

    function applyLang(lang) {
        const dict = translations[lang];
        if (!dict) return;

        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('data-lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        if (dict['page.title']) document.title = dict['page.title'];
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict['page.description']) metaDesc.setAttribute('content', dict['page.description']);

        const langText = document.getElementById('langText');
        if (langText) langText.textContent = dict['page.lang_label'];
    }

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const savedLang = localStorage.getItem('lang') || 'ru';
        applyLang(savedLang);

        langToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-lang') || 'ru';
            const next = current === 'ru' ? 'en' : 'ru';
            localStorage.setItem('lang', next);
            applyLang(next);
        });
    }

    // ============================
    // Smooth Scroll for Links
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================
    // Intersection Observer for Fade-in
    // ============================
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // ============================
    // Image Loading
    // ============================
    document.addEventListener('load', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.classList.add('loaded');
        }
    }, true);

    function markLoaded() {
        document.querySelectorAll('img').forEach(img => {
            if (img.complete && img.naturalWidth > 0) {
                img.classList.add('loaded');
            }
        });
    }

    setTimeout(markLoaded, 500);

    // ============================
    // Logo Image Loading
    // ============================
    const logoImg = document.getElementById('logoImg');
    if (logoImg) {
        if (logoImg.complete) {
            logoImg.classList.add('loaded');
        }
        logoImg.addEventListener('load', () => {
            logoImg.classList.add('loaded');
        });
    }

    // ============================
    // Easter Egg - Konami Code
    // ============================
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'b', 'a'
    ];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);

        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }

        if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
            showEasterEgg();
            konamiCode = [];
        }
    });

    function showEasterEgg() {
        const easterEgg = document.createElement('div');
        easterEgg.className = 'easter-egg';
        easterEgg.innerHTML = `
            <div class="easter-egg-content">
                <h2>🎮 Konami Code!</h2>
                <p>Ты нашёл пасхалку! Респект.</p>
            </div>
        `;
        document.body.appendChild(easterEgg);

        setTimeout(() => {
            easterEgg.classList.add('active');
        }, 10);

        setTimeout(() => {
            easterEgg.classList.remove('active');
            setTimeout(() => easterEgg.remove(), 500);
        }, 3000);
    }

})();
