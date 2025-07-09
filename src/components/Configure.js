/**
 * Configure Component - BARA Dashboard Configuration Page
 * Handles system settings, user preferences, and configuration management
 */

import { logger } from '../utils/logger.js';

export class Configure {
    constructor(user) {
        this.user = user;
        this.storageKey = 'abda_configurationTable';
        this.defaultConfig = {
            baranggayId: '',
            population: '',
            elevationType: '',
            elevationOther: '',
            floodRisk: '',
            floodRiskSource: 'self',
            evacuationCenters: '',
            preferredContact: '',
            resourcesAvailable: [],
            resourcesOther: '',
            languagePreference: '',
        };
        this.elevationTypes = [
            { value: 'Coastal', desc: 'Near the sea, prone to storm surges.' },
            { value: 'Lowland', desc: 'Flat, low-lying area, may flood easily.' },
            { value: 'Highland', desc: 'Elevated, less prone to flooding.' },
            { value: 'Upland', desc: 'Hilly or mountainous.' },
            { value: 'Urban Basin', desc: 'Urban area in a basin, may trap water.' },
            { value: 'Other', desc: 'Specify if not listed.' }
        ];
        this.floodRiskLevels = ['Low', 'Moderate', 'High'];
        this.preferredContacts = ['SMS', 'Email', 'Both'];
        this.resourceOptions = [
            'First Aid Kits', 'Generator', 'Emergency Food Supply', 'Rescue Equipment', 'Water Filtration', 'Satellite Phone', 'Other'
        ];
        this.languageOptions = ['English', 'Tagalog', 'Bisaya'];
    }

    /**
     * Render the configure page content
     */
    render() {
        const config = this.getConfig();
        return `
            <div class="page-header" style="display: flex; justify-content: center; width: 100%;">
                <h1 class="config-header"><i class="material-icons">medical_services</i> Emergency Configuration</h1>
            </div>
            <form id="configForm" autocomplete="off" class="config-sections" style="max-width: 900px; margin:auto;">
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:#800000;">Barangay Details</h3>
                    <div class="config-item">
                        <label for="baranggayId">Barangay ID</label>
                        <input type="text" id="baranggayId" name="baranggayId" class="config-select" value="${config.baranggayId || ''}" readonly placeholder="Auto-filled by backend" />
                    </div>
                    <div class="config-item">
                        <label for="population">Population</label>
                        <input type="number" id="population" name="population" class="config-select" min="1" value="${config.population || ''}" required />
                        <span class="helper-text">Total population of the barangay</span>
                    </div>
                    <div class="config-item">
                        <label for="elevationType">Elevation Type</label>
                        <select id="elevationType" name="elevationType" class="config-select" required>
                            <option value="" disabled ${!config.elevationType ? 'selected' : ''}>Select</option>
                            ${this.elevationTypes.map(e => `<option value="${e.value}" ${config.elevationType === e.value ? 'selected' : ''}>${e.value}</option>`).join('')}
                        </select>
                        <span class="helper-text" id="elevationDesc">${this.getElevationDesc(config.elevationType)}</span>
                        ${config.elevationType === 'Other' ? `<input type="text" id="elevationOther" name="elevationOther" class="config-select" placeholder="Specify elevation type" value="${config.elevationOther || ''}" />` : ''}
                    </div>
                    <div class="config-item">
                        <label>Flood Risk</label>
                        <div style="display:flex;flex-direction:column;gap:0.5rem;">
                            <div style="display:flex;align-items:center;gap:1rem;">
                                <input type="radio" id="floodSelf" name="floodRiskSource" value="self" ${config.floodRiskSource === 'self' ? 'checked' : ''} />
                                <label for="floodSelf" style="margin:0;">Self-assessed</label>
                                <input type="radio" id="floodGeo" name="floodRiskSource" value="georisk" ${config.floodRiskSource === 'georisk' ? 'checked' : ''} />
                                <label for="floodGeo" style="margin:0;">GeoRiskPH</label>
                            </div>
                            <select id="floodRisk" name="floodRisk" class="config-select" required>
                                <option value="" disabled ${!config.floodRisk ? 'selected' : ''}>Select risk level</option>
                                ${this.floodRiskLevels.map(l => `<option value="${l}" ${config.floodRisk === l ? 'selected' : ''}>${l}</option>`).join('')}
                            </select>
                            <span class="helper-text">Choose risk level (from self or GeoRiskPH data)</span>
                        </div>
                    </div>
                    <div class="config-item">
                        <label for="evacuationCenters">Evacuation Centers</label>
                        <input type="number" id="evacuationCenters" name="evacuationCenters" class="config-select" min="0" value="${config.evacuationCenters || ''}" required />
                        <span class="helper-text">Number of official evacuation centers</span>
                    </div>
                </section>
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:#800000;">Preferences</h3>
                    <div class="config-item">
                        <label>Preferred Contact</label>
                        <div style="display:flex;gap:1.2rem;">
                            ${this.preferredContacts.map(opt => `
                                <label style="display:flex;align-items:center;gap:0.3rem;font-weight:500;">
                                    <input type="radio" name="preferredContact" value="${opt}" ${config.preferredContact === opt ? 'checked' : ''} /> ${opt}
                                </label>
                            `).join('')}
                        </div>
                        <span class="helper-text">How should alerts be sent?</span>
                    </div>
                    <div class="config-item">
                        <label>Resources Available</label>
                        <span class="helper-text">Check all that apply</span>
                        <div class="config-resource-grid" style="width:100%;margin-top:0.2rem;">
                            ${this.resourceOptions.filter(res => res !== 'Other').map(res => `
                                <label class="config-resource-pill">
                                    <input type="checkbox" name="resourcesAvailable" value="${res}" ${config.resourcesAvailable.includes(res) ? 'checked' : ''} />
                                    <span class="pill-check"></span>
                                    <span>${res}</span>
                                </label>
                            `).join('')}
                            <label class="config-resource-pill">
                                <input type="checkbox" name="resourcesAvailable" value="Other" ${config.resourcesAvailable.includes('Other') ? 'checked' : ''} />
                                <span class="pill-check"></span>
                                <span>Other</span>
                            </label>
                        </div>
                        ${config.resourcesAvailable.includes('Other') ? `<div style="width:100%;margin-top:0.5rem;"><input type="text" id="resourcesOther" name="resourcesOther" class="config-select" placeholder="Specify other resource" value="${config.resourcesOther || ''}" style="width:100%;" /></div>` : ''}
                        
                    </div>
                    <div class="config-item">
                        <label for="languagePreference">Language</label>
                        <select id="languagePreference" name="languagePreference" class="config-select" required>
                            <option value="" disabled ${!config.languagePreference ? 'selected' : ''}>Select</option>
                            ${this.languageOptions.map(l => `<option value="${l}" ${config.languagePreference === l ? 'selected' : ''}>${l}</option>`).join('')}
                        </select>
                        <span class="helper-text">Used for system alerts/messages</span>
                    </div>
                </section>
                <div class="action-buttons" style="display:flex;gap:1rem;margin-bottom:1.5rem;">
                    <button type="submit" class="btn-primary">Save Configuration</button>
                    <button type="button" id="clearConfigBtn" class="btn-outline">Clear Configuration</button>
                </div>
            </form>
            <div class="config-section" style="max-width:400px;margin:auto;margin-bottom:2rem;">
                <h3 style="color:#800000;">Summary Preview</h3>
                <div id="configPreview" style="font-size:1.05em;color:var(--text-secondary);"></div>
            </div>
        `;
    }

