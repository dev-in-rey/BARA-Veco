class Logger {
    constructor() {
        this.levels = {
            ERROR: 0,
            WARN: 1,
            INFO: 2,
            DEBUG: 3
        };
        
        this.currentLevel = this.levels.DEBUG;
        
        this.enableConsole = true;
        
        this.styles = {
            error: 'background: #ff4444; color: white; padding: 2px 5px; border-radius: 3px',
            warn: 'background: #ff9800; color: white; padding: 2px 5px; border-radius: 3px',
            info: 'background: #2196f3; color: white; padding: 2px 5px; border-radius: 3px',
            debug: 'background: #4caf50; color: white; padding: 2px 5px; border-radius: 3px'
        };
    }

    error(message, ...args) {
        if (this.currentLevel >= this.levels.ERROR) {
            this.log('error', message, ...args);
        }
    }

    warn(message, ...args) {
        if (this.currentLevel >= this.levels.WARN) {
            this.log('warn', message, ...args);
        }
    }

    info(message, ...args) {
        if (this.currentLevel >= this.levels.INFO) {
            this.log('info', message, ...args);
        }
    }

    debug(message, ...args) {
        if (this.currentLevel >= this.levels.DEBUG) {
            this.log('debug', message, ...args);
        }
    }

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
            console.log(`[${level.toUpperCase()}] ${formattedMessage}`, ...args);
        }
    }

    setLevel(level) {
        if (typeof level === 'string') {
            this.currentLevel = this.levels[level.toUpperCase()] || this.levels.INFO;
        } else if (typeof level === 'number') {
            this.currentLevel = level;
        }
    }

    setConsoleEnabled(enabled) {
        this.enableConsole = enabled;
    }

    getLevel() {
        return Object.keys(this.levels).find(
            key => this.levels[key] === this.currentLevel
        );
    }

    component(componentName, action, data) {
        this.debug(`Component ${componentName}: ${action}`, data);
    }

    api(method, url, data) {
        this.debug(`API ${method} ${url}`, data);
    }

    user(action, data) {
        this.info(`User action: ${action}`, data);
    }
}

export const logger = new Logger();
