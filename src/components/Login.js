import { logger } from '../utils/logger.js';
import { authService } from '../utils/auth.js';

export class Login {
    constructor(selector, onLoginSuccess) {
        this.element = document.querySelector(selector);
        this.onLoginSuccess = onLoginSuccess;
        this.isLoading = false;
        this.showPassword = false;
    }

    async render() {
        try {
            if (!this.element) {
                throw new Error('Login element not found');
            }

            this.element.innerHTML = this.getTemplate();
            this.attachEventListeners();
            this.prefillDemoCredentials();
            
            logger.info('Login component rendered successfully');
        } catch (error) {
            logger.error('Failed to render login component:', error);
        }
    }

    getTemplate() {
        return `
            <div class="login-container">
                <div class="login-card">
                    <div class="login-header">
                        <div class="login-icon">
                            <i class="material-icons">settings</i>
                        </div>
                        <h1 class="login-title">Sign In</h1>
                    </div>

                    <form class="login-form" id="loginForm">
                        <div class="error-message" id="errorMessage" style="display: none;">
                            <span class="error-text"></span>
                        </div>

                        <div class="form-group">
                            <label for="email" class="form-label">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email"
                                class="form-input" 
                                value="adminreact@gmail.com"
                                required
                            >
                        </div>

                        <div class="form-group">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <label for="password" class="form-label">Password</label>
                                <a href="#" class="forgot-password">Forget password ?</a>
                            </div>
                            <div class="password-field">
                                <input 
                                    type="password" 
                                    id="password" 
                                    name="password"
                                    class="form-input" 
                                    value="password123"
                                    required
                                >
                                <button type="button" class="password-toggle" id="passwordToggle">
                                    <i class="material-icons">visibility_off</i>
                                </button>
                            </div>
                        </div>

                        <div class="form-options">
                            <label class="remember-me">
                                <input type="checkbox" id="remember" name="remember">
                                <span>Remember password ?</span>
                            </label>
                        </div>

                        <button type="submit" class="btn btn-primary" id="loginBtn">
                            <i class="material-icons">login</i>
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        const form = this.element.querySelector('#loginForm');
        const passwordToggle = this.element.querySelector('#passwordToggle');
        const emailInput = this.element.querySelector('#email');
        const passwordInput = this.element.querySelector('#password');

        if (form) {
            form.addEventListener('submit', this.handleLogin.bind(this));
        }

        if (passwordToggle) {
            passwordToggle.addEventListener('click', this.togglePassword.bind(this));
        }

        [emailInput, passwordInput].forEach(input => {
            if (input) {
                input.addEventListener('focus', this.handleInputFocus.bind(this));
                input.addEventListener('blur', this.handleInputBlur.bind(this));
                input.addEventListener('input', this.handleInputChange.bind(this));
            }
        });

        const forgotLink = this.element.querySelector('.forgot-password');
        if (forgotLink) {
            forgotLink.addEventListener('click', this.handleForgotPassword.bind(this));
        }
    }

    handleInputFocus(event) {
        const input = event.target;
        input.parentElement.classList.add('focused');
    }

    handleInputBlur(event) {
        const input = event.target;
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    }

    handleInputChange(event) {
        const input = event.target;
        if (input.value) {
            input.parentElement.classList.add('has-value');
        } else {
            input.parentElement.classList.remove('has-value');
        }
    }

    togglePassword() {
        const passwordInput = this.element.querySelector('#password');
        const toggleIcon = this.element.querySelector('#passwordToggle i');
        
        this.showPassword = !this.showPassword;
        
        if (this.showPassword) {
            passwordInput.type = 'text';
            toggleIcon.textContent = 'visibility';
        } else {
            passwordInput.type = 'password';
            toggleIcon.textContent = 'visibility_off';
        }
    }

    handleForgotPassword(event) {
        event.preventDefault();
        alert('Forgot password functionality would be implemented here.');
    }

    prefillDemoCredentials() {
        const credentials = authService.getDemoCredentials();
        const emailInput = this.element.querySelector('#email');
        const passwordInput = this.element.querySelector('#password');
        
        if (emailInput && emailInput.value) {
            emailInput.parentElement?.classList.add('has-value');
        }
        if (passwordInput && passwordInput.value) {
            passwordInput.parentElement?.classList.add('has-value');
        }
    }

    async handleLogin(event) {
        event.preventDefault();
        
        if (this.isLoading) return;
        
        const formData = new FormData(event.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const remember = formData.get('remember');
        
        this.hideError();
        
        if (!email || !password) {
            this.showError('Please fill in all fields.');
            return;
        }
        
        this.setLoading(true);
        
        try {
            const result = await authService.login(email, password);
            
            if (result.success) {
                logger.info('Login successful');
                
                if (remember) {
                    localStorage.setItem('remember_login', 'true');
                }
                
                if (this.onLoginSuccess) {
                    this.onLoginSuccess(result.user);
                }
            } else {
                this.showError(result.error || 'Login failed. Please try again.');
                logger.warn('Login failed:', result.error);
            }
        } catch (error) {
            logger.error('Login error:', error);
            this.showError('An unexpected error occurred. Please try again.');
        } finally {
            this.setLoading(false);
        }
    }

    setLoading(loading) {
        this.isLoading = loading;
        
        const loginBtn = this.element.querySelector('#loginBtn');
        const btnText = loginBtn?.querySelector('.btn-text');
        
        if (loading) {
            loginBtn?.setAttribute('disabled', 'true');
            if (btnText) btnText.textContent = 'Signing In...';
        } else {
            loginBtn?.removeAttribute('disabled');
            if (btnText) btnText.textContent = 'Sign In';
        }
    }

    showError(message) {
        const errorDiv = this.element.querySelector('#errorMessage');
        const errorText = this.element.querySelector('.error-text');
        
        if (errorDiv && errorText) {
            errorText.textContent = message;
            errorDiv.style.display = 'block';
        }
    }

    hideError() {
        const errorDiv = this.element.querySelector('#errorMessage');
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
    }
}
