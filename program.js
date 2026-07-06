/* ==========================================================================
   SPHENIS | Program Detail Pages Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- Workout Schedule Tabs ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const workoutPanes = document.querySelectorAll('.workout-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            workoutPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked button and target pane
            button.classList.add('active');
            const activePane = document.getElementById(`day-${targetTab}`);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });

    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // If it wasn't active, open it
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // --- Dynamic Pricing Calculator ---
    const pricingCard = document.querySelector('.sticky-sidebar');
    const addonCheckboxes = document.querySelectorAll('.addon-checkbox-card input');
    const priceAmountEl = document.querySelector('.price-amount');

    if (pricingCard && priceAmountEl && addonCheckboxes.length > 0) {
        const basePrice = parseFloat(pricingCard.getAttribute('data-base-price') || '0');

        const calculateTotalPrice = () => {
            let total = basePrice;
            addonCheckboxes.forEach(checkbox => {
                if (checkbox.checked) {
                    const price = parseFloat(checkbox.getAttribute('data-price') || '0');
                    total += price;
                }
            });
            // Update UI with smooth text fade
            priceAmountEl.style.opacity = '0.7';
            setTimeout(() => {
                priceAmountEl.textContent = Math.round(total);
                priceAmountEl.style.opacity = '1';
            }, 100);
        };

        // Listen for changes
        addonCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', calculateTotalPrice);
        });

        // Initial calculation
        calculateTotalPrice();
    }

    // --- Elite Multi-Step VIP Application ---
    const vipForm = document.getElementById('elite-vip-form');
    if (vipForm) {
        const formSteps = vipForm.querySelectorAll('.vip-form-step');
        const stepIndicators = vipForm.querySelectorAll('.vip-step-node');
        const nextStepBtn = vipForm.querySelector('#vip-next-btn');
        const prevStepBtn = vipForm.querySelector('#vip-prev-btn');
        const submitBtn = vipForm.querySelector('#vip-submit-btn');

        let currentStepIndex = 0;

        const updateVIPFormUI = () => {
            // Update visible step content
            formSteps.forEach((step, index) => {
                step.classList.toggle('active', index === currentStepIndex);
            });

            // Update step header indicator
            stepIndicators.forEach((node, index) => {
                node.classList.toggle('active', index === currentStepIndex);
            });

            // Toggle button displays
            if (currentStepIndex === 0) {
                prevStepBtn.style.display = 'none';
                nextStepBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            } else if (currentStepIndex === formSteps.length - 1) {
                prevStepBtn.style.display = 'block';
                nextStepBtn.style.display = 'none';
                submitBtn.style.display = 'block';
            } else {
                prevStepBtn.style.display = 'block';
                nextStepBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            }
        };

        nextStepBtn.addEventListener('click', () => {
            // Check validations before moving to next step
            const inputsInStep = formSteps[currentStepIndex].querySelectorAll('input, textarea, select');
            let stepValid = true;
            inputsInStep.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    input.style.borderColor = '#ff4d4d';
                    stepValid = false;
                } else {
                    input.style.borderColor = '';
                }
            });

            if (stepValid && currentStepIndex < formSteps.length - 1) {
                currentStepIndex++;
                updateVIPFormUI();
            }
        });

        prevStepBtn.addEventListener('click', () => {
            if (currentStepIndex > 0) {
                currentStepIndex--;
                updateVIPFormUI();
            }
        });

        // Initialize UI
        updateVIPFormUI();

        // VIP Form Final Submission
        vipForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Save Enrollment Info to localStorage
            const path = window.location.pathname;
            let programName = 'Basic Program';
            if (path.includes('elite')) programName = 'Elite Coaching';
            else if (path.includes('performance')) programName = 'Performance & Endurance';
            else if (path.includes('fatloss')) programName = 'Fitness & Fatloss';
            else if (path.includes('strength')) programName = 'Strength & Muscle';
            else if (path.includes('family')) programName = 'Family Fitness';
            
            const activeAddons = [];
            const addonsChecked = document.querySelectorAll('.addon-checkbox-card input:checked');
            addonsChecked.forEach(chk => {
                const labelEl = chk.closest('.addon-checkbox-card').querySelector('.addon-card-info h4');
                const label = labelEl ? labelEl.textContent.trim() : chk.value;
                const price = chk.getAttribute('data-price');
                activeAddons.push({ name: label, price: price });
            });

            const activeEmail = localStorage.getItem('sphenis_email') || 'alex@performance.com';
            const activeUsername = localStorage.getItem('sphenis_username') || activeEmail.split('@')[0];
            const activePassword = localStorage.getItem('sphenis_password') || 'sphenis2026';

            let users = [];
            try {
                const storedUsers = localStorage.getItem('sphenis_users_list');
                if (storedUsers) {
                    users = JSON.parse(storedUsers);
                }
            } catch(err) {
                users = [];
            }

            let activeUser = users.find(u => u.email.toLowerCase() === activeEmail.toLowerCase());
            if (activeUser) {
                activeUser.program = programName;
                activeUser.addons = activeAddons;
            } else {
                activeUser = {
                    username: activeUsername,
                    email: activeEmail,
                    password: activePassword,
                    fullname: 'Alex Athlete',
                    weight: '78',
                    height: '180',
                    goal: 'Fat loss',
                    level: 'Intermediate',
                    program: programName,
                    addons: activeAddons
                };
                users.push(activeUser);
            }
            localStorage.setItem('sphenis_users_list', JSON.stringify(users));

            localStorage.setItem('sphenis_enrolled_program', programName);
            localStorage.setItem('sphenis_enrolled_addons', JSON.stringify(activeAddons));
            localStorage.setItem('sphenis_logged_in', 'true');
            localStorage.setItem('sphenis_email', activeEmail);
            localStorage.setItem('sphenis_username', activeUsername);
            localStorage.setItem('sphenis_password', activePassword);
            
            // Sync navbar auth UI dynamically
            if (typeof updateAuthUI === 'function') {
                updateAuthUI(true);
            }

            // Show Confirmation Modal
            const confirmModal = document.getElementById('confirmation-modal');
            if (confirmModal) {
                confirmModal.classList.add('active');
            }

            // Reset Form and State
            vipForm.reset();
            currentStepIndex = 0;
            updateVIPFormUI();
        });
    }

    // --- Standard Checkout Form Submission ---
    const standardCheckoutForm = document.getElementById('standard-checkout-form');
    if (standardCheckoutForm) {
        standardCheckoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Save Enrollment Info to localStorage
            const path = window.location.pathname;
            let programName = 'Basic Program';
            if (path.includes('elite')) programName = 'Elite Coaching';
            else if (path.includes('performance')) programName = 'Performance & Endurance';
            else if (path.includes('fatloss')) programName = 'Fitness & Fatloss';
            else if (path.includes('strength')) programName = 'Strength & Muscle';
            else if (path.includes('family')) programName = 'Family Fitness';
            
            const activeAddons = [];
            const addonsChecked = document.querySelectorAll('.addon-checkbox-card input:checked');
            addonsChecked.forEach(chk => {
                const labelEl = chk.closest('.addon-checkbox-card').querySelector('.addon-card-info h4');
                const label = labelEl ? labelEl.textContent.trim() : chk.value;
                const price = chk.getAttribute('data-price');
                activeAddons.push({ name: label, price: price });
            });

            const activeEmail = localStorage.getItem('sphenis_email') || 'alex@performance.com';
            const activeUsername = localStorage.getItem('sphenis_username') || activeEmail.split('@')[0];
            const activePassword = localStorage.getItem('sphenis_password') || 'sphenis2026';

            let users = [];
            try {
                const storedUsers = localStorage.getItem('sphenis_users_list');
                if (storedUsers) {
                    users = JSON.parse(storedUsers);
                }
            } catch(err) {
                users = [];
            }

            let activeUser = users.find(u => u.email.toLowerCase() === activeEmail.toLowerCase());
            if (activeUser) {
                activeUser.program = programName;
                activeUser.addons = activeAddons;
            } else {
                activeUser = {
                    username: activeUsername,
                    email: activeEmail,
                    password: activePassword,
                    fullname: 'Alex Athlete',
                    weight: '78',
                    height: '180',
                    goal: 'Fat loss',
                    level: 'Intermediate',
                    program: programName,
                    addons: activeAddons
                };
                users.push(activeUser);
            }

            // Capture family members if it's the Family Plan
            if (programName === 'Family Fitness') {
                const familySizeSelect = document.getElementById('family-size');
                if (familySizeSelect) {
                    const count = parseInt(familySizeSelect.value) || 2;
                    const members = [];
                    for (let i = 1; i <= count; i++) {
                        const nameEl = document.getElementById(`member-name-${i}`);
                        const ageEl = document.getElementById(`member-age-${i}`);
                        if (nameEl && ageEl) {
                            members.push({
                                name: nameEl.value,
                                ageGroup: ageEl.value
                            });
                        }
                    }
                    activeUser.familyMembers = members;
                    localStorage.setItem('sphenis_family_members', JSON.stringify(members));
                }
            }

            localStorage.setItem('sphenis_users_list', JSON.stringify(users));

            localStorage.setItem('sphenis_enrolled_program', programName);
            localStorage.setItem('sphenis_enrolled_addons', JSON.stringify(activeAddons));
            localStorage.setItem('sphenis_logged_in', 'true');
            localStorage.setItem('sphenis_email', activeEmail);
            localStorage.setItem('sphenis_username', activeUsername);
            localStorage.setItem('sphenis_password', activePassword);
            
            // Sync navbar auth UI dynamically
            if (typeof updateAuthUI === 'function') {
                updateAuthUI(true);
            }

            // Show standard checkout success modal
            const confirmModal = document.getElementById('confirmation-modal');
            if (confirmModal) {
                confirmModal.classList.add('active');
            }

            standardCheckoutForm.reset();
        });
    }

    // --- Close Confirmation Modals ---
    const closeModalButtons = document.querySelectorAll('.close-modal-btn');
    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal-overlay');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Handle closing when clicking overlay background
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // --- Overview Categories Accordion (from sketch) ---
    const overviewCatHeaders = document.querySelectorAll('.overview-cat-header');
    overviewCatHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.overview-cat-item').forEach(i => {
                i.classList.remove('active');
            });
            
            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- Dynamic Family Members Inputs ---
    const familySizeSelect = document.getElementById('family-size');
    const familyMembersContainer = document.getElementById('family-members-inputs');

    if (familySizeSelect && familyMembersContainer) {
        const updateFamilyInputs = () => {
            const count = parseInt(familySizeSelect.value) || 2;
            familyMembersContainer.innerHTML = '';
            
            for (let i = 1; i <= count; i++) {
                const row = document.createElement('div');
                row.className = 'family-member-row';
                row.innerHTML = `
                    <div>
                        <label for="member-name-${i}">Member ${i} Name</label>
                        <input type="text" id="member-name-${i}" placeholder="Name" required>
                    </div>
                    <div>
                        <label for="member-age-${i}">Age Group</label>
                        <select id="member-age-${i}" required>
                            <option value="adult">Adult</option>
                            <option value="teen">Teen</option>
                            <option value="kid">Kid</option>
                        </select>
                    </div>
                `;
                familyMembersContainer.appendChild(row);
            }
        };

        familySizeSelect.addEventListener('change', updateFamilyInputs);
        updateFamilyInputs(); // initial call
    }
});
