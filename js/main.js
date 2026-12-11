document.addEventListener('DOMContentLoaded', () => {
    // Resolve project root dynamically so routes work from any folder depth
    const mainScript = document.querySelector('script[src*="js/main.js"]');
    const ROOT_PATH = mainScript
        ? mainScript.getAttribute('src').replace(/js\/main\.js(\?.*)?$/, '')
        : '';

    // Seed default mock users if not present in localStorage
    if (!localStorage.getItem('sphenis_users_list')) {
        const defaultUsers = [
            {
                username: 'alex_athlete',
                email: 'alex@performance.com',
                password: 'sphenis2026',
                fullname: 'Alex Athlete',
                weight: '78',
                height: '180',
                goal: 'Fat loss',
                level: 'Intermediate',
                program: 'Fitness & Fatloss',
                addons: [{ name: 'Nutritionist Consultation', price: '39' }]
            },
            {
                username: 'sarah_power',
                email: 'sarah@strength.com',
                password: 'password123',
                fullname: 'Sarah Power',
                weight: '68',
                height: '168',
                goal: 'Strength improvement',
                level: 'Advanced',
                program: 'Strength & Muscle',
                addons: [{ name: 'Mobility & Flexibility Program', price: '15' }]
            },
            {
                username: 'dave_stamina',
                email: 'dave@runner.com',
                password: 'password123',
                fullname: 'Dave Stamina',
                weight: '82',
                height: '185',
                goal: 'Rehab / injury recovery',
                level: 'Intermediate',
                program: 'Performance & Endurance',
                addons: [{ name: 'Recovery Optimization Guide', price: '15' }]
            },
            {
                username: 'elena_vip',
                email: 'elena@elite.com',
                password: 'password123',
                fullname: 'Elena VIP',
                weight: '62',
                height: '172',
                goal: 'General fitness / health',
                level: 'Beginner',
                program: 'Elite Coaching',
                addons: [
                    { name: 'Blood-panel Nutritionist Support', price: '49' },
                    { name: 'Physiotherapist Consults', price: '49' }
                ]
            }
        ];
        localStorage.setItem('sphenis_users_list', JSON.stringify(defaultUsers));
    }

    // --- Custom Cursor Glow ---
    const cursorGlow = document.querySelector('.cursor-glow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // --- Mobile Navigation Toggle ---
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Toggle icon between menu and x
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons(); // refresh lucide icons
                }
            }
        });

        // Close mobile nav when clicking a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }
            });
        });
    }

    // --- Smooth Scrolling ---
    window.scrollToQuiz = () => {
        const quizSection = document.querySelector('#quiz');
        if (quizSection) {
            quizSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            // If on a subpage, redirect to index.html#quiz
            window.location.href = `${ROOT_PATH}index.html#quiz`;
        }
    };

    // --- Onboarding Quiz Logic ---
    const quizForm = document.getElementById('onboarding-quiz');
    const steps = document.querySelectorAll('.quiz-step-content');
    const sidebarSteps = document.querySelectorAll('.quiz-sidebar .step');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const progressFill = document.querySelector('.progress-fill');
    
    if (quizForm && nextBtn && prevBtn && progressFill && steps.length > 0) {
        let currentStep = 0;

        const updateQuizUI = () => {
            // Update content
            steps.forEach((step, index) => {
                step.classList.toggle('active', index === currentStep);
            });

            // Update sidebar
            sidebarSteps.forEach((step, index) => {
                step.classList.toggle('active', index === currentStep);
            });

            // Update progress bar
            const progress = ((currentStep + 1) / steps.length) * 100;
            progressFill.style.width = `${progress}%`;

            // Update buttons
            prevBtn.style.display = currentStep === 0 ? 'none' : 'block';
            nextBtn.textContent = currentStep === steps.length - 1 ? 'Finish' : 'Continue';
        };

        nextBtn.addEventListener('click', () => {
            // Validate if an option in the current step is selected
            const activeStepEl = steps[currentStep];
            const selectedInput = activeStepEl.querySelector('input[type="radio"]:checked');

            if (!selectedInput) {
                // Flash alert or warning border on options
                const options = activeStepEl.querySelectorAll('.option-inner, .option-row-inner');
                options.forEach(opt => {
                    opt.style.borderColor = '#ff4d4d';
                    setTimeout(() => {
                        opt.style.borderColor = '';
                    }, 800);
                });
                return; // halt if nothing selected
            }

            if (currentStep < steps.length - 1) {
                currentStep++;
                updateQuizUI();
            } else {
                // Finish Quiz - Smart Recommendation System
                const formData = new FormData(quizForm);
                const results = Object.fromEntries(formData);
                
                // Map results
                const goal = results.goal;       // fatloss, muscle, strength, general, rehab
                const speed = results.speed;     // steady, moderate, aggressive
                const commitment = results.commitment; // exploring, somewhat, very, fully
                const level = results.level;     // beginner, intermediate, advanced
                const feeling = results.feeling; // clothes, power, athletic, energy

                // Scoring matrix
                const scores = {
                    basic: 0,
                    performance: 0,
                    fatloss: 0,
                    strength: 0,
                    family: 0,
                    elite: 0
                };

                // 1. Goal Scores
                if (goal === 'fatloss') scores.fatloss += 6;
                else if (goal === 'muscle') scores.strength += 6;
                else if (goal === 'strength') scores.strength += 6;
                else if (goal === 'general') { scores.basic += 4; scores.family += 2; }
                else if (goal === 'rehab') { scores.performance += 3; scores.elite += 1; }

                // 2. Speed Scores
                if (speed === 'steady') { scores.basic += 3; scores.family += 2; }
                else if (speed === 'moderate') { scores.fatloss += 3; scores.strength += 3; }
                else if (speed === 'aggressive') { scores.elite += 4; scores.performance += 4; scores.fatloss += 2; }

                // 3. Commitment Scores
                if (commitment === 'exploring') scores.basic += 5;
                else if (commitment === 'somewhat') { scores.basic += 2; scores.fatloss += 2; }
                else if (commitment === 'very') { scores.fatloss += 3; scores.strength += 3; scores.performance += 3; scores.family += 2; }
                else if (commitment === 'fully') { scores.elite += 6; scores.performance += 4; scores.strength += 3; }

                // 4. Training Level Scores
                if (level === 'beginner') { scores.basic += 4; scores.fatloss += 2; }
                else if (level === 'intermediate') { scores.strength += 3; scores.fatloss += 3; scores.performance += 2; }
                else if (level === 'advanced') { scores.elite += 5; scores.performance += 4; scores.strength += 3; }

                // 5. Body Feeling Scores
                if (feeling === 'clothes') scores.fatloss += 4;
                else if (feeling === 'power') scores.strength += 5;
                else if (feeling === 'athletic') { scores.performance += 4; scores.fatloss += 2; }
                else if (feeling === 'energy') { scores.basic += 3; scores.family += 3; scores.performance += 2; }

                // Find highest scoring plan
                let recommendedPlan = 'basic';
                let highestScore = -1;
                for (const plan in scores) {
                    if (scores[plan] > highestScore) {
                        highestScore = scores[plan];
                        recommendedPlan = plan;
                    }
                }

                // If user selected Rehab + high commitment, recommend Performance & Endurance with Physio add-on
                if (goal === 'rehab' && commitment === 'fully') {
                    recommendedPlan = 'performance';
                }

                // Compile recommendation details
                const planDetails = {
                    basic: {
                        title: 'BASIC PROGRAM',
                        desc: 'The perfect match to kickstart your journey. Focused on core movement habits, structured baseline training, and a fixed diet framework to build a sustainable, bulletproof foundation.',
                        link: `${ROOT_PATH}pages/programs/basic.html`
                    },
                    performance: {
                        title: 'PERFORMANCE & ENDURANCE',
                        desc: 'Engineered for athletes seeking high aerobic/anaerobic capacity and physical resilience. Focuses on VO2 max thresholds, carbohydrate-cycling nutrition, and high-intensity resistance splits.',
                        link: `${ROOT_PATH}pages/programs/performance.html`
                    },
                    fatloss: {
                        title: 'FITNESS & FATLOSS',
                        desc: 'Tailored specifically for body recomposition and metabolic rate acceleration. Blends high-intensity resistance intervals with precise calorie tracking assistance and active coaching.',
                        link: `${ROOT_PATH}pages/programs/fatloss.html`
                    },
                    strength: {
                        title: 'STRENGTH & MUSCLE',
                        desc: 'For those who want to lift heavier and build raw physical mass. Targets progressive overload benchmarks (squat/bench/deadlift), lifting form video reviews, and positive nitrogen meal strategies.',
                        link: `${ROOT_PATH}pages/programs/strength.html`
                    },
                    family: {
                        title: 'FAMILY FITNESS PLAN',
                        desc: 'The ultimate roadmap for a healthy household. Provides age-appropriate, goal-specific routines for every member, from fun active play for kids to structured lifting for parents.',
                        link: `${ROOT_PATH}pages/programs/family.html`
                    },
                    elite: {
                        title: 'ELITE COACHING',
                        desc: 'Our flagship 1-on-1 performance program. Features blood-panel informed diets, 24/7 direct communication with master coaches, daily HRV analysis, and monthly specialist consultations.',
                        link: `${ROOT_PATH}pages/programs/elite.html`
                    }
                };

                const recommendation = planDetails[recommendedPlan];

                // Update Modal Content
                const resultTitleEl = document.getElementById('recommendation-title');
                const resultDescEl = document.getElementById('recommendation-desc');
                const resultLinkEl = document.getElementById('recommendation-link');
                const resultModal = document.getElementById('quiz-result-modal');

                if (resultTitleEl && resultDescEl && resultLinkEl && resultModal) {
                    resultTitleEl.textContent = recommendation.title;
                    resultDescEl.textContent = recommendation.desc;
                    resultLinkEl.setAttribute('href', recommendation.link);
                    
                    // Show modal
                    resultModal.classList.add('active');
                } else {
                    // Fallback
                    alert(`Recommendation: ${recommendation.title}\n\n${recommendation.desc}`);
                    window.location.href = recommendation.link;
                }

                // Reset state
                currentStep = 0;
                updateQuizUI();
                quizForm.reset();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                updateQuizUI();
            }
        });
    }

    // --- Scroll Reveal Animation ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal to sections and cards
    document.querySelectorAll('.program-card, .section-header, .pricing-container, .detail-section').forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });

    // --- Close Confirmation Modals (for index.html fallback / quiz result) ---
    const closeModalButtons = document.querySelectorAll('.close-modal-btn');
    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    const modalOverlays = document.querySelectorAll('.modal-overlay');
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // --- Dynamic Session Authentication Management ---
    const authContainer = document.getElementById('auth-nav-container');
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');
    const stickySidebar = document.querySelector('.sticky-sidebar');

    const updateAuthUI = (loggedIn) => {
        if (loggedIn) {
            document.body.classList.add('logged-in');
            if (authContainer) {
                const currentEmail = localStorage.getItem('sphenis_email') || '';
                const currentUsername = localStorage.getItem('sphenis_username') || 'Member';
                if (currentEmail.toLowerCase() === 'admin@sphenis.com') {
                    authContainer.innerHTML = `
                        <a href="${ROOT_PATH}pages/admin.html" class="btn btn-outline" style="margin-right: 10px;">Admin Console</a>
                        <button class="btn btn-outline" id="logout-btn">Log Out</button>
                    `;
                } else {
                    authContainer.innerHTML = `
                        <span class="user-badge" style="margin-right: 15px; font-weight: 700; color: var(--accent); font-size: 0.85rem; text-transform: uppercase;">${currentUsername}</span>
                        <button class="btn btn-outline" id="logout-btn">Log Out</button>
                    `;
                }
                
                const logoutBtn = document.getElementById('logout-btn');
                if (logoutBtn) {
                    logoutBtn.addEventListener('click', performLogout);
                }
            }
            if (stickySidebar) {
                stickySidebar.classList.remove('is-locked');
            }
        } else {
            document.body.classList.remove('logged-in');
            if (authContainer) {
                authContainer.innerHTML = '<button class="btn btn-outline" id="login-nav-btn">Log In</button>';
                
                const loginBtn = document.getElementById('login-nav-btn');
                if (loginBtn) {
                    loginBtn.addEventListener('click', openLoginModal);
                }
            }
            if (stickySidebar) {
                stickySidebar.classList.add('is-locked');
            }
        }
        
        const triggerLoginBtns = document.querySelectorAll('.trigger-login-btn');
        triggerLoginBtns.forEach(btn => {
            btn.addEventListener('click', openLoginModal);
        });
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    };

    const openLoginModal = () => {
        if (loginModal) {
            loginModal.classList.add('active');
        }
    };

    const performLogout = () => {
        localStorage.setItem('sphenis_logged_in', 'false');
        localStorage.removeItem('sphenis_email');
        localStorage.removeItem('sphenis_username');
        localStorage.removeItem('sphenis_fullname');
        localStorage.removeItem('sphenis_password');
        updateAuthUI(false);
        // If on admin console, redirect to home
        if (window.location.pathname.includes('admin.html')) {
            window.location.href = `${ROOT_PATH}index.html`;
        } else {
            window.location.reload();
        }
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('login-email');
            const email = emailInput ? emailInput.value.trim() : 'alex@performance.com';
            const username = email.split('@')[0];
            const passwordInput = document.getElementById('login-password');
            const password = passwordInput ? passwordInput.value : 'sphenis2026';
            
            // Check Admin login first!
            if (email.toLowerCase() === 'admin@sphenis.com' && password === 'sphenis2026') {
                localStorage.setItem('sphenis_logged_in', 'true');
                localStorage.setItem('sphenis_email', email);
                localStorage.setItem('sphenis_username', 'Admin');
                localStorage.setItem('sphenis_fullname', 'System Administrator');
                localStorage.setItem('sphenis_password', password);
                
                updateAuthUI(true);
                
                if (loginModal) {
                    loginModal.classList.remove('active');
                }
                loginForm.reset();
                
                window.location.href = `${ROOT_PATH}pages/admin.html`;
                return;
            }
            
            // Standard member login/registration
            let users = [];
            try {
                const storedUsers = localStorage.getItem('sphenis_users_list');
                if (storedUsers) {
                    users = JSON.parse(storedUsers);
                }
            } catch(err) {
                users = [];
            }

            let existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (existingUser) {
                // Load existing user's data to active session
                localStorage.setItem('sphenis_username', existingUser.username || username);
                localStorage.setItem('sphenis_fullname', existingUser.fullname || 'Alex Athlete');
                localStorage.setItem('sphenis_weight', existingUser.weight || '78');
                localStorage.setItem('sphenis_height', existingUser.height || '180');
                localStorage.setItem('sphenis_goal', existingUser.goal || 'Fat loss');
                localStorage.setItem('sphenis_level', existingUser.level || 'Intermediate');
                localStorage.setItem('sphenis_enrolled_program', existingUser.program || 'Fitness & Fatloss');
                localStorage.setItem('sphenis_enrolled_addons', JSON.stringify(existingUser.addons || []));
                localStorage.setItem('sphenis_password', existingUser.password || password);
            } else {
                // Create a new user record in the list
                const newUser = {
                    username: username,
                    email: email,
                    password: password,
                    fullname: 'New Athlete',
                    weight: '75',
                    height: '175',
                    goal: 'General fitness / health',
                    level: 'Beginner',
                    program: 'Basic Program',
                    addons: []
                };
                users.push(newUser);
                localStorage.setItem('sphenis_users_list', JSON.stringify(users));

                // Load new user's data to active session
                localStorage.setItem('sphenis_username', username);
                localStorage.setItem('sphenis_fullname', newUser.fullname);
                localStorage.setItem('sphenis_weight', newUser.weight);
                localStorage.setItem('sphenis_height', newUser.height);
                localStorage.setItem('sphenis_goal', newUser.goal);
                localStorage.setItem('sphenis_level', newUser.level);
                localStorage.setItem('sphenis_enrolled_program', newUser.program);
                localStorage.setItem('sphenis_enrolled_addons', JSON.stringify(newUser.addons));
                localStorage.setItem('sphenis_password', password);
            }

            localStorage.setItem('sphenis_logged_in', 'true');
            localStorage.setItem('sphenis_email', email);
            
            updateAuthUI(true);
            
            if (loginModal) {
                loginModal.classList.remove('active');
            }
            loginForm.reset();
            
            window.location.reload();
        });
    }

    const isUserLoggedIn = localStorage.getItem('sphenis_logged_in') === 'true';
    updateAuthUI(isUserLoggedIn);
});

