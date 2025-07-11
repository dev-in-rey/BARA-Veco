import { logger } from '../utils/logger.js';

export class MainContent {
    constructor(selector) {
        this.element = document.querySelector(selector);
        this.isRendered = false;
    }

    async render() {
        try {
            if (!this.element) {
                logger.warn('MainContent element not found - this is expected in the new auth flow');
                return;
            }

            this.element.innerHTML = this.getTemplate();
            this.isRendered = true;
            
            logger.info('MainContent component rendered (legacy mode)');
        } catch (error) {
            logger.error('Failed to render MainContent component:', error);
        }
    }

    getTemplate() {
        return `
            <div class="legacy-content">
                <div class="legacy-message mdc-card mdc-card--outlined">
                    <h3>Legacy Component Active</h3>
                    <p>This component is running in legacy mode. The new authentication flow uses the Dashboard component instead.</p>
                    <button class="mdc-button mdc-button--raised" onclick="window.location.reload()">
                        <span class="mdc-button__ripple"></span>
                        <span class="mdc-button__label">Reload to use new UI</span>
                    </button>
                </div>
            </div>
        `;
    }

    getStatus() {
        return {
            rendered: this.isRendered,
            mode: 'legacy'
        };
    }
}
