/**
 * Dashboard Component - BARA (Barangay AI Response Assistant) Style
 * Main dashboard after successful login
 */

import { logger } from '../utils/logger.js';

export class Dashboard {
    constructor(selector, options = {}) {
        this.element = document.querySelector(selector);
        this.user = options.user;
        this.onLogout = options.onLogout;
    }

    /**
     * Render the dashboard component
     */
    async render() {
        try {
            if (!this.element) {
                throw new Error('Dashboard element not found');
            }

            this.element.innerHTML = this.getTemplate();
            this.attachEventListeners();
            this.initializeSidebar();
            
            logger.info('Dashboard component rendered successfully');
        } catch (error) {
            logger.error('Failed to render dashboard component:', error);
        }
    }

    /**
     * Get the HTML template for the dashboard
     */
    getTemplate() {
        return `
            <div class="dashboard-layout">
                <!-- Header -->
                <header class="dashboard-header">
                    <div class="header-left">
                        <div class="logo">
                            <div class="logo-icon">⚡</div>
                            <span>BARA</span>
                        </div>
                        <button class="sidebar-toggle" id="sidebarToggle">
                            <i class="material-icons">menu</i>
                        </button>
                    </div>
                    
                    <div class="header-center">
                        <div class="search-bar">
                            <i class="material-icons">search</i>
                            <input type="text" placeholder="Search..." />
                        </div>
                    </div>
                    
                    <div class="header-right">
                        <div class="header-actions">
                            <div class="user-menu">
                                <button class="user-avatar" id="userMenuToggle">
                                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(this.user?.name || 'User')}&background=8b5cf6&color=fff" alt="User" />
                                    <span>${this.user?.name || 'User'}</span>
                                    <i class="material-icons">keyboard_arrow_down</i>
                                </button>
                                <div class="user-dropdown" id="userDropdown" style="display: none;">
                                    <a href="#" class="dropdown-item">
                                        <i class="material-icons">person</i>
                                        Profile
                                    </a>
                                    <a href="#" class="dropdown-item">
                                        <i class="material-icons">settings</i>
                                        Settings
                                    </a>
                                    <div class="dropdown-divider"></div>
                                    <a href="#" class="dropdown-item" id="logoutBtn">
                                        <i class="material-icons">logout</i>
                                        Logout
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <!-- Sidebar Navigation -->
                <aside class="dashboard-sidebar" id="dashboardSidebar">
                    <nav class="sidebar-nav">
                        <ul class="nav-menu">
                            <li class="nav-item active">
                                <a href="#" class="nav-link" data-page="home">
                                    <i class="material-icons">home</i>
                                    <span>Home</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </aside>

                <!-- Main Content Area -->
                <main class="dashboard-main">
                    <div class="main-content" id="mainContent">
                        <div class="page-header">
                            <h1>Dashboard</h1>
                            <p>Welcome back, ${this.user?.name || 'User'}!</p>
                        </div>
                        
                        <!-- Content area kept blank as requested -->
                        <div class="content-area">
                            <!-- Content will go here -->
                        </div>
                    </div>
                </main>

                <!-- Footer -->
                <footer class="dashboard-footer">
                    <div class="footer-content">
                        <div class="footer-left">
                            <p>&copy; 2025 BARA (Barangay AI Response Assistant). All rights reserved.</p>
                        </div>
                        <div class="footer-right">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Support</a>
                        </div>
                    </div>
                </footer>
            </div>
        `;
    }

