const pageTurnBtn = document.querySelectorAll('.nextprev-btn');
const pages = document.querySelectorAll('.book-page.page-right');
const contactMeBtn = document.querySelector('.btn.contact-me');
const backProfileBtn = document.querySelector('.back-profile');
const coverRight = document.querySelector('.cover.cover-right');

// Track timeouts for each page to prevent race conditions during rapid clicking
const pageTimeouts = new Array(pages.length).fill(null);

// Function to handle turning pages with correct stacking order (z-index)
function setPageTurn(index, turn) {
    const page = pages[index];
    
    // Clear any existing timeout for this page to prevent overlapping transitions
    if (pageTimeouts[index]) {
        clearTimeout(pageTimeouts[index]);
    }
    
    if (turn) {
        page.classList.add('turn');
        pageTimeouts[index] = setTimeout(() => {
            page.style.zIndex = 10 + index;
            pageTimeouts[index] = null;
        }, 500);
    } else {
        page.classList.remove('turn');
        pageTimeouts[index] = setTimeout(() => {
            page.style.zIndex = 20 - index;
            pageTimeouts[index] = null;
        }, 500);
    }
}

// Manual page turn buttons
pageTurnBtn.forEach((el) => {
    el.onclick = () => {
        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);
        const pageIndex = Array.from(pages).indexOf(pageTurn);

        if (pageTurn.classList.contains('turn')) {
            setPageTurn(pageIndex, false);
        } else {
            setPageTurn(pageIndex, true);
        }
    }
});

// Contact me button click
contactMeBtn.onclick = () => {
    pages.forEach((_, index) => {
        setTimeout(() => {
            setPageTurn(index, true);
        }, (index + 1) * 200 + 100);
    });
}

// Back profile button click
backProfileBtn.onclick = () => {
    pages.forEach((_, index) => {
        setTimeout(() => {
            const pageIdx = pages.length - 1 - index;
            setPageTurn(pageIdx, false);
        }, (index + 1) * 200 + 100);
    });
}

// Opening animation
setTimeout(() => {
    coverRight.classList.add('turn');
}, 2100);

setTimeout(() => {
    coverRight.style.zIndex = -1;
}, 2800);

// Flip pages to the right one by one during opening
pages.forEach((_, index) => {
    setTimeout(() => {
        const pageIdx = pages.length - 1 - index;
        setPageTurn(pageIdx, false);
    }, (index + 1) * 200 + 2100);
});

// Handle contact form submission directly to WhatsApp
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;
        
        // Format message for WhatsApp
        const waText = currentLang === 'es' 
            ? `Hola Renzo, mi nombre es ${name}.\nAsunto: ${subject}\n\nMensaje: ${message}`
            : `Hello Renzo, my name is ${name}.\nSubject: ${subject}\n\nMessage: ${message}`;
        const waUrl = `https://wa.me/51981266494?text=${encodeURIComponent(waText)}`;
        
        // Open WhatsApp web/app in a new tab
        window.open(waUrl, '_blank');
    }
}

