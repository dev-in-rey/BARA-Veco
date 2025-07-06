/**
 * Authentication Service
 * Handles user authentication, session management, and demo credentials
 */

class AuthService {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.storageKey = 'bara_auth_token';
        this.userKey = 'bara_current_user';
        
        // Demo credentials for testing
        this.demoCredentials = {
            username: 'admin',
            email: 'adminreact@gmail.com',
            password: 'password123'
        };
        
        this.init();
    }

    /**
     * Initialize auth service
     */
    init() {
        // Check for existing session on init
        this.checkAuthStatus();
    }

    /**
     * Login user with credentials
     */
    async login(username, password) {
        try {
            // Simulate API call delay
            await this.delay(1000);
            
            // Check demo credentials
            const isValidCredentials = (
                (username === this.demoCredentials.username || username === this.demoCredentials.email) &&
                password === this.demoCredentials.password
            );
            
            if (isValidCredentials) {
                // Create user object
                const user = {
                    id: '1',
                    username: this.demoCredentials.username,
                    email: this.demoCredentials.email,
                    name: 'John Doe',
                    role: 'Admin',
                    avatar: null,
                    loginTime: new Date().toISOString()
                };
                
                // Store auth data
                this.currentUser = user;
                this.isAuthenticated = true;
                
                // Save to localStorage
                localStorage.setItem(this.storageKey, 'demo_token_' + Date.now());
                localStorage.setItem(this.userKey, JSON.stringify(user));
                
                return {
                    success: true,
                    user: user,
                    token: localStorage.getItem(this.storageKey)
                };
            } else {
                return {
                    success: false,
                    error: 'Invalid username or password'
                };
            }
        } catch (error) {
            return {
                success: false,
                error: 'Login failed: ' + error.message
            };
        }
    }

    /**
     * Logout current user
     */
    async logout() {
        try {
            // Clear auth data
            this.currentUser = null;
            this.isAuthenticated = false;
            
            // Remove from localStorage
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.userKey);
            localStorage.removeItem('remember_login');
            
            return { success: true };
        } catch (error) {
            throw new Error('Logout failed: ' + error.message);
        }
    }

    /**
     * Check if user is currently authenticated
     */
    async checkAuthStatus() {
        try {
            const token = localStorage.getItem(this.storageKey);
            const userData = localStorage.getItem(this.userKey);
            
            if (token && userData) {
                this.currentUser = JSON.parse(userData);
                this.isAuthenticated = true;
                return true;
            }
            
            return false;
        } catch (error) {
            this.currentUser = null;
            this.isAuthenticated = false;
            return false;
        }
    }

    /**
     * Get current authenticated user
     */
    getCurrentUser() {
        return this.currentUser;
    }

    /**
     * Check if user is authenticated
     */
    isLoggedIn() {
        return this.isAuthenticated && this.currentUser !== null;
    }

    /**
     * Get demo credentials for testing
     */
    getDemoCredentials() {
        return {
            username: this.demoCredentials.username,
            email: this.demoCredentials.email,
            password: this.demoCredentials.password
        };
    }

    /**
     * Utility function to simulate async delay
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Get auth token
     */
    getToken() {
        return localStorage.getItem(this.storageKey);
    }

    /**
     * Validate token (for API calls)
     */
    isValidToken() {
        const token = this.getToken();
        return token && token.startsWith('demo_token_');
    }
}

// Create and export singleton instance
export const authService = new AuthService();
