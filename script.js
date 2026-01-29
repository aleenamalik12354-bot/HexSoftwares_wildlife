// ===================================
// Global Variables and State
// ===================================
let currentTestimonialIndex = 0;
let testimonialInterval;
const testimonials = document.querySelectorAll('.testimonial-card');

// ===================================
// DOM Content Loaded - Initialize Everything
// ===================================
document.addEventListener('DOMContentLoaded', function () {
    // Initialize all features
    initializeNavigation();
    initializeThemeToggle();
    initializeScrollAnimations();
    initializeBackToTop();
    initializeProgramFilters();
    initializeDonationForm();
    initializeContactForm();
    initializeEventsCarousel();
    initializeTestimonialsCarousel();
    initializeStatCounters();
    initializeProgressBar();
    initializeSmoothScroll();
});

// ===================================
// Navigation Functions
// ===================================
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu toggle
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', function () {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// Theme Toggle (Light/Dark Mode)
// ===================================
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.classList.toggle('dark-theme', currentTheme === 'dark');
    updateThemeIcon(currentTheme);

    // Theme toggle click handler
    themeToggle.addEventListener('click', function () {
        body.classList.toggle('dark-theme');
        const theme = body.classList.contains('dark-theme') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        updateThemeIcon(theme);
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');

    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===================================
// Scroll Animations
// ===================================
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with scroll-animate class
    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(element => observer.observe(element));
}

// ===================================
// Back to Top Button
// ===================================
function initializeBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Program Filters
// ===================================
function initializeProgramFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const programCards = document.querySelectorAll('.program-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter cards
            programCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    // Trigger animation
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===================================
// Donation Form
// ===================================
function initializeDonationForm() {
    const donateForm = document.getElementById('donateForm');
    const amountButtons = document.querySelectorAll('.amount-btn');
    const customAmountInput = document.getElementById('customAmount');
    const modal = document.getElementById('donationModal');
    const modalClose = document.getElementById('modalClose');
    const modalOk = document.getElementById('modalOk');

    let selectedAmount = 0;

    // Amount button selection
    amountButtons.forEach(button => {
        button.addEventListener('click', function () {
            amountButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            selectedAmount = parseInt(this.getAttribute('data-amount'));
            customAmountInput.value = '';
        });
    });

    // Custom amount input
    customAmountInput.addEventListener('input', function () {
        amountButtons.forEach(btn => btn.classList.remove('active'));
        selectedAmount = parseInt(this.value) || 0;
    });

    // Form submission
    donateForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const donorName = document.getElementById('donorName').value;
        const donorEmail = document.getElementById('donorEmail').value;
        const finalAmount = selectedAmount || parseInt(customAmountInput.value) || 0;

        if (finalAmount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }

        // Show confirmation modal
        document.getElementById('donationAmount').textContent = `$${finalAmount}`;
        document.getElementById('donorEmailDisplay').textContent = donorEmail;
        modal.classList.add('active');

        // Update progress bar (simulate)
        updateProgressBar(finalAmount);

        // Reset form
        donateForm.reset();
        amountButtons.forEach(btn => btn.classList.remove('active'));
        selectedAmount = 0;
    });

    // Close modal
    modalClose.addEventListener('click', function () {
        modal.classList.remove('active');
    });

    modalOk.addEventListener('click', function () {
        modal.classList.remove('active');
    });

    // Close modal on outside click
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// ===================================
// Contact Form
// ===================================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;

        // Simulate form submission
        alert(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you at ${email} soon.`);

        // Reset form
        contactForm.reset();
    });
}

// ===================================
// Events Carousel
// ===================================
function initializeEventsCarousel() {
    const carousel = document.getElementById('eventsCarousel');
    const prevBtn = document.getElementById('eventsPrev');
    const nextBtn = document.getElementById('eventsNext');

    if (!carousel || !prevBtn || !nextBtn) return;

    const scrollAmount = 400;

    prevBtn.addEventListener('click', function () {
        carousel.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', function () {
        carousel.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Auto-hide buttons at scroll boundaries
    carousel.addEventListener('scroll', function () {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;

        if (carousel.scrollLeft <= 0) {
            prevBtn.style.opacity = '0.5';
            prevBtn.style.cursor = 'not-allowed';
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.cursor = 'pointer';
        }

        if (carousel.scrollLeft >= maxScroll - 10) {
            nextBtn.style.opacity = '0.5';
            nextBtn.style.cursor = 'not-allowed';
        } else {
            nextBtn.style.opacity = '1';
            nextBtn.style.cursor = 'pointer';
        }
    });
}

// ===================================
// Testimonials Carousel
// ===================================
function initializeTestimonialsCarousel() {
    const carousel = document.getElementById('testimonialsCarousel');
    const prevBtn = document.getElementById('testimonialsPrev');
    const nextBtn = document.getElementById('testimonialsNext');
    const dotsContainer = document.getElementById('testimonialsDots');
    const cards = document.querySelectorAll('.testimonial-card');

    if (!carousel || !prevBtn || !nextBtn || cards.length === 0) return;

    let currentIndex = 0;
    const totalCards = cards.length;
    const cardsToShow = window.innerWidth <= 768 ? 1 : 2;
    const maxIndex = Math.ceil(totalCards / cardsToShow) - 1;

    // Create dots
    createDots();

    function createDots() {
        dotsContainer.innerHTML = '';
        const dotsCount = Math.ceil(totalCards / cardsToShow);
        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function updateCarousel() {
        const cardWidth = cards[0].offsetWidth;
        const gap = 32; // 2rem gap
        const scrollAmount = (cardWidth + gap) * cardsToShow * currentIndex;

        carousel.style.transform = `translateX(-${scrollAmount}px)`;

        // Update dots
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateCarousel();
    }

    prevBtn.addEventListener('click', function () {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', function () {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });

    // Auto-play
    startAutoPlay();

    function startAutoPlay() {
        testimonialInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % (maxIndex + 1);
            updateCarousel();
        }, 5000);
    }

    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        clearInterval(testimonialInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        startAutoPlay();
    });

    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            currentIndex = 0;
            createDots();
            updateCarousel();
        }, 250);
    });
}

// ===================================
// Animated Statistics Counter
// ===================================
function initializeStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                statNumbers.forEach(stat => {
                    animateCounter(stat);
                });
            }
        });
    }, observerOptions);

    if (statNumbers.length > 0) {
        observer.observe(statNumbers[0].parentElement.parentElement);
    }
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// ===================================
// Progress Bar Animation
// ===================================
function initializeProgressBar() {
    const progressFill = document.getElementById('progressFill');
    const raisedAmount = parseInt(document.getElementById('raisedAmount').textContent);
    const goalAmount = parseInt(document.getElementById('goalAmount').textContent);
    const percentage = (raisedAmount / goalAmount) * 100;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    progressFill.style.width = percentage + '%';
                }, 300);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (progressFill) {
        observer.observe(progressFill.parentElement);
    }
}

function updateProgressBar(donationAmount) {
    const raisedAmountElement = document.getElementById('raisedAmount');
    const goalAmountElement = document.getElementById('goalAmount');
    const progressFill = document.getElementById('progressFill');
    const progressPercentage = document.getElementById('progressPercentage');

    let currentRaised = parseInt(raisedAmountElement.textContent);
    const goal = parseInt(goalAmountElement.textContent);

    // Update raised amount
    currentRaised += donationAmount;
    raisedAmountElement.textContent = currentRaised.toLocaleString();

    // Update progress bar
    const newPercentage = Math.min((currentRaised / goal) * 100, 100);
    progressFill.style.width = newPercentage + '%';
    progressPercentage.textContent = Math.floor(newPercentage);
}

// ===================================
// Smooth Scrolling for Internal Links
// ===================================
function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll indicator in hero section
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function () {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = aboutSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// ===================================
// Newsletter Form
// ===================================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing! We'll send updates to ${email}`);
        this.reset();
    });
}

// ===================================
// Prevent Default on Placeholder Links
// ===================================
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
    });
});

// ===================================
// Console Welcome Message
// ===================================
console.log('%c🐾 Save The Wild - Animal Charity Organization', 'color: #2ecc71; font-size: 20px; font-weight: bold;');
console.log('%cThank you for visiting our website!', 'color: #3498db; font-size: 14px;');
console.log('%cWebsite developed with ❤️ for animals', 'color: #e74c3c; font-size: 12px;');
console.log('%c👩‍💻 Designed & Developed by: Aleena Malik', 'color: #2ecc71; font-size: 12px; font-weight: bold;');
