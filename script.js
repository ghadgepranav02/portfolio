/* ===========================
   DOM ELEMENTS
   =========================== */

const pageLoader = document.getElementById('pageLoader');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');
const contactForm = document.getElementById('contactForm');
const navLinks = document.querySelectorAll('.nav-link');

/* ===========================
   PAGE LOADER
   =========================== */

window.addEventListener('load', () => {
    setTimeout(() => {
        pageLoader.classList.add('hidden');
    }, 1500);
});

/* ===========================
   MOBILE MENU TOGGLE
   =========================== */

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/* ===========================
   SCROLL ANIMATIONS
   =========================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with reveal class
document.querySelectorAll('.project-card, .skill-category, .timeline-item, .about-text, .about-image').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

/* ===========================
   SKILL PROGRESS BARS
   =========================== */

const progressObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const percentage = bar.style.width;
                bar.style.animation = `progressBar 1.5s ease-out forwards`;
            });
            progressObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skills').forEach(el => {
    progressObserver.observe(el);
});

/* ===========================
   CONTACT FORM HANDLING
   =========================== */

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const button = contactForm.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    
    // Show loading state
    button.textContent = 'Sending...';
    button.disabled = true;
    
    try {
        // Simulate form submission (in production, replace with actual API call)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Success
        button.textContent = '✓ Message Sent!';
        button.style.background = 'linear-gradient(135deg, #00d4ff, #0099cc)';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            button.style.background = '';
        }, 3000);
        
    } catch (error) {
        button.textContent = '✗ Error sending message';
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 3000);
    }
});

/* ===========================
   SMOOTH SCROLL NAVIGATION
   =========================== */

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

/* ===========================
   HOVER EFFECTS FOR PROJECT CARDS
   =========================== */

// Tilt effect for project cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

/* ===========================
   ACTIVE NAVIGATION LINK
   =========================== */

window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

/* ===========================
   PARALLAX EFFECT
   =========================== */

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const blobs = document.querySelectorAll('.gradient-blob');
    
    blobs.forEach((blob, index) => {
        const speed = 0.5 + (index * 0.1);
        blob.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

/* ===========================
   ANIMATED COUNTER
   =========================== */

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/* ===========================
   BUTTON RIPPLE EFFECT
   =========================== */

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

/* ===========================
   TYPING ANIMATION FOR HERO
   =========================== */

function typewriterEffect(element, texts, speed = 100, delayBetween = 2000) {
    let currentIndex = 0;
    let currentText = '';
    let isDeleting = false;
    
    function type() {
        const currentWords = texts[currentIndex % texts.length];
        
        if (isDeleting) {
            currentText = currentWords.substring(0, currentText.length - 1);
        } else {
            currentText = currentWords.substring(0, currentText.length + 1);
        }
        
        element.textContent = currentText;
        
        if (!isDeleting && currentText === currentWords) {
            isDeleting = true;
            setTimeout(type, delayBetween);
        } else if (isDeleting && currentText === '') {
            isDeleting = false;
            currentIndex++;
            setTimeout(type, speed);
        } else {
            setTimeout(type, isDeleting ? speed / 2 : speed);
        }
    }
    
    type();
}

/* ===========================
   FORM INPUT ANIMATION
   =========================== */

document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

/* ===========================
   LAZY LOAD IMAGES
   =========================== */

function lazyLoadImages() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

lazyLoadImages();

/* ===========================
   SMOOTH SECTION TRANSITIONS
   =========================== */

function handleSectionIntersection() {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        sectionObserver.observe(section);
    });
}

handleSectionIntersection();

/* ===========================
   THEME COLOR CYCLE
   =========================== */

// Optional: Add theme color cycling
const colorSchemes = [
    { primary: '#00d4ff', accent: '#ff006e' },
    { primary: '#7c3aed', accent: '#ec4899' },
    { primary: '#06b6d4', accent: '#f43f5e' }
];

// Uncomment to enable color cycling
// let currentColorScheme = 0;
// setInterval(() => {
//     currentColorScheme = (currentColorScheme + 1) % colorSchemes.length;
//     const scheme = colorSchemes[currentColorScheme];
//     document.documentElement.style.setProperty('--primary-color', scheme.primary);
//     document.documentElement.style.setProperty('--accent-color', scheme.accent);
// }, 30000);

/* ===========================
   KEYBOARD NAVIGATION
   =========================== */

document.addEventListener('keydown', (e) => {
    // Close mobile menu on escape
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Navigate sections with arrow keys
    if (e.key === 'ArrowDown') {
        window.scrollBy(0, window.innerHeight);
    } else if (e.key === 'ArrowUp') {
        window.scrollBy(0, -window.innerHeight);
    }
});

/* ===========================
   SCROLL TO TOP BUTTON
   =========================== */

function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
        border: none;
        color: var(--background);
        font-size: 20px;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'flex';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

createScrollToTopButton();

/* ===========================
   INTERSECTION OBSERVER FOR STATS
   =========================== */

function observeStats() {
    const stats = document.querySelectorAll('[data-count]');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const count = entry.target.dataset.count;
                animateCounter(entry.target, parseInt(count));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => statsObserver.observe(stat));
}

observeStats();

/* ===========================
   PERFORMANCE OPTIMIZATION
   =========================== */

// Debounce function
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ===========================
   EVENT LISTENERS OPTIMIZATION
   =========================== */

// Use throttled scroll listener
const handleScroll = throttle(() => {
    // Scroll logic here
}, 100);

window.addEventListener('scroll', handleScroll);

/* ===========================
   PRELOAD RESOURCES
   =========================== */

function preloadResources() {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = 'fonts/';
    document.head.appendChild(link);
}

/* ===========================
   ACCESSIBILITY ENHANCEMENTS
   =========================== */

// Add keyboard focus indicators
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

/* ===========================
   INITIALIZE ON LOAD
   =========================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize typewriter effect (optional)
    // const heroTitle = document.querySelector('.hero-title');
    // typewriterEffect(heroTitle, ['Creative Full-Stack Developer'], 50, 3000);
    
    // Preload resources
    preloadResources();
    
    // Setup form validation
    setupFormValidation();
    
    // Log initialization
    console.log('Portfolio initialized successfully');
});

/* ===========================
   FORM VALIDATION
   =========================== */

function setupFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('input', (e) => {
        const input = e.target;
        if (input.classList.contains('form-input')) {
            if (input.type === 'email') {
                const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
                input.style.borderColor = isValid ? '#00d4ff' : '#ff006e';
            }
        }
    });
}

/* ===========================
   EXPORT FUNCTIONS FOR EXTERNAL USE
   =========================== */

window.portfolioUtils = {
    animateCounter,
    debounce,
    throttle,
    lazyLoadImages
};

console.log('Portfolio.js loaded successfully');
