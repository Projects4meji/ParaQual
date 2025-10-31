// Main JavaScript for ParaQual Website

document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effect with smooth transition
    const navbar = document.getElementById('mainNavbar');
    const heroSection = document.querySelector('.modern-hero-section');
    
    function updateNavbar() {
        if (!navbar) return;
        
        const heroHeight = heroSection ? heroSection.offsetHeight : 200;
        const scrollPosition = window.pageYOffset;
        
        if (scrollPosition > heroHeight - 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    }
    
    // Check on page load
    updateNavbar();
    
    // Listen for scroll events
    window.addEventListener('scroll', updateNavbar);

    // Smooth scrolling for anchor links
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

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Add fade-in class to cards and sections
    document.addEventListener('DOMContentLoaded', function() {
        const cards = document.querySelectorAll('.card, .feature-card, .section');
        cards.forEach((card, index) => {
            card.classList.add('fade-in');
            card.style.animationDelay = `${index * 0.1}s`;
        });
    });

    // FAQ accordion functionality
    const faqHeaders = document.querySelectorAll('.faq-header');
    faqHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const collapse = this.querySelector('[data-bs-target]');
            const targetId = collapse.getAttribute('data-bs-target');
            const targetElement = document.querySelector(targetId);
            
            // Close other open FAQs
            faqHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherCollapse = otherHeader.querySelector('[data-bs-target]');
                    const otherTargetId = otherCollapse.getAttribute('data-bs-target');
                    const otherTargetElement = document.querySelector(otherTargetId);
                    
                    if (otherTargetElement.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(otherTargetElement, {
                            toggle: false
                        });
                        bsCollapse.hide();
                    }
                }
            });
        });
    });

    // Form validation and enhancement
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Add focus/blur effects
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });

            // Real-time validation
            input.addEventListener('input', function() {
                validateField(this);
            });
        });
    });

    // Field validation function
    function validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        const required = field.hasAttribute('required');
        
        // Remove previous validation classes
        field.classList.remove('is-valid', 'is-invalid');
        
        if (required && !value) {
            field.classList.add('is-invalid');
            return false;
        }
        
        if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.classList.add('is-invalid');
                return false;
            }
        }
        
        field.classList.add('is-valid');
        return true;
    }

    // Loading animation for form submissions
    const submitButtons = document.querySelectorAll('button[type="submit"]');
    submitButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const form = this.closest('form');
            if (form && form.checkValidity()) {
                this.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
                this.disabled = true;
            }
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }
    });

    // Counter animation
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60 FPS
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = Math.floor(current);
            }, 16);
        });
    }

    // Trigger counter animation when in view
    const countersObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                countersObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const counterSection = document.querySelector('.counters-section');
    if (counterSection) {
        countersObserver.observe(counterSection);
    }

    // Inject CSS to ensure our styles override any existing styles
    const style = document.createElement('style');
    style.textContent = `
        .custom-cursor {
            background: linear-gradient(135deg, #4c1d95, #dc2626) !important;
            background-image: linear-gradient(135deg, #4c1d95, #dc2626) !important;
        }
        button.back-to-top,
        .back-to-top {
            background: linear-gradient(135deg, #4c1d95, #dc2626) !important;
            background-image: linear-gradient(135deg, #4c1d95, #dc2626) !important;
            box-shadow: 0 8px 25px rgba(76, 29, 149, 0.4) !important;
            border: none !important;
        }
        button.back-to-top:hover,
        .back-to-top:hover {
            background: linear-gradient(135deg, #dc2626, #4c1d95) !important;
            background-image: linear-gradient(135deg, #dc2626, #4c1d95) !important;
            box-shadow: 0 12px 35px rgba(220, 38, 38, 0.5) !important;
        }
    `;
    document.head.appendChild(style);

    // Custom cursor effect (optional enhancement)
    if (window.innerWidth > 768) {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        
        // Set styles individually to ensure they apply
        cursor.style.position = 'fixed';
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
        cursor.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
        cursor.style.borderRadius = '50%';
        cursor.style.pointerEvents = 'none';
        cursor.style.zIndex = '9999';
        cursor.style.transition = 'transform 0.1s ease';
        cursor.style.opacity = '0.8';
        cursor.style.boxShadow = '0 0 20px rgba(76, 29, 149, 0.5)';
        
        document.body.appendChild(cursor);

        // Force apply the gradient after cursor is added to DOM
        setTimeout(() => {
            cursor.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
            cursor.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
        }, 100);

        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
        });

        // Cursor effects on hover
        const hoverElements = document.querySelectorAll('a, button, .card, .btn, .course-card, .why-feature-card, .footer-link, .social-link');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.setProperty('background', 'linear-gradient(135deg, #dc2626, #4c1d95)', 'important');
                cursor.style.setProperty('background-image', 'linear-gradient(135deg, #dc2626, #4c1d95)', 'important');
                cursor.style.boxShadow = '0 0 30px rgba(220, 38, 38, 0.7)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
                cursor.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
                cursor.style.boxShadow = '0 0 20px rgba(76, 29, 149, 0.5)';
            });
        });
    }

    // Back to top button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    
    // Set styles individually to ensure they apply
    backToTop.style.position = 'fixed';
    backToTop.style.bottom = '30px';
    backToTop.style.right = '30px';
    backToTop.style.width = '55px';
    backToTop.style.height = '55px';
    backToTop.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
    backToTop.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
    backToTop.style.color = 'white';
    backToTop.style.border = 'none';
    backToTop.style.borderRadius = '50%';
    backToTop.style.cursor = 'pointer';
    backToTop.style.zIndex = '1000';
    backToTop.style.opacity = '0';
    backToTop.style.transform = 'translateY(100px)';
    backToTop.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    backToTop.style.boxShadow = '0 8px 25px rgba(76, 29, 149, 0.4)';
    backToTop.style.fontSize = '1.2rem';
    backToTop.style.display = 'flex';
    backToTop.style.alignItems = 'center';
    backToTop.style.justifyContent = 'center';
    
    document.body.appendChild(backToTop);

    // Force apply the gradient after element is added to DOM
    setTimeout(() => {
        backToTop.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
        backToTop.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
        backToTop.style.removeProperty('background-color');
    }, 100);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.transform = 'translateY(0)';
            // Force apply gradient on scroll
            backToTop.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
            backToTop.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
            backToTop.style.removeProperty('background-color');
            backToTop.style.boxShadow = '0 8px 25px rgba(76, 29, 149, 0.4)';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.transform = 'translateY(100px)';
        }
    });

    // Back to top button hover effects
    backToTop.addEventListener('mouseenter', function() {
        this.style.setProperty('background', 'linear-gradient(135deg, #dc2626, #4c1d95)', 'important');
        this.style.setProperty('background-image', 'linear-gradient(135deg, #dc2626, #4c1d95)', 'important');
        this.style.removeProperty('background-color');
        this.style.transform = 'translateY(-5px) scale(1.1)';
        this.style.boxShadow = '0 12px 35px rgba(220, 38, 38, 0.5)';
    });

    backToTop.addEventListener('mouseleave', function() {
        if (window.pageYOffset > 300) {
            this.style.setProperty('background', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
            this.style.setProperty('background-image', 'linear-gradient(135deg, #4c1d95, #dc2626)', 'important');
            this.style.removeProperty('background-color');
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 25px rgba(76, 29, 149, 0.4)';
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
