document.addEventListener('DOMContentLoaded', function() {
    // Enhanced particle system
    function createEnhancedParticles() {
        const hero = document.querySelector('.hero');
        if (hero) {
            // Stars
            for (let i = 0; i < 150; i++) {
                const star = document.createElement('div');
                star.classList.add('star');
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 100 + '%';
                star.style.animationDelay = Math.random() * 5 + 's';
                star.style.animationDuration = (Math.random() * 4 + 2) + 's';
                star.style.width = star.style.height = (Math.random() * 3 + 1) + 'px';
                hero.appendChild(star);
            }
            
            // Floating orbs
            for (let i = 0; i < 20; i++) {
                const orb = document.createElement('div');
                orb.classList.add('orb');
                orb.style.left = Math.random() * 100 + '%';
                orb.style.top = Math.random() * 100 + '%';
                orb.style.animationDelay = Math.random() * 10 + 's';
                orb.style.animationDuration = (Math.random() * 20 + 15) + 's';
                orb.style.width = orb.style.height = (Math.random() * 10 + 5) + 'px';
                orb.style.background = `radial-gradient(circle, var(--accent), transparent)`;
                hero.appendChild(orb);
            }
        }
    }
    createEnhancedParticles();
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu on link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Enhanced parallax for hero
        const hero = document.querySelector('.hero');
        if (hero) {
            const scrolled = window.scrollY;
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Mouse movement for parallax
    const heroContent = document.querySelector('.hero-content');
    const idCard = document.querySelector('.id-card');
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        
        if (heroContent) {
            heroContent.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
        }
        if (idCard) {
            idCard.style.transform += ` rotateY(${mouseX * 10}deg) rotateX(${mouseY * -10}deg)`;
        }
    });

    // Smooth scrolling for nav links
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

    // Typing animation for hero title
    const title = document.querySelector('.hero-title');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                const cursor = document.createElement('span');
                cursor.className = 'cursor';
                cursor.textContent = '|';
                title.appendChild(cursor);
            }
        };
        typeWriter();
    }

    // Ripple effect for CTA button
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = ctaBtn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            ctaBtn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    }

    // Enhanced observer for sections and staggered animations
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate');
                entry.target.style.transitionDelay = `${index * 0.2}s`;
                
                // Stagger inner elements
                const lists = entry.target.querySelectorAll('.skills-list li, .id-back li, .testimonial-card');
                lists.forEach((item, idx) => {
                    setTimeout(() => {
                        item.style.transitionDelay = `${(index + idx) * 0.1}s`;
                        item.classList.add('animate');
                    }, 100);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Observe sections
    document.querySelectorAll('.about, .projects, .testimonials, .contact').forEach(el => {
        el.classList.add('animate-on-scroll');
        sectionObserver.observe(el);
    });

    // Separate observer for project cards and list items
    const itemObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.project-card, .skills-list li, .id-back li, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        itemObserver.observe(el);
    });

    // Animate skill progress bars on scroll
    const skillsProgress = document.querySelector('.skills-progress');
    if (skillsProgress) {
        const skillObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fills = entry.target.querySelectorAll('.progress-fill');
                    fills.forEach(fill => {
                        const width = fill.getAttribute('data-width');
                        fill.style.width = width + '%';
                    });
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        skillObserver.observe(skillsProgress);
    }

    // Cursor trail effect
    let trail = [];
    const maxTrail = 10;
    document.addEventListener('mousemove', (e) => {
        trail.push({ x: e.clientX, y: e.clientY });
        if (trail.length > maxTrail) trail.shift();
        
        trail.forEach((pos, index) => {
            const dot = document.createElement('div');
            dot.style.position = 'fixed';
            dot.style.left = pos.x + 'px';
            dot.style.top = pos.y + 'px';
            dot.style.width = '4px';
            dot.style.height = '4px';
            dot.style.background = 'var(--accent)';
            dot.style.borderRadius = '50%';
            dot.style.pointerEvents = 'none';
            dot.style.zIndex = '9999';
            dot.style.opacity = (1 - index / maxTrail).toString();
            document.body.appendChild(dot);
            
            setTimeout(() => dot.remove(), 500);
        });
    });

    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Active Navigation Highlighting
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Form Feedback
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulate submission with enhanced feedback
            const submitBtn = contactForm.querySelector('.submit-btn');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Simple confetti effect
                createConfetti();
                
                // Success message
                const successMsg = document.createElement('div');
                successMsg.textContent = 'Message sent successfully! (Demo)';
                successMsg.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: var(--accent); color: var(--bg-primary); padding: 20px; border-radius: 10px; z-index: 10000; box-shadow: 0 10px 30px rgba(0,255,136,0.5);';
                document.body.appendChild(successMsg);
                
                setTimeout(() => {
                    successMsg.remove();
                    submitBtn.textContent = 'Send Message';
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 3000);
            }, 1000);
        });
    }

    // Confetti function
    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -10px;
                width: 10px;
                height: 10px;
                background: var(--accent);
                z-index: 10001;
                pointer-events: none;
                animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 5000);
        }
    }


    // Draggable ID card with dynamic realistic string
    const idCardContainer = document.querySelector('.id-card-container');
    const idString = document.querySelector('.id-string');
    let isDragging = false;
    let startX, startY, initialX, initialY;
    const anchor = { x: 0, y: 0 }; // Relative to container
    const maxDistance = 300; // Max string length for realism

    if (idCardContainer && idCard && idString) {
        // Set initial position
        idCardContainer.style.position = 'relative';
        idCard.style.position = 'absolute';
        idCard.style.left = '0px';
        idCard.style.top = '0px';
        anchor.x = idCardContainer.offsetWidth / 2;
        anchor.y = 0;

        // Mouse events
        idCard.addEventListener('mousedown', startDrag);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', stopDrag);

        // Touch events
        idCard.addEventListener('touchstart', startDrag, { passive: false });
        document.addEventListener('touchmove', drag, { passive: false });
        document.addEventListener('touchend', stopDrag);

        function startDrag(e) {
            e.preventDefault();
            isDragging = true;
            const clientX = e.clientX || e.touches[0].clientX;
            const clientY = e.clientY || e.touches[0].clientY;
            const rect = idCardContainer.getBoundingClientRect();
            initialX = clientX - rect.left;
            initialY = clientY - rect.top;
            startX = parseFloat(idCard.style.left) || 0;
            startY = parseFloat(idCard.style.top) || 0;
            idCard.style.transition = 'none';
            idString.style.transition = 'none';
            idCard.style.zIndex = '10';
        }

        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                const clientX = e.clientX || e.touches[0].clientX;
                const clientY = e.clientY || e.touches[0].clientY;
                const rect = idCardContainer.getBoundingClientRect();
                const containerX = clientX - rect.left;
                const containerY = clientY - rect.top;
                let newX = startX + (containerX - initialX);
                let newY = startY + (containerY - initialY);

                // Bound within container
                const containerRect = idCardContainer.getBoundingClientRect();
                const cardWidth = idCard.offsetWidth;
                const cardHeight = idCard.offsetHeight;
                newX = Math.max(0, Math.min(newX, containerRect.width - cardWidth));
                newY = Math.max(0, Math.min(newY, containerRect.height - cardHeight));

                // Limit by string length
                const dx = newX + cardWidth / 2 - anchor.x;
                const dy = newY + 20 - anchor.y; // Top of card
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance > maxDistance) {
                    const angle = Math.atan2(dy, dx);
                    newX = anchor.x + Math.cos(angle) * maxDistance - cardWidth / 2;
                    newY = anchor.y + Math.sin(angle) * maxDistance - 20;
                }

                idCard.style.left = newX + 'px';
                idCard.style.top = newY + 'px';

                // Update string: rotate and length from anchor to card top center
                const stringDx = newX + cardWidth / 2 - anchor.x;
                const stringDy = newY - anchor.y;
                const stringLength = Math.sqrt(stringDx * stringDx + stringDy * stringDy);
                const angle = Math.atan2(stringDy, stringDx);
                idString.style.left = anchor.x + 'px';
                idString.style.top = anchor.y + 'px';
                idString.style.width = '2px';
                idString.style.height = stringLength + 'px';
                idString.style.transform = `rotate(${angle}rad)`;
            }
        }

        function stopDrag() {
            if (isDragging) {
                isDragging = false;
                idCard.style.transition = 'left 0.5s ease, top 0.5s ease';
                idString.style.transition = 'all 0.5s ease';
                idCard.style.zIndex = '1';
                // Add small bounce
                const currentX = parseFloat(idCard.style.left);
                const currentY = parseFloat(idCard.style.top);
                idCard.style.left = (currentX + (Math.random() - 0.5) * 20) + 'px';
                idCard.style.top = (currentY + (Math.random() - 0.5) * 20) + 'px';
                setTimeout(() => {
                    updateString();
                }, 500);
            }
        }

        function updateString() {
            const newX = parseFloat(idCard.style.left) || 0;
            const newY = parseFloat(idCard.style.top) || 0;
            const cardWidth = idCard.offsetWidth;
            const stringDx = newX + cardWidth / 2 - anchor.x;
            const stringDy = newY - anchor.y;
            const stringLength = Math.sqrt(stringDx * stringDx + stringDy * stringDy);
            const angle = Math.atan2(stringDy, stringDx);
            idString.style.height = stringLength + 'px';
            idString.style.transform = `rotate(${angle}rad)`;
        }

        // Initial string update
        updateString();
    }
    // Add wave animation to hero subtitle on load
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.style.animationPlayState = 'running';
    }

    // Enhanced ID card flip on hover
    if (idCard) {
        idCard.addEventListener('mouseenter', () => {
            idCard.style.transform = idCard.style.transform.replace(/rotateY\([^)]*\)/g, '') + ' rotateY(180deg)';
        });
        idCard.addEventListener('mouseleave', () => {
            idCard.style.transform = idCard.style.transform.replace(' rotateY(180deg)', '');
        });
    }
});

// Add confettiFall keyframe (will be used in CSS, but JS appends it)
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);