/**
 * Main app setup and routing
 */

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

    /**
     * Set up the app
     */
    async init() {
        this.showDashboard();
    }


    /**
     * Show login page
     */
    showLogin() {
        logger.info('Showing login view');
        
        // Hide dashboard
        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'none';
        }
        
        // Show login container
        if (this.loginContainer) {
            this.loginContainer.style.display = 'block';
            
            // Set up login component
            this.currentView = new Login('#login-container', this.handleLoginSuccess.bind(this));
            this.currentView.render();
        }
    }

    /**
     * Show dashboard page
     */
    showDashboard() {
        logger.info('Showing dashboard view');
        
        if (this.loginContainer) {
            this.loginContainer.style.display = 'none';
        }
        
        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'block';
            
            // Set up dashboard component
            this.currentView = new Dashboard('#dashboard-container', {
                user: this.currentUser,
                onLogout: this.handleLogout.bind(this)
            });
            this.currentView.render();
        }
    }

    /**
     * What to do when login works
     */
    handleLoginSuccess(user) {
        logger.info('Login successful, user:', user);
        this.currentUser = user;
        this.showDashboard();
    }

    /**
     * What to do when user logs out
     */
    async handleLogout() {
        logger.info('Logging out user');
        
        try {
            await authService.logout();
            this.currentUser = null;
            // Instead of showing login, just refresh the page or show dashboard again
            window.location.reload();
        } catch (error) {
            logger.error('Logout error:', error);
            // Just log them out anyway
            this.currentUser = null;
            window.location.reload();
        }
    }
}

// Start the app when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});

// Make it available globally if needed
export { App };
