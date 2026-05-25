document.addEventListener('DOMContentLoaded', () => {
    // --- Custom Cursor Glow ---
    const cursorGlow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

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
                lucide.createIcons(); // refresh lucide icons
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
                    lucide.createIcons();
                }
            });
        });
    }

    // --- Smooth Scrolling ---
    window.scrollToQuiz = () => {
        document.querySelector('#quiz').scrollIntoView({ behavior: 'smooth' });
    };

    // --- Onboarding Quiz Logic ---
    const quizForm = document.getElementById('onboarding-quiz');
    const steps = document.querySelectorAll('.quiz-step-content');
    const sidebarSteps = document.querySelectorAll('.quiz-sidebar .step');
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const progressFill = document.querySelector('.progress-fill');
    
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
        if (currentStep < steps.length - 1) {
            currentStep++;
            updateQuizUI();
        } else {
            // Finish Quiz
            const formData = new FormData(quizForm);
            console.log('Quiz Finished:', Object.fromEntries(formData));
            alert('Selection Recorded! Your personalized program is being generated...');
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
    document.querySelectorAll('.program-card, .section-header, .pricing-container').forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });
});

// Add these styles dynamically for reveal effect
const style = document.createElement('style');
style.textContent = `
    .reveal-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .reveal-active {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
