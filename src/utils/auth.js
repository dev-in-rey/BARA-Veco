class AuthService {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.storageKey = 'bara_auth_token';
        this.userKey = 'bara_current_user';
        
        this.demoCredentials = {
            username: 'admin',
            email: 'adminreact@gmail.com',
            password: 'password123'
        };
        
        this.init();
    }

    init() {
        this.checkAuthStatus();
    }

    async login(username, password) {
        try {
            await this.delay(1000);
            
            const isValidCredentials = (
                (username === this.demoCredentials.username || username === this.demoCredentials.email) &&
                password === this.demoCredentials.password
            );
            
            if (isValidCredentials) {
                const user = {
                    id: '1',
                    username: this.demoCredentials.username,
                    email: this.demoCredentials.email,
                    name: 'John Doe',
                    role: 'Admin',
                    avatar: null,
                    loginTime: new Date().toISOString()
                };
                
                this.currentUser = user;
                this.isAuthenticated = true;
                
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

    async logout() {
        try {
            this.currentUser = null;
            this.isAuthenticated = false;
            
            localStorage.removeItem(this.storageKey);
            localStorage.removeItem(this.userKey);
            localStorage.removeItem('remember_login');
            
            return { success: true };
        } catch (error) {
            throw new Error('Logout failed: ' + error.message);
        }
    }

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

    getCurrentUser() {
        return this.currentUser;
    }

    isLoggedIn() {
        return this.isAuthenticated && this.currentUser !== null;
    }

    getDemoCredentials() {
        return {
            username: this.demoCredentials.username,
            email: this.demoCredentials.email,
            password: this.demoCredentials.password
        };
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    getToken() {
        return localStorage.getItem(this.storageKey);
    }

    isValidToken() {
        const token = this.getToken();
        return token && token.startsWith('demo_token_');
    }
}

export const authService = new AuthService();
