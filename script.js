/**
 * TPO Bridge - Enhanced JavaScript
 * Bootstrap 3 + jQuery + GSAP Integration
 */

(function($) {
    'use strict';

    // ===================================
    // Smooth Scrolling
    // ===================================
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this.getAttribute('href'));
        if(target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });

    // ===================================
    // Navbar Background on Scroll
    // ===================================
    $(window).on('scroll', function() {
        var scroll = $(window).scrollTop();
        
        if (scroll >= 50) {
            $('.navbar-default').addClass('navbar-scrolled');
        } else {
            $('.navbar-default').removeClass('navbar-scrolled');
        }
        
        // Back to top button
        if (scroll > 300) {
            $('#backToTop').addClass('show');
        } else {
            $('#backToTop').removeClass('show');
        }
    });

    // ===================================
    // Back to Top Button
    // ===================================
    $('#backToTop').on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 800);
        return false;
    });

    // ===================================
    // Mobile Menu Toggle
    // ===================================
    $('.navbar-toggle').on('click', function() {
        $(this).toggleClass('active');
    });

    // Close mobile menu when clicking outside
    $(document).on('click', function(e) {
        var container = $('.navbar-collapse');
        if (!container.is(e.target) && container.has(e.target).length === 0) {
            container.collapse('hide');
        }
    });

    // ===================================
    // Animated Counters (Stats Section)
    // ===================================
    function animateCounter($element, target, duration) {
        var start = 0;
        var increment = target / (duration / 16); // 60 FPS
        
        var timer = setInterval(function() {
            start += increment;
            if (start >= target) {
                clearInterval(timer);
                start = target;
            }
            
            var displayValue = Math.floor(start);
            var text = $element.text();
            
            // Handle different formats
            if (text.includes('M')) {
                $element.text((displayValue / 1000000).toFixed(1) + 'M');
            } else if (text.includes('%')) {
                $element.text(displayValue + '%');
            } else if (text.includes('+')) {
                $element.text(displayValue + '+');
            } else {
                $element.text(displayValue);
            }
        }, 16);
    }

    // Trigger counter animation when in viewport
    var counterAnimated = false;
    $(window).on('scroll', function() {
        if (!counterAnimated) {
            var statsSection = $('.hero-stats');
            if (statsSection.length) {
                var scrollTop = $(window).scrollTop();
                var elementOffset = statsSection.offset().top;
                var windowHeight = $(window).height();
                
                if (scrollTop + windowHeight > elementOffset) {
                    counterAnimated = true;
                    
                    // Animate each stat
                    $('.stat-number').each(function() {
                        var $this = $(this);
                        var text = $this.text();
                        var value = 0;
                        
                        if (text.includes('M')) {
                            value = parseFloat(text) * 1000000;
                        } else if (text.includes('+')) {
                            value = parseInt(text.replace('+', ''));
                        } else if (text.includes('%')) {
                            value = parseInt(text.replace('%', ''));
                        } else {
                            value = parseInt(text);
                        }
                        
                        animateCounter($this, value, 2000);
                    });
                }
            }
        }
    });

    // ===================================
    // GSAP Animations
    // ===================================
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero elements animation
        gsap.from('.hero-title', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.2
        });

        gsap.from('.hero-subtitle', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.4
        });

        gsap.from('.hero-cta', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.6
        });

        gsap.from('.stat-item', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.2,
            delay: 0.8
        });

        // Get Started Cards Animation
        gsap.from('.get-started-card', {
            scrollTrigger: {
                trigger: '.get-started-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Features Animation
        gsap.from('.feature-item', {
            scrollTrigger: {
                trigger: '.features-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.6,
            y: 40,
            opacity: 0,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // Outcome Cards Animation
        gsap.from('.outcome-card', {
            scrollTrigger: {
                trigger: '.outcomes-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Client Logos Animation
        gsap.from('.client-logo', {
            scrollTrigger: {
                trigger: '.clients-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.5,
            scale: 0.8,
            opacity: 0,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });

        // Testimonial Animation
        gsap.from('.testimonial-card', {
            scrollTrigger: {
                trigger: '.testimonials-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        });

        // CTA Section Animation
        gsap.from('.cta-title', {
            scrollTrigger: {
                trigger: '.cta-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });

        gsap.from('.cta-subtitle', {
            scrollTrigger: {
                trigger: '.cta-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            delay: 0.2,
            ease: 'power3.out'
        });

        gsap.from('.cta-buttons', {
            scrollTrigger: {
                trigger: '.cta-section',
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            delay: 0.4,
            ease: 'power3.out'
        });
    }

    // ===================================
    // Bootstrap Carousel Enhancement
    // ===================================
    $('#testimonial-carousel').carousel({
        interval: 5000,
        pause: 'hover',
        wrap: true
    });

    // Add keyboard navigation
    $(document).on('keydown', function(e) {
        if ($('#testimonial-carousel').is(':visible')) {
            if (e.keyCode === 37) { // Left arrow
                $('#testimonial-carousel').carousel('prev');
            } else if (e.keyCode === 39) { // Right arrow
                $('#testimonial-carousel').carousel('next');
            }
        }
    });

    // ===================================
    // Form Validation (if forms exist)
    // ===================================
    $('form').on('submit', function(e) {
        var isValid = true;
        
        $(this).find('input[required], textarea[required], select[required]').each(function() {
            if (!$(this).val()) {
                isValid = false;
                $(this).addClass('error');
            } else {
                $(this).removeClass('error');
            }
        });
        
        // Email validation
        var emailFields = $(this).find('input[type="email"]');
        emailFields.each(function() {
            var email = $(this).val();
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailRegex.test(email)) {
                isValid = false;
                $(this).addClass('error');
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields correctly.');
        }
    });

    // ===================================
    // Lazy Loading Images
    // ===================================
    if ('IntersectionObserver' in window) {
        var imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ===================================
    // Dropdown Menu Enhancement
    // ===================================
    $('.dropdown').hover(
        function() {
            if ($(window).width() > 768) {
                $(this).addClass('open');
            }
        },
        function() {
            if ($(window).width() > 768) {
                $(this).removeClass('open');
            }
        }
    );

    // ===================================
    // Add Active Class to Current Page
    // ===================================
    var currentPath = window.location.pathname;
    $('.navbar-nav a').each(function() {
        var href = $(this).attr('href');
        if (href === currentPath) {
            $(this).parent().addClass('active');
        }
    });

    // ===================================
    // Tooltip & Popover Initialization
    // ===================================
    if ($.fn.tooltip) {
        $('[data-toggle="tooltip"]').tooltip();
    }
    
    if ($.fn.popover) {
        $('[data-toggle="popover"]').popover();
    }

    // ===================================
    // CTA Button Click Tracking (Analytics Ready)
    // ===================================
    $('.btn-primary, .btn-nav-cta').on('click', function() {
        var buttonText = $(this).text().trim();
        console.log('CTA Clicked:', buttonText);
        
        // Example: Google Analytics Event
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                'event_category': 'CTA',
                'event_label': buttonText
            });
        }
        
        // Example: Mixpanel Event
        if (typeof mixpanel !== 'undefined') {
            mixpanel.track('CTA Click', {
                'button_text': buttonText,
                'page': window.location.pathname
            });
        }
    });

    // ===================================
    // Performance: Debounce Function
    // ===================================
    function debounce(func, wait) {
        var timeout;
        return function() {
            var context = this;
            var args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    // Debounce scroll events
    var efficientScroll = debounce(function() {
        // Add any scroll-heavy operations here
    }, 100);

    $(window).on('scroll', efficientScroll);

    // ===================================
    // Page Load Complete
    // ===================================
    $(window).on('load', function() {
        // Hide loading spinner if exists
        $('.loader').fadeOut();
        
        // Trigger any load-dependent animations
        console.log('TPO Bridge loaded successfully');
    });

    // ===================================
    // Console Easter Egg
    // ===================================
    console.log('%cTPO Bridge', 'font-size: 30px; font-weight: bold; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
    console.log('%cThe Operating System for Modern Placement Cells', 'font-size: 14px; color: #667eea;');
    console.log('%cInterested in joining our team? Visit https://www.tpobridge.com/careers', 'font-size: 12px; color: #718096;');

})(jQuery);

// ===================================
// Export for Module Systems (if needed)
// ===================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {};
}
