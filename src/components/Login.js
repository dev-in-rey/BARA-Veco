/**
 * Login Component - BARA (Barangay AI Response Assistant) Style
 * Clean, modern login form matching the provided design
 */

import { logger } from '../utils/logger.js';
import { authService } from '../utils/auth.js';

export class Login {
    constructor(selector, onLoginSuccess) {
        this.element = document.querySelector(selector);
        this.onLoginSuccess = onLoginSuccess;
        this.isLoading = false;
        this.showPassword = false;
    }

    /**
     * Render the login component
     */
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

    /**
     * Get the HTML template for the login form
     */
    getTemplate() {
        return `
            <div class="login-container">
                <!-- Login Card -->
                <div class="login-card">
                    <div class="login-header">
                        <div class="login-icon">
                            <i class="material-icons">settings</i>
                        </div>
                        <h1 class="login-title">Sign In</h1>
                    </div>

                    <form class="login-form" id="loginForm">
                        <!-- Error Message -->
                        <div class="error-message" id="errorMessage" style="display: none;">
                            <span class="error-text"></span>
                        </div>

                        <!-- Email Field -->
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

                        <!-- Password Field -->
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

                        <!-- Remember Me -->
                        <div class="form-options">
                            <label class="remember-me">
                                <input type="checkbox" id="remember" name="remember">
                                <span>Remember password ?</span>
                            </label>
                        </div>

                        <!-- Sign In Button -->
                        <button type="submit" class="btn-primary" id="loginBtn">
                            <span class="btn-text">Sign In</span>
                        </button>
                    </form>
                </div>
            </div>
        `;
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        const form = this.element.querySelector('#loginForm');
        const passwordToggle = this.element.querySelector('#passwordToggle');
        const emailInput = this.element.querySelector('#email');
        const passwordInput = this.element.querySelector('#password');

        // Form submission
        if (form) {
            form.addEventListener('submit', this.handleLogin.bind(this));
        }

        // Password toggle
        if (passwordToggle) {
            passwordToggle.addEventListener('click', this.togglePassword.bind(this));
        }

        // Input field focus/blur events for better UX
        [emailInput, passwordInput].forEach(input => {
            if (input) {
                input.addEventListener('focus', this.handleInputFocus.bind(this));
                input.addEventListener('blur', this.handleInputBlur.bind(this));
                input.addEventListener('input', this.handleInputChange.bind(this));
            }
        });

        // Forgot password link
        const forgotLink = this.element.querySelector('.forgot-password');
        if (forgotLink) {
            forgotLink.addEventListener('click', this.handleForgotPassword.bind(this));
        }
    }

    /**
     * Handle input focus
     */
    handleInputFocus(event) {
        const input = event.target;
        input.parentElement.classList.add('focused');
    }

    /**
     * Handle input blur
     */
    handleInputBlur(event) {
        const input = event.target;
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    }

    /**
     * Handle input changes
     */
    handleInputChange(event) {
        const input = event.target;
        if (input.value) {
            input.parentElement.classList.add('has-value');
        } else {
            input.parentElement.classList.remove('has-value');
        }
    }

    /**
     * Toggle password visibility
     */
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

    /**
     * Handle forgot password
     */
    handleForgotPassword(event) {
        event.preventDefault();
        alert('Forgot password functionality would be implemented here.');
    }

    /**
     * Prefill demo credentials
     */
    prefillDemoCredentials() {
        // The template already has the values prefilled
        // But we can also get them from the auth service if needed
        const credentials = authService.getDemoCredentials();
        const emailInput = this.element.querySelector('#email');
        const passwordInput = this.element.querySelector('#password');
        
        // Add has-value class since they're prefilled
        if (emailInput && emailInput.value) {
            emailInput.parentElement?.classList.add('has-value');
        }
        if (passwordInput && passwordInput.value) {
            passwordInput.parentElement?.classList.add('has-value');
        }
    }

    /**
     * Handle login form submission
     */
    async handleLogin(event) {
        event.preventDefault();
        
        if (this.isLoading) return;
        
        const formData = new FormData(event.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const remember = formData.get('remember');
        
        // Clear any previous errors
        this.hideError();
        
        // Validate inputs
        if (!email || !password) {
            this.showError('Please fill in all fields.');
            return;
        }
        
        // Show loading state
        this.setLoading(true);
        
        try {
            // Use email directly for the auth service (it accepts both email and username)
            const result = await authService.login(email, password);
            
            if (result.success) {
                logger.info('Login successful');
                
                // Store remember preference
                if (remember) {
                    localStorage.setItem('remember_login', 'true');
                }
                
                // Call success callback
                if (this.onLoginSuccess) {
                    this.onLoginSuccess(result.user);
                }
            } else {
                this.showError(result.error || 'Login failed. Please try again.');
            }
        } catch (error) {
            logger.error('Login error:', error);
            this.showError('An unexpected error occurred. Please try again.');
        } finally {
            this.setLoading(false);
        }
    }

    /**
     * Set loading state
     */
    setLoading(loading) {
        this.isLoading = loading;
        const button = this.element.querySelector('#loginBtn');
        const buttonText = this.element.querySelector('.btn-text');
        
        if (loading) {
            button.disabled = true;
            button.classList.add('btn-loading');
            buttonText.textContent = 'Signing In...';
        } else {
            button.disabled = false;
            button.classList.remove('btn-loading');
            buttonText.textContent = 'Sign In';
        }
    }

    /**
     * Show error message
     */
    showError(message) {
        const errorElement = this.element.querySelector('#errorMessage');
        const errorText = this.element.querySelector('.error-text');
        
        if (errorElement && errorText) {
            errorText.textContent = message;
            errorElement.style.display = 'block';
        }
    }

    /**
     * Hide error message
     */
    hideError() {
        const errorElement = this.element.querySelector('#errorMessage');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
}
