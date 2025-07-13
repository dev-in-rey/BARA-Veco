import { logger } from '../utils/logger.js';
import { Reports } from './Reports.js';
import { Configure } from './Configure.js';

export class Dashboard {
    constructor(selector, options = {}) {
        this.element = document.querySelector(selector);
        this.user = options.user;
        this.onLogout = options.onLogout;
        
        this.components = {
            reports: new Reports(this.user),
            configure: new Configure(this.user)
        };
    }

    async render() {
        try {
            if (!this.element) {
                throw new Error('Dashboard element not found');
            }

            this.element.innerHTML = this.getTemplate();
            this.attachEventListeners();
            this.initializeSidebar();
            
            this.loadInitialContent();
            
            logger.info('Dashboard component rendered successfully');
        } catch (error) {
            logger.error('Failed to render dashboard component:', error);
        }
    }

    getTemplate() {
        return `
            <div class="dashboard-layout">
                <header class="dashboard-header">
                    <div class="header-left">
                        <div class="logo">
                            <img src="https://i.imgur.com/M2H4cB8.png" 
                                 alt="BARA Logo" 
                                 class="bara-logo" />
                            <span>B.A.R.A.</span>
                        </div>
                        <button class="sidebar-toggle" id="sidebarToggle">
                            <i class="material-icons">menu</i>
                        </button>
                    </div>
                    
                    <div class="header-right">
                        <div class="header-actions">
                            <div class="user-menu">
                                <div class="user-avatar" id="userMenuToggle">
                                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(this.user?.name || 'User')}&background=8b5cf6&color=fff" alt="User" />
                                    <span>${this.user?.name || 'User'}</span>
                                    <i class="material-icons">keyboard_arrow_down</i>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <aside class="dashboard-sidebar" id="dashboardSidebar">
                    <nav class="sidebar-nav">
                        <ul class="nav-menu">
                            <li class="nav-item active">
                                <a href="#configure" class="nav-link" data-page="configure">
                                    <i class="material-icons">medical_services</i>
                                    <span>Configure</span>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="#reports" class="nav-link" data-page="reports">
                                    <i class="material-icons">local_hospital</i>
                                    <span>Reports</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </aside>

                <main class="dashboard-main">
                    <div class="main-content" id="mainContent">
                    </div>
                </main>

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

    initializeSidebar() {
        const sidebar = this.element.querySelector('#dashboardSidebar');
        if (sidebar) {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
                sidebar.classList.remove('collapsed');
            } else {
                sidebar.classList.remove('open');
                sidebar.classList.remove('collapsed');
            }
            console.log('Sidebar initialized, classes:', sidebar.className);
        }
    }

    attachEventListeners() {
        const logoutBtn = this.element.querySelector('#logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.handleLogout.bind(this));
        }

        const sidebarToggle = this.element.querySelector('#sidebarToggle');
        const sidebar = this.element.querySelector('#dashboardSidebar');
        
        if (sidebarToggle && sidebar) {
            sidebarToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Sidebar toggle clicked');
                
                if (window.innerWidth <= 768) {
                    sidebar.classList.toggle('open');
                    this.toggleMobileOverlay(sidebar.classList.contains('open'));
                } else {
                    sidebar.classList.toggle('hidden');
                    const mainContent = this.element.querySelector('.dashboard-main');
                    if (mainContent) {
                        mainContent.classList.toggle('full-width');
                    }
                }
            });
        }

        this.addScrollDetection();

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                const overlay = this.element.querySelector('.sidebar-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                }
                
                const sidebar = this.element.querySelector('#dashboardSidebar');
                if (sidebar) {
                    sidebar.classList.remove('open');
                }
            }
        });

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

        const userMenuToggle = this.element.querySelector('#userMenuToggle');
        const userDropdown = this.element.querySelector('#userDropdown');
        if (userMenuToggle && userDropdown) {
            userMenuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdown.style.display = userDropdown.style.display === 'none' ? 'block' : 'none';
            });

            document.addEventListener('click', () => {
                userDropdown.style.display = 'none';
            });
        }

        const navLinks = this.element.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', this.handleNavigation.bind(this));
        });
    }

    toggleMobileOverlay(show) {
        let overlay = this.element.querySelector('.sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            overlay.addEventListener('click', () => {
                const sidebar = this.element.querySelector('#dashboardSidebar');
                if (sidebar) {
                    sidebar.classList.remove('open');
                    this.toggleMobileOverlay(false);
                }
            });
            this.element.appendChild(overlay);
        }
        
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }

    addScrollDetection() {
        const header = this.element.querySelector('.dashboard-header');
        if (header) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 0) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }
    }

    showNotification(message, type = 'info', duration = 4000) {
        const toastContainer = document.getElementById('toastContainer') || this.createToastContainer();
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconMap = {
            success: 'check_circle',
            error: 'error',
            warning: 'warning',
            info: 'info'
        };
        
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="material-icons">${iconMap[type]}</i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${this.getToastTitle(type)}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="material-icons">close</i>
            </button>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
    
    createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
        return container;
    }
    
    getToastTitle(type) {
        const titles = {
            success: 'Success',
            error: 'Error',
            warning: 'Warning',
            info: 'Information'
        };
        return titles[type] || 'Notification';
    }

    async handleLogout(event) {
        event.preventDefault();
        
        try {
            if (this.onLogout) {
                await this.onLogout();
            }
        } catch (error) {
            logger.error('Logout error in dashboard:', error);
        }
    }

    handleNavigation(event) {
        event.preventDefault();
        
        const target = event.currentTarget;
        const page = target.getAttribute('data-page');
        
        if (page) {
            this.updateNavigationState(page);
            this.loadPageContent(page);
            this.updateURL(page);
            
            if (window.innerWidth <= 768) {
                const sidebar = this.element.querySelector('#dashboardSidebar');
                if (sidebar) {
                    sidebar.classList.remove('open');
                    this.toggleMobileOverlay(false);
                }
            }
        }
    }

    loadPageContent(page) {
        const mainContent = this.element.querySelector('#mainContent');
        if (!mainContent) return;

        try {
            let content = '';
            let component = null;
            
            switch (page) {
                case 'reports':
                    component = this.components.reports;
                    content = component.render();
                    break;
                case 'configure':
                    component = this.components.configure;
                    content = component.render();
                    break;
                default:
                    content = '<div class="content-placeholder"><i class="material-icons">info</i><h3>Page not found</h3><p>The requested page could not be found.</p></div>';
            }
            
            mainContent.innerHTML = content;
            
            if (component && component.attachEventListeners) {
                component.attachEventListeners(
                    this.showNotification.bind(this),
                    this.loadPageContent.bind(this)
                );
            }
            
            logger.info(`Loaded page: ${page}`);
        } catch (error) {
            logger.error(`Failed to load page ${page}:`, error);
            mainContent.innerHTML = '<div class="content-placeholder"><i class="material-icons">error</i><h3>Error</h3><p>Failed to load page content.</p></div>';
        }
    }

    loadInitialContent() {
        const currentPage = this.getCurrentPageFromURL();
        this.updateNavigationState(currentPage);
        this.loadPageContent(currentPage);
    }

    getCurrentPageFromURL() {
        const hash = window.location.hash.slice(1);
        const validPages = ['reports', 'configure'];
        return validPages.includes(hash) ? hash : 'configure'; // Default to configure
    }

    updateNavigationState(page) {
        const navItems = this.element.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            const link = item.querySelector('.nav-link');
            if (link && link.getAttribute('data-page') === page) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    updateURL(page) {
        window.history.replaceState(null, null, `#${page}`);
    }


    
    getStoredConfig() {
        try {
            const stored = localStorage.getItem('abda_configurationTable');
            return stored ? JSON.parse(stored) : null;
        } catch (error) {
            logger.error('Failed to get stored config:', error);
            return null;
        }
    }
    
