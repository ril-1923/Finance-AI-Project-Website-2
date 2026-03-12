// FinanceHub Pro - Enhanced JavaScript with Theme & Font Switching

document.addEventListener('DOMContentLoaded', function() {
    
    // Theme Management
    const themeSelector = document.querySelector('.theme-selector');
    const fontSelector = document.querySelector('.font-selector');
    const body = document.body;
    
    // Load saved theme and font
    const savedTheme = localStorage.getItem('financehub-theme') || 'default';
    const savedFont = localStorage.getItem('financehub-font') || 'poppins';
    
    applyTheme(savedTheme);
    applyFont(savedFont);
    
    // Theme switching
    themeSelector.addEventListener('click', function(e) {
        if (e.target.hasAttribute('data-theme')) {
            e.preventDefault();
            const theme = e.target.getAttribute('data-theme');
            applyTheme(theme);
            localStorage.setItem('financehub-theme', theme);
            
            // Add visual feedback
            showNotification(`Theme changed to ${e.target.textContent}`, 'success');
        }
    });
    
    // Font switching
    fontSelector.addEventListener('click', function(e) {
        if (e.target.hasAttribute('data-font')) {
            e.preventDefault();
            const font = e.target.getAttribute('data-font');
            applyFont(font);
            localStorage.setItem('financehub-font', font);
            
            // Add visual feedback
            showNotification(`Font changed to ${e.target.textContent}`, 'success');
        }
    });
    
    function applyTheme(theme) {
        // Remove all theme classes
        body.classList.remove('theme-default', 'theme-dark', 'theme-green', 'theme-purple', 'theme-orange');
        // Add selected theme
        body.classList.add(`theme-${theme}`);
        
        // Update theme selector button text
        const themeNames = {
            'default': 'Classic Blue',
            'dark': 'Dark Mode',
            'green': 'Emerald',
            'purple': 'Royal Purple',
            'orange': 'Sunset Orange'
        };
        
        const themeButton = themeSelector.querySelector('.dropdown-toggle');
        themeButton.innerHTML = `<i class="fas fa-palette me-1"></i> ${themeNames[theme]}`;
    }
    
    function applyFont(font) {
        // Remove all font classes
        body.classList.remove('font-poppins', 'font-playfair', 'font-montserrat', 'font-roboto', 'font-opensans');
        // Add selected font
        body.classList.add(`font-${font}`);
        
        // Update font selector button text
        const fontNames = {
            'poppins': 'Poppins',
            'playfair': 'Playfair Display',
            'montserrat': 'Montserrat',
            'roboto': 'Roboto',
            'opensans': 'Open Sans'
        };
        
        const fontButton = fontSelector.querySelector('.dropdown-toggle');
        fontButton.innerHTML = `<i class="fas fa-font me-1"></i> ${fontNames[font]}`;
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification alert alert-${type} position-fixed`;
        notification.style.cssText = `
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999;
            min-width: 300px;
            text-align: center;
            animation: slideDown 0.3s ease-out;
        `;
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close ms-2" onclick="this.parentElement.remove()"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideUp 0.3s ease-out';
                setTimeout(() => notification.remove(), 300);
            }
        }, 3000);
    }
    
    // Add notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translateX(-50%) translateY(0); opacity: 1; }
            to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Navbar scroll effect with theme awareness
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Enhanced smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    navbarToggler.click();
                }
            }
        });
    });

    // Enhanced counter animation for stats
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger counter animation for stats section
                if (entry.target.classList.contains('hero-stats')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .testimonial-card, .feature-item, .hero-stats').forEach(el => {
        observer.observe(el);
    });

    // Enhanced form validation and submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Enhanced validation
            const errors = [];
            
            if (!firstName) errors.push('First name is required');
            if (!lastName) errors.push('Last name is required');
            if (!email) errors.push('Email is required');
            if (!message) errors.push('Message is required');

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailRegex.test(email)) {
                errors.push('Please enter a valid email address');
            }

            // Phone validation (if provided)
            if (phone) {
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
                    errors.push('Please enter a valid phone number');
                }
            }

            if (errors.length > 0) {
                showNotification(errors.join('. '), 'danger');
                return;
            }

            // Simulate form submission with enhanced feedback
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending Message...';
            submitBtn.disabled = true;

            // Add loading state to form
            contactForm.style.opacity = '0.7';
            contactForm.style.pointerEvents = 'none';

            // Simulate API call with realistic delay
            setTimeout(() => {
                showNotification('Thank you for your message! Our team will contact you within 24 hours.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                contactForm.style.opacity = '1';
                contactForm.style.pointerEvents = 'auto';
                
                // Analytics tracking (placeholder)
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'form_submit', {
                        'event_category': 'Contact',
                        'event_label': service || 'General Inquiry'
                    });
                }
            }, 2000);
        });

        // Real-time form validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('id');
        let isValid = true;
        let message = '';

        // Remove existing validation classes
        field.classList.remove('is-valid', 'is-invalid');

        switch (fieldName) {
            case 'firstName':
            case 'lastName':
                if (!value) {
                    isValid = false;
                    message = 'This field is required';
                }
                break;
            case 'email':
                if (!value) {
                    isValid = false;
                    message = 'Email is required';
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    isValid = false;
                    message = 'Please enter a valid email';
                }
                break;
            case 'message':
                if (!value) {
                    isValid = false;
                    message = 'Message is required';
                } else if (value.length < 10) {
                    isValid = false;
                    message = 'Message should be at least 10 characters';
                }
                break;
        }

        field.classList.add(isValid ? 'is-valid' : 'is-invalid');
        
        // Show/hide feedback
        let feedback = field.parentNode.querySelector('.invalid-feedback');
        if (!isValid) {
            if (!feedback) {
                feedback = document.createElement('div');
                feedback.className = 'invalid-feedback';
                field.parentNode.appendChild(feedback);
            }
            feedback.textContent = message;
        } else if (feedback) {
            feedback.remove();
        }
    }

    // Enhanced newsletter subscription
    const newsletterBtn = document.querySelector('.newsletter-form .btn-accent');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', function() {
            const emailInput = this.previousElementSibling;
            const email = emailInput.value.trim();

            if (!email) {
                showNotification('Please enter your email address', 'warning');
                emailInput.focus();
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'danger');
                emailInput.focus();
                return;
            }

            // Simulate subscription
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            this.disabled = true;

            setTimeout(() => {
                showNotification('Successfully subscribed to our newsletter!', 'success');
                emailInput.value = '';
                this.innerHTML = originalText;
                this.disabled = false;
                
                // Analytics tracking (placeholder)
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'newsletter_signup', {
                        'event_category': 'Newsletter',
                        'event_label': 'Footer Subscription'
                    });
                }
            }, 1500);
        });

        // Allow Enter key for newsletter subscription
        const newsletterInput = document.querySelector('.newsletter-form input');
        if (newsletterInput) {
            newsletterInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    newsletterBtn.click();
                }
            });
        }
    }

    // Enhanced mobile menu functionality
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbarCollapse.contains(e.target) && !navbarToggler.contains(e.target)) {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });
    }

    // Enhanced lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loading');
                
                // Add loading placeholder
                img.style.filter = 'blur(5px)';
                img.addEventListener('load', function() {
                    this.style.filter = 'none';
                    this.style.transition = 'filter 0.3s ease';
                });
                
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Scroll to top functionality with theme awareness
    let scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'btn btn-primary position-fixed rounded-circle d-none scroll-to-top';
    scrollToTopBtn.style.cssText = `
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    scrollToTopBtn.setAttribute('title', 'Back to top');
    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll to top button with animation
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.remove('d-none');
                scrollToTopBtn.style.transform = 'scale(1)';
            } else {
                scrollToTopBtn.style.transform = 'scale(0)';
                setTimeout(() => {
                    scrollToTopBtn.classList.add('d-none');
                }, 300);
            }
        }, 100);
    });

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Enhanced service card interactions
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape') {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const navbarToggler = document.querySelector('.navbar-toggler');
                navbarToggler.click();
            }
        }
    });

    // Performance optimization: Debounce scroll events
    let ticking = false;
    
    function updateScrollEffects() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });

    // Add loading class to body when page loads
    document.body.classList.add('loading');

    // Initialize tooltips and popovers if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        // Initialize tooltips
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });

        // Initialize popovers
        const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
        popoverTriggerList.map(function (popoverTriggerEl) {
            return new bootstrap.Popover(popoverTriggerEl);
        });
    }

    // Console welcome message
    console.log(`
    🚀 FinanceHub Pro Website Loaded Successfully!
    
    Features:
    ✅ Multi-theme support (5 themes)
    ✅ Multiple font options (5 fonts)
    ✅ Mobile-optimized design
    ✅ Enhanced animations
    ✅ Form validation
    ✅ Accessibility features
    
    Current Theme: ${savedTheme}
    Current Font: ${savedFont}
    `);
});