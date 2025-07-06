/**
 * Logger Service
 * Centralized logging with different levels and console styling
 */

class Logger {
    constructor() {
        this.levels = {
            ERROR: 0,
            WARN: 1,
            INFO: 2,
            DEBUG: 3
        };
        
        // Set default log level (can be changed via environment or config)
        this.currentLevel = this.levels.DEBUG;
        
        // Enable/disable console logging
        this.enableConsole = true;
        
        // Styling for different log levels
        this.styles = {
            error: 'background: #ff4444; color: white; padding: 2px 5px; border-radius: 3px',
            warn: 'background: #ff9800; color: white; padding: 2px 5px; border-radius: 3px',
            info: 'background: #2196f3; color: white; padding: 2px 5px; border-radius: 3px',
            debug: 'background: #4caf50; color: white; padding: 2px 5px; border-radius: 3px'
        };
    }

    /**
     * Log error message
     */
    error(message, ...args) {
        if (this.currentLevel >= this.levels.ERROR) {
            this.log('error', message, ...args);
        }
    }

    /**
     * Log warning message
     */
    warn(message, ...args) {
        if (this.currentLevel >= this.levels.WARN) {
            this.log('warn', message, ...args);
        }
    }

    /**
     * Log info message
     */
    info(message, ...args) {
        if (this.currentLevel >= this.levels.INFO) {
            this.log('info', message, ...args);
        }
    }

    /**
     * Log debug message
     */
    debug(message, ...args) {
        if (this.currentLevel >= this.levels.DEBUG) {
            this.log('debug', message, ...args);
        }
    }

    /**
     * Internal log method
     */
    log(level, message, ...args) {
        if (!this.enableConsole) return;

        const timestamp = new Date().toISOString();
        const formattedMessage = `[${timestamp}] ${message}`;

        try {
            switch (level) {
                case 'error':
                    console.error(`%c ERROR `, this.styles.error, formattedMessage, ...args);
                    break;
                case 'warn':
                    console.warn(`%c WARN `, this.styles.warn, formattedMessage, ...args);
                    break;
                case 'info':
                    console.info(`%c INFO `, this.styles.info, formattedMessage, ...args);
                    break;
                case 'debug':
                    console.log(`%c DEBUG `, this.styles.debug, formattedMessage, ...args);
                    break;
                default:
                    console.log(formattedMessage, ...args);
            }
        } catch (error) {
            // Fallback if console styling fails
            console.log(`[${level.toUpperCase()}] ${formattedMessage}`, ...args);
        }
    }

    /**
     * Set log level
     */
    setLevel(level) {
        if (typeof level === 'string') {
            this.currentLevel = this.levels[level.toUpperCase()] || this.levels.INFO;
        } else if (typeof level === 'number') {
            this.currentLevel = level;
        }
    }

    /**
     * Enable/disable console logging
     */
    setConsoleEnabled(enabled) {
        this.enableConsole = enabled;
    }

    /**
     * Get current log level
     */
    getLevel() {
        return Object.keys(this.levels).find(
            key => this.levels[key] === this.currentLevel
        );
    }

    /**
     * Log component lifecycle events
     */
    component(componentName, action, data) {
        this.debug(`Component ${componentName}: ${action}`, data);
    }

    /**
     * Log API calls
     */
    api(method, url, data) {
        this.debug(`API ${method} ${url}`, data);
    }

    /**
     * Log user actions
     */
    user(action, data) {
        this.info(`User action: ${action}`, data);
    }
}

// Create and export singleton instance
export const logger = new Logger();
