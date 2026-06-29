document.addEventListener('DOMContentLoaded', () => {
    // 1. HUD Clock Update
    const clockElement = document.getElementById('system-clock');
    if (clockElement) {
        setInterval(() => {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
            clockElement.textContent = `SYS_TIME: ${timeStr}`;
        }, 1000);
    }

    // 2. Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const isOpen = navLinks.classList.contains('open');
            menuBtn.innerHTML = isOpen ? '&#10005;' : '&#9776;';
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuBtn.innerHTML = '&#9776;';
            });
        });
    }

    // 3. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 4. Terminal Typing Simulator & Role Typewriter
    const termLogsContainer = document.getElementById('terminal-logs');
    const typingSpan = document.getElementById('typing-role');
    
    const logs = [
        "Initializing secure protocol [SSH-2.0-OpenSSH_8.2]...",
        "Establishing downlink node route... CONNECTED",
        "Loading authorization keyrings... SUCCESS",
        "Bypassing sandbox shell... GRANTED",
        "Decrypting dossier database content..."
    ];

    const roles = [
        "CYBER SECURITY ASSISTANT",
        "SOFTWARE DEVELOPER",
        "FORENSICS & SECURITY RESEARCHER",
        "PENETRATION TESTER"
    ];

    let logIndex = 0;
    
    function printLogs() {
        if (!termLogsContainer) return;
        
        if (logIndex < logs.length) {
            const logLine = document.createElement('div');
            logLine.className = 'terminal-log';
            logLine.textContent = `[+] ${logs[logIndex]}`;
            termLogsContainer.appendChild(logLine);
            logIndex++;
            setTimeout(printLogs, 550);
        } else {
            // Logs complete, start typewriter for roles
            setTimeout(startTypewriter, 500);
        }
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function startTypewriter() {
        if (!typingSpan) return;

        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            speed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 500; // Pause before typing next word
        }

        setTimeout(startTypewriter, speed);
    }

    // Initialize terminal logs print
    printLogs();

    // 5. Intersection Observer for Scroll Reveals and Skill Bars
    const reveals = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-inner');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the skills section, animate skill bars
                if (entry.target.id === 'about' || entry.target.contains(document.querySelector('.skills-dashboard'))) {
                    animateSkills();
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(reveal => revealObserver.observe(reveal));

    function animateSkills() {
        skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-percent');
            bar.style.width = targetWidth;
        });
    }

    // 6. Project Filter Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Set active class
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Audio feedback click effect (subtle high-pitched click)
                playClickSound();

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.85)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 7. Secure Contact Form Handling
    const contactForm = document.getElementById('secure-contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Submit visual loading
            formStatus.className = 'form-status-msg';
            formStatus.innerHTML = `[i] Encrypting packet payload...<br>[i] Routing packet through anonymous nodes...`;

            const name = document.getElementById('sender-name').value;
            const email = document.getElementById('sender-email').value;
            const message = document.getElementById('sender-message').value;

            // Send actual email using FormSubmit AJAX
            fetch("https://formsubmit.co/ajax/zaidanmunadi@gmail.com", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error("HTTP error " + response.status);
                }
                return response.json();
            })
            .then(data => {
                formStatus.innerHTML += `<br>[+] Connection handshaking complete.`;
                setTimeout(() => {
                    formStatus.className = 'form-status-msg success';
                    formStatus.innerHTML = `[SUCCESS] Secure packet sent. Log encrypted: AES-256-GCM. Thank you ${name}!`;
                    contactForm.reset();
                }, 1000);
            })
            .catch(error => {
                console.error("FormSubmit Error:", error);
                formStatus.className = 'form-status-msg error';
                formStatus.innerHTML = `[ERROR] Secure packet transmission failed. Route blocked.`;
            });
        });
    }

    // 8. Subtle Cyber SFX Click (Web Audio API)
    function playClickSound() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(1200, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

            gain.gain.setValueAtTime(0.04, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 0.08);
        } catch (e) {
            // Audio Context not allowed or supported
        }
    }

    // Apply active class to elements already visible on load
    setTimeout(() => {
        const heroSection = document.getElementById('hero');
        if (heroSection) heroSection.classList.add('active');
    }, 100);
});
