import { logger } from '../utils/logger.js';

export class Home {
    constructor(user) {
        this.user = user;
    }

    render() {
        return `
            <div class="page-header">
                <h1 class="config-header">
                    <img src="https://i.imgur.com/M2H4cB8.png" 
                         alt="BARA Logo" 
                         class="bara-logo" />
                    B.A.R.A.
                </h1>
                <p>Barangay AI Response Assistant</p>
            </div>
            <div class="content-area">
                <div class="card home-location-card">
                    <h2 class="card-title" style="margin-bottom:1rem;">Barangay Dashboard</h2>
                    <div class="location-form-group">
                        <input id="locationName" class="location-input" type="text" placeholder="Enter location name" autocomplete="off" style="max-width:320px;" />
                        <input id="municipality" class="location-input" type="text" placeholder="Municipality" autocomplete="off" style="max-width:220px;" />
                        <button id="saveLocationBtn" class="btn btn-primary" style="min-width:120px;">
                    <i class="material-icons">save</i>
                    Save
                </button>
                    </div>
                    <div class="map-container">
                        <div id="map"></div>
                    </div>
                    <div class="latlng-row">
                        <span>Latitude: <span id="latValue">-</span></span>
                        <span>Longitude: <span id="lngValue">-</span></span>
                    </div>
                </div>
                <div class="card location-table-card">
                    <h3 class="card-title" style="margin-bottom:0.5rem;">Location</h3>
                    <div class="table-responsive">
                        <table class="location-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Location Name</th>
                                    <th>Latitude</th>
                                    <th>Longitude</th>
                                    <th>Municipality</th>
                                    <th>Users</th>
                                </tr>
                            </thead>
                            <tbody id="locationTableBody">
                                <tr><td colspan="6" style="text-align:center;color:var(--text-muted);">Please enter a barangay.</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners(showNotification, loadPageContent) {
        setTimeout(() => {
            if (window.L && window.L.Control && window.L.Control.Geocoder && document.getElementById('map')) {
                const map = L.map('map').setView([10.3157, 123.8854], 13);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors'
                }).addTo(map);
                L.Control.geocoder({ defaultMarkGeocode: true }).addTo(map);
            }
        }, 0);
    }
}