// --- Preloader Dismissal (Cinematic Shutter & Counter) ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        const counterEl = preloader.querySelector('.preloader-counter');
        const statusEl = preloader.querySelector('.preloader-status');
        const barFillEl = preloader.querySelector('.preloader-bar-fill');
        let progress = 0;
        
        const statuses = [
            { limit: 25, text: 'BOOTING SPHENIS LABS...' },
            { limit: 55, text: 'LOADING ATHLETIC MODULES...' },
            { limit: 80, text: 'CALIBRATING SYSTEM BIOMETRICS...' },
            { limit: 100, text: 'DIAGNOSTICS COMPLETE. INITIALIZING.' }
        ];

        const updateStatus = (prog) => {
            const currentStatus = statuses.find(s => prog <= s.limit);
            if (currentStatus && statusEl) {
                statusEl.textContent = currentStatus.text;
            }
        };

        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 4) + 1;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                if (counterEl) counterEl.textContent = '100%';
                if (barFillEl) barFillEl.style.width = '100%';
                updateStatus(100);

                setTimeout(() => {
                    preloader.classList.add('complete');
                    document.body.classList.remove('loading');
                    
                    setTimeout(() => {
                        preloader.remove();
                    }, 900); // match shutter transition
                }, 500);
            } else {
                if (counterEl) {
                    counterEl.textContent = `${String(progress).padStart(2, '0')}%`;
                }
                if (barFillEl) {
                    barFillEl.style.width = `${progress}%`;
                }
                updateStatus(progress);
            }
        }, 35); // ticks in ~1.2s to 1.5s
    } else {
        document.body.classList.remove('loading');
    }
});