    getPercentage(value, total) {
        if (!value || !total) return 0;
        return Math.round((parseInt(value) / parseInt(total)) * 100);
    }
    
    exportConfig() {
        try {
            const config = this.getStoredConfig();
            if (!config) {
                this.showNotification('No configuration data to export', 'warning');
                return;
            }
            
            const dataStr = JSON.stringify(config, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            
            const exportFileDefaultName = `bara-config-${new Date().toISOString().split('T')[0]}.json`;
            
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();
            
            this.showNotification('Configuration exported successfully', 'success');
        } catch (error) {
            logger.error('Failed to export config:', error);
            this.showNotification('Failed to export configuration', 'error');
        }
    }

    getAnalyticsContent() {
        return `
            <div class="page-header">
                <h1>Analytics</h1>
                <p>View system analytics and insights</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">analytics</i>
                <h3>Analytics Dashboard</h3>
                <p>Analytics features will be implemented here.</p>
            </div>
        `;
    }

    getProjectsContent() {
        return `
            <div class="page-header">
                <h1>Projects</h1>
                <p>Manage your projects and tasks</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">folder</i>
                <h3>Projects</h3>
                <p>Project management features will be implemented here.</p>
            </div>
        `;
    }

    getTeamContent() {
        return `
            <div class="page-header">
                <h1>Team</h1>
                <p>Manage team members and permissions</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">group</i>
                <h3>Team Management</h3>
                <p>Team management features will be implemented here.</p>
            </div>
        `;
    }

    getSettingsContent() {
        return `
            <div class="page-header">
                <h1>Settings</h1>
                <p>Configure application settings</p>
            </div>
            <div class="content-placeholder">
                <i class="material-icons">settings</i>
                <h3>Settings</h3>
                <p>Settings panel will be implemented here.</p>
            </div>
        `;
    }
}
