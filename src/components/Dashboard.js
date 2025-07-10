/**
 * Emergency Response Dashboard - BARA Emergency Response & Disaster Risk Reduction
 * Main emergency command center dashboard after successful login - modular emergency response interface
 */

import { logger } from '../utils/logger.js';
import { Home } from './Home.js';
import { Reports } from './Reports.js';
import { Configure } from './Configure.js';

export class Dashboard {
    constructor(selector, options = {}) {
        this.element = document.querySelector(selector);
        this.user = options.user;
        this.onLogout = options.onLogout;
        
        // Initialize page components
        this.components = {
            home: new Home(this.user),
            reports: new Reports(this.user),
            configure: new Configure(this.user)
        };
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
            
            // Load initial content based on URL or default to home
            this.loadInitialContent();
            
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
                            <img src="https://drive.google.com/uc?export=view&id=1o4QOIeJj87JjV4vYsae_9h0MgK8jK--e" 
                                 alt="BARA Logo" 
                                 class="bara-logo" />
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
                                <a href="#home" class="nav-link" data-page="home">
                                    <i class="material-icons">emergency</i>
                                    <span>Home</span>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="#reports" class="nav-link" data-page="reports">
                                    <i class="material-icons">local_hospital</i>
                                    <span>Reports</span>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="#configure" class="nav-link" data-page="configure">
                                    <i class="material-icons">medical_services</i>
                                    <span>Configure</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </aside>

                <!-- Main Content Area -->
                <main class="dashboard-main">
                    <div class="main-content" id="mainContent">
                        <!-- Initial content will be loaded by loadInitialContent() -->
                    </div>
                </main>

                <!-- Footer -->
                <footer class="dashboard-footer">
                    <div class="footer-content">
                        <div class="footer-left">
                            <p>&copy; 2025 BARA Emergency Response & Disaster Risk Reduction. All rights reserved.</p>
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

        // Enhanced sidebar toggle with mobile overlay support
        const sidebarToggle = this.element.querySelector('#sidebarToggle');
        const sidebar = this.element.querySelector('#dashboardSidebar');
        
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Sidebar toggle clicked');
                
                if (window.innerWidth <= 768) {
                    // Mobile behavior with overlay
                    sidebar.classList.toggle('open');
                    this.toggleMobileOverlay(sidebar.classList.contains('open'));
                } else {
                    // Desktop behavior (existing)
                    sidebar.classList.toggle('hidden');
                    const mainContent = this.element.querySelector('.dashboard-main');
                    if (mainContent) {
                        mainContent.classList.toggle('full-width');
                    }
                }
            });
        }

        // Add scroll detection for header styling
        this.addScrollDetection();

        // Handle window resize for responsive behavior
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                // Remove mobile overlay when switching to desktop
                const overlay = this.element.querySelector('.sidebar-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                }
                
                // Remove mobile open state
                const sidebar = this.element.querySelector('#dashboardSidebar');
                if (sidebar) {
                    sidebar.classList.remove('open');
                }
            }
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && sidebar && sidebarToggle) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.add('hidden');
                    const mainContent = this.element.querySelector('.dashboard-main');
                    if (mainContent) {
                        mainContent.classList.add('full-width');
                    }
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

        // Handle browser back/forward buttons
        window.addEventListener('popstate', () => {
            const currentPage = this.getCurrentPageFromURL();
            this.updateNavigationState(currentPage);
            this.loadPageContent(currentPage);
        });
    }

    /**
     * Toggle mobile overlay for sidebar
     */
    toggleMobileOverlay(show) {
        let overlay = this.element.querySelector('.sidebar-overlay');
        
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            overlay.addEventListener('click', () => {
                const sidebar = this.element.querySelector('#dashboardSidebar');
                sidebar.classList.remove('open');
                this.toggleMobileOverlay(false);
            });
            this.element.querySelector('.dashboard-layout').appendChild(overlay);
        }
        
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }

    /**
     * Add scroll detection for header styling
     */
    addScrollDetection() {
        const header = this.element.querySelector('.dashboard-header');
        const mainContent = this.element.querySelector('.dashboard-main');
        
        if (header && mainContent) {
            mainContent.addEventListener('scroll', () => {
                if (mainContent.scrollTop > 10) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }
    }

    /**
     * Show notification
     */
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="material-icons">${type === 'info' ? 'info' : type === 'success' ? 'check_circle' : 'error'}</i>
                <span>${message}</span>
            </div>
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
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

    /**
     * Handle navigation between pages
     */
    handleNavigation(event) {
        event.preventDefault();
        
        const clickedLink = event.currentTarget;
        const page = clickedLink.dataset.page;
        
        // Update URL
        this.updateURL(page);
        
        // Update navigation state
        this.updateNavigationState(page);
        
        // Load page content
        this.loadPageContent(page);
        
        logger.info(`Navigated to page: ${page}`);
    }

    /**
     * Load content for different pages
     */
    loadPageContent(page) {
        const mainContent = this.element.querySelector('#mainContent');
        
        // Get content from appropriate component
        let content = '';
        let component = null;
        
        switch(page) {
            case 'home':
                component = this.components.home;
                content = component.render();
                break;
            case 'reports':
                component = this.components.reports;
                content = component.render();
                break;
            case 'configure':
                component = this.components.configure;
                content = component.render();
                break;
            case 'analytics':
                content = this.getAnalyticsContent();
                break;
            case 'projects':
                content = this.getProjectsContent();
                break;
            case 'team':
                content = this.getTeamContent();
                break;
            case 'settings':
                content = this.getSettingsContent();
                break;
            default:
                component = this.components.home;
                content = component.render();
        }
        
        mainContent.innerHTML = content;
        
        // Attach component-specific event listeners
        if (component && component.attachEventListeners) {
            component.attachEventListeners(
                this.showNotification.bind(this),
                this.loadPageContent.bind(this)
            );
        }
    }

    /**
     * Load initial content based on URL hash or default to home
     */
    loadInitialContent() {
        // Get current page from URL hash or default to 'home'
        const currentPage = this.getCurrentPageFromURL();
        
        // Update navigation active state
        this.updateNavigationState(currentPage);
        
        // Load the content
        this.loadPageContent(currentPage);
    }

    /**
     * Get current page from URL hash
     */
    getCurrentPageFromURL() {
        const hash = window.location.hash.slice(1); // Remove the '#'
        const validPages = ['home', 'reports', 'configure', 'analytics', 'projects', 'team', 'settings'];
        return validPages.includes(hash) ? hash : 'home';
    }

    /**
     * Update navigation active state
     */
    updateNavigationState(page) {
        // Remove active class from all nav items
        const navItems = this.element.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        
        // Add active class to current page nav item
        const currentNavLink = this.element.querySelector(`[data-page="${page}"]`);
        if (currentNavLink) {
            currentNavLink.parentElement.classList.add('active');
        }
    }

    /**
     * Update URL without page reload
     */
    updateURL(page) {
        // Update URL hash
        window.history.pushState(null, null, `#${page}`);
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
}
