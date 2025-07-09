/**
 * Home Component - BARA Dashboard Home Page
 * Main landing page after login with overview and quick actions
 */

import { logger } from '../utils/logger.js';

export class Home {
    constructor(user) {
        this.user = user;
    }

    /**
     * Render the home page content
     */
    render() {
        return `
            <div class="page-header">
                <h1>Home</h1>
            </div>
            <div class="content-area">
                <div class="card home-location-card">
                    <h2 class="card-title" style="margin-bottom:1rem;">Barangay Dashboard</h2>
                    <div class="location-form-group">
                        <input id="locationName" class="location-input" type="text" placeholder="Enter location name" autocomplete="off" style="max-width:320px;" />
                        <input id="municipality" class="location-input" type="text" placeholder="Municipality" autocomplete="off" style="max-width:220px;" />
                        <button id="saveLocationBtn" class="btn-primary" style="min-width:120px;">Save</button>
                    </div>
                    <div class="map-container">
                        <div id="map" style="height:500px;width:100%;border-radius:12px;"></div>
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
            <script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&callback=initMap"></script>
        `;
    }

    /**
     * Attach event listeners specific to home page
     */
    attachEventListeners(showNotification, loadPageContent) {
        // Google Maps logic (save and show latest only)
        const BARANGAY_COORDS = {
            'mabolo': { lat: 10.3173, lng: 123.9058 },
            'lahug': { lat: 10.3331, lng: 123.8967 },
            'banilad': { lat: 10.3442, lng: 123.9104 },
            // Add more as needed
        };
        let map, marker;
        let savedLocation = null;
        window.initMap = () => {
            const mapDiv = document.getElementById('map');
            if (!mapDiv) return;
            const defaultLatLng = { lat: 10.3157, lng: 123.8854 }; // Cebu City default
            map = new window.google.maps.Map(mapDiv, {
                center: defaultLatLng,
                zoom: 13,
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false
            });
            marker = new window.google.maps.Marker({
                position: defaultLatLng,
                map: map,
                draggable: true
            });
            marker.addListener('dragend', (e) => {
                updateLatLng(e.latLng.lat(), e.latLng.lng());
            });
            updateLatLng(defaultLatLng.lat, defaultLatLng.lng);
            renderTable();
        };

        function updateLatLng(lat, lng) {
            document.getElementById('latValue').textContent = lat.toFixed(6);
            document.getElementById('lngValue').textContent = lng.toFixed(6);
        }

        function renderTable() {
            const tbody = document.getElementById('locationTableBody');
            if (!savedLocation) {
                tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);">Please enter a barangay.</td></tr>`;
                return;
            }
            tbody.innerHTML = `
                <tr>
                    <td>${savedLocation.uniqueIdentifier || '-'}</td>
                    <td>${savedLocation.locationName || '-'}</td>
                    <td>${savedLocation.latitude != null ? Number(savedLocation.latitude).toFixed(6) : '-'}</td>
                    <td>${savedLocation.longitude != null ? Number(savedLocation.longitude).toFixed(6) : '-'}</td>
                    <td>${savedLocation.municipality || '-'}</td>
                    <td>${Array.isArray(savedLocation.userName) ? savedLocation.userName.join(', ') : '-'}</td>
                </tr>
            `;
        }

        document.getElementById('saveLocationBtn').addEventListener('click', (e) => {
            e.preventDefault();
            const locationName = document.getElementById('locationName').value.trim();
            const municipality = document.getElementById('municipality').value.trim();
            if (!locationName || !municipality) {
                alert('Please enter both location name and municipality.');
                return;
            }
            // Simulate barangay lookup for coordinates
            const coords = BARANGAY_COORDS[municipality.toLowerCase()];
            if (coords) {
                map.setCenter(coords);
                map.setZoom(15);
                marker.setPosition(coords);
                updateLatLng(coords.lat, coords.lng);
                savedLocation = {
                    uniqueIdentifier: Date.now().toString(),
                    locationName,
                    latitude: coords.lat,
                    longitude: coords.lng,
                    municipality,
                    userName: [window.app?.currentUser?.username || 'demo']
                };
                renderTable();
            } else {
                alert('Coordinates not available.');
            }
        });

        // If Google Maps already loaded (hot reload), call init
        if (window.google && window.google.maps && document.getElementById('map')) {
            window.initMap();
        }
    }
}
