import { Login } from './components/Login.js';
import { Dashboard } from './components/Dashboard.js';
import { authService } from './utils/auth.js';
import { logger } from './utils/logger.js';

class App {
    constructor() {
        this.currentUser = null;
        this.currentView = null;
        this.loginContainer = document.getElementById('login-container');
        this.dashboardContainer = document.getElementById('dashboard-container');
        
        this.init();
    }

    async init() {
        try {
            logger.info('Initializing BARA application...');
            
            const isLoggedIn = await authService.checkAuthStatus();
            
            if (isLoggedIn) {
                this.currentUser = authService.getCurrentUser();
                this.showDashboard();
            } else {
                this.showLogin();
            }
            
            logger.info('Application initialized successfully');
        } catch (error) {
            logger.error('Failed to initialize application:', error);
            this.showLogin();
        }
    }

    showLogin() {
        logger.info('Showing login view');
        
        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'none';
        }
        
        if (this.loginContainer) {
            this.loginContainer.style.display = 'block';
            
            this.currentView = new Login('#login-container', this.handleLoginSuccess.bind(this));
            this.currentView.render();
        }
    }

    showDashboard() {
        logger.info('Showing dashboard view');
        
        if (this.loginContainer) {
            this.loginContainer.style.display = 'none';
        }
        
        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'block';
            
            this.currentView = new Dashboard('#dashboard-container', {
                user: this.currentUser,
                onLogout: this.handleLogout.bind(this)
            });
            this.currentView.render();
        }
    }

    handleLoginSuccess(user) {
        logger.info('Login successful, user:', user);
        this.currentUser = user;
        this.showDashboard();
    }

    async handleLogout() {
        logger.info('Logging out user');
        
        try {
            await authService.logout();
            this.currentUser = null;
            this.showLogin();
        } catch (error) {
            logger.error('Logout error:', error);
            this.currentUser = null;
            this.showLogin();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});

export { App };
