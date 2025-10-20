// Responsive Sidebar JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleBtn');
    const overlay = document.getElementById('overlay');
    const mainContent = document.getElementById('mainContent');
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = {
        dashboard: document.getElementById('page-dashboard'),
        tasks: document.getElementById('page-tasks'),
        calendar: document.getElementById('page-calendar'),
        team: document.getElementById('page-team'),
        settings: document.getElementById('page-settings')
    };
    
    // State management
    let isSidebarOpen = false;
    let isMobile = window.innerWidth <= 768;
    
    // Initialize sidebar state
    function initializeSidebar() {
        // Close sidebar by default on mobile
        if (isMobile) {
            closeSidebar();
        } else {
            // On desktop, sidebar can be open by default
            openSidebar();
        }
    }
    
    // Toggle sidebar function
    function toggleSidebar() {
        if (isSidebarOpen) {
            closeSidebar();
        } else {
            openSidebar();
        }
    }
    
    // Open sidebar
    function openSidebar() {
        sidebar.classList.add('active');
        toggleBtn.classList.add('active');
        isSidebarOpen = true;
        
        // Show overlay on mobile
        if (isMobile) {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            mainContent.classList.add('sidebar-open');
        }
        
        // Add smooth animation
        animateSidebarItems();
        
        // Update toggle button icon
        updateToggleIcon();
    }
    
    // Close sidebar
    function closeSidebar() {
        sidebar.classList.remove('active');
        toggleBtn.classList.remove('active');
        isSidebarOpen = false;
        
        // Hide overlay
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        
        if (!isMobile) {
            mainContent.classList.remove('sidebar-open');
        }
        
        // Update toggle button icon
        updateToggleIcon();
    }
    
    // Update toggle button icon
    function updateToggleIcon() {
        const icon = toggleBtn.querySelector('i');
        if (isSidebarOpen) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    }
    
    // Animate sidebar items when opening
    function animateSidebarItems() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('animate-in');
        });
    }
    
    // Handle window resize
    function handleResize() {
        const newIsMobile = window.innerWidth <= 768;
        
        if (newIsMobile !== isMobile) {
            isMobile = newIsMobile;
            
            if (isMobile) {
                // Switch to mobile mode
                mainContent.classList.remove('sidebar-open');
                if (isSidebarOpen) {
                    overlay.classList.add('active');
                }
            } else {
                // Switch to desktop mode
                overlay.classList.remove('active');
                document.body.style.overflow = '';
                if (isSidebarOpen) {
                    mainContent.classList.add('sidebar-open');
                }
            }
        }
    }
    
    // Event listeners
    toggleBtn.addEventListener('click', toggleSidebar);
    
    // Close sidebar when clicking overlay (mobile)
    overlay.addEventListener('click', closeSidebar);
    
    // Handle navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Switch visible page
            const pageKey = this.getAttribute('data-page') || 'dashboard';
            showPage(pageKey);
            
            // Close sidebar on mobile after navigation
            if (isMobile) {
                setTimeout(() => {
                    closeSidebar();
                }, 300);
            }
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    function showPage(key) {
        Object.values(pages).forEach(section => section && section.classList.remove('active'));
        if (pages[key]) {
            pages[key].classList.add('active');
        }
        const header = pages[key]?.querySelector('h1');
        if (header) {
            document.title = `${header.textContent} - TaskFlow`;
        }
        window.location.hash = key;
    }
    
    // Handle keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Close sidebar with Escape key
        if (e.key === 'Escape' && isSidebarOpen) {
            closeSidebar();
        }
        
        // Toggle sidebar with Ctrl/Cmd + B
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            toggleSidebar();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', throttle(handleResize, 100));
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Initialize sidebar
    initializeSidebar();
    
    // Initialize selected page from URL hash
    const initial = (window.location.hash || '#dashboard').replace('#','');
    const linkToActivate = Array.from(navLinks).find(l => (l.getAttribute('data-page') || 'dashboard') === initial);
    if (linkToActivate) {
        navLinks.forEach(l => l.classList.remove('active'));
        linkToActivate.classList.add('active');
    }
    showPage(initial);
    
    // Add loading animation to content cards
    const contentCards = document.querySelectorAll('.content-card');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    contentCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
    
    // Add hover effects to action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const exportBtn = document.getElementById('exportBtn');
    const shareBtn = document.getElementById('shareBtn');
    const openAddTaskFromTasks = document.getElementById('openAddTaskFromTasks');
    actionButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function(event) {
            // Add ripple effect
            createRippleEffect(this, event);
        });
    });

    // Slide-over panels control
    function openPanel(id) {
        const overlayEl = document.getElementById('panelOverlay');
        const panelEl = document.getElementById(id);
        if (!overlayEl || !panelEl) return;
        overlayEl.classList.add('active');
        panelEl.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closePanel(id) {
        const overlayEl = document.getElementById('panelOverlay');
        const panelEl = document.getElementById(id);
        if (overlayEl) overlayEl.classList.remove('active');
        if (panelEl) panelEl.classList.remove('active');
        document.body.style.overflow = '';
    }
    const panelOverlay = document.getElementById('panelOverlay');
    if (panelOverlay) {
        panelOverlay.addEventListener('click', () => {
            document.querySelectorAll('.slide-panel.active').forEach(p => p.classList.remove('active'));
            panelOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    document.querySelectorAll('.panel-close').forEach(btn => {
        btn.addEventListener('click', () => closePanel(btn.getAttribute('data-close')));
    });
    addTaskBtn && addTaskBtn.addEventListener('click', () => openPanel('addTaskPanel'));
    exportBtn && exportBtn.addEventListener('click', () => openPanel('exportPanel'));
    shareBtn && shareBtn.addEventListener('click', () => openPanel('sharePanel'));
    openAddTaskFromTasks && openAddTaskFromTasks.addEventListener('click', () => openPanel('addTaskPanel'));

    // Simple tasks state and rendering
    const tasksState = [];
    const tasksList = document.getElementById('tasksList');
    const addTaskForm = document.getElementById('addTaskForm');
    function renderTasks() {
        if (!tasksList) return;
        if (tasksState.length === 0) {
            tasksList.innerHTML = '<p style="color:#7f8c8d;">No tasks yet. Add your first task.</p>';
            return;
        }
        tasksList.innerHTML = tasksState.map(t => (
            `<div class="task-item"><h4>${t.title}</h4><small>Due: ${t.due || '—'} • Priority: ${t.priority}</small></div>`
        )).join('');
    }
    addTaskForm && addTaskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('taskTitle').value.trim();
        const due = document.getElementById('taskDue').value;
        const priority = document.getElementById('taskPriority').value;
        if (!title) { showNotification('Please enter a task title', 'warning'); return; }
        tasksState.push({ title, due, priority });
        renderTasks();
        closePanel('addTaskPanel');
        showPage('tasks');
        this.reset();
        showNotification('Task added', 'success');
    });

    // Export and Share actions
    const doExport = document.getElementById('doExport');
    doExport && doExport.addEventListener('click', function() {
        const format = document.getElementById('exportFormat').value;
        const blob = new Blob([JSON.stringify(tasksState, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tasks.${format === 'csv' ? 'json' : 'json'}`;
        a.click();
        URL.revokeObjectURL(url);
        closePanel('exportPanel');
        showNotification(`Exported as ${format.toUpperCase()}`, 'success');
    });
    const doShare = document.getElementById('doShare');
    doShare && doShare.addEventListener('click', function() {
        const email = document.getElementById('shareEmail').value.trim();
        if (!email) { showNotification('Enter recipient email', 'warning'); return; }
        closePanel('sharePanel');
        showNotification(`Shared report with ${email}`, 'success');
    });
    
    // Create ripple effect for buttons
    function createRippleEffect(button, event) {
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1002;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            max-width: 300px;
        `;
        
        // Set background color based on type
        const colors = {
            success: '#27ae60',
            error: '#991b1b',
            info: '#991b1b',
            warning: '#f39c12'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Add CSS for ripple animation
    const rippleCSS = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav-item.animate-in {
            animation: slideInFromLeft 0.3s ease-out both;
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = rippleCSS;
    document.head.appendChild(style);
    
    // Performance optimization: Throttle function
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Add touch gestures for mobile
    let startX = 0;
    let startY = 0;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        if (!startX || !startY) return;
        
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        
        const diffX = startX - endX;
        const diffY = startY - endY;
        
        // Check if it's a horizontal swipe
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Swipe left - open sidebar
                if (!isSidebarOpen) {
                    openSidebar();
                }
            } else {
                // Swipe right - close sidebar
                if (isSidebarOpen) {
                    closeSidebar();
                }
            }
        }
        
        startX = 0;
        startY = 0;
    });
    
    // Add accessibility improvements
    document.addEventListener('keydown', function(e) {
        // Handle Tab navigation in sidebar
        if (isSidebarOpen && document.activeElement.closest('.sidebar')) {
            if (e.key === 'Tab') {
                const focusableElements = sidebar.querySelectorAll(
                    'a[href], button, [tabindex]:not([tabindex="-1"])'
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        }
    });
    
    // Add loading state
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Remove loading animation
        const loadingElements = document.querySelectorAll('.loading');
        loadingElements.forEach(el => el.classList.remove('loading'));
    });
    
    console.log('🚀 Responsive Sidebar Loaded Successfully!');
    console.log('💡 Keyboard shortcuts:');
    console.log('   - Escape: Close sidebar');
    console.log('   - Ctrl/Cmd + B: Toggle sidebar');
    console.log('   - Swipe left/right on mobile: Open/close sidebar');
});