    /**
     * Attach event listeners specific to configure page
     */
    attachEventListeners(showNotification, loadPageContent) {
        const form = document.getElementById('configForm');
        const clearBtn = document.getElementById('clearConfigBtn');
        const previewBox = document.getElementById('configPreview');

        // Elevation type tooltip
        const elevationType = document.getElementById('elevationType');
        const elevationDesc = document.getElementById('elevationDesc');
        if (elevationType && elevationDesc) {
            elevationType.addEventListener('change', (e) => {
                elevationDesc.textContent = this.getElevationDesc(e.target.value);
                if (e.target.value === 'Other') {
                    if (!document.getElementById('elevationOther')) {
                        const otherInput = document.createElement('input');
                        otherInput.type = 'text';
                        otherInput.id = 'elevationOther';
                        otherInput.name = 'elevationOther';
                        otherInput.className = 'config-select';
                        otherInput.placeholder = 'Specify elevation type';
                        elevationType.parentNode.appendChild(otherInput);
                    }
                } else {
                    const otherInput = document.getElementById('elevationOther');
                    if (otherInput) otherInput.remove();
                }
            });
        }

        // Resources 'Other' input toggle
        form.addEventListener('change', (e) => {
            if (e.target.name === 'resourcesAvailable') {
                const otherInput = document.getElementById('resourcesOther');
                if (e.target.value === 'Other' && e.target.checked) {
                    if (!otherInput) {
                        const input = document.createElement('input');
                        input.type = 'text';
                        input.id = 'resourcesOther';
                        input.name = 'resourcesOther';
                        input.className = 'config-select';
                        input.placeholder = 'Specify other resource';
                        e.target.closest('.config-resource-grid').appendChild(input);
                    }
                } else if (e.target.value === 'Other' && !e.target.checked) {
                    if (otherInput) otherInput.remove();
                }
            }
        });

        // Real-time preview
        const updatePreview = () => {
            const config = this.getFormData();
            previewBox.innerHTML = this.getPreviewHTML(config);
        };
        form.addEventListener('input', updatePreview);
        form.addEventListener('change', updatePreview);
        updatePreview();

        // Form submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const config = this.getFormData();
            if (!this.validateConfig(config, showNotification)) return;
            this.saveConfig(config);
            showNotification('Configuration saved!', 'success');
            logger.info('Configuration saved', config);
        });

        // Clear config
        clearBtn.addEventListener('click', () => {
            if (confirm('Clear all configuration data?')) {
                localStorage.removeItem(this.storageKey);
                form.reset();
                updatePreview();
                showNotification('Configuration cleared.', 'info');
                logger.info('Configuration cleared');
            }
        });
    }

    /**
     * Get config from localStorage or default
     */
    getConfig() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const parsed = JSON.parse(stored);
                return { ...this.defaultConfig, ...parsed };
            }
        } catch (e) {
            logger.error('Failed to parse config from localStorage', e);
        }
        return { ...this.defaultConfig };
    }

    /**
     * Save config to localStorage
     */
    saveConfig(config) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(config));
        } catch (e) {
            logger.error('Failed to save config to localStorage', e);
        }
    }

    /**
     * Get form data as config object
     */
    getFormData() {
        const form = document.getElementById('configForm');
        const data = new FormData(form);
        const config = { ...this.defaultConfig };
        config.baranggayId = data.get('baranggayId') || '';
        config.population = data.get('population') || '';
        config.elevationType = data.get('elevationType') || '';
        config.elevationOther = data.get('elevationOther') || '';
        config.floodRisk = data.get('floodRisk') || '';
        config.floodRiskSource = data.get('floodRiskSource') || 'self';
        config.evacuationCenters = data.get('evacuationCenters') || '';
        config.preferredContact = data.get('preferredContact') || '';
        config.resourcesAvailable = [];
        document.querySelectorAll('input[name="resourcesAvailable"]:checked').forEach(cb => config.resourcesAvailable.push(cb.value));
        config.resourcesOther = data.get('resourcesOther') || '';
        config.languagePreference = data.get('languagePreference') || '';
        return config;
    }

    /**
     * Validate config fields
     */
    validateConfig(config, showNotification) {
        if (!config.population || isNaN(config.population) || Number(config.population) < 1) {
            showNotification('Please enter a valid population number.', 'error');
            return false;
        }
        if (!config.elevationType) {
            showNotification('Please select an elevation type.', 'error');
            return false;
        }
        if (config.elevationType === 'Other' && !config.elevationOther) {
            showNotification('Please specify the elevation type.', 'error');
            return false;
        }
        if (!config.floodRisk) {
            showNotification('Please select a flood risk level.', 'error');
            return false;
        }
        if (!config.evacuationCenters || isNaN(config.evacuationCenters) || Number(config.evacuationCenters) < 0) {
            showNotification('Please enter a valid number of evacuation centers.', 'error');
            return false;
        }
        if (!config.preferredContact) {
            showNotification('Please select a preferred contact method.', 'error');
            return false;
        }
        if (config.resourcesAvailable.includes('Other') && !config.resourcesOther) {
            showNotification('Please specify the other resource.', 'error');
            return false;
        }
        if (!config.languagePreference) {
            showNotification('Please select a language preference.', 'error');
            return false;
        }
        return true;
    }

    /**
     * Generate preview HTML
     */
    getPreviewHTML(config) {
        return `
            <ul style="list-style:none;padding:0;">
                <li><b>Barangay ID:</b> ${config.baranggayId || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Population:</b> ${config.population || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Elevation Type:</b> ${config.elevationType === 'Other' ? config.elevationOther : config.elevationType || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Flood Risk:</b> ${config.floodRisk || '<span style="color:var(--text-muted)">N/A</span>'} (${config.floodRiskSource === 'georisk' ? 'GeoRiskPH' : 'Self-assessed'})</li>
                <li><b>Evacuation Centers:</b> ${config.evacuationCenters || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Preferred Contact:</b> ${config.preferredContact || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Resources:</b> ${config.resourcesAvailable.length ? config.resourcesAvailable.join(', ') : '<span style="color:var(--text-muted)">None</span>'}${config.resourcesAvailable.includes('Other') && config.resourcesOther ? ' (' + config.resourcesOther + ')' : ''}</li>
                <li><b>Language:</b> ${config.languagePreference || '<span style="color:var(--text-muted)">N/A</span>'}</li>
            </ul>
        `;
    }

    getElevationDesc(type) {
        const found = this.elevationTypes.find(e => e.value === type);
        return found ? found.desc : '';
    }
}
