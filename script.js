const btn = document.getElementById('theme-toggle');
btn.onclick = function () {
    document.body.classList.toggle('dark-mode');
    console.log("Tugma bosildi, klass o'zgardi!"); // Buni tekshirish uchun yozamiz
};
const body = document.body;





// 2. Tilni o'zgartirish funksiyasi
function changeLang(lang) {
    localStorage.setItem('site_lang', lang);
    const elements = document.querySelectorAll('.lang');

    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}
const translations = {
    uz: {
        nav_bm: "Bosh menyu",
        nav_mouse: "Sichqoncha",
        nav_kb: "Klavaturiya",
        nav_headset: "Quloqchin",
        nav_contact: "Murojat Uchun",
        p1_title: "O‘yin mikrofoni garniturasi, G9000",
        p2_title: "Simsiz kompyuter sichqonchachi, tovushsiz",
        p3_title: "O'yin uchun klaviatura va sichqoncha to'plami",
        p4_title: "Sichqoncha gilami",
        p5_title: "O'yin uchun aqlli klaviatura va sichqoncha",
        p6_title: "Simsiz LED o'yin sichqonchasi zaryadlanovchi",
        currency: "so'm",
        buy: "Sotib olish",
        conten: "Murojat Uchun",
        auth_title: "Akkaunt Oching",
        user_default: "Mehmon",
    },
    ru: {
        nav_bm: "Главное меню",
        nav_mouse: "Мышки",
        nav_kb: "Клавиатуры",
        nav_headset: "Наушники",
        nav_contact: "Контакты",
        p1_title: "Игровая гарнитура с микрофоном, G9000",
        p2_title: "Беспроводная мышь, бесшумная",
        p3_title: "Игровой набор: клавиатура и мышь",
        p4_title: "Коврик для мыши",
        p5_title: "Смарт-клавиатура и мышь для игр",
        p6_title: "Беспроводная игровая LED-мышь, перезаряжаемая",
        currency: "сум",
        buy: "Купить",
        conten: "Контакты",
        auth_title: "Создайте аккаунт",
        user_default: "Гость",
    },
    en: {
        nav_bm: "Home",
        nav_mouse: "Mice",
        nav_kb: "Keyboards",
        nav_headset: "Headsets",
        nav_contact: "Contact Us",
        p1_title: "Gaming Headset with Mic, G9000",
        p2_title: "Wireless PC Mouse, Silent",
        p3_title: "Gaming Keyboard and Mouse Combo",
        p4_title: "Mouse pad",
        p5_title: "Smart gaming keyboard and mouse",
        p6_title: "Rechargeable Wireless LED Gaming Mouse",
        currency: "sum",
        buy: "Buy Now",
        conten: "Contact Us",
        auth_title: "Create Account",
        user_default: "Guest",
    }
};



// Tilni o'zgartirish funksiyasi
function changeLang(lang) {
    localStorage.setItem('selected_lang', lang);
    const elements = document.querySelectorAll('.lang');

    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// SAHIFA YUKLANGANDA ISHLAYDIGAN QISM
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selected_lang') || 'uz';
    changeLang(savedLang);
});

// Sahifa yuklanganda saqlangan rasmni tekshirish
window.addEventListener('load', function () {
    const savedAvatar = localStorage.getItem('userAvatar');
    if (savedAvatar) {
        const navAvatar = document.getElementById('nav-avatar');
        if (navAvatar) {
            navAvatar.src = savedAvatar;
        }
    }
});



function showLogin(lang) {
    localStorage.setItem('selected_lang', lang);
    changeLang(lang); // Tilni o'zgartirish funksiyangiz
    document.getElementById('lang-modal').style.display = 'none';
    document.getElementById('login-modal').style.display = 'flex';
}

function saveAccount() {
    const login = document.getElementById('user-login').value;
    const pass = document.getElementById('user-pass').value;

    if (login && pass) {
        localStorage.setItem('is_logged_in', 'true');
        localStorage.setItem('user_name', login);
        document.getElementById('login-modal').style.display = 'none';
        updateProfileName();
    } else {
        alert("Login va parolni kiriting!");
    }
}

function updateProfileName() {
    const name = localStorage.getItem('user_name');
    if (name) {
        const profileElement = document.querySelector('.user-name');
        if (profileElement) profileElement.textContent = name;
    }
}

// SAHIFA YUKLANGANDA
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('is_logged_in');

    if (isLoggedIn === 'true') {
        document.getElementById('lang-modal').style.display = 'none';
        document.getElementById('login-modal').style.display = 'none';
        updateProfileName();
    }
});


function changeLang(lang) {
    localStorage.setItem('selected_lang', lang);
    const elements = document.querySelectorAll('.lang');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

function showLogin(lang) {
    localStorage.setItem('selected_lang', lang);
    changeLang(lang);
    const langModal = document.getElementById('lang-modal');
    const loginModal = document.getElementById('login-modal');
    if (langModal) langModal.style.display = 'none';
    if (loginModal) loginModal.style.display = 'flex';
}

function saveAccount() {
    const login = document.getElementById('user-login').value;
    const pass = document.getElementById('user-pass').value;

    if (login.length > 1 && pass.length > 1) {
        localStorage.setItem('is_logged_in', 'true');
        localStorage.setItem('user_name', login);
        document.getElementById('login-modal').style.display = 'none';
        updateProfileName();
    } else {
        alert("Login va parolni kiriting!");
    }
}

function updateProfileName() {
    const name = localStorage.getItem('user_name');
    const profileElement = document.querySelector('.user-name');
    if (name && profileElement) {
        profileElement.textContent = name;
    }
}

// ASOSIY TEKSHIRUV: Sahifa yuklanishi bilan ishlaydi
document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('is_logged_in');
    const savedLang = localStorage.getItem('selected_lang') || 'uz';

    changeLang(savedLang);

    const langModal = document.getElementById('lang-modal');
    const loginModal = document.getElementById('login-modal');

    // Agar odam hali ro'yxatdan o'tmagan bo'lsa
    if (isLoggedIn !== 'true') {
        if (langModal) langModal.style.display = 'flex'; // Faqat index.html da bo'lsa chiqadi
    } else {
        // Agar ro'yxatdan o'tgan bo'lsa, modalni yopamiz va ismini yozamiz
        if (langModal) langModal.style.display = 'none';
        if (loginModal) loginModal.style.display = 'none';
        updateProfileName();
    }
});