    /**
     * Initialize sidebar state
     */
    initializeSidebar() {
        const sidebar = this.element.querySelector('#dashboardSidebar');
        if (sidebar) {
            // Ensure sidebar is visible on desktop and properly positioned on mobile
            if (window.innerWidth <= 768) {
                // On mobile, sidebar should be hidden by default
                sidebar.classList.remove('open');
                sidebar.classList.remove('collapsed');
            } else {
                // On desktop, sidebar should be visible by default
                sidebar.classList.remove('open');
                sidebar.classList.remove('collapsed');
            }
            console.log('Sidebar initialized, classes:', sidebar.className);
        }
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        // Logout button in user dropdown
        const logoutBtn = this.element.querySelector('#logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.handleLogout.bind(this));
        }

        // Sidebar toggle
        const sidebarToggle = this.element.querySelector('#sidebarToggle');
        const sidebar = this.element.querySelector('#dashboardSidebar');
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Sidebar toggle clicked'); // Debug log
                
                // On mobile, toggle 'open' class, on desktop toggle 'collapsed' class
                if (window.innerWidth <= 768) {
                    sidebar.classList.toggle('open');
                    console.log('Mobile: toggled open class', sidebar.classList.contains('open')); // Debug log
                } else {
                    sidebar.classList.toggle('collapsed');
                    console.log('Desktop: toggled collapsed class', sidebar.classList.contains('collapsed')); // Debug log
                }
            });
        }

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && sidebar && sidebarToggle) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('open');
                }
            }
        });

        // User menu toggle
        const userMenuToggle = this.element.querySelector('#userMenuToggle');
        const userDropdown = this.element.querySelector('#userDropdown');
        if (userMenuToggle && userDropdown) {
            userMenuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdown.style.display = userDropdown.style.display === 'none' ? 'block' : 'none';
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                userDropdown.style.display = 'none';
            });
        }

        // Navigation links
        const navLinks = this.element.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', this.handleNavigation.bind(this));
        });
    }

    /**
     * Handle navigation between pages
     */
    handleNavigation(event) {
        event.preventDefault();
        
        const clickedLink = event.currentTarget;
        const page = clickedLink.dataset.page;
        
        // Remove active class from all nav items
        const navItems = this.element.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        
        // Add active class to clicked nav item
        clickedLink.parentElement.classList.add('active');
        
        // Load page content
        this.loadPageContent(page);
        
        logger.info(`Navigated to page: ${page}`);
    }

    /**
     * Load content for different pages
     */
    loadPageContent(page) {
        const mainContent = this.element.querySelector('#mainContent');
        
        const pageContents = {
            home: this.getHomeContent(),
            analytics: this.getAnalyticsContent(),
            projects: this.getProjectsContent(),
            team: this.getTeamContent(),
            settings: this.getSettingsContent()
        };
        
        mainContent.innerHTML = pageContents[page] || pageContents.home;
    }

    /**
     * Get home page content
     */
    getHomeContent() {
        return `
            <div class="page-header">
                <h1>Dashboard</h1>
                <p>Welcome back, ${this.user?.name || 'User'}!</p>
            </div>
            
            <!-- Content area kept blank as requested -->
            <div class="content-area">
                <!-- Content will go here -->
            </div>
        `;
    }

    /**
     * Get analytics page content
     */
    getAnalyticsContent() {
        return `
            <div class="page-header">
                <h1>Analytics</h1>
                <p>View your performance metrics and insights</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">analytics</i>
                <h3>Analytics Dashboard</h3>
                <p>Analytics features would be implemented here</p>
            </div>
        `;
    }

    /**
     * Get projects page content
     */
    getProjectsContent() {
        return `
            <div class="page-header">
                <h1>Projects</h1>
                <p>Manage your projects and workflows</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">folder</i>
                <h3>Project Management</h3>
                <p>Project management features would be implemented here</p>
            </div>
        `;
    }

    /**
     * Get team page content
     */
    getTeamContent() {
        return `
            <div class="page-header">
                <h1>Team</h1>
                <p>Manage team members and collaboration</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">group</i>
                <h3>Team Management</h3>
                <p>Team management features would be implemented here</p>
            </div>
        `;
    }

    /**
     * Get settings page content
     */
    getSettingsContent() {
        return `
            <div class="page-header">
                <h1>Settings</h1>
                <p>Configure your account and preferences</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">settings</i>
                <h3>Account Settings</h3>
                <p>Settings and configuration options would be implemented here</p>
            </div>
        `;
    }

    /**
     * Handle logout
     */
    async handleLogout(event) {
        event.preventDefault();
        
        if (this.onLogout) {
            this.onLogout();
        }
    }
}
