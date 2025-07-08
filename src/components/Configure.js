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
            children: '',
            seniorCitizen: '',
            pregnant: '',
            pwd: '',
            elevationType: '',
            elevationOther: '',
            floodRisk: '',
            floodRiskSource: 'self',
            evacuationCenters: [],
            preferredContact: '',
            resourcesAvailable: [],
            resourcesOther: '',
            languagePreference: '',
            lastUpdated: ''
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
                <h1 class="config-header"><i class="material-icons">tune</i> Barangay Configuration</h1>
            </div>
            <div id="lastUpdatedDisplay" class="last-updated-display" style="display: ${config.lastUpdated ? 'block' : 'none'};">
                Last updated: ${config.lastUpdated}
            </div>
            <form id="configForm" autocomplete="off" class="config-sections" style="max-width: 900px; margin:auto;">
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:#6A0DAD;">Barangay Details</h3>
                    <div class="config-item">
                        <label for="baranggayId">Barangay ID</label>
                        <input type="text" id="baranggayId" name="baranggayId" class="config-select" value="${config.baranggayId || ''}" readonly placeholder="Auto-filled by backend" style="width: 90%; max-width: 210px;" />
                    </div>
                    <div class="config-item">
                        <label for="population">Total Population *</label>
                        <input type="number" id="population" name="population" class="config-select" min="1" value="${config.population || ''}" required placeholder="Total population of the barangay" />
                        <div class="error-message" id="populationError"></div>
                    </div>
                </section>
                
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:#6A0DAD;">Population Breakdown of the Barangay</h3>
                    <div class="config-item">
                        <label for="children">Children (0-17 years) *</label>
                        <input type="number" id="children" name="children" class="config-select" min="0" value="${config.children || ''}" required placeholder="Number of children" />
                        <div class="error-message" id="childrenError"></div>
                    </div>
                    <div class="config-item">
                        <label for="seniorCitizen">Senior Citizens (60+ years) *</label>
                        <input type="number" id="seniorCitizen" name="seniorCitizen" class="config-select" min="0" value="${config.seniorCitizen || ''}" required placeholder="Number of senior citizens" />
                        <div class="error-message" id="seniorCitizenError"></div>
                    </div>
                    <div class="config-item">
                        <label for="pregnant">Pregnant Women *</label>
                        <input type="number" id="pregnant" name="pregnant" class="config-select" min="0" value="${config.pregnant || ''}" required placeholder="Number of pregnant women" />
                        <div class="error-message" id="pregnantError"></div>
                    </div>
                    <div class="config-item">
                        <label for="pwd">Persons with Disabilities (PWD) *</label>
                        <input type="number" id="pwd" name="pwd" class="config-select" min="0" value="${config.pwd || ''}" required placeholder="Number of PWDs" />
                        <div class="error-message" id="pwdError"></div>
                    </div>
                </section>

                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:#6A0DAD;">Environmental Information</h3>
                    <div class="config-item">
                        <label for="elevationType">Elevation Type *</label>
                        
                        <select id="elevationType" name="elevationType" class="config-select" required>
                            <option value="" disabled ${!config.elevationType ? 'selected' : ''}>Select</option>
                            ${this.elevationTypes.map(e => `<option value="${e.value}" ${config.elevationType === e.value ? 'selected' : ''}>${e.value}</option>`).join('')}
                        </select>
                        
                        <span class="helper-text" id="elevationDesc">${this.getElevationDesc(config.elevationType)}</span>
                        <div class="error-message" id="elevationTypeError"></div>
                        ${config.elevationType === 'Other' ? `<input type="text" id="elevationOther" name="elevationOther" class="config-select" placeholder="Specify elevation type" value="${config.elevationOther || ''}" />` : ''}
                    </div>
                    
                    <div class="config-item">
                        <label>Flood Risk *</label>
                        <select id="floodRisk" name="floodRisk" class="config-select" required>
                            <option value="" disabled ${!config.floodRisk ? 'selected' : ''}>Choose risk level (from self or GeoRiskPH data)</option>
                            ${this.floodRiskLevels.map(l => `<option value="${l}" ${config.floodRisk === l ? 'selected' : ''}>${l}</option>`).join('')}
                        </select>
                        <div style="display:inline-flex;align-items:center;gap:0.5rem;margin-left:0.5rem;margin-top:0.5rem;">
                            <input type="radio" id="floodSelf" name="floodRiskSource" value="self" ${config.floodRiskSource === 'self' ? 'checked' : ''} />
                            <label for="floodSelf" style="margin:0;font-weight:500;">Self-assessed</label>
                            <input type="radio" id="floodGeo" name="floodRiskSource" value="georisk" ${config.floodRiskSource === 'georisk' ? 'checked' : ''} />
                            <label for="floodGeo" style="margin:0;font-weight:500;">GeoRiskPH</label>
                        </div>
                        <div class="error-message" id="floodRiskError"></div>
                    </div>
                    <div class="config-item">
                        <label for="evacuationCentersInput">Evacuation Centers *</label>
                        <div class="evacuation-centers-container">
                            <input type="text" id="evacuationCentersInput" class="config-select evacuation-centers-input" 
                                   placeholder="Add evacuation centers by typing and pressing enter" 
                                   onkeydown="configureComponent.handleEvacuationCenterInput(event)" />
                        </div>
                        <div class="error-message" id="evacuationCentersError"></div>
                        <div class="evacuation-centers-tags" id="evacuationCentersTags">
                            ${config.evacuationCenters.map(center => `
                                <span class="evacuation-center-tag">
                                    ${center}
                                    <button type="button" class="remove-tag" onclick="configureComponent.removeEvacuationCenter('${center.replace(/'/g, "\\'")}')">×</button>
                                </span>
                            `).join('')}
                        </div>
                    </div>
                </section>
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:#6A0DAD;">Preferences</h3>
                    <div class="config-item">
                        <label>Preferred Contact *</label>
                        <span class="helper-text">How should alerts be sent?</span>
                        <div class="config-resource-grid" style="width:100%;margin-top:0.2rem;">
                            ${this.preferredContacts.map(opt => `
                                <label class="config-resource-pill">
                                    <input type="radio" name="preferredContact" value="${opt}" ${config.preferredContact === opt ? 'checked' : ''} />
                                    <span class="pill-check"></span>
                                    <span>${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                        <div class="error-message" id="preferredContactError"></div>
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
                        <div style="display: flex; align-items: center; gap: 0rem; margin-right: 0rem;">
                            <label for="languagePreference">Language *</label>
                            <select id="languagePreference" name="languagePreference" class="config-select" required style="margin-top: 0.5rem;">
                            <option value="" disabled ${!config.languagePreference ? 'selected' : ''}>Select</option>
                            ${this.languageOptions.map(l => `<option value="${l}" ${config.languagePreference === l ? 'selected' : ''}>${l}</option>`).join('')}
                        </select>
                            <span style="margin-left: 1.5rem;"class="helper-text">Used for system alerts/messages</span>
                        </div>
                        
                        <div class="error-message" id="languagePreferenceError"></div>
                    </div>
                    
                </section>
                <div class="action-buttons" style="display:flex;gap:1rem;margin-bottom:1.5rem;">
                    <button type="submit" class="btn-primary">Save Configuration</button>
                    <button type="button" id="clearConfigBtn" class="btn-outline">Clear Configuration</button>
                </div>
                <div id="lastSavedTimestamp" class="last-saved-timestamp" style="display: ${config.lastUpdated ? 'block' : 'none'};">
                    Last saved: ${config.lastUpdated}
                </div>
            </form>
            <div class="config-section summary-section" style="max-width:400px;margin:auto;margin-bottom:2rem;">
                <h3 style="color:#6A0DAD;">Summary Preview</h3>
                <div id="configPreview" class="config-preview-card" style="font-size:1.05em;color:var(--text-secondary);"></div>
            </div>
        `;
    }

    /**
     * Attach event listeners specific to configure page
     */
    attachEventListeners(showNotification, loadPageContent) {
        // Make this instance globally accessible for onclick handlers
        window.configureComponent = this;
        
        const form = document.getElementById('configForm');
        const clearBtn = document.getElementById('clearConfigBtn');
        const previewBox = document.getElementById('configPreview');

        // Validation handlers
        this.attachValidationListeners();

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
            
            // Add timestamp
            config.lastUpdated = this.getCurrentTimestamp();
            this.saveConfig(config);
            
            // Update timestamp displays
            const timestampDiv = document.getElementById('lastSavedTimestamp');
            const lastUpdatedDisplay = document.getElementById('lastUpdatedDisplay');
            timestampDiv.textContent = `Last saved: ${config.lastUpdated}`;
            timestampDiv.style.display = 'block';
            lastUpdatedDisplay.textContent = `Last updated: ${config.lastUpdated}`;
            lastUpdatedDisplay.style.display = 'block';
            
            showNotification('Configuration saved!', 'success');
            logger.info('Configuration saved', config);
        });

        // Clear config
        clearBtn.addEventListener('click', () => {
            if (confirm('Clear all configuration data?')) {
                localStorage.removeItem(this.storageKey);
                localStorage.removeItem('evacuationCenters');
                form.reset();
                updatePreview();
                
                // Clear evacuation center tags
                this.renderEvacuationCenterTags();
                
                // Clear timestamp displays
                const timestampDiv = document.getElementById('lastSavedTimestamp');
                const lastUpdatedDisplay = document.getElementById('lastUpdatedDisplay');
                timestampDiv.style.display = 'none';
                lastUpdatedDisplay.style.display = 'none';
                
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
            const evacuationCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
            
            if (stored) {
                const parsed = JSON.parse(stored);
                return { ...this.defaultConfig, ...parsed, evacuationCenters };
            } else {
                return { ...this.defaultConfig, evacuationCenters };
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
            // Save main config
            localStorage.setItem(this.storageKey, JSON.stringify(config));
            
            // Save evacuation centers separately (they're already saved in real-time)
            if (config.evacuationCenters) {
                localStorage.setItem('evacuationCenters', JSON.stringify(config.evacuationCenters));
            }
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
        config.children = data.get('children') || '';
        config.seniorCitizen = data.get('seniorCitizen') || '';
        config.pregnant = data.get('pregnant') || '';
        config.pwd = data.get('pwd') || '';
        config.elevationType = data.get('elevationType') || '';
        config.elevationOther = data.get('elevationOther') || '';
        config.floodRisk = data.get('floodRisk') || '';
        config.floodRiskSource = data.get('floodRiskSource') || 'self';
        config.evacuationCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        config.preferredContact = data.get('preferredContact') || '';
        config.resourcesAvailable = [];
        document.querySelectorAll('input[name="resourcesAvailable"]:checked').forEach(cb => config.resourcesAvailable.push(cb.value));
        config.resourcesOther = data.get('resourcesOther') || '';
        config.languagePreference = data.get('languagePreference') || '';
        return config;
    }

    /**
     * Validate config fields with real-time visual feedback
     */
    validateConfig(config, showNotification) {
        let isValid = true;
        this.clearAllErrors();

        // Required field validation
        const requiredFields = [
            { field: 'population', message: 'Total population is required', validate: (val) => val && !isNaN(val) && Number(val) > 0 },
            { field: 'children', message: 'Number of children is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'seniorCitizen', message: 'Number of senior citizens is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'pregnant', message: 'Number of pregnant women is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'pwd', message: 'Number of PWDs is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'elevationType', message: 'Elevation type is required' },
            { field: 'floodRisk', message: 'Flood risk level is required' },
            { field: 'evacuationCenters', message: 'At least one evacuation center is required', validate: (val) => Array.isArray(val) && val.length > 0 },
            { field: 'preferredContact', message: 'Preferred contact method is required' },
            { field: 'languagePreference', message: 'Language preference is required' }
        ];

        requiredFields.forEach(({ field, message, validate }) => {
            const value = config[field];
            const isFieldValid = validate ? validate(value) : value && value.trim() !== '';
            
            if (!isFieldValid) {
                this.showFieldError(field, message);
                isValid = false;
            }
        });

        // Population breakdown validation
        const totalPop = Number(config.population) || 0;
        const children = Number(config.children) || 0;
        const seniors = Number(config.seniorCitizen) || 0;
        const pregnant = Number(config.pregnant) || 0;
        const pwd = Number(config.pwd) || 0;
        
        if (totalPop > 0 && (children + seniors + pregnant + pwd) > totalPop) {
            this.showFieldError('population', 'Population breakdown cannot exceed total population');
            isValid = false;
        }

        // Special validation for elevation type "Other"
        if (config.elevationType === 'Other' && (!config.elevationOther || config.elevationOther.trim() === '')) {
            this.showFieldError('elevationType', 'Please specify the elevation type');
            isValid = false;
        }

        // Special validation for resources "Other"
        if (config.resourcesAvailable.includes('Other') && (!config.resourcesOther || config.resourcesOther.trim() === '')) {
            showNotification('Please specify the other resource', 'error');
            isValid = false;
        }

        if (!isValid && showNotification) {
            showNotification('Please fix the validation errors before saving', 'error');
        }

        return isValid;
    }

    /**
     * Show field-specific error
     */
    showFieldError(fieldName, message) {
        const errorDiv = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
        
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
        
        if (inputElement) {
            inputElement.classList.add('error');
        }
    }

    /**
     * Clear all error messages and styling
     */
    clearAllErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
        document.querySelectorAll('.error').forEach(el => {
            el.classList.remove('error');
        });
    }

    /**
     * Attach real-time validation listeners
     */
    attachValidationListeners() {
        const requiredFields = ['population', 'children', 'seniorCitizen', 'pregnant', 'pwd', 'elevationType', 'floodRisk', 'preferredContact', 'languagePreference'];
        
        requiredFields.forEach(fieldName => {
            const element = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
            if (element) {
                element.addEventListener('input', () => this.clearFieldError(fieldName));
                element.addEventListener('change', () => this.clearFieldError(fieldName));
            }
        });
        
        // Special handling for evacuation centers input
        setTimeout(() => {
            const evacuationInput = document.getElementById('evacuationCentersInput');
            if (evacuationInput) {
                evacuationInput.addEventListener('input', () => this.clearFieldError('evacuationCenters'));
            }
        }, 100);
    }

    /**
     * Clear specific field error
     */
    clearFieldError(fieldName) {
        const errorDiv = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
        
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
        
        if (inputElement) {
            inputElement.classList.remove('error');
        }
    }

    /**
     * Generate preview HTML
     */
    getPreviewHTML(config) {
        return `
            <ul style="list-style:none;padding:0;">
                <li><b>Barangay ID:</b> ${config.baranggayId || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Total Population:</b> ${config.population || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Children (0-17):</b> ${config.children || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Senior Citizens (60+):</b> ${config.seniorCitizen || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Pregnant Women:</b> ${config.pregnant || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>PWDs:</b> ${config.pwd || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Elevation Type:</b> ${config.elevationType === 'Other' ? config.elevationOther : config.elevationType || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Flood Risk:</b> ${config.floodRisk || '<span style="color:var(--text-muted)">N/A</span>'} (${config.floodRiskSource === 'georisk' ? 'GeoRiskPH' : 'Self-assessed'})</li>
                <li><b>Evacuation Centers:</b> ${config.evacuationCenters.length > 0 ? config.evacuationCenters.join(', ') : '<span style="color:var(--text-muted)">None entered yet</span>'}</li>
                <li><b>Preferred Contact:</b> ${config.preferredContact || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Resources:</b> ${config.resourcesAvailable.length ? config.resourcesAvailable.join(', ') : '<span style="color:var(--text-muted)">None</span>'}${config.resourcesAvailable.includes('Other') && config.resourcesOther ? ' (' + config.resourcesOther + ')' : ''}</li>
                <li><b>Language:</b> ${config.languagePreference || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                ${config.lastUpdated ? `<li><b>Last Updated:</b> ${config.lastUpdated}</li>` : ''}
            </ul>
        `;
    }

    /**
     * Get current timestamp
     */
    getCurrentTimestamp() {
        const now = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        };
        return now.toLocaleDateString('en-US', options).replace(',', ' –');
    }

    getElevationDesc(type) {
        const found = this.elevationTypes.find(e => e.value === type);
        return found ? found.desc : '';
    }

    /**
     * Handle input for evacuation centers (Enter key to add)
     */
    handleEvacuationCenterInput(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.addEvacuationCenter();
        }
    }

    /**
     * Add a new evacuation center
     */
    addEvacuationCenter() {
        const input = document.getElementById('evacuationCentersInput');
        const centerName = input.value.trim();
        
        // Validation
        if (!centerName) {
            this.showFieldError('evacuationCenters', 'Evacuation center name cannot be empty');
            return;
        }
        
        if (centerName.length > 100) {
            this.showFieldError('evacuationCenters', 'Evacuation center name is too long (max 100 characters)');
            return;
        }
        
        // Get current centers from localStorage
        const currentCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        
        // Check for duplicates (case-insensitive)
        if (currentCenters.some(center => center.toLowerCase() === centerName.toLowerCase())) {
            this.showFieldError('evacuationCenters', 'This evacuation center is already added');
            return;
        }
        
        // Add to array and save to localStorage
        currentCenters.push(centerName);
        localStorage.setItem('evacuationCenters', JSON.stringify(currentCenters));
        
        // Clear input and errors
        input.value = '';
        this.clearFieldError('evacuationCenters');
        
        // Re-render the tags
        this.renderEvacuationCenterTags();
        
        // Update preview
        this.updatePreview();
    }

    /**
     * Remove an evacuation center
     */
    removeEvacuationCenter(centerName) {
        const currentCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        const updatedCenters = currentCenters.filter(center => center !== centerName);
        
        localStorage.setItem('evacuationCenters', JSON.stringify(updatedCenters));
        
        // Re-render the tags
        this.renderEvacuationCenterTags();
        
        // Update preview
        this.updatePreview();
        
        // Clear errors if we now have centers
        if (updatedCenters.length > 0) {
            this.clearFieldError('evacuationCenters');
        }
    }

    /**
     * Render evacuation center tags
     */
    renderEvacuationCenterTags() {
        const currentCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        const tagsContainer = document.getElementById('evacuationCentersTags');
        
        if (tagsContainer) {
            tagsContainer.innerHTML = currentCenters.map(center => `
                <span class="evacuation-center-tag">
                    ${center}
                    <button type="button" class="remove-tag" onclick="configureComponent.removeEvacuationCenter('${center.replace(/'/g, "\\'")}')">×</button>
                </span>
            `).join('');
        }
    }

    /**
     * Update preview display
     */
    updatePreview() {
        const previewBox = document.getElementById('configPreview');
        if (previewBox) {
            const config = this.getFormData();
            previewBox.innerHTML = this.getPreviewHTML(config);
        }
    }
}
