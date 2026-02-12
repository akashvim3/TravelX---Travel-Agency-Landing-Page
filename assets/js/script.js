/**
 * TravelX - Professional Travel Agency Landing Page JavaScript
 * Author: Akash Vimal
 * Version: 2.0
 */

// ==========================================================================
// DOM Elements
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Preloader
    const preloader = document.getElementById('preloader');
    
    // Navigation
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenu = document.getElementById('closeMenu');
    const menu = document.getElementById('menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Back to Top
    const backToTop = document.getElementById('backToTop');
    
    // Search
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    // FAQ
    const faqItems = document.querySelectorAll('.faq-question');
    
    // Testimonials
    const testimonialTrack = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    
    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    
    // Toast
    const toast = document.getElementById('toast');
    
    // ==========================================================================
    // Preloader
    // ==========================================================================
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
            document.body.style.overflow = 'auto';
        }, 1500);
    });
    
    // ==========================================================================
    // Mobile Menu
    // ==========================================================================
    function openMenu() {
        menu.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMenuFn() {
        menu.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openMenu);
    }
    
    if (closeMenu) {
        closeMenu.addEventListener('click', closeMenuFn);
    }
    
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenuFn);
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('active')) {
            closeMenuFn();
        }
    });
    
    // ==========================================================================
    // Navbar Scroll Effect
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0, 64, 71, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // ==========================================================================
    // Back to Top Button
    // ==========================================================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ==========================================================================
    // Search Functionality
    // ==========================================================================
    if (searchInput && searchSuggestions) {
        const suggestions = searchSuggestions.querySelectorAll('li');
        
        searchInput.addEventListener('input', (e) => {
            const value = e.target.value.toLowerCase();
            
            if (value.length > 0) {
                searchSuggestions.hidden = false;
                
                suggestions.forEach(suggestion => {
                    const text = suggestion.textContent.toLowerCase();
                    if (text.includes(value)) {
                        suggestion.style.display = 'block';
                    } else {
                        suggestion.style.display = 'none';
                    }
                });
            } else {
                searchSuggestions.hidden = true;
            }
        });
        
        searchInput.addEventListener('blur', () => {
            setTimeout(() => {
                searchSuggestions.hidden = true;
            }, 200);
        });
        
        suggestions.forEach(suggestion => {
            suggestion.addEventListener('click', () => {
                searchInput.value = suggestion.textContent;
                searchSuggestions.hidden = true;
            });
        });
    }
    
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchInput.value.trim();
            
            if (query) {
                showToast(`Searching for: ${query}`, 'success');
                // In a real application, this would trigger an API call
                console.log('Search query:', query);
            } else {
                showToast('Please enter a destination', 'error');
            }
        });
    }
    
    // ==========================================================================
    // FAQ Accordion
    // ==========================================================================
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const faqItem = item.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').hidden = true;
            });
            
            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
                answer.hidden = false;
            }
        });
    });
    
    // ==========================================================================
    // Testimonials Slider
    // ==========================================================================
    let currentSlide = 0;
    let slidesPerView = 3;
    let totalSlides = 0;
    let autoPlayInterval;
    
    function initTestimonialsSlider() {
        const cards = testimonialTrack.querySelectorAll('.testimonial-card');
        totalSlides = cards.length;
        
        // Determine slides per view based on window width
        if (window.innerWidth < 768) {
            slidesPerView = 1;
        } else if (window.innerWidth < 992) {
            slidesPerView = 2;
        } else {
            slidesPerView = 3;
        }
        
        // Create dots
        dotsContainer.innerHTML = '';
        const dotsCount = Math.ceil(totalSlides / slidesPerView);
        
        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
        
        updateSlider();
    }
    
    function updateSlider() {
        const cardWidth = testimonialTrack.querySelector('.testimonial-card').offsetWidth;
        const gap = 32; // 2rem gap
        const offset = currentSlide * (cardWidth + gap) * slidesPerView;
        testimonialTrack.style.transform = `translateX(-${offset}px)`;
        
        // Update dots
        const dots = dotsContainer.querySelectorAll('.dot');
        const activeDot = Math.floor(currentSlide / (totalSlides / dots.length)) || 0;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === activeDot);
        });
    }
    
    function goToSlide(index) {
        const maxSlide = Math.max(0, totalSlides - slidesPerView);
        currentSlide = Math.min(index, maxSlide);
        updateSlider();
    }
    
    function nextSlide() {
        const maxSlide = Math.max(0, totalSlides - slidesPerView);
        currentSlide = currentSlide < maxSlide ? currentSlide + 1 : 0;
        updateSlider();
    }
    
    function prevSlide() {
        currentSlide = currentSlide > 0 ? currentSlide - 1 : Math.max(0, totalSlides - slidesPerView);
        updateSlider();
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        });
        
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });
    }
    
    // Pause on hover
    const slider = document.getElementById('testimonialsSlider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Initialize
    initTestimonialsSlider();
    startAutoPlay();
    
    // Reinitialize on resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(initTestimonialsSlider, 250);
    });
    
    // ==========================================================================
    // Contact Form
    // ==========================================================================
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            if (!data.name || !data.email || !data.message) {
                showToast('Please fill in all required fields', 'error');
                return;
            }
            
            if (!isValidEmail(data.email)) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    }
    
    // ==========================================================================
    // Newsletter Form
    // ==========================================================================
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = document.getElementById('newsletterEmail').value;
            
            if (!isValidEmail(email)) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate subscription
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Subscribing...';
            submitBtn.disabled = true;
            
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            showToast('Successfully subscribed to our newsletter!', 'success');
            newsletterForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    }
    
    // ==========================================================================
    // Toast Notifications
    // ==========================================================================
    function showToast(message, type = 'info') {
        const toastMessage = toast.querySelector('.toast-message');
        toastMessage.textContent = message;
        toast.className = 'toast';
        toast.classList.add(type);
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }
    
    // ==========================================================================
    // Utility Functions
    // ==========================================================================
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // ==========================================================================
    // GSAP Animations
    // ==========================================================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        // Home section animations
        gsap.from('.hero-badge', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.3
        });
        
        gsap.from('.hero-content h5', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.5
        });
        
        gsap.from('.hero-content h1', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.7
        });
        
        gsap.from('.hero-content p', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.9
        });
        
        gsap.from('.search-container', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 1.1
        });
        
        gsap.from('.hero-stats', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 1.3,
            stagger: 0.1
        });
        
        // Feature cards animation
        gsap.utils.toArray('.feature-card').forEach((card, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                duration: 0.8,
                y: 50,
                opacity: 0,
                ease: 'power3.out',
                delay: index * 0.15
            });
        });
        
        // About section animation
        gsap.from('.about-images', {
            scrollTrigger: {
                trigger: '.about',
                start: 'top 75%'
            },
            duration: 1,
            x: -50,
            opacity: 0,
            ease: 'power3.out'
        });
        
        gsap.from('.about-content', {
            scrollTrigger: {
                trigger: '.about',
                start: 'top 75%'
            },
            duration: 1,
            x: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.2
        });
        
        // Destinations animation
        gsap.from('.destinations-gallery .destination-card', {
            scrollTrigger: {
                trigger: '.destinations-gallery',
                start: 'top 80%'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.1
        });
        
        // Packages animation
        gsap.from('.package-card', {
            scrollTrigger: {
                trigger: '.packages-grid',
                start: 'top 80%'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.15
        });
        
        // Testimonials animation
        gsap.from('.testimonial-card', {
            scrollTrigger: {
                trigger: '.testimonials-slider',
                start: 'top 75%'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.1
        });
        
        // FAQ animation
        gsap.utils.toArray('.faq-item').forEach((item, index) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: '.faq',
                    start: 'top 80%'
                },
                duration: 0.6,
                y: 30,
                opacity: 0,
                ease: 'power2.out',
                delay: index * 0.1
            });
        });
        
        // Blog animation
        gsap.from('.blog-card', {
            scrollTrigger: {
                trigger: '.blog-grid',
                start: 'top 80%'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.1
        });
        
        // Newsletter animation
        gsap.from('.newsletter-content', {
            scrollTrigger: {
                trigger: '.newsletter',
                start: 'top 75%'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });
        
        // Contact section animation
        gsap.from('.contact-info', {
            scrollTrigger: {
                trigger: '.contact',
                start: 'top 75%'
            },
            duration: 0.8,
            x: -50,
            opacity: 0,
            ease: 'power3.out'
        });
        
        gsap.from('.contact-form-wrapper', {
            scrollTrigger: {
                trigger: '.contact',
                start: 'top 75%'
            },
            duration: 0.8,
            x: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.2
        });
        
        // Partners animation
        gsap.from('.partner-logo', {
            scrollTrigger: {
                trigger: '.partners',
                start: 'top 85%'
            },
            duration: 0.5,
            y: 20,
            opacity: 0,
            ease: 'power2.out',
            stagger: 0.1
        });
    }
    
    // ==========================================================================
    // Smooth Scroll for Anchor Links
    // ==========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ==========================================================================
    // Lazy Loading Images
    // ==========================================================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ==========================================================================
    // Counter Animation for Stats
    // ==========================================================================
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                element.textContent = target + (element.dataset.suffix || '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (element.dataset.suffix || '');
            }
        }, 16);
    }
    
    const stats = document.querySelectorAll('.stat-number');
    
    if (stats.length > 0 && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const value = parseInt(element.textContent);
                    
                    if (!element.classList.contains('animated')) {
                        element.classList.add('animated');
                        element.textContent = '0';
                        element.dataset.suffix = value.toString().replace(/[0-9]/g, '');
                        
                        animateCounter(element, value);
                    }
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => statsObserver.observe(stat));
    }
    
    // ==========================================================================
    // Partners Slider Animation
    // ==========================================================================
    const partnersTrack = document.querySelector('.partners-track');
    
    if (partnersTrack) {
        // Create infinite scrolling effect
        partnersTrack.innerHTML += partnersTrack.innerHTML;
        
        gsap.to(partnersTrack, {
            xPercent: -50,
            ease: 'none',
            duration: 20,
            repeat: -1
        });
    }
    
    // ==========================================================================
    // Console Welcome Message
    // ==========================================================================
    console.log('%c🌍 Welcome to TravelX!', 'font-size: 24px; font-weight: bold; color: #004047;');
    console.log('%cYour dream journey awaits. Let\'s explore the world together!', 'font-size: 14px; color: #666;');
});

// ==========================================================================
// Global Error Handler
// ==========================================================================
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.message);
    // In production, send error to logging service
});

// ==========================================================================
// Offline Detection
// ==========================================================================
window.addEventListener('online', () => {
    showToast('You\'re back online!', 'success');
});

window.addEventListener('offline', () => {
    showToast('You\'re offline. Some features may be limited.', 'error');
});
