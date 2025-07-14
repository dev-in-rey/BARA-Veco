import { Dashboard } from './components/Dashboard.js';

class App {
    constructor() {
        this.currentView = null;
        this.dashboardContainer = document.getElementById('dashboard-container');
        
        this.init();
    }

    async init() {
        this.showDashboard();
    }

    showDashboard() {
        console.log('Showing dashboard view');

        if (this.dashboardContainer) {
            this.dashboardContainer.style.display = 'block';

            this.currentView = new Dashboard('#dashboard-container');
            this.currentView.render();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});

export { App };
