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
            
            // Skip authentication - go directly to dashboard
            this.currentUser = this.createDefaultUser();
            this.showDashboard();
            
            logger.info('Application initialized successfully');
        } catch (error) {
            logger.error('Failed to initialize application:', error);
            // Still show dashboard even if there's an error
            this.currentUser = this.createDefaultUser();
            this.showDashboard();
        }
    }

    createDefaultUser() {
        return {
            id: 'default-user',
            name: 'BARA Admin',
            email: 'admin@bara.gov.ph',
            role: 'administrator'
        };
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

    async handleLogout() {
        logger.info('Logging out user');
        
        try {
            await authService.logout();
            this.currentUser = null;
            // Instead of showing login, just refresh the page or show dashboard again
            window.location.reload();
        } catch (error) {
            logger.error('Logout error:', error);
            this.currentUser = null;
            window.location.reload();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});

export { App };
