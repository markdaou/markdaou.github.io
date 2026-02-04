// ============================================
// Navigation Toggle
// ============================================

// Contact form uses FormSubmit "Invisible email" token (data-formsubmit-id on form).
// Your email never appears in code or URLs. Get token: formsubmit.co → submit with your email → confirm → use the string they send you.

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // ============================================
    // Scroll Animations
    // ============================================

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

    // Observe all fade-in-up elements
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // ============================================
    // Typing Animation (reveals name then about)
    // ============================================

    const typingElement = document.querySelector('.typing-animation');
    const nameOutput = document.querySelector('.name-output');
    const aboutContainer = document.querySelector('.about-content-terminal');

    // defensive: ensure hidden at load (prevents flash if JS delayed)
    if (nameOutput) {
        nameOutput.classList.add('typing-hidden');
    }
    if (aboutContainer) {
        aboutContainer.classList.add('typing-hidden');
    }

    if (typingElement) {
        const text = typingElement.textContent;
        typingElement.textContent = '';
        typingElement.style.borderRight = '2px solid var(--accent-primary)';

        let cursorInterval1 = null;
        let cursorInterval2 = null;

        // start blinking cursor during first typing
        cursorInterval1 = setInterval(() => {
            typingElement.style.borderRight = 
                typingElement.style.borderRight === '2px solid var(--accent-primary)'
                ? '2px solid transparent'
                : '2px solid var(--accent-primary)';
        }, 500);

        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                typingElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // whoami finished typing, change color to finished immediately
                typingElement.classList.add('finished');
                
                // wait 500ms to simulate command execution time, then reveal name and start second typing
                setTimeout(() => {
                    // stop and remove cursor now that the output will appear
                    if (cursorInterval1) {
                        clearInterval(cursorInterval1);
                        cursorInterval1 = null;
                    }
                    typingElement.style.borderRight = 'none';

                    // Reveal name when whoami finished (after delay)
                    if (nameOutput) {
                        nameOutput.classList.remove('typing-hidden');
                        nameOutput.classList.add('typing-visible');
                    }

                    // Prepare second typing: reveal only the prompt with the name,
                    // wait 1s, then reveal command and start typing
                    const typingElement2 = document.querySelector('.typing-animation-2');
                    if (typingElement2) {
                        const parentLine = typingElement2.closest('.terminal-line');
                        const promptSpan = parentLine ? parentLine.querySelector('.prompt') : null;

                        // reveal only the prompt immediately (with the name)
                        if (promptSpan && promptSpan.classList.contains('typing-hidden')) {
                            promptSpan.classList.remove('typing-hidden');
                            promptSpan.classList.add('typing-visible');
                        }

                        // after 1s, reveal the command and start typing
                        setTimeout(() => {
                                if (typingElement2.classList.contains('typing-hidden')) {
                                    typingElement2.classList.remove('typing-hidden');
                                    typingElement2.classList.add('typing-visible');
                                }

                                // split verb and args so we can recolor only the verb after typing
                                const cmdVerb = typingElement2.querySelector('.cmd-verb');
                                const cmdArgs = typingElement2.querySelector('.cmd-args');
                                const verbText = cmdVerb ? (cmdVerb.dataset.text || '') : '';
                                const argsText = cmdArgs ? (cmdArgs.dataset.text || '') : '';

                                if (cmdVerb) cmdVerb.textContent = '';
                                if (cmdArgs) cmdArgs.textContent = '';
                                typingElement2.style.borderRight = '2px solid var(--accent-primary)';

                                // start blinking cursor for second typing
                                cursorInterval2 = setInterval(() => {
                                    typingElement2.style.borderRight = 
                                        typingElement2.style.borderRight === '2px solid var(--accent-primary)'
                                        ? '2px solid transparent'
                                        : '2px solid var(--accent-primary)';
                                }, 500);

                                let v = 0;
                                function typeVerb() {
                                    if (v < verbText.length) {
                                        if (cmdVerb) cmdVerb.textContent += verbText.charAt(v);
                                        v++;
                                        setTimeout(typeVerb, 100);
                                    } else {
                                        // verb finished typing, change color to finished immediately
                                        if (cmdVerb) cmdVerb.classList.add('finished');
                                        
                                        // after verb typed, type args
                                        let a = 0;
                                        function typeArgs() {
                                            if (a < argsText.length) {
                                                if (cmdArgs) cmdArgs.textContent += argsText.charAt(a);
                                                a++;
                                                setTimeout(typeArgs, 100);
                                            } else {
                                                // wait 500ms to simulate execution, then reveal about and remove cursor
                                                setTimeout(() => {
                                                    if (cursorInterval2) {
                                                        clearInterval(cursorInterval2);
                                                        cursorInterval2 = null;
                                                    }
                                                    typingElement2.style.borderRight = 'none';

                                                    // Reveal about when cat about.txt finished (after delay)
                                                    if (aboutContainer) {
                                                        aboutContainer.classList.remove('typing-hidden');
                                                        aboutContainer.classList.add('typing-visible');
                                                    }
                                                }, 500);
                                            }
                                        }
                                        typeArgs();
                                    }
                                }
                                typeVerb();
                        }, 1000);
                    }
                }, 500);
            }
        }

        // Start typing after a short delay
        setTimeout(typeWriter, 500);
    }

    // ============================================
    // Typing Animation for Projects/certifications Pages
    // ============================================

    const typingCdElement = document.querySelector('.typing-animation-cd');
    const typingLsElement = document.querySelector('.typing-animation-ls');
    const projectsList = document.querySelector('.projects-list-output');
    const certsList = document.querySelector('.certs-list-output');
    const promptElement = document.querySelector('.typing-hidden-prompt');

    if (typingCdElement && !document.querySelector('.typing-animation')) {
        // This is a projects/certifications page (not the home page)
        const cmdVerbElement = typingCdElement.querySelector('.cmd-verb');
        const cmdArgsElement = typingCdElement.querySelector('.cmd-args');
        const verbText = cmdVerbElement ? (cmdVerbElement.dataset.text || '') : '';
        const argsText = cmdArgsElement ? (cmdArgsElement.dataset.text || '') : '';

        if (cmdVerbElement) cmdVerbElement.textContent = '';
        if (cmdArgsElement) cmdArgsElement.textContent = '';
        
        // Start verb with finished class so it types in blue
        if (cmdVerbElement) cmdVerbElement.classList.add('finished');
        
        typingCdElement.style.borderRight = '2px solid var(--accent-primary)';

        let cursorInterval1 = null;
        let cursorInterval2 = null;

        // start blinking cursor during first typing
        cursorInterval1 = setInterval(() => {
            typingCdElement.style.borderRight = 
                typingCdElement.style.borderRight === '2px solid var(--accent-primary)'
                ? '2px solid transparent'
                : '2px solid var(--accent-primary)';
        }, 500);

        let v = 0;
        function typeVerb() {
            if (v < verbText.length) {
                if (cmdVerbElement) cmdVerbElement.textContent += verbText.charAt(v);
                v++;
                setTimeout(typeVerb, 100);
            } else {
                // after verb typed, type args
                let a = 0;
                function typeArgs() {
                    if (a < argsText.length) {
                        if (cmdArgsElement) cmdArgsElement.textContent += argsText.charAt(a);
                        a++;
                        setTimeout(typeArgs, 100);
                    } else {
                        // wait 500ms to simulate command execution time
                        setTimeout(() => {
                            if (cursorInterval1) {
                                clearInterval(cursorInterval1);
                                cursorInterval1 = null;
                            }
                            typingCdElement.style.borderRight = 'none';

                            // Reveal prompt and start typing ls after 1 second
                            if (promptElement) {
                                promptElement.classList.remove('typing-hidden');
                                promptElement.classList.add('typing-visible-prompt');
                            }

                            setTimeout(function() {
                                if (!typingLsElement) return;
                                typingLsElement.classList.remove('typing-hidden');
                                typingLsElement.classList.add('typing-visible');

                                var lsVerbElement = typingLsElement.querySelector('.cmd-verb');
                                var lsArgsElement = typingLsElement.querySelector('.cmd-args');
                                var cmdVerbSuffix = typingLsElement.querySelector('.cmd-verb-suffix');
                                var lsVerbText = lsVerbElement ? (lsVerbElement.dataset.text || '') : '';
                                var lsArgsText = lsArgsElement ? (lsArgsElement.dataset.text || '') : '';
                                var suffixText = cmdVerbSuffix ? (cmdVerbSuffix.dataset.text || '') : '';

                                if (lsVerbElement) lsVerbElement.textContent = '';
                                if (cmdVerbSuffix) cmdVerbSuffix.textContent = '';
                                if (lsArgsElement) lsArgsElement.textContent = '';
                                typingLsElement.style.borderRight = '2px solid var(--accent-primary)';

                                cursorInterval2 = setInterval(function() {
                                    typingLsElement.style.borderRight =
                                        typingLsElement.style.borderRight === '2px solid var(--accent-primary)'
                                        ? '2px solid transparent'
                                        : '2px solid var(--accent-primary)';
                                }, 500);

                                function revealPage() {
                                    setTimeout(function() {
                                        if (cursorInterval2) {
                                            clearInterval(cursorInterval2);
                                            cursorInterval2 = null;
                                        }
                                        typingLsElement.style.borderRight = 'none';
                                        var projectsPage = document.querySelector('.projects-page');
                                        var certificationsPage = document.querySelector('.certifications-page');
                                        var contactPage = document.querySelector('.contact-page');
                                        if (projectsPage) {
                                            projectsPage.classList.remove('typing-hidden');
                                            projectsPage.classList.add('typing-visible');
                                        }
                                        if (certificationsPage) {
                                            certificationsPage.classList.remove('typing-hidden');
                                            certificationsPage.classList.add('typing-visible');
                                        }
                                        if (contactPage) {
                                            contactPage.classList.remove('typing-hidden');
                                            contactPage.classList.add('typing-visible');
                                        }
                                    }, 500);
                                }

                                if (cmdVerbSuffix && suffixText !== '') {
                                    var v = 0;
                                    function typePython() {
                                        if (v < lsVerbText.length) {
                                            if (lsVerbElement) lsVerbElement.textContent += lsVerbText.charAt(v);
                                            v++;
                                            setTimeout(typePython, 100);
                                        } else {
                                            if (lsVerbElement) lsVerbElement.classList.add('finished');
                                            var s = 0;
                                            function typeSuffix() {
                                                if (s < suffixText.length) {
                                                    if (cmdVerbSuffix) cmdVerbSuffix.textContent += suffixText.charAt(s);
                                                    s++;
                                                    setTimeout(typeSuffix, 100);
                                                } else {
                                                    if (cmdVerbSuffix) cmdVerbSuffix.classList.add('finished');
                                                    var a = 0;
                                                    function typeArgs() {
                                                        if (a < lsArgsText.length) {
                                                            if (lsArgsElement) lsArgsElement.textContent += lsArgsText.charAt(a);
                                                            a++;
                                                            setTimeout(typeArgs, 100);
                                                        } else {
                                                            revealPage();
                                                        }
                                                    }
                                                    typeArgs();
                                                }
                                            }
                                            typeSuffix();
                                        }
                                    }
                                    typePython();
                                } else {
                                    var v = 0;
                                    function typeLsVerb() {
                                        if (v < lsVerbText.length) {
                                            if (lsVerbElement) lsVerbElement.textContent += lsVerbText.charAt(v);
                                            v++;
                                            setTimeout(typeLsVerb, 100);
                                        } else {
                                            if (lsVerbElement) lsVerbElement.classList.add('finished');
                                            var a = 0;
                                            function typeLsArgs() {
                                                if (a < lsArgsText.length) {
                                                    if (lsArgsElement) lsArgsElement.textContent += lsArgsText.charAt(a);
                                                    a++;
                                                    setTimeout(typeLsArgs, 100);
                                                } else {
                                                    revealPage();
                                                }
                                            }
                                            typeLsArgs();
                                        }
                                    }
                                    typeLsVerb();
                                }
                            }, 500);
                        }, 500);
                    }
                }
                typeArgs();
            }
        }

        // Start typing after a short delay
        setTimeout(typeVerb, 500);
    }

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================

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

    // ============================================
    // Navbar Background on Scroll
    // ============================================

    var navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            var scrollY = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollY > 50) {
                navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
                navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            } else {
                navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.8)';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // ============================================
    // Active Navigation Link Highlighting
    // ============================================

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });


    // ============================================
    // Project Card Hover Effects Enhancement
    // ============================================

    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.project-icon');
            if (icon) {
                icon.style.transform = 'rotate(5deg) scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.project-icon');
            if (icon) {
                icon.style.transform = 'rotate(0deg) scale(1)';
            }
        });
    });

    // ============================================
    // Certificate Card Hover Effects
    // ============================================

    const certificateCards = document.querySelectorAll('.certificate-card');
    certificateCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const badge = this.querySelector('.certificate-badge');
            if (badge) {
                badge.style.transform = 'rotate(360deg) scale(1.1)';
                badge.style.transition = 'transform 0.5s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const badge = this.querySelector('.certificate-badge');
            if (badge) {
                badge.style.transform = 'rotate(0deg) scale(1)';
            }
        });
    });

    // ============================================
    // Contact Form (FormSubmit.co – email stays hidden)
    // ============================================

    var contactForm = document.getElementById('contactForm');
    var contactSubmitBtn = document.getElementById('contactSubmitBtn');
    var formMessageEl = document.getElementById('formMessage');

    if (contactForm && contactSubmitBtn && formMessageEl) {
        var formsubmitId = (contactForm.getAttribute('data-formsubmit-id') || '').trim();
        if (formsubmitId && formsubmitId !== 'YOUR_FORMSUBMIT_INVISIBLE_ID') {
            contactForm.setAttribute('action', 'https://formsubmit.co/' + encodeURIComponent(formsubmitId));
            var nextInput = contactForm.querySelector('input[name="_next"]');
            if (nextInput) nextInput.value = window.location.href;
        }

        function isValidEmail(str) {
            var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return typeof str === 'string' && str.length <= 254 && re.test(str.trim());
        }

        function clearInvalidState() {
            [].forEach.call(contactForm.querySelectorAll('.form-input, .form-textarea'), function(el) {
                el.classList.remove('invalid');
            });
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            clearInvalidState();
                formMessageEl.innerHTML = '';
                formMessageEl.className = 'form-message';

            if (!formsubmitId || formsubmitId === 'YOUR_FORMSUBMIT_INVISIBLE_ID') {
                formMessageEl.textContent = 'Form is not configured. See FORMSUBMIT_SETUP.md for setup.';
                formMessageEl.className = 'form-message error';
                return;
            }

            var nameEl = document.getElementById('name');
            var emailEl = document.getElementById('email');
            var messageEl = document.getElementById('message');
            var name = nameEl ? nameEl.value.trim() : '';
            var email = emailEl ? emailEl.value.trim() : '';
            var message = messageEl ? messageEl.value.trim() : '';

            var hasError = false;
            if (name.length < 2 || name.length > 100) {
                if (nameEl) nameEl.classList.add('invalid');
                hasError = true;
            }
            if (!isValidEmail(email)) {
                if (emailEl) emailEl.classList.add('invalid');
                hasError = true;
            }
            if (message.length < 10 || message.length > 2000) {
                if (messageEl) messageEl.classList.add('invalid');
                hasError = true;
            }
            if (hasError) {
                formMessageEl.textContent = 'Please check: name 2–100 chars, valid email, message 10–2000 chars.';
                formMessageEl.className = 'form-message error';
                return;
            }

            contactSubmitBtn.classList.add('loading');
            contactSubmitBtn.disabled = true;

            var body = {
                name: name,
                email: email,
                message: message,
                _captcha: 'false',
                _subject: 'Portfolio Contact',
                _template: 'table',
                _next: window.location.href
            };
            var honey = contactForm.querySelector('input[name="_honey"]');
            if (honey && honey.value) body._honey = honey.value;

            fetch('https://formsubmit.co/ajax/' + encodeURIComponent(formsubmitId), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(body)
            })
            .then(function(res) { return res.json(); })
            .then(function() {
                contactSubmitBtn.classList.remove('loading');
                contactSubmitBtn.classList.add('success');
                contactSubmitBtn.disabled = false;
                formMessageEl.innerHTML = '<span class="form-message-icon" aria-hidden="true">✓</span> Your Message has been delivered. Thank you!';
                formMessageEl.className = 'form-message success';
                contactForm.reset();
                clearInvalidState();
                setTimeout(function() {
                    contactSubmitBtn.classList.remove('success');
                formMessageEl.innerHTML = '';
                formMessageEl.className = 'form-message';
                }, 5000);
            })
            .catch(function(err) {
                contactSubmitBtn.classList.remove('loading');
                contactSubmitBtn.disabled = false;
                formMessageEl.textContent = 'Something went wrong. Please try again later.';
                formMessageEl.className = 'form-message error';
                if (typeof console !== 'undefined' && console.error) console.error('FormSubmit error:', err);
            });
        });
    }

    // ============================================
    // Console Easter Egg (no sensitive data)
    // ============================================
    console.log('%cMark Daou', 'color: #00ff41; font-size: 16px; font-weight: bold; font-family: monospace;');
});

(function() {
    console.log('%cPortfolio', 'color: #339933; font-size: 12px; font-family: monospace;');
})();