// --- MULTILINGUAL (ES/EN) SUPPORT ---
const translations = {
    es: {
        role: "Programador Web",
        bio: "Desarrollador web enfocado en la arquitectura de software, la optimización de código y la creación de plataformas digitales a medida. Construyo la tecnología que tu negocio necesita para crecer.",
        download_cv: "Descargar CV",
        contact_me: "Contactame!",
        experience_title: "Experiencia Laboral",
        exp_1_year: "2026 - Actual",
        exp_1_title: "Desarrollador Web",
        exp_1_desc: "Realizo Soluciones tecnologicas para CDA soluciones Empresariales, utilizando mayormente el lenguaje de programacion de C#",
        exp_2_year: "2026 - Actual",
        exp_2_title: "programador Full Stack",
        exp_2_desc: "Desarrollador Full Stack especializado en construir aplicaciones web eficientes. Enfocado en el código limpio, la optimización de bases de datos y el rendimiento frontend.",
        education_title: "Educación",
        edu_1_year: "2015 - 2020 / Primaria",
        edu_1_title: "7096 Principe de Asturias",
        edu_1_desc: "Formación básica inicial orientada al desarrollo de habilidades interpersonales, disciplina y primeros pasos en competencias digitales.",
        edu_2_year: "2018 - 2020 / Secundaria",
        edu_2_title: "7096 Principe de Asturias",
        edu_2_desc: "Destacada participación en liderazgo estudiantil, asumiendo roles de alta responsabilidad como Regidor de comunicación y Regidor de Ambiente.",
        edu_3_year: "2025 - 2026",
        edu_3_title: "Instituto Superior ISMEM",
        edu_3_desc: "Formación técnica especializada en desarrollo de software, programación frontend/backend y diseño de soluciones digitales a medida.",
        services_title: "Mis Servicios",
        serv_web_title: "Desarrollo Web",
        serv_web_desc: "Sitios y aplicaciones web a medida con código limpio, rápido y escalable.",
        serv_design_title: "Diseño Creativo",
        serv_design_desc: "Interfaces intuitivas (UI/UX) e identidades visuales únicas que potencian tu marca.",
        serv_marketing_title: "Marketing Digital",
        serv_marketing_desc: "Estrategias digitales enfocadas en aumentar tu visibilidad y atraer clientes.",
        serv_seo_title: "SEO",
        serv_seo_desc: "Optimización técnica para llevar tu web a los primeros lugares de Google.",
        skills_title: "Mis Skills",
        project_title_page: "Proyecto más reciente",
        project_title: "Elhoim Shop - Barber",
        tech_label: "Tecnologías:",
        project_desc: "Página web para barbería con diseño interactivo, galería de servicios y enlace directo a reservas por WhatsApp. Totalmente optimizada y adaptable a cualquier dispositivo.",
        view_code: "Ver Código",
        view_more: "Ver Más",
        contact_title: "Contactame!",
        input_name: "Nombre Completo",
        input_subject: "Asunto",
        input_message: "Tu Mensaje",
        btn_send: "Enviar Mensaje",
        back_profile: "Perfil",
        read_more: "Ver Más"
    },
    en: {
        role: "Web Developer",
        bio: "Web developer focused on software architecture, code optimization, and building custom digital platforms. I build the technology your business needs to grow.",
        download_cv: "Download CV",
        contact_me: "Contact Me!",
        experience_title: "Work Experience",
        exp_1_year: "2026 - Present",
        exp_1_title: "Web Developer",
        exp_1_desc: "I develop technological solutions for CDA Soluciones Empresariales, mostly using the C# programming language.",
        exp_2_year: "2026 - Present",
        exp_2_title: "Full Stack Programmer",
        exp_2_desc: "Full Stack developer specialized in building efficient web applications. Focused on clean code, database optimization, and frontend performance.",
        education_title: "Education",
        edu_1_year: "2015 - 2020 / Primary",
        edu_1_title: "7096 Principe de Asturias",
        edu_1_desc: "Basic initial training oriented to the development of interpersonal skills, discipline, and first steps in digital competencies.",
        edu_2_year: "2018 - 2020 / Secondary",
        edu_2_title: "7096 Principe de Asturias",
        edu_2_desc: "Outstanding participation in student leadership, assuming highly responsible roles such as Communications Councilor and Environmental Councilor.",
        edu_3_year: "2025 - 2026",
        edu_3_title: "ISMEM Higher Institute",
        edu_3_desc: "Specialized technical training in software development, frontend/backend programming, and custom digital solutions.",
        services_title: "My Services",
        serv_web_title: "Web Development",
        serv_web_desc: "Custom websites and applications with clean, fast, and scalable code.",
        serv_design_title: "Creative Design",
        serv_design_desc: "Intuitive user interfaces (UI/UX) and unique visual identities that empower your brand.",
        serv_marketing_title: "Digital Marketing",
        serv_marketing_desc: "Digital strategies focused on increasing your visibility and attracting clients.",
        serv_seo_title: "SEO",
        serv_seo_desc: "Technical optimization to position your website in the top ranks of Google.",
        skills_title: "My Skills",
        project_title_page: "Latest Project",
        project_title: "Elhoim Shop - Barber",
        tech_label: "Technologies:",
        project_desc: "Barber shop website with interactive design, service gallery, and direct link to WhatsApp bookings. Fully optimized and responsive.",
        view_code: "View Code",
        view_more: "View More",
        contact_title: "Contact Me!",
        input_name: "Full Name",
        input_subject: "Subject",
        input_message: "Your Message",
        btn_send: "Send Message",
        back_profile: "Profile",
        read_more: "Read More"
    }
};

let currentLang = 'es';

function changeLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        const translation = translations[lang][key];
        if (translation) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.type === 'submit') {
                    el.value = translation;
                } else {
                    el.placeholder = translation;
                }
            } else {
                el.textContent = translation;
            }
        }
    });
}

// Toggle click event
const langToggle = document.getElementById('lang-toggle');
const langEs = document.getElementById('lang-es');
const langEn = document.getElementById('lang-en');

function updateActiveLanguageUI(lang) {
    if (lang === 'es') {
        langEs.classList.add('active');
        langEn.classList.remove('active');
    } else {
        langEn.classList.add('active');
        langEs.classList.remove('active');
    }
}

langToggle.onclick = () => {
    const nextLang = currentLang === 'es' ? 'en' : 'es';
    changeLanguage(nextLang);
    updateActiveLanguageUI(nextLang);
};