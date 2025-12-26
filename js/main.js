/**
 * BUY SUN - Main JavaScript
 * Основная логика сайта
 */

(function() {
    'use strict';

    // ========================================
    // DOM Elements
    // ========================================
    const header = document.getElementById('header');
    const burger = document.getElementById('burger');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavClose = document.getElementById('mobileNavClose');
    const mobileContactBtn = document.getElementById('mobileContactBtn');
    const popupOverlay = document.getElementById('popupOverlay');
    const popupClose = document.getElementById('popupClose');
    const contactBtn = document.getElementById('contactBtn');
    const contactForm = document.getElementById('contactForm');
    const ctaFinalForm = document.getElementById('ctaFinalForm');
    const lightbox = document.getElementById('lightbox');
    const partnersRow1 = document.getElementById('partnersRow1');
    const partnersRow2 = document.getElementById('partnersRow2');
    const partnersRow3 = document.getElementById('partnersRow3');
    const galleryGrid = document.getElementById('galleryGrid');
    const heroTitleText = document.getElementById('heroTitleText');

    // ========================================
    // Header Scroll Effect
    // ========================================
    let ticking = false;
    
    function handleHeaderScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const heroSection = document.getElementById('hero');
                const heroHeight = heroSection ? heroSection.offsetHeight : 750;
                
                if (window.scrollY > heroHeight - 100) {
                    header.classList.add('header--scrolled');
                } else {
                    header.classList.remove('header--scrolled');
                }
                
                ticking = false;
            });
            
            ticking = true;
        }
    }

    // ========================================
    // Mobile Menu
    // ========================================
    function toggleMobileMenu() {
        burger.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        
        // Update ARIA
        const isExpanded = burger.classList.contains('active');
        burger.setAttribute('aria-expanded', isExpanded);
    }

    function closeMobileMenu() {
        burger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        burger.setAttribute('aria-expanded', 'false');
    }

    // ========================================
    // Smooth Scroll
    // ========================================
    function smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            const headerHeight = header.offsetHeight;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // ========================================
    // Popup Form
    // ========================================
    function openPopup() {
        if (!popupOverlay) return;
        
        // Показываем overlay
        popupOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Небольшая задержка для плавного появления overlay
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                popupOverlay.classList.add('active');
            });
        });
    }

    function closePopup() {
        if (!popupOverlay) return;
        
        // Убираем класс active для анимации закрытия
        popupOverlay.classList.remove('active');
        
        // Ждем завершения анимации перед скрытием
        setTimeout(() => {
            popupOverlay.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }

    // ========================================
    // Google Apps Script Web App URL
    // ========================================
    const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbzkpfWqN-uOzlHZD7I71ww78wrAQfTjOnEU67A_d88Qla3oMmKKfwy3Zojy6X-tp7-0/exec';

    // ========================================
    // Form Validation & Submission
    // ========================================
    function validateForm(form) {
        let isValid = true;
        const inputs = form.querySelectorAll('.form__input[required]');
        
        inputs.forEach(input => {
            const errorEl = input.parentElement.querySelector('.form__error');
            
            // Clear previous errors
            input.classList.remove('error');
            if (errorEl) errorEl.classList.remove('visible');
            
            // Check if field is empty
            if (!input.value.trim()) {
                input.classList.add('error');
                if (errorEl) errorEl.classList.add('visible');
                isValid = false;
                return;
            }
            
            // Phone validation - simplified and more flexible
            if (input.type === 'tel' && input.value.trim()) {
                // Remove all non-digit characters for validation
                const phoneDigits = input.value.replace(/\D/g, '');
                
                // Check if we have at least 10 digits (minimum for valid phone)
                // Allow formats like: +7 (777) 777-77-77, 87777777777, etc.
                if (phoneDigits.length < 10) {
                    input.classList.add('error');
                    if (errorEl) errorEl.classList.add('visible');
                    isValid = false;
                }
            }
        });
        
        return isValid;
    }

    /**
     * Format phone number to +7XXXXXXXXXX format
     * @param {string} phone - Phone number in any format
     * @returns {string} - Formatted phone number (+77079401755)
     */
    function formatPhoneNumber(phone) {
        // Remove all non-digit characters
        let digits = phone.replace(/\D/g, '');
        
        // If starts with 7 or 8, replace with +7
        if (digits.startsWith('7')) {
            return '+7' + digits.substring(1);
        } else if (digits.startsWith('8')) {
            return '+7' + digits.substring(1);
        } else if (digits.length > 0) {
            // If doesn't start with 7 or 8, add +7
            return '+7' + digits;
        }
        
        return phone; // Return original if empty
    }

    /**
     * Send form data to Google Apps Script Web App
     * @param {Object} data - Form data object
     * @returns {Promise} - Fetch promise
     */
    function sendToGoogleSheets(data) {
        const formData = new FormData();

        Object.keys(data).forEach(key => {
            if (data[key]) {
                formData.append(key, data[key]);
            }
        });

        return fetch(GOOGLE_SHEETS_URL, {
            method: "POST",
            body: formData
        });
    }


    // ========================================
    // Phone Mask
    // ========================================
    function applyPhoneMask(input) {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }
                
                let formatted = '+7 ';
                if (value.length > 0) {
                    formatted += '(' + value.substring(0, 3);
                }
                if (value.length >= 3) {
                    formatted += ') ' + value.substring(3, 6);
                }
                if (value.length >= 6) {
                    formatted += '-' + value.substring(6, 8);
                }
                if (value.length >= 8) {
                    formatted += '-' + value.substring(8, 10);
                }
                
                e.target.value = formatted;
            } else {
                // If all digits deleted, clear the field
                e.target.value = '';
            }
        });
        
        // Handle backspace to skip formatting characters
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace') {
                const cursorPosition = e.target.selectionStart;
                const value = e.target.value;
                
                // If cursor is right after a formatting character, delete the digit before it
                if (cursorPosition > 0 && cursorPosition <= value.length) {
                    const charBefore = value[cursorPosition - 1];
                    
                    // If the character before cursor is a formatting character (space, bracket, dash)
                    if (!/\d/.test(charBefore) && charBefore !== '+') {
                        e.preventDefault();
                        
                        // Find the previous digit
                        let digitIndex = -1;
                        for (let i = cursorPosition - 2; i >= 0; i--) {
                            if (/\d/.test(value[i])) {
                                digitIndex = i;
                                break;
                            }
                        }
                        
                        if (digitIndex >= 0) {
                            // Remove the digit
                            let newValue = value.substring(0, digitIndex) + value.substring(digitIndex + 1);
                            e.target.value = newValue;
                            
                            // Trigger input to reformat
                            setTimeout(() => {
                                e.target.dispatchEvent(new Event('input'));
                                // Position cursor after the formatting character
                                let newPos = cursorPosition - 1;
                                if (newPos > e.target.value.length) {
                                    newPos = e.target.value.length;
                                }
                                e.target.setSelectionRange(newPos, newPos);
                            }, 0);
                        }
                    }
                }
            }
        });
    }

    // ========================================
    // Lightbox Gallery
    // ========================================
    let currentImageIndex = 0;
    let galleryImages = [];

    function openLightbox(index) {
        currentImageIndex = index;
        const img = lightbox.querySelector('.lightbox__image');
        img.src = galleryImages[currentImageIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        currentImageIndex += direction;
        
        if (currentImageIndex < 0) {
            currentImageIndex = galleryImages.length - 1;
        } else if (currentImageIndex >= galleryImages.length) {
            currentImageIndex = 0;
        }
        
        const img = lightbox.querySelector('.lightbox__image');
        img.src = galleryImages[currentImageIndex];
    }

    // ========================================
    // Load Partners
    // ========================================
    function loadPartners() {
        const partners = [
            'adalya_hotel-450x450.jpg',
            'calista_rdy-min-450x.png',
            'ela_rdy-min-450x450.png',
            'euphoria_rdy-min-450.png',
            'kempinski_hotel-450x.jpg',
            'kirman_rdy-min-450x4.png',
            'limak_rdy-min-450x45.png',
            'maxxroyal_ready-min-.png',
            'megasaray_hotel-min-.png',
            'port_hotel-min-450x4.png',
            'robinson_hotel-min-4.png',
            'sunis_rdy-min-450x45.png',
            'the_x_hotel-450x450.jpg',
            'trendy_rdy-min-450x4.png',
            'von_resort-450x450.jpg',
            'voyage_hotel-450x450.jpg'
        ];

        // Функция для создания дублированного набора логотипов
        function createPartnerSet(container) {
            if (!container) return;
            
            // Дублируем массив 2 раза для seamless анимации
            const duplicatedPartners = [...partners, ...partners];
            
            duplicatedPartners.forEach(partner => {
                const div = document.createElement('div');
                div.className = 'partner-logo';
                div.innerHTML = `<img src="assets/images/${partner}" alt="Partner Hotel" loading="lazy">`;
                container.appendChild(div);
            });
        }

        // Заполняем все 3 строки
        createPartnerSet(partnersRow1);
        createPartnerSet(partnersRow2);
        createPartnerSet(partnersRow3);
    }

    // ========================================
    // Load Gallery - New Gallery with static images
    // ========================================
    function loadGallery() {
        // New gallery uses static HTML, no dynamic loading needed
        // Animation is handled by Intersection Observer
    }

    // ========================================
    // Lazy Loading Images
    // ========================================
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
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
    }

    // ========================================
    // Animation on Scroll
    // ========================================
    function initScrollAnimations() {
        if ('IntersectionObserver' in window) {
            const animateObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    }
                });
            }, {
                threshold: 0.1
            });

            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                animateObserver.observe(el);
            });

            // Who Am I Section Animation
            const whoAmIWrapper = document.querySelector('.who-am-i__wrapper');
            if (whoAmIWrapper) {
                const whoAmIObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('in-view');
                            whoAmIObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.2,
                    rootMargin: '0px 0px -50px 0px'
                });

                whoAmIObserver.observe(whoAmIWrapper);
            }

            // Why Buy Sun Section Animation
            const whyBuySunTitle = document.querySelector('.why-buy-sun__title');
            const whyBuySunItems = document.querySelectorAll('.why-buy-sun__item');
            
            if (whyBuySunTitle || whyBuySunItems.length > 0) {
                const whyBuySunObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('in-view');
                            whyBuySunObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.2,
                    rootMargin: '0px 0px -100px 0px'
                });

                if (whyBuySunTitle) {
                    whyBuySunObserver.observe(whyBuySunTitle);
                }
                
                whyBuySunItems.forEach(item => {
                    whyBuySunObserver.observe(item);
                });
            }

            // CTA Final Section Animation
            const ctaFinalCard = document.querySelector('.cta-final__card');
            if (ctaFinalCard) {
                const ctaFinalObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('in-view');
                            ctaFinalObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.2,
                    rootMargin: '0px 0px -50px 0px'
                });

                ctaFinalObserver.observe(ctaFinalCard);
            }

            // Gallery New Section Animation
            const galleryItems = document.querySelectorAll('.gallery-new__item');
            if (galleryItems.length > 0) {
                const galleryObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry, index) => {
                        if (entry.isIntersecting) {
                            // Добавляем небольшую задержку для каждого элемента
                            setTimeout(() => {
                                entry.target.classList.add('in-view');
                            }, index * 50);
                            galleryObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });

                galleryItems.forEach(item => {
                    galleryObserver.observe(item);
                });
            }

            // Pricing cards animation
            const pricingCards = document.querySelectorAll('.pricing__card');
            if (pricingCards.length > 0) {
                const pricingObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry, index) => {
                        if (entry.isIntersecting) {
                            // Добавляем небольшую задержку для каждой карточки
                            setTimeout(() => {
                                entry.target.classList.add('in-view');
                            }, index * 80);
                            pricingObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });

                pricingCards.forEach(card => {
                    pricingObserver.observe(card);
                });
            }

            // Benefits cards animation
            const benefitsCards = document.querySelectorAll('.benefits__card');
            if (benefitsCards.length > 0) {
                const benefitsObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry, index) => {
                        if (entry.isIntersecting) {
                            setTimeout(() => {
                                entry.target.classList.add('in-view');
                            }, index * 100);
                            benefitsObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });

                benefitsCards.forEach(card => {
                    benefitsObserver.observe(card);
                });
            }

            // Included items animation
            const includedItems = document.querySelectorAll('.included__item');
            if (includedItems.length > 0) {
                const includedObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry, index) => {
                        if (entry.isIntersecting) {
                            setTimeout(() => {
                                entry.target.classList.add('in-view');
                            }, index * 60);
                            includedObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });

                includedItems.forEach(item => {
                    includedObserver.observe(item);
                });
            }

            // Employer provides cards animation
            const employerCards = document.querySelectorAll('.employer-provides__card');
            if (employerCards.length > 0) {
                const employerObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry, index) => {
                        if (entry.isIntersecting) {
                            setTimeout(() => {
                                entry.target.classList.add('in-view');
                            }, index * 70);
                            employerObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                });

                employerCards.forEach(card => {
                    employerObserver.observe(card);
                });
            }

            // Footer New Section Animation
            const footerNewContainer = document.querySelector('.footer-new__container');
            if (footerNewContainer) {
                const footerObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('in-view');
                            footerObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.2,
                    rootMargin: '0px 0px -50px 0px'
                });

                footerObserver.observe(footerNewContainer);
            }
        }
    }

    // ========================================
    // Event Listeners
    // ========================================
    function initEventListeners() {
        // Scroll
        window.addEventListener('scroll', handleHeaderScroll);
        
        // Mobile menu
        if (burger) {
            burger.addEventListener('click', toggleMobileMenu);
        }
        
        // Mobile nav close button
        if (mobileNavClose) {
            mobileNavClose.addEventListener('click', closeMobileMenu);
        }
        
        // Mobile contact button
        if (mobileContactBtn) {
            mobileContactBtn.addEventListener('click', () => {
                closeMobileMenu();
                openPopup();
            });
        }
        
        // Popup
        document.querySelectorAll('[data-popup="open"]').forEach(btn => {
            btn.addEventListener('click', openPopup);
        });
        
        if (contactBtn) {
            contactBtn.addEventListener('click', openPopup);
        }
        
        if (popupClose) {
            popupClose.addEventListener('click', closePopup);
        }
        
        if (popupOverlay) {
            popupOverlay.addEventListener('click', (e) => {
                if (e.target === popupOverlay) {
                    closePopup();
                }
            });
        }
        
        // Form
        if (contactForm) {
            contactForm.addEventListener("submit", function (e) {
                e.preventDefault();

                // Format phone number to +7XXXXXXXXXX format
                const rawPhone = this.phone.value.trim();
                const formattedPhone = formatPhoneNumber(rawPhone);

                const formData = {
                    name: this.name.value.trim(),
                    phone: formattedPhone,
                    source: "popup-form"
                };

                // Лог данных перед отправкой
                console.log("Отправка данных формы:", formData);
                console.log("Имя:", formData.name);
                console.log("Телефон (отформатированный):", formData.phone);
                console.log("Источник:", formData.source);

                sendToGoogleSheets(formData)
                .then(() => {
                    console.log("Данные успешно отправлены");
                    const successEl = document.querySelector(".form__success");
                    if (successEl) {
                        successEl.style.display = "block";
                        successEl.classList.add('visible');
                    }
                    this.reset();
                })
                .catch(() => {
                    console.error("Ошибка при отправке данных");
                    alert("Ошибка отправки. Попробуйте позже.");
                });
            });
            
            // Clear errors on input
            const formInputs = contactForm.querySelectorAll('.form__input');
            formInputs.forEach(input => {
                input.addEventListener('input', function() {
                    // Clear error state when user starts typing
                    this.classList.remove('error');
                    const errorEl = this.parentElement.querySelector('.form__error');
                    if (errorEl) {
                        errorEl.classList.remove('visible');
                    }
                });
            });
            
            const phoneInput = contactForm.querySelector('input[type="tel"]');
            if (phoneInput) {
                applyPhoneMask(phoneInput);
            }
        }
        
        // CTA Final Form (Quick form - phone only)
        if (ctaFinalForm) {
            ctaFinalForm.addEventListener('submit', function(e) {
                e.preventDefault();

                const phoneInput = this.querySelector('input[type="tel"]');
                
                // Format phone number to +7XXXXXXXXXX format
                const rawPhone = phoneInput.value.trim();
                const formattedPhone = formatPhoneNumber(rawPhone);

                sendToGoogleSheets({
                    phone: formattedPhone,
                    source: "quick-form"
                })
                .then(() => {
                    alert("Заявка отправлена");
                    phoneInput.value = "";
                })
                .catch(() => {
                    alert("Ошибка отправки. Попробуйте позже.");
                });
            });
            
            // Apply phone mask to input
            const phoneInput = ctaFinalForm.querySelector('input[type="tel"]');
            if (phoneInput) {
                applyPhoneMask(phoneInput);
            }
        }
        
        // Lightbox
        if (lightbox) {
            lightbox.querySelector('.lightbox__close').addEventListener('click', closeLightbox);
            lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', () => navigateLightbox(-1));
            lightbox.querySelector('.lightbox__nav--next').addEventListener('click', () => navigateLightbox(1));
            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMobileMenu();
                closePopup();
                closeLightbox();
            }
            
            if (lightbox.classList.contains('active')) {
                if (e.key === 'ArrowLeft') {
                    navigateLightbox(-1);
                } else if (e.key === 'ArrowRight') {
                    navigateLightbox(1);
                }
            }
        });
    }

    // ========================================
    // Typewriter Animation
    // ========================================
    function initTypewriter() {
        if (!heroTitleText) return;
        
        const fullText = 'ПРИВЕТ! МЕНЯ ЗОВУТ\nАХМЕД И Я ОТПРАВЛЯЮ\nНА РАБОТУ ЛЮДЕЙ В\nПРЕМИАЛЬНЫЕ ОТЕЛИ\nТУРЦИИ!';
        const cursor = document.querySelector('.hero__title-cursor');
        let currentIndex = 0;
        
        function type() {
            if (currentIndex < fullText.length) {
                const currentText = fullText.substring(0, currentIndex + 1);
                // Replace newlines with <br> for HTML display
                heroTitleText.innerHTML = currentText.replace(/\n/g, '<br>');
                currentIndex++;
                
                // Natural typing speed variation (40-70ms per character)
                const baseSpeed = 50;
                const randomSpeed = baseSpeed + Math.random() * 30;
                setTimeout(type, randomSpeed);
            } else {
                // Text is complete, cursor keeps blinking via CSS
                if (cursor) {
                    cursor.style.animation = 'blink 1s infinite';
                }
            }
        }
        
        // Start typing after a short delay
        setTimeout(() => {
            type();
        }, 500);
    }

    // ========================================
    // How It Works - Visual Instructions
    // ========================================
    /**
     * Initialize visual "How it works" instruction block
     * Handles bilingual content switching and hover animations
     */
    function initResumeInstructions() {
        const howItWorks = document.querySelector('.how-it-works');
        if (!howItWorks) return; // Not on resume page

        const langButtons = howItWorks.querySelectorAll('.lang-toggle__btn');
        const i18nElements = howItWorks.querySelectorAll('[data-i18n-ru][data-i18n-en]');
        const ariaLiveLang = document.getElementById('ariaLiveLang');
        const stepCards = howItWorks.querySelectorAll('.step-card');

        // Get saved language or default to Russian
        let currentLang = localStorage.getItem('lang') || 'ru';

        /**
         * Apply language to all i18n elements
         */
        function applyLanguage(lang) {
            i18nElements.forEach(function(el) {
                const text = el.getAttribute(`data-i18n-${lang}`);
                if (text) {
                    // Handle HTML entities
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = text;
                    el.textContent = tempDiv.textContent || tempDiv.innerText || text;
                }
            });

            // Update button states
            langButtons.forEach(function(btn) {
                const isActive = btn.getAttribute('data-lang') === lang;
                btn.setAttribute('aria-pressed', isActive);
            });

            // Announce language change
            if (ariaLiveLang) {
                ariaLiveLang.textContent = lang === 'ru' ? 'Язык изменен на русский' : 'Language changed to English';
            }

            // Save preference
            localStorage.setItem('lang', lang);
            currentLang = lang;
        }

        /**
         * Handle language button clicks
         */
        langButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                applyLanguage(lang);
            });

            // Keyboard support
            btn.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });

        /**
         * Add hover animation class to step cards
         */
        stepCards.forEach(function(card) {
            card.addEventListener('mouseenter', function() {
                this.classList.add('hover-glow');
            });

            card.addEventListener('mouseleave', function() {
                this.classList.remove('hover-glow');
            });

            // Touch devices support
            card.addEventListener('touchstart', function() {
                this.classList.add('hover-glow');
            });

            card.addEventListener('touchend', function() {
                setTimeout(function() {
                    card.classList.remove('hover-glow');
                }, 300);
            });
        });

        // Apply initial language
        applyLanguage(currentLang);
    }

    // ========================================
    // Initialize
    // ========================================
    function init() {
        handleHeaderScroll();
        loadPartners();
        loadGallery();
        initLazyLoading();
        initScrollAnimations();
        initTypewriter();
        initEventListeners();
        initResumeInstructions();
        
        console.log('Easy Choice website initialized');
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
