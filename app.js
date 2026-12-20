// ============================
// App: Rc-Pattern Main Logic
// ============================
(function () {
    'use strict';

    const page = document.body.getAttribute('data-page') || 'home';

    // ============================
    // Navigation Scroll Effect
    // ============================
    const mainNav = document.getElementById('mainNav');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (mainNav) {
            mainNav.classList.toggle('scrolled', window.scrollY > 50);
        }
        if (backToTop) {
            backToTop.classList.toggle('visible', window.scrollY > 500);
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================
    // Active Navigation Link (home page)
    // ============================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');

    function updateActiveLink() {
        if (page !== 'home') return;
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
            'nav.works': 'Работы',
            'nav.team': 'Команда',
            'nav.services': 'Услуги',
            'nav.faq': 'Вопросы',
            'nav.contact': 'Связь',
            'hero.order': 'Заказать',
            'order.title': 'Заказать работу',
            'order.subtitle': 'Напишите нам в Telegram — обсудим задачу, сроки и стоимость',
            'order.label': 'Что нужно сделать',
            'order.cat1': 'Логотип',
            'order.cat2': 'Баннер',
            'order.cat3': 'Айдентика',
            'order.cat4': 'Discord',
            'order.cat5': 'Соцсети',
            'order.cat6': 'Превью и обложки',
            'order.cat7': 'Арт',
            'order.cat8': 'Скин',
            'order.cat9': 'Другое',
            'order.type': 'Тип',
            'order.placeholder': 'Опишите задачу, стиль, сроки и пожелания',
            'order.submit': 'Написать в Telegram',
            'order.hint': 'Откроется Telegram с готовым сообщением',
            'order.copied': 'Сообщение скопировано — вставьте его в чат (Ctrl+V)',
            'hero.tagline': 'Студия дизайна',
            'hero.description': 'Создаём логотипы, баннеры и визуальные решения для бизнеса и личных брендов',
            'marquee.logos': 'ЛОГОТИПЫ',
            'marquee.banners': 'БАННЕРЫ',
            'marquee.identity': 'ВИЗУАЛЬНАЯ АЙДЕНТИКА',
            'marquee.decor': 'ОФОРМЛЕНИЕ',
            'marquee.design': 'ДИЗАЙН',
            'marquee.branding': 'БРЕНДИНГ',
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
            'team.kicker': 'Rc-Pattern',
            'team.title': 'Наша команда',
            'team.subtitle': 'Эти люди работают каждый день, чтобы сделать наших клиентов счастливыми',
            'team.all': 'Вся команда',
            'team.clarise007_position': 'CEO・Дизайн директор・Арт-дизайнер',
            'team.clarise007_desc': 'Руководит студией и дизайном, создаёт визуальные решения',
            'team.shtordin_position': 'Директор по маркетингу',
            'team.shtordin_desc': 'Отвечает за маркетинг, продвижение и развитие студии',
            'team.alliva8_position': 'Арт-дизайнер',
            'team.alliva8_desc': 'Создаёт арты, баннеры и оформление для проектов студии',
            'team.zozhaa_position': 'Арт-дизайнер',
            'team.zozhaa_desc': 'Создаёт арты и визуальные решения для проектов студии',
            'team.rel1ca_position': 'Арт-дизайн директор',
            'team.rel1ca_desc': 'Направляет арт-команду и следит за качеством работ',
            'why.cta': 'Почему мы',
            'why.title': 'Почему мы',
            'why.subtitle': 'Что вы получаете, когда работаете с нами',
            'why.c1_title': 'Точно по брифу',
            'why.c1_desc': 'Слушаем задачу и делаем так, как нужно вам, а не как проще нам',
            'why.c2_title': 'Быстрые сроки',
            'why.c2_desc': 'Простые работы занимают пару дней. Точный срок называем до старта',
            'why.c3_title': 'Всегда на связи',
            'why.c3_desc': 'Отвечаем в Telegram и Discord, держим вас в курсе на каждом этапе',
            'why.c4_title': 'Правки включены',
            'why.c4_desc': 'Дорабатываем выбранный вариант по вашим комментариям',
            'works.kicker': 'Rc-Pattern',
            'works.title': 'Наши работы',
            'works.subtitle': 'Несколько примеров наших работ',
            'works.all': 'Больше работ',
            'works.order': 'Хочу так же',
            'works.w1_tag': 'Скины',
            'works.w1_title': 'Скин персонажа',
            'works.w1_desc': 'Отрисовка скина по описанию клиента',
            'works.w2_tag': 'Арт',
            'works.w2_title': 'Арты',
            'works.w2_desc': 'Рисунки и арты на заказ',
            'works.w3_tag': 'Обложки',
            'works.w3_title': 'Обложка для видео',
            'works.w3_desc': 'Обложка и превью для ролика',
            'works.w4_tag': 'Сайты',
            'works.w4_title': 'Оформление сайта',
            'works.w4_desc': 'Дизайн и оформление сайта',
            'works.w5_tag': 'Постеры',
            'works.w5_title': 'Постеры',
            'works.w5_desc': 'Постеры для соцсетей и печати',
            'works.w6_tag': 'Баннеры',
            'works.w6_title': 'Баннеры',
            'works.w6_desc': 'Баннеры для соцсетей и рекламы',
            'testimonials.title': 'Отзывы',
            'testimonials.subtitle': 'Что говорят клиенты о нашей работе',
            'testimonials.t1': 'Всё сделал идеально, подкорректировал по просьбе. Быстро, красиво, недорого.',
            'testimonials.t1_role': 'Клиент',
            'testimonials.t2': 'Скин очень класный, нарисовали быстро, советую.',
            'testimonials.t2_role': 'Клиент',
            'testimonials.t3': 'Сделали все довольно быстро и качественно. Однозначно пять звезд.',
            'testimonials.t3_role': 'Клиент',
            'testimonials.t4': 'Все шикарно сделано так же, как я и хотела рекомендую!',
            'testimonials.t4_role': 'Клиент',
            'testimonials.t5': 'Быстро и качественно спасибо',
            'testimonials.t5_role': 'Клиент',
            'testimonials.t6': 'КЛАССНЫЙ СКИН!!!',
            'testimonials.t6_role': 'Клиент',
            'testimonials.t7': 'Супер, мне понравилось:)',
            'testimonials.t7_role': 'Клиент',
            'testimonials.t8': 'Сделал довольно быстро и хорошо',
            'testimonials.t8_role': 'Клиент',
            'services.kicker': 'Rc-Pattern',
            'services.title': 'Наши услуги',
            'services.subtitle': 'Что мы предлагаем',
            'services.all': 'Все услуги',
            'services.order': 'Заказать работу',
            'services.logos': 'Логотипы',
            'services.logos_desc': 'Создание уникальных логотипов, которые отражают суть вашего бренда и запоминаются клиентам',
            'services.banners': 'Баннеры',
            'services.banners_desc': 'Профессиональные баннеры для социальных сетей, сайтов и рекламных кампаний',
            'services.branding': 'Превью',
            'services.branding_desc': 'Яркие превью и обложки для видео, подкастов и других проектов',
            'services.discord': 'Постеры',
            'services.discord_desc': 'Постеры для соцсетей и печати',
            'services.social': 'Арты',
            'services.social_desc': 'Рисунки и арты на заказ',
            'services.previews': 'Скины',
            'services.previews_desc': 'Отрисовка скинов персонажей по описанию клиента',
            'process.title': 'Как мы работаем',
            'process.subtitle': 'Четыре простых шага от идеи до готового результата',
            'process.step1_title': 'Бриф',
            'process.step1_desc': 'Обсуждаем задачу, стиль, сроки и пожелания к работе',
            'process.step2_title': 'Концепция',
            'process.step2_desc': 'Готовим идеи и показываем первые варианты',
            'process.step3_title': 'Правки',
            'process.step3_desc': 'Дорабатываем выбранный вариант по вашим комментариям',
            'process.step4_title': 'Готово',
            'process.step4_desc': 'Передаём итоговые файлы в удобном формате',
            'faq.kicker': 'Rc-Pattern',
            'faq.title': 'Частые вопросы',
            'faq.subtitle': 'Коротко о том, как заказать работу и что будет дальше',
            'faq.q1': 'Как заказать работу?',
            'faq.a1': 'Напишите нам в Telegram, Discord или на почту. Опишите задачу, приложите примеры и напишите желаемые сроки.',
            'faq.q2': 'Сколько стоит работа?',
            'faq.a2': 'Цена зависит от сложности и объёма. После брифа мы сообщаем точную стоимость.',
            'faq.q3': 'Сколько времени занимает заказ?',
            'faq.a3': 'Простые работы занимают от пары дней. Точный срок мы называем до начала работы.',
            'faq.q4': 'Можно ли внести правки?',
            'faq.a4': 'Да. После первой концепции мы дорабатываем выбранный вариант по вашим комментариям.',
            'faq.q5': 'В каком виде я получу работу?',
            'faq.a5': 'Мы передаём итоговые файлы в удобном формате: изображения, исходники или оба варианта.',
            'faq.cta': 'Остались вопросы? Напишите нам',
            'contact.title': 'Связаться с нами',
            'contact.heading': 'Давайте работать вместе',
            'contact.description': 'Мы открыты для сотрудничества, новых проектов и интересных идей. Свяжитесь с нами любым удобным способом.',
            'footer.copyright': '© 2026 Rc-Pattern. Все права защищены.',
            'page.home.title': 'Rc-Pattern',
            'page.home.description': 'Rc-Pattern - студия дизайна, специализирующаяся на создании логотипов, баннеров и визуальных решений для бизнеса и личных брендов.',
            'page.team.title': 'Команда — Rc-Pattern',
            'page.team.description': 'Команда студии Rc-Pattern: дизайнеры, арт-дизайнеры и руководители.',
            'page.works.title': 'Работы — Rc-Pattern',
            'page.works.description': 'Работы студии Rc-Pattern: логотипы, баннеры, арты, скины и оформление.',
            'page.services.title': 'Услуги — Rc-Pattern',
            'page.services.description': 'Услуги студии Rc-Pattern: логотипы, баннеры, визуальная айдентика, дизайн для Discord, соцсети и обложки.',
            'page.faq.title': 'Вопросы — Rc-Pattern',
            'page.faq.description': 'Частые вопросы о работе со студией Rc-Pattern: заказ, сроки, правки и оплата.',
            'page.lang_label': 'EN'
        },
        en: {
            'nav.about': 'About',
            'nav.works': 'Works',
            'nav.team': 'Team',
            'nav.services': 'Services',
            'nav.faq': 'FAQ',
            'nav.contact': 'Contact',
            'hero.order': 'Order',
            'order.title': 'Order a project',
            'order.subtitle': 'Message us on Telegram — we will discuss the task, deadline and price',
            'order.label': 'What do you need',
            'order.cat1': 'Logo',
            'order.cat2': 'Banner',
            'order.cat3': 'Identity',
            'order.cat4': 'Discord',
            'order.cat5': 'Social media',
            'order.cat6': 'Previews and covers',
            'order.cat7': 'Art',
            'order.cat8': 'Skin',
            'order.cat9': 'Other',
            'order.type': 'Type',
            'order.placeholder': 'Describe the task, style, deadline and your wishes',
            'order.submit': 'Message us on Telegram',
            'order.hint': 'Telegram will open with a ready message',
            'order.copied': 'Message copied — paste it into the chat (Ctrl+V)',
            'hero.tagline': 'Design Studio',
            'hero.description': 'Creating logos, banners and visual solutions for business and personal brands',
            'marquee.logos': 'LOGOS',
            'marquee.banners': 'BANNERS',
            'marquee.identity': 'VISUAL IDENTITY',
            'marquee.decor': 'BRANDING',
            'marquee.design': 'DESIGN',
            'marquee.branding': 'BRANDING',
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
            'team.kicker': 'Rc-Pattern',
            'team.title': 'Our Team',
            'team.subtitle': 'These people work every day to make our clients happy',
            'team.all': 'Full team',
            'team.clarise007_position': 'CEO・Design Director・Art Designer',
            'team.clarise007_desc': 'Leads the studio and design process and creates visual solutions',
            'team.shtordin_position': 'Marketing Director',
            'team.shtordin_desc': 'Responsible for marketing, promotion and studio growth',
            'team.alliva8_position': 'Art Designer',
            'team.alliva8_desc': 'Creates art, banners and branding for studio projects',
            'team.zozhaa_position': 'Art Designer',
            'team.zozhaa_desc': 'Creates art and visual solutions for studio projects',
            'team.rel1ca_position': 'Art Design Director',
            'team.rel1ca_desc': 'Guides the art team and keeps the quality of work high',
            'why.cta': 'Why Us',
            'why.title': 'Why Us',
            'why.subtitle': 'What you get when you work with us',
            'why.c1_title': 'True to the brief',
            'why.c1_desc': 'We listen to your task and make it the way you need, not the easy way for us',
            'why.c2_title': 'Fast deadlines',
            'why.c2_desc': 'Simple works take a few days. We name the exact deadline before we start',
            'why.c3_title': 'Always in touch',
            'why.c3_desc': 'We reply on Telegram and Discord and keep you updated at every step',
            'why.c4_title': 'Revisions included',
            'why.c4_desc': 'We refine the chosen option based on your comments',
            'works.kicker': 'Rc-Pattern',
            'works.title': 'Our Works',
            'works.subtitle': 'A few examples of our work',
            'works.all': 'More works',
            'works.order': 'I want the same',
            'works.w1_tag': 'Skins',
            'works.w1_title': 'Character skin',
            'works.w1_desc': 'Skin drawn from the client\'s description',
            'works.w2_tag': 'Art',
            'works.w2_title': 'Art',
            'works.w2_desc': 'Custom drawings and art',
            'works.w3_tag': 'Covers',
            'works.w3_title': 'Video cover',
            'works.w3_desc': 'Cover and preview for a video',
            'works.w4_tag': 'Websites',
            'works.w4_title': 'Website design',
            'works.w4_desc': 'Design and styling for a website',
            'works.w5_tag': 'Posters',
            'works.w5_title': 'Posters',
            'works.w5_desc': 'Posters for social media and print',
            'works.w6_tag': 'Banners',
            'works.w6_title': 'Banners',
            'works.w6_desc': 'Banners for social media and ads',
            'testimonials.title': 'Reviews',
            'testimonials.subtitle': 'What clients say about our work',
            'testimonials.t1': 'Did everything perfectly and adjusted it on request. Fast, beautiful, inexpensive.',
            'testimonials.t1_role': 'Client',
            'testimonials.t2': 'The skin is very cool, they drew it fast, I recommend.',
            'testimonials.t2_role': 'Client',
            'testimonials.t3': 'They did everything quite fast and with high quality. Definitely five stars.',
            'testimonials.t3_role': 'Client',
            'testimonials.t4': 'Everything is done great, just as I wanted. I recommend!',
            'testimonials.t4_role': 'Client',
            'testimonials.t5': 'Fast and high quality, thank you',
            'testimonials.t5_role': 'Client',
            'testimonials.t6': 'COOL SKIN!!!',
            'testimonials.t6_role': 'Client',
            'testimonials.t7': 'Super, I liked it :)',
            'testimonials.t7_role': 'Client',
            'testimonials.t8': 'Did it quite fast and well',
            'testimonials.t8_role': 'Client',
            'services.kicker': 'Rc-Pattern',
            'services.title': 'Our Services',
            'services.subtitle': 'What we offer',
            'services.all': 'All services',
            'services.order': 'Order a project',
            'services.logos': 'Logos',
            'services.logos_desc': 'Creating unique logos that reflect the essence of your brand and are memorable to customers',
            'services.banners': 'Banners',
            'services.banners_desc': 'Professional banners for social media, websites and advertising campaigns',
            'services.branding': 'Previews',
            'services.branding_desc': 'Bright previews and covers for videos, podcasts and other projects',
            'services.discord': 'Posters',
            'services.discord_desc': 'Posters for social media and print',
            'services.social': 'Art',
            'services.social_desc': 'Drawings and custom art',
            'services.previews': 'Skins',
            'services.previews_desc': 'Character skin drawing based on the client description',
            'process.title': 'How we work',
            'process.subtitle': 'Four simple steps from idea to result',
            'process.step1_title': 'Brief',
            'process.step1_desc': 'We discuss the task, style, deadline and your wishes',
            'process.step2_title': 'Concept',
            'process.step2_desc': 'We prepare ideas and show the first options',
            'process.step3_title': 'Revisions',
            'process.step3_desc': 'We refine the chosen option based on your comments',
            'process.step4_title': 'Done',
            'process.step4_desc': 'We send the final files in a convenient format',
            'faq.kicker': 'Rc-Pattern',
            'faq.title': 'FAQ',
            'faq.subtitle': 'Short answers about ordering and what happens next',
            'faq.q1': 'How do I order?',
            'faq.a1': 'Write to us on Telegram, Discord or email. Describe the task, attach examples and tell us your deadline.',
            'faq.q2': 'How much does it cost?',
            'faq.a2': 'The price depends on complexity and scope. We give the exact price after the brief.',
            'faq.q3': 'How long does an order take?',
            'faq.a3': 'Simple works take a few days. We tell you the exact deadline before we start.',
            'faq.q4': 'Can I ask for changes?',
            'faq.a4': 'Yes. After the first concept we refine the chosen option based on your comments.',
            'faq.q5': 'What files will I get?',
            'faq.a5': 'We send the final files in a convenient format: images, source files or both.',
            'faq.cta': 'Still have questions? Write to us',
            'contact.title': 'Contact Us',
            'contact.heading': "Let's work together",
            'contact.description': 'We are open to collaboration, new projects and interesting ideas. Contact us in any convenient way.',
            'footer.copyright': '© 2026 Rc-Pattern. All rights reserved.',
            'page.home.title': 'Rc-Pattern',
            'page.home.description': 'Rc-Pattern - design studio specializing in creating logos, banners and visual solutions for business and personal brands.',
            'page.team.title': 'Team — Rc-Pattern',
            'page.team.description': 'Rc-Pattern team: designers, art designers and managers.',
            'page.works.title': 'Works — Rc-Pattern',
            'page.works.description': 'Rc-Pattern works: logos, banners, art, skins and design.',
            'page.services.title': 'Services — Rc-Pattern',
            'page.services.description': 'Rc-Pattern services: logos, banners, visual identity, Discord design, social media and covers.',
            'page.faq.title': 'FAQ — Rc-Pattern',
            'page.faq.description': 'Frequently asked questions about working with Rc-Pattern: ordering, deadlines, revisions and payment.',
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

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key] !== undefined) {
                el.setAttribute('placeholder', dict[key]);
            }
        });

        const titleKey = 'page.' + page + '.title';
        const descKey = 'page.' + page + '.description';
        if (dict[titleKey]) document.title = dict[titleKey];
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict[descKey]) metaDesc.setAttribute('content', dict[descKey]);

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
    // Works Lightbox
    // ============================
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.getElementById('lightboxClose');
        const workImages = document.querySelectorAll('.work-media img, .service-media img');
        const closeLightbox = () => {
            lightbox.classList.remove('open');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };
        workImages.forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.currentSrc || img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('open');
                lightbox.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            });
        });
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', e => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
        });
    }

    // ============================
    // Reviews Slider (home)
    // ============================
    const reviewsTrack = document.getElementById('reviewsTrack');
    if (reviewsTrack) {
        const reviewsPrev = document.getElementById('reviewsPrev');
        const reviewsNext = document.getElementById('reviewsNext');
        const reviewsDots = document.getElementById('reviewsDots');
        const cards = Array.from(reviewsTrack.children);

        // Clone the cards before and after the original set for an endless loop.
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            reviewsTrack.insertBefore(clone, cards[0]);
        });
        cards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            reviewsTrack.appendChild(clone);
        });

        let metric = { step: 0, setWidth: 0, offset: 0, visible: 1 };
        const measure = () => {
            const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width : 0;
            const styles = getComputedStyle(reviewsTrack);
            const gap = parseFloat(styles.columnGap) || 0;
            const offset = parseFloat(styles.paddingLeft) || 0;
            const step = cardWidth + gap;
            const visible = step > 0 ? Math.max(1, Math.round((reviewsTrack.clientWidth + gap) / step)) : 1;
            metric = {
                step,
                setWidth: step * cards.length,
                offset,
                visible: Math.min(visible, cards.length)
            };
        };

        const getPages = () => Math.max(1, Math.ceil(cards.length / metric.visible));
        const wrapIndex = (index) => {
            const n = cards.length;
            return n ? ((index % n) + n) % n : 0;
        };

        // Jump without animation and without snapping.
        const jumpTo = (left) => {
            const prevSnap = reviewsTrack.style.scrollSnapType;
            const prevBehavior = reviewsTrack.style.scrollBehavior;
            reviewsTrack.style.scrollSnapType = 'none';
            reviewsTrack.style.scrollBehavior = 'auto';
            reviewsTrack.scrollLeft = left;
            void reviewsTrack.offsetWidth;
            reviewsTrack.style.scrollSnapType = prevSnap;
            reviewsTrack.style.scrollBehavior = prevBehavior;
        };

        const allCards = Array.from(reviewsTrack.children);
        const middleCards = allCards.slice(cards.length, cards.length * 2);

        // Nearest card to the current scroll position, as an original index.
        const getNearestCard = () => {
            const x = reviewsTrack.scrollLeft;
            let bestPos = 0;
            let bestIndex = 0;
            let bestDist = Infinity;
            allCards.forEach((card, pos) => {
                const dist = Math.abs(card.offsetLeft - x);
                if (dist < bestDist) {
                    bestDist = dist;
                    bestPos = pos;
                    bestIndex = pos % cards.length;
                }
            });
            return { pos: bestPos, index: bestIndex };
        };

        const getCardIndex = () => getNearestCard().index;

        // Move the scroll position to the same card in the middle set so the loop stays seamless.
        const normalize = () => {
            if (!middleCards.length || !cards.length) return;
            const index = getNearestCard().index;
            const target = middleCards[index].offsetLeft;
            if (Math.abs(target - reviewsTrack.scrollLeft) > 1) jumpTo(target);
        };

        let currentIndex = 0;

        const setActiveDot = (index) => {
            const pages = getPages();
            const active = Math.min(pages - 1, Math.round(index / metric.visible));
            const dots = Array.from(reviewsDots.children);
            dots.forEach((dot, i) => dot.classList.toggle('active', i === active));
        };

        const renderDots = () => {
            const pages = getPages();
            reviewsDots.innerHTML = '';
            for (let i = 0; i < pages; i++) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'reviews-dot';
                dot.setAttribute('aria-label', 'Отзыв ' + (i + 1));
                dot.addEventListener('click', () => {
                    goTo(i * metric.visible);
                });
                reviewsDots.appendChild(dot);
            }
            setActiveDot(currentIndex);
        };

        // Pick the copy of the card (left, middle or right set) closest to the current position.
        const getTargetForIndex = (index, direction = 0) => {
            const n = cards.length;
            const current = reviewsTrack.scrollLeft;
            const positions = [allCards[index], allCards[n + index], allCards[2 * n + index]]
                .filter(Boolean)
                .map(card => card.offsetLeft);
            let best = positions[0];
            let bestScore = Infinity;
            positions.forEach(pos => {
                let score = Math.abs(pos - current);
                if (direction && (pos - current) * direction <= 0) score += 100000;
                if (score < bestScore) {
                    bestScore = score;
                    best = pos;
                }
            });
            return best;
        };

        const goToIndex = (index, direction = 0) => {
            if (!metric.step || !cards.length) return;
            currentIndex = wrapIndex(index);
            setActiveDot(currentIndex);
            const target = getTargetForIndex(currentIndex, direction);
            reviewsTrack.scrollTo({ left: target, behavior: 'smooth' });
        };

        const goTo = (index) => {
            goToIndex(wrapIndex(index));
        };

        const goByPage = (direction) => {
            if (!metric.step || !metric.setWidth) return;
            goToIndex(currentIndex + direction * metric.visible, direction);
        };

        reviewsPrev.addEventListener('click', () => {
            goByPage(-1);
        });
        reviewsNext.addEventListener('click', () => {
            goByPage(1);
        });

        let settleTimer;
        reviewsTrack.addEventListener('scroll', () => {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
                normalize();
                currentIndex = getCardIndex();
                setActiveDot(currentIndex);
            }, 180);
        }, { passive: true });

        // Start on the original set.
        measure();
        currentIndex = 0;
        jumpTo(metric.offset + metric.setWidth);
        renderDots();

        window.addEventListener('resize', () => {
            measure();
            if (getPages() !== reviewsDots.children.length) {
                renderDots();
            }
            normalize();
            currentIndex = getCardIndex();
            setActiveDot(currentIndex);
        });
    }

    // ============================
    // Smooth Scroll for Links
    // ============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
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
                observer.unobserve(entry.target);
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
