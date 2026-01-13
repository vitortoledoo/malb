// 1. CURSOR PERSONALIZADO (Com proteção)
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Só roda se as divs existirem no HTML
if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // O ponto segue exatamente o mouse
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // O círculo tem um "delay"
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });
}

// 2. SMOOTH SCROLL (LENIS) (Com proteção)
// Só roda se a biblioteca Lenis foi carregada
if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

// 3. FADE CINEMA (Animação ao aparecer)
const panels = document.querySelectorAll('.panel');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

panels.forEach(p => observer.observe(p));

// 4. SCROLL HORIZONTAL
const section = document.querySelector('.horizontal');
const track = document.querySelector('.track');

function setScroll() {
    // Se não tiver a seção horizontal, cancela para não dar erro
    if (!section || !track) return;

    const scrollStart = section.offsetTop;
    const scrollLength = track.scrollWidth - window.innerWidth;

    // Garante que a altura da seção permita o scroll total
    section.style.height = `${window.innerHeight + Math.max(scrollLength, 0)}px`;
}

// Roda ao iniciar e ao redimensionar a tela
setScroll();
window.addEventListener('resize', setScroll);

window.addEventListener('scroll', () => {
    if (!section || !track) return; // Proteção extra

    const scrollStart = section.offsetTop;
    const scrollLength = track.scrollWidth - window.innerWidth;
    const scrollY = window.scrollY;

    if (scrollY >= scrollStart && scrollY <= scrollStart + scrollLength) {
        const progress = scrollY - scrollStart;
        track.style.transform = `translateX(-${progress}px)`;
    }
});

// 5. LOADER (Tela de Carregamento)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        loader.style.pointerEvents = 'none';
        setTimeout(() => loader.remove(), 800);
    }
});

// 6. TRADUÇÕES (Dicionário Completo)
const translations = {
    pt: {
        hero_tagline: "Criamos experiências que constroem marcas.",
        scroll_text: "role para descobrir",
        manifesto_title: "Não fazemos eventos.",
        manifesto_subtitle: "Desenhamos experiências.",
        manifesto_text: "A MALB* nasce da interseção entre estratégia, criatividade e execução impecável.",
        problem_title: "O problema",
        problem_text: "O mercado entrega eventos iguais. Palcos, luzes, cronogramas.",
        problem_highlight: "Nós entregamos impacto.",
        card_1: "Event Strategy",
        card_2: "Brand Experience",
        card_3: "Creative Direction",
        card_4: "Consultoria Premium",
        solution_title: "A solução MALB*",
        service_1: "• Estratégia de eventos",
        service_2: "• Experiência de marca",
        service_3: "• Direção criativa",
        service_4: "• Produção executiva",
        cta_title: "Vamos criar algo memorável?",
        cta_btn: "Apresentação institucional"
    },
    en: {
        hero_tagline: "We create experiences that build brands.",
        scroll_text: "scroll to discover",
        manifesto_title: "We don't create events.",
        manifesto_subtitle: "We design experiences.",
        manifesto_text: "MALB* is born at the intersection of strategy, creativity, and flawless execution.",
        problem_title: "The problem",
        problem_text: "The market delivers identical events. Stages, lights, generic schedules.",
        problem_highlight: "We deliver impact.",
        card_1: "Event Strategy",
        card_2: "Brand Experience",
        card_3: "Creative Direction",
        card_4: "Premium Consulting",
        solution_title: "The MALB* solution",
        service_1: "• Event Strategy",
        service_2: "• Brand Experience",
        service_3: "• Creative Direction",
        service_4: "• Executive Production",
        cta_title: "Let's create something memorable?",
        cta_btn: "Institutional presentation"
    }
};

function setLang(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        // Proteção: só troca se a tradução existir
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

// Inicializa com Português
setLang('pt');