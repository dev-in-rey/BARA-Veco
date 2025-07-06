/**
 * Main Application Entry Point
 * Initializes the BARA (Barangay AI Response Assistant) application and handles routing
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
     * Initialize the application
     */
    async init() {
        try {
            logger.info('Initializing BARA application...');
            
            // Check if user is already logged in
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
            this.showLogin(); // Fallback to login on error
        }
    }

    /**
     * Show login component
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
            
            // Initialize login component
            this.currentView = new Login('#login-container', this.handleLoginSuccess.bind(this));
            this.currentView.render();
        }
    }

    /**
     * Show dashboard component
     */
    showDashboard() {
        logger.info('Showing dashboard view');
        
        // Hide login
        if (this.loginContainer) {
            this.loginContainer.style.display = 'none';
        }
        
        // Show dashboard container
        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'block';
            
            // Initialize dashboard component
            this.currentView = new Dashboard('#dashboard-container', {
                user: this.currentUser,
                onLogout: this.handleLogout.bind(this)
            });
            this.currentView.render();
        }
    }

    /**
     * Handle successful login
     */
    handleLoginSuccess(user) {
        logger.info('Login successful, user:', user);
        this.currentUser = user;
        this.showDashboard();
    }

    /**
     * Handle logout
     */
    async handleLogout() {
        logger.info('Logging out user');
        
        try {
            await authService.logout();
            this.currentUser = null;
            this.showLogin();
        } catch (error) {
            logger.error('Logout error:', error);
            // Force logout anyway
            this.currentUser = null;
            this.showLogin();
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});

// Export for potential external use
export { App };
