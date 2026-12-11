/* ==========================================================================
   SPHENIS | Admin Console JS Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const adminScript = document.querySelector('script[src*="js/admin.js"]');
    const ROOT_PATH = adminScript
        ? adminScript.getAttribute('src').replace(/js\/admin\.js(\?.*)?$/, '')
        : '../';

    // --- Admin Security Gate Check ---
    const isLoggedIn = localStorage.getItem('sphenis_logged_in') === 'true';
    const activeEmail = localStorage.getItem('sphenis_email') || '';
    if (!isLoggedIn || activeEmail.toLowerCase() !== 'admin@sphenis.com') {
        alert('Access denied. Administrator credentials required.');
        window.location.href = `${ROOT_PATH}index.html`;
        return;
    }

    const searchInput = document.getElementById('admin-search');
    const tbody = document.getElementById('admin-users-tbody');
    
    // Stats elements
    const totalUsersEl = document.getElementById('stat-total-users');
    const enrolledPlansEl = document.getElementById('stat-enrolled-plans');
    const monthlyRevenueEl = document.getElementById('stat-monthly-revenue');

    // Modal elements
    const editModal = document.getElementById('edit-user-modal');
    const editForm = document.getElementById('admin-user-edit-form');
    
    const originalEmailInput = document.getElementById('edit-original-email');
    const editFullname = document.getElementById('edit-fullname');
    const editUsername = document.getElementById('edit-username');
    const editEmail = document.getElementById('edit-email');
    const editPassword = document.getElementById('edit-password');
    const editProgram = document.getElementById('edit-program');
    const editGoal = document.getElementById('edit-goal');
    const editLevel = document.getElementById('edit-level');
    const editWeight = document.getElementById('edit-weight');
    const editHeight = document.getElementById('edit-height');

    // Load users list
    const getUsers = () => {
        let users = [];
        try {
            const stored = localStorage.getItem('sphenis_users_list');
            if (stored) {
                users = JSON.parse(stored);
            }
        } catch(e) {
            users = [];
        }
        return users;
    };

    // Save users list
    const saveUsers = (users) => {
        localStorage.setItem('sphenis_users_list', JSON.stringify(users));
    };

    // Price lookup for revenue calculation
    const programPrices = {
        'Basic Program': 49,
        'Fitness & Fatloss': 129,
        'Strength & Muscle': 139,
        'Performance & Endurance': 149,
        'Family Fitness': 199,
        'Elite Coaching': 499
    };

    // Calculate Statistics
    const calculateStats = (users) => {
        if (!totalUsersEl || !enrolledPlansEl || !monthlyRevenueEl) return;

        const totalUsers = users.length;
        let activePlansCount = 0;
        let monthlyRevenue = 0;

        users.forEach(user => {
            if (user.program && user.program !== 'None') {
                activePlansCount++;
                const basePrice = programPrices[user.program] || 0;
                let addonsPrice = 0;
                if (user.addons && Array.isArray(user.addons)) {
                    user.addons.forEach(addon => {
                        addonsPrice += parseFloat(addon.price || 0);
                    });
                }
                monthlyRevenue += (basePrice + addonsPrice);
            }
        });

        totalUsersEl.textContent = totalUsers;
        enrolledPlansEl.textContent = activePlansCount;
        monthlyRevenueEl.textContent = `$${monthlyRevenue.toLocaleString()}`;
    };

    // Render Users Table
    const renderTable = (filterText = '') => {
        if (!tbody) return;
        tbody.innerHTML = '';
        const users = getUsers();
        calculateStats(users);

        const filteredUsers = users.filter(user => {
            const searchStr = `${user.fullname} ${user.username} ${user.email} ${user.program}`.toLowerCase();
            return searchStr.includes(filterText.toLowerCase());
        });

        if (filteredUsers.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; color: var(--text-dim); padding: 30px;">
                        No matching registered enrollees found.
                    </td>
                </tr>
            `;
            return;
        }

        filteredUsers.forEach(user => {
            const row = document.createElement('tr');
            
            // Format Add-ons
            let addonsHtml = '<span style="color: var(--text-dim);">None</span>';
            if (user.addons && user.addons.length > 0) {
                addonsHtml = user.addons.map(a => `<span class="badge" style="font-size: 0.65rem; padding: 2px 6px; margin: 2px; text-transform: none; background: rgba(255,255,255,0.05); color: var(--text-white); border: 1px solid var(--glass-border);">${a.name} (+$${a.price})</span>`).join(' ');
            }

            // Format Family Members (if applicable)
            let familyHtml = '';
            if (user.program === 'Family Fitness' && user.familyMembers && user.familyMembers.length > 0) {
                familyHtml = `<div style="font-size: 0.7rem; color: var(--accent); margin-top: 5px;">Family Members (${user.familyMembers.length}): ` + 
                             user.familyMembers.map(m => `<span style="color: var(--text-white); font-weight: 600;">${m.name} (${m.ageGroup})</span>`).join(', ') + 
                             `</div>`;
            }

            // Badging for Elite vs standard programs
            const badgeClass = user.program && user.program.includes('Elite') ? 'admin-program-badge elite' : 'admin-program-badge standard';

            row.innerHTML = `
                <td>
                    <div class="admin-user-cell">
                        <div class="admin-user-avatar">${user.username ? user.username.slice(0,2).toUpperCase() : 'US'}</div>
                        <div class="admin-user-details">
                            <h4>${user.fullname || 'Anonymous'}</h4>
                            <p>${user.email}</p>
                            ${familyHtml}
                        </div>
                    </div>
                </td>
                <td>
                    <span class="${badgeClass}">${user.program || 'Basic Program'}</span>
                </td>
                <td>
                    <div style="max-width: 250px; display: flex; flex-wrap: wrap;">
                        ${addonsHtml}
                    </div>
                </td>
                <td>
                    <div style="font-size: 0.78rem; line-height: 1.4; color: var(--text-dim);">
                        Goal: <strong style="color: var(--text-white);">${user.goal || 'General'}</strong><br>
                        Weight: <strong style="color: var(--text-white);">${user.weight || 'N/A'} kg</strong> | Height: <strong style="color: var(--text-white);">${user.height || 'N/A'} cm</strong>
                    </div>
                </td>
                <td>
                    <span style="font-weight: 700; font-size: 0.8rem; color: var(--accent);">${user.level || 'Beginner'}</span>
                </td>
                <td>
                    <div class="admin-actions">
                        <button class="admin-btn btn-edit" title="Edit Profile" data-email="${user.email}">
                            <i data-lucide="edit-3"></i>
                        </button>
                        <button class="admin-btn btn-delete" title="Delete User" data-email="${user.email}">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                </td>
            `;

            // Bind Edit Action Click
            const editBtn = row.querySelector('.btn-edit');
            editBtn.addEventListener('click', () => {
                openEditModal(user.email);
            });

            // Bind Delete Action Click
            const deleteBtn = row.querySelector('.btn-delete');
            deleteBtn.addEventListener('click', () => {
                deleteUser(user.email);
            });

            tbody.appendChild(row);
        });

        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    };

    // Open Modal for Edit
    const openEditModal = (emailVal) => {
        const users = getUsers();
        const user = users.find(u => u.email.toLowerCase() === emailVal.toLowerCase());
        if (!user || !editModal) return;

        originalEmailInput.value = user.email;
        editFullname.value = user.fullname || '';
        editUsername.value = user.username || '';
        editEmail.value = user.email || '';
        editPassword.value = user.password || '';
        editProgram.value = user.program || 'Basic Program';
        editGoal.value = user.goal || 'General fitness / health';
        editLevel.value = user.level || 'Beginner';
        editWeight.value = user.weight || '';
        editHeight.value = user.height || '';

        editModal.classList.add('active');
    };

    // Close Modal Button Toggles
    const closeModalButtons = document.querySelectorAll('.close-modal-btn');
    closeModalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (editModal) {
                editModal.classList.remove('active');
            }
        });
    });

    // Handle Edit Form Submit
    if (editForm) {
        editForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const origEmail = originalEmailInput.value;
            const users = getUsers();
            const userIndex = users.findIndex(u => u.email.toLowerCase() === origEmail.toLowerCase());

            if (userIndex !== -1) {
                // Read previous addons to retain them, unless program changes
                const prevAddons = editProgram.value === users[userIndex].program ? users[userIndex].addons : [];

                const updatedUser = {
                    fullname: editFullname.value,
                    username: editUsername.value,
                    email: editEmail.value,
                    password: editPassword.value,
                    program: editProgram.value,
                    goal: editGoal.value,
                    level: editLevel.value,
                    weight: editWeight.value,
                    height: editHeight.value,
                    addons: prevAddons
                };

                users[userIndex] = updatedUser;
                saveUsers(users);

                // If editing currently active logged-in user, sync session details in real-time
                const currentSessionEmail = localStorage.getItem('sphenis_email');
                if (currentSessionEmail && currentSessionEmail.toLowerCase() === origEmail.toLowerCase()) {
                    localStorage.setItem('sphenis_email', editEmail.value);
                    localStorage.setItem('sphenis_username', editUsername.value);
                    localStorage.setItem('sphenis_fullname', editFullname.value);
                    localStorage.setItem('sphenis_password', editPassword.value);
                    localStorage.setItem('sphenis_enrolled_program', editProgram.value);
                    localStorage.setItem('sphenis_goal', editGoal.value);
                    localStorage.setItem('sphenis_level', editLevel.value);
                    localStorage.setItem('sphenis_weight', editWeight.value);
                    localStorage.setItem('sphenis_height', editHeight.value);
                    localStorage.setItem('sphenis_enrolled_addons', JSON.stringify(prevAddons));
                }

                if (editModal) editModal.classList.remove('active');
                renderTable(searchInput ? searchInput.value : '');
                showToast('User record updated successfully!');
            }
        });
    }

    // Delete User record
    const deleteUser = (emailVal) => {
        const confirmDelete = confirm(`Are you sure you want to delete the user record for ${emailVal}? This cannot be undone.`);
        if (!confirmDelete) return;

        const users = getUsers();
        const filteredUsers = users.filter(u => u.email.toLowerCase() !== emailVal.toLowerCase());
        saveUsers(filteredUsers);

        // If deleting yourself, log out!
        const currentSessionEmail = localStorage.getItem('sphenis_email');
        if (currentSessionEmail && currentSessionEmail.toLowerCase() === emailVal.toLowerCase()) {
            localStorage.setItem('sphenis_logged_in', 'false');
            alert('You deleted your own active profile. Logging out.');
            window.location.href = `${ROOT_PATH}index.html`;
            return;
        }

        renderTable(searchInput ? searchInput.value : '');
        showToast('Enrollee profile removed from system.');
    };

    // Bind Search Input
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderTable(e.target.value);
        });
    }

    // Global Toast Notification Helper
    const toast = document.getElementById('admin-toast');
    const toastText = document.getElementById('admin-toast-text');

    const showToast = (message) => {
        if (!toast || !toastText) return;
        toastText.textContent = message;
        toast.classList.add('active');

        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    };

    // Render Table on Load
    renderTable();
});
