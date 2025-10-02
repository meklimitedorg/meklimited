// ===== Smooth Scrolling =====
document.querySelectorAll('header nav a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Mobile Menu Toggle =====
const menuToggle = document.createElement('div');
menuToggle.classList.add('menu-toggle');
menuToggle.innerHTML = "&#9776;"; // hamburger icon
document.querySelector('header .container').prepend(menuToggle);

const nav = document.querySelector('header nav');
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// ===== Scroll-to-Top Button =====
const scrollTopBtn = document.createElement('button');
scrollTopBtn.classList.add('scroll-top');
scrollTopBtn.innerHTML = "⬆";
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Fade-in Animations on Scroll =====
const faders = document.querySelectorAll('section, .service-card, .team-member');

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// ===== Share Button Toggle =====
const shareBtn = document.querySelector('.share-btn');
const shareFloat = document.querySelector('.share-float');

shareBtn.addEventListener('click', () => {
    shareFloat.classList.toggle('show');
});