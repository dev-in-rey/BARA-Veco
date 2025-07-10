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
            Municipality: '',
            barangay_name: '',
            population: '',
            children: '',
            seniorCitizen: '',
            pregnant: '',
            pwd: '',
            elevationType: '',
            floodRisk: '',
            floodRiskSource: 'self',
            evacuationCenters: [],
            preferredContact: '',
            smsNumber: '',
            emailAddress: '',
            resourcesAvailable: [],
            resourcesOther: [],
            languagePreference: '',
            lastUpdated: ''
        };
        this.elevationTypes = [
            { value: 'Coastal', desc: 'Near the sea, prone to storm surges.' },
            { value: 'Lowland', desc: 'Flat, low-lying area, may flood easily.' },
            { value: 'Highland', desc: 'Elevated, less prone to flooding.' },
            { value: 'Upland', desc: 'Hilly or mountainous.' },
            { value: 'Urban Basin', desc: 'Urban area in a basin, may trap water.' }
        ];
        this.floodRiskLevels = ['Low', 'Moderate', 'High'];
        this.preferredContacts = ['SMS', 'Email', 'Both'];
        this.resourceOptions = [
            'First Aid Kits', 'Generator', 'Emergency Food Supply', 'Rescue Equipment', 'Water Filtration', 'Satellite Phone', 'Other'
        ];
        this.languageOptions = ['English', 'Tagalog', 'Bisaya'];
    }

    /**
     * Build the configure page
     */
    render() {
        const config = this.getConfig();
        return `
            <div class="page-header" style="display: flex; justify-content: center; width: 100%;">
                <h1 class="config-header"><i class="material-icons">medical_services</i> Emergency Configuration</h1>
            </div>
            <div id="lastUpdatedDisplay" class="last-updated-display" style="display: ${config.lastUpdated ? 'block' : 'none'};">
                Last updated: ${config.lastUpdated}
            </div>
            <form id="configForm" autocomplete="off" class="config-sections" style="max-width: 1300px; margin:auto;">
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:var(--primary-color);">Barangay Details</h3>
                    <div class="config-item">
                        <label for="municipality">Municipality/City<span class="required-asterisk" id="municipalityAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="text" id="municipality" name="municipality" class="config-select" value="${config.Municipality || ''}" required placeholder="Enter municipality/city name" />
                            <button type="button" class="clear-button" id="municipalityClear" onclick="configureComponent.clearField('municipality')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="municipalityError"></div>
                    </div>
                    <div class="config-item">
                        <label for="barangayName">Barangay Name<span class="required-asterisk" id="barangayNameAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="text" id="barangayName" name="barangayName" class="config-select" value="${config.barangay_name || ''}" required placeholder="Enter barangay name" />
                            <button type="button" class="clear-button" id="barangayNameClear" onclick="configureComponent.clearField('barangayName')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="barangayNameError"></div>
                    </div>
                    <div class="config-item">
                        <label for="population">Total Population<span class="required-asterisk" id="populationAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="number" id="population" name="population" class="config-select" min="1" value="${config.population || ''}" required placeholder="Total population of the barangay" />
                            <button type="button" class="clear-button" id="populationClear" onclick="configureComponent.clearField('population')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="populationError"></div>
                    </div>
                </section>
                
                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:var(--primary-color);">Population Breakdown of the Barangay</h3>
                    <div class="config-item">
                        <label for="children">Children (0-17 years)<span class="required-asterisk" id="childrenAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="number" id="children" name="children" class="config-select" min="0" value="${config.children || ''}" required placeholder="Number of children" />
                            <button type="button" class="clear-button" id="childrenClear" onclick="configureComponent.clearField('children')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="childrenError"></div>
                    </div>
                    <div class="config-item">
                        <label for="seniorCitizen">Senior Citizens (60+ years)<span class="required-asterisk" id="seniorCitizenAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="number" id="seniorCitizen" name="seniorCitizen" class="config-select" min="0" value="${config.seniorCitizen || ''}" required placeholder="Number of senior citizens" />
                            <button type="button" class="clear-button" id="seniorCitizenClear" onclick="configureComponent.clearField('seniorCitizen')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="seniorCitizenError"></div>
                    </div>
                    <div class="config-item">
                        <label for="pregnant">Pregnant Women<span class="required-asterisk" id="pregnantAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="number" id="pregnant" name="pregnant" class="config-select" min="0" value="${config.pregnant || ''}" required placeholder="Number of pregnant women" />
                            <button type="button" class="clear-button" id="pregnantClear" onclick="configureComponent.clearField('pregnant')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="pregnantError"></div>
                    </div>
                    <div class="config-item">
                        <label for="pwd">Persons with Disabilities (PWD)<span class="required-asterisk" id="pwdAsterisk">*</span></label>
                        <div class="input-with-clear">
                            <input type="number" id="pwd" name="pwd" class="config-select" min="0" value="${config.pwd || ''}" required placeholder="Number of PWDs" />
                            <button type="button" class="clear-button" id="pwdClear" onclick="configureComponent.clearField('pwd')" title="Clear field">×</button>
                        </div>
                        <div class="error-message" id="pwdError"></div>
                    </div>
                </section>

                <section class="config-section" style="margin-bottom:1.5rem;">
                    <h3 style="color:var(--primary-color);">Environmental Information</h3>
                    <div class="config-item">
                        <label for="elevationType">Elevation Type<span class="required-asterisk" id="elevationTypeAsterisk">*</span></label>
                        <div class="elevation-type-container">
                            <div class="select-with-clear">
                                <select id="elevationType" name="elevationType" class="config-select elevation-type-select" required>
                                    <option value="" disabled ${!config.elevationType ? 'selected' : ''}>Choose elevation type</option>
                                    ${this.elevationTypes.map(type => `<option value="${type.value}" ${config.elevationType === type.value ? 'selected' : ''}>${type.value}</option>`).join('')}
                                </select>
                                <button type="button" class="select-clear-button" id="elevationTypeClear" onclick="configureComponent.clearField('elevationType')" title="Clear selection">×</button>
                            </div>
                            <span class="elevation-description" id="elevationDescription">${config.elevationType ? this.elevationTypes.find(t => t.value === config.elevationType)?.desc || '' : ''}</span>
                        </div>
                        <div class="error-message" id="elevationTypeError"></div>
                    </div>
                    
                    <div class="config-item">
                        <label>Flood Risk<span class="required-asterisk" id="floodRiskAsterisk">*</span></label>
                        <div class="flood-risk-container">
                            <div class="select-with-clear">
                                <select id="floodRisk" name="floodRisk" class="config-select" required>
                                    <option value="" disabled ${!config.floodRisk ? 'selected' : ''}>Choose risk level</option>
                                    ${this.floodRiskLevels.map(l => `<option value="${l}" ${config.floodRisk === l ? 'selected' : ''}>${l}</option>`).join('')}
                                </select>
                                <button type="button" class="select-clear-button" id="floodRiskClear" onclick="configureComponent.clearField('floodRisk')" title="Clear selection">×</button>
                            </div>
                            <div class="flood-risk-source">
                                <input type="radio" id="floodSelf" name="floodRiskSource" value="self" ${config.floodRiskSource === 'self' ? 'checked' : ''} />
                                <label for="floodSelf">Self-assessed</label>
                                <input type="radio" id="floodGeo" name="floodRiskSource" value="georisk" ${config.floodRiskSource === 'georisk' ? 'checked' : ''} />
                                <label for="floodGeo">GeoRiskPH</label>
                            </div>
                        </div>
                        <div class="error-message" id="floodRiskError"></div>
                    </div>
                    <div class="config-item">
                        <label for="evacuationCentersInput">Evacuation Centers</label>
                        <div class="evacuation-centers-container">
                            <input type="text" id="evacuationCentersInput" class="config-select evacuation-centers-input" 
                                   placeholder="Add evacuation centers by typing and pressing enter" 
                                   onkeydown="configureComponent.handleEvacuationCenterInput(event)" />
                            <button type="button" class="evacuation-clear-button" id="evacuationCentersClear" onclick="configureComponent.clearEvacuationCenters()" title="Clear all centers">Clear All</button>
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
                    <h3 style="color:var(--primary-color);">Preferences</h3>
                    <div class="config-item">
                        <label>Preferred Contact<span class="required-asterisk" id="preferredContactAsterisk">*</span></label>
                        <span class="helper-text">How should alerts be sent?</span>
                        <button type="button" class="radio-group-clear" id="preferredContactClear" onclick="configureComponent.clearRadioGroup('preferredContact')" title="Clear selection">Clear</button>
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
                        
                        <!-- Dynamic Contact Info Input -->
                        <div class="contact-info-container" id="contactInfoContainer">
                            <!-- Contact inputs will appear here dynamically -->
                        </div>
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
                        <div class="resources-other-input-container" id="resourcesOtherContainer">
                            ${config.resourcesAvailable.includes('Other') ? `
                                <div class="resources-other-input-wrapper">
                                    <input type="text" id="resourcesOtherInput" class="config-select resources-other-input" 
                                           placeholder="Add custom resources by typing and pressing enter" 
                                           onkeydown="configureComponent.handleResourcesOtherInput(event)" />
                                    <button type="button" class="evacuation-clear-button" id="resourcesOtherClear" onclick="configureComponent.clearResourcesOther()" title="Clear all resources">Clear All</button>
                                </div>
                                <div class="resources-other-tags" id="resourcesOtherTags">
                                    ${(config.resourcesOther || []).length === 0 ? '' : (config.resourcesOther || []).map(resource => `
                                        <span class="evacuation-center-tag">
                                            ${resource}
                                            <button type="button" class="remove-tag" onclick="configureComponent.removeResourcesOther('${resource.replace(/'/g, "\\'")}')">×</button>
                                        </span>
                                    `).join('')}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    <div class="config-item">
                        <div style="display: flex; align-items: center; gap: 0rem; margin-right: 0rem;">
                            <label for="languagePreference">Language<span class="required-asterisk" id="languagePreferenceAsterisk">*</span></label>
                            <div class="select-with-clear">
                                <select id="languagePreference" name="languagePreference" class="config-select" required style="margin-top: 0.5rem;">
                                <option value="" disabled ${!config.languagePreference ? 'selected' : ''}>Select</option>
                                ${this.languageOptions.map(l => `<option value="${l}" ${config.languagePreference === l ? 'selected' : ''}>${l}</option>`).join('')}
                            </select>
                                <button type="button" class="select-clear-button" id="languagePreferenceClear" onclick="configureComponent.clearField('languagePreference')" title="Clear selection">×</button>
                            </div>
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
            <div class="config-section summary-section" style="max-width:600px;margin:auto;margin-bottom:2rem;">
                <h3 style="color:var(--primary-color);">Summary Preview</h3>
                <div id="configPreview" class="config-preview-card" style="font-size:1.05em;color:var(--text-secondary);"></div>
            </div>
        `;
    }

    /**
     * Set up event handlers for the configure page
     */
    attachEventListeners(showNotification, loadPageContent) {
        // Make this instance globally accessible for onclick handlers
        window.configureComponent = this;
        
        const form = document.getElementById('configForm');
        const clearBtn = document.getElementById('clearConfigBtn');
        const previewBox = document.getElementById('configPreview');

        // Validation handlers
        this.attachValidationListeners();
        
        form.addEventListener('change', (e) => {
            if (e.target.name === 'elevationType') {
                const descriptionElement = document.getElementById('elevationDescription');
                if (descriptionElement) {
                    const selectedType = this.elevationTypes.find(t => t.value === e.target.value);
                    descriptionElement.textContent = selectedType ? selectedType.desc : '';
                }
            }
            
            // Handle preferred contact method changes
            if (e.target.name === 'preferredContact') {
                const contactInfoContainer = document.getElementById('contactInfoContainer');
                if (contactInfoContainer) {
                    const config = this.getConfig();
                    config.preferredContact = e.target.value;
                    contactInfoContainer.innerHTML = this.renderContactInfoInputs(config);
                    
                    // Attach event listeners to the new contact fields
                    this.attachContactFieldListeners();
                }
            }
            
            // Resources 'Other' input toggle
            if (e.target.name === 'resourcesAvailable') {
                const resourcesOtherContainer = document.getElementById('resourcesOtherContainer');
                if (e.target.value === 'Other' && e.target.checked) {
                    if (resourcesOtherContainer && !document.getElementById('resourcesOtherInput')) {
                        const config = this.getConfig();
                        resourcesOtherContainer.innerHTML = `
                            <div class="resources-other-input-wrapper">
                                <input type="text" id="resourcesOtherInput" class="config-select resources-other-input" 
                                       placeholder="Add custom resources by typing and pressing enter" 
                                       onkeydown="configureComponent.handleResourcesOtherInput(event)" />
                                <button type="button" class="evacuation-clear-button" id="resourcesOtherClear" onclick="configureComponent.clearResourcesOther()" title="Clear all resources">Clear All</button>
                            </div>
                            <div class="resources-other-tags" id="resourcesOtherTags">
                                ${(config.resourcesOther || []).length === 0 ? '' : (config.resourcesOther || []).map(resource => `
                                    <span class="evacuation-center-tag">
                                        ${resource}
                                        <button type="button" class="remove-tag" onclick="configureComponent.removeResourcesOther('${resource.replace(/'/g, "\\'")}')">×</button>
                                    </span>
                                `).join('')}
                            </div>
                        `;
                        // Render tags properly to ensure placeholder shows when empty
                        this.renderResourcesOtherTags();
                    }
                } else if (e.target.value === 'Other' && !e.target.checked) {
                    if (resourcesOtherContainer) {
                        resourcesOtherContainer.innerHTML = '';
                    }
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

        // Initialize asterisk and clear button visibility after form is rendered
        setTimeout(() => {
            const requiredFields = ['municipality', 'barangayName', 'population', 'children', 'seniorCitizen', 'pregnant', 'pwd', 'elevationType', 'floodRisk', 'preferredContact', 'languagePreference'];
            requiredFields.forEach(fieldName => {
                this.updateAsteriskVisibility(fieldName);
                this.updateClearButtonVisibility(fieldName);
            });
            // Handle evacuation centers clear button (non-required)
            this.updateClearButtonVisibility('evacuationCenters');
            
            // Initialize resources other container if "Other" is checked
            const otherResourceCheckbox = document.querySelector('input[name="resourcesAvailable"][value="Other"]');
            if (otherResourceCheckbox && otherResourceCheckbox.checked) {
                const resourcesOtherContainer = document.getElementById('resourcesOtherContainer');
                const config = this.getConfig();
                if (resourcesOtherContainer && !document.getElementById('resourcesOtherInput')) {
                    resourcesOtherContainer.innerHTML = `
                        <div class="resources-other-input-wrapper">
                            <input type="text" id="resourcesOtherInput" class="config-select resources-other-input" 
                                   placeholder="Add custom resources by typing and pressing enter" 
                                   onkeydown="configureComponent.handleResourcesOtherInput(event)" />
                            <button type="button" class="evacuation-clear-button" id="resourcesOtherClear" onclick="configureComponent.clearResourcesOther()" title="Clear all resources">Clear All</button>
                        </div>
                        <div class="resources-other-tags" id="resourcesOtherTags">
                            ${(config.resourcesOther || []).length === 0 ? '' : (config.resourcesOther || []).map(resource => `
                                <span class="evacuation-center-tag">
                                    ${resource}
                                    <button type="button" class="remove-tag" onclick="configureComponent.removeResourcesOther('${resource.replace(/'/g, "\\'")}')">×</button>
                                </span>
                            `).join('')}
                        </div>
                    `;
                    // Render tags properly to ensure placeholder shows when empty
                    this.renderResourcesOtherTags();
                }
                this.updateClearButtonVisibility('resourcesOther');
            }
        }, 300);

        // Form submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const config = this.getFormData();
            if (!this.validateConfig(config, showNotification)) return;
            
            // Add timestamp
            config.lastUpdated = this.getCurrentTimestamp();
            this.saveConfig(config);
            
            // Send config to API (no download)
            this.sendConfigToAPI(config);
            
            // Update timestamp displays
            const timestampDiv = document.getElementById('lastSavedTimestamp');
            const lastUpdatedDisplay = document.getElementById('lastUpdatedDisplay');
            timestampDiv.textContent = `Last saved: ${config.lastUpdated}`;
            timestampDiv.style.display = 'block';
            lastUpdatedDisplay.textContent = `Last updated: ${config.lastUpdated}`;
            lastUpdatedDisplay.style.display = 'block';
            
            showNotification('Configuration saved and downloaded!', 'success');
            logger.info('Configuration saved', config);
        });

        // Clear config
        clearBtn.addEventListener('click', () => {
            if (confirm('Clear all configuration data?')) {
                localStorage.removeItem(this.storageKey);
                localStorage.removeItem('evacuationCenters');
                localStorage.removeItem('resourcesOther');
                form.reset();
                updatePreview();
                
                // Clear evacuation center tags
                this.renderEvacuationCenterTags();
                
                // Clear resources other tags and container
                this.renderResourcesOtherTags();
                const resourcesOtherContainer = document.getElementById('resourcesOtherContainer');
                if (resourcesOtherContainer) {
                    resourcesOtherContainer.innerHTML = '';
                }
                
                // Reset all asterisks to visible and clear buttons to hidden
                const requiredFields = ['municipality', 'barangayName', 'population', 'children', 'seniorCitizen', 'pregnant', 'pwd', 'elevationType', 'floodRisk', 'preferredContact', 'languagePreference'];
                const allFields = [...requiredFields, 'evacuationCenters'];
                allFields.forEach(fieldName => {
                    const asterisk = document.getElementById(`${fieldName}Asterisk`);
                    const clearButton = document.getElementById(`${fieldName}Clear`);
                    if (asterisk) {
                        asterisk.classList.remove('hidden');
                    }
                    if (clearButton) {
                        clearButton.classList.remove('visible');
                    }
                });
                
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
     * Get saved config or use defaults
     */
    getConfig() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            const evacuationCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
            const resourcesOther = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
            
            if (stored) {
                const parsed = JSON.parse(stored);
                return { ...this.defaultConfig, ...parsed, evacuationCenters, resourcesOther };
            } else {
                return { ...this.defaultConfig, evacuationCenters, resourcesOther };
            }
        } catch (e) {
            logger.error('Failed to parse config from localStorage', e);
        }
        return { ...this.defaultConfig };
    }

    /**
     * Save config settings
     */
    saveConfig(config) {
        try {
            // Save main config
            localStorage.setItem(this.storageKey, JSON.stringify(config));
            
            // Save evacuation centers separately (they're already saved in real-time)
            if (config.evacuationCenters) {
                localStorage.setItem('evacuationCenters', JSON.stringify(config.evacuationCenters));
            }
            
            // Save resources other separately (they're already saved in real-time)
            if (config.resourcesOther) {
                localStorage.setItem('resourcesOther', JSON.stringify(config.resourcesOther));
            }
        } catch (e) {
            logger.error('Failed to save config to localStorage', e);
        }
    }

    /**
     * Grab all form data
     */
    getFormData() {
        const form = document.getElementById('configForm');
        const data = new FormData(form);
        const config = { ...this.defaultConfig };
        config.Municipality = data.get('municipality') || '';
        config.barangay_name = data.get('barangayName') || '';
        config.population = data.get('population') || '';
        config.children = data.get('children') || '';
        config.seniorCitizen = data.get('seniorCitizen') || '';
        config.pregnant = data.get('pregnant') || '';
        config.pwd = data.get('pwd') || '';
        config.elevationType = data.get('elevationType') || '';
        config.floodRisk = data.get('floodRisk') || '';
        config.floodRiskSource = data.get('floodRiskSource') || 'self';
        config.evacuationCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        config.preferredContact = data.get('preferredContact') || '';
        config.smsNumber = data.get('smsNumber') || '';
        config.emailAddress = data.get('emailAddress') || '';
        config.resourcesAvailable = [];
        document.querySelectorAll('input[name="resourcesAvailable"]:checked').forEach(cb => config.resourcesAvailable.push(cb.value));
        config.resourcesOther = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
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
            { field: 'Municipality', message: 'Municipality/City is required' },
            { field: 'barangay_name', message: 'Barangay name is required' },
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
                // Map internal field names to form field names for error display
                let displayFieldName = field;
                if (field === 'Municipality') displayFieldName = 'municipality';
                if (field === 'barangay_name') displayFieldName = 'barangayName';
                
                this.showFieldError(displayFieldName, message);
                isValid = false;
            }
        });

        // Contact information validation based on preferred contact method
        if (config.preferredContact) {
            if (config.preferredContact === 'SMS' || config.preferredContact === 'Both') {
                if (!config.smsNumber || config.smsNumber.trim() === '') {
                    this.showFieldError('smsNumber', 'SMS number is required');
                    isValid = false;
                } else if (!/^[0-9]{11}$/.test(config.smsNumber)) {
                    this.showFieldError('smsNumber', 'SMS number must be exactly 11 digits');
                    isValid = false;
                }
            }
            
            if (config.preferredContact === 'Email' || config.preferredContact === 'Both') {
                if (!config.emailAddress || config.emailAddress.trim() === '') {
                    this.showFieldError('emailAddress', 'Email address is required');
                    isValid = false;
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.emailAddress)) {
                    this.showFieldError('emailAddress', 'Please enter a valid email address');
                    isValid = false;
                }
            }
        }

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

        // Special validation for resources "Other"
        if (config.resourcesAvailable.includes('Other') && (!config.resourcesOther || !Array.isArray(config.resourcesOther) || config.resourcesOther.length === 0)) {
            showNotification('Please add at least one custom resource', 'error');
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
        const requiredFields = ['municipality', 'barangayName', 'population', 'children', 'seniorCitizen', 'pregnant', 'pwd', 'elevationType', 'floodRisk', 'preferredContact', 'languagePreference'];
        
        requiredFields.forEach(fieldName => {
            const element = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
            if (element) {
                element.addEventListener('input', () => {
                    this.clearFieldError(fieldName);
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                });
                element.addEventListener('change', () => {
                    this.clearFieldError(fieldName);
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                });
                
                // Initial check for asterisk and clear button visibility
                setTimeout(() => {
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                }, 100);
            }
        });
        
        // Special handling for radio buttons (preferredContact)
        const radioButtons = document.querySelectorAll('input[name="preferredContact"]');
        radioButtons.forEach(radio => {
            radio.addEventListener('change', () => {
                this.clearFieldError('preferredContact');
                this.updateAsteriskVisibility('preferredContact');
                this.updateClearButtonVisibility('preferredContact');
            });
        });
        
        // Special handling for evacuation centers input (optional field)
        setTimeout(() => {
            const evacuationInput = document.getElementById('evacuationCentersInput');
            if (evacuationInput) {
                evacuationInput.addEventListener('input', () => {
                    this.updateClearButtonVisibility('evacuationCenters');
                });
                
                // Initial check for evacuation centers clear button
                this.updateClearButtonVisibility('evacuationCenters');
            }
        }, 100);
        
        // Initial check for all asterisks and clear buttons
        setTimeout(() => {
            requiredFields.forEach(fieldName => {
                this.updateAsteriskVisibility(fieldName);
                this.updateClearButtonVisibility(fieldName);
            });
            this.updateClearButtonVisibility('evacuationCenters');
        }, 200);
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
        const contactInfo = this.getContactInfoDisplay(config);
        return `
            <ul style="list-style:none;padding:0;">
                <li><b>Municipality:</b> ${config.Municipality || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Barangay:</b> ${config.barangay_name || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Total Population:</b> ${config.population || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Children (0-17):</b> ${config.children || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Senior Citizens (60+):</b> ${config.seniorCitizen || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Pregnant Women:</b> ${config.pregnant || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>PWDs:</b> ${config.pwd || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Elevation Type:</b> ${config.elevationType || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Flood Risk:</b> ${config.floodRisk || '<span style="color:var(--text-muted)">N/A</span>'} (${config.floodRiskSource === 'georisk' ? 'GeoRiskPH' : 'Self-assessed'})</li>
                <li><b>Evacuation Centers:</b> ${config.evacuationCenters.length > 0 ? config.evacuationCenters.join(', ') : '<span style="color:var(--text-muted)">None entered yet</span>'}</li>
                <li><b>Preferred Contact:</b> ${config.preferredContact || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                ${contactInfo ? `<li><b>Contact Info:</b> ${contactInfo}</li>` : ''}
                <li><b>Resources:</b> ${config.resourcesAvailable.length ? config.resourcesAvailable.join(', ') : '<span style="color:var(--text-muted)">None</span>'}${config.resourcesAvailable.includes('Other') && config.resourcesOther && config.resourcesOther.length > 0 ? ' (Additional: ' + config.resourcesOther.join(', ') + ')' : ''}</li>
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
        
        // Update asterisk and clear button visibility
        this.updateAsteriskVisibility('evacuationCenters');
        this.updateClearButtonVisibility('evacuationCenters');
        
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
        
        // Update asterisk and clear button visibility
        this.updateAsteriskVisibility('evacuationCenters');
        this.updateClearButtonVisibility('evacuationCenters');
        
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

    /**
     * Update asterisk visibility based on field value
     */
    updateAsteriskVisibility(fieldName) {
        const asterisk = document.getElementById(`${fieldName}Asterisk`);
        if (!asterisk) return;
        
        let hasValue = false;
        
        switch (fieldName) {
            case 'preferredContact':
                const checkedRadio = document.querySelector('input[name="preferredContact"]:checked');
                hasValue = checkedRadio && checkedRadio.value;
                break;
                
            case 'evacuationCenters':
                const config = this.getConfig();
                hasValue = config.evacuationCenters && config.evacuationCenters.length > 0;
                break;
                
            default:
                const element = document.getElementById(fieldName);
                if (element) {
                    hasValue = element.value && element.value.trim() !== '';
                }
                break;
        }
        
        if (hasValue) {
            asterisk.classList.add('hidden');
        } else {
            asterisk.classList.remove('hidden');
        }
    }

    /**
     * Clear a specific field
     */
    clearField(fieldName) {
        const element = document.getElementById(fieldName);
        if (element) {
            if (element.tagName === 'SELECT') {
                element.selectedIndex = 0; // Reset to first option (usually disabled)
            } else {
                element.value = '';
            }
            
            // Trigger events to update asterisks and clear buttons
            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
            
            // Update clear button visibility
            this.updateClearButtonVisibility(fieldName);
            
            // Update asterisk visibility
            this.updateAsteriskVisibility(fieldName);
            
            // Handle special cases
            if (fieldName === 'elevationType') {
                const elevationDescription = document.getElementById('elevationDescription');
                if (elevationDescription) {
                    elevationDescription.textContent = '';
                }
            }
        }
    }

    /**
     * Clear radio button group
     */
    clearRadioGroup(groupName) {
        const radioButtons = document.querySelectorAll(`input[name="${groupName}"]`);
        radioButtons.forEach(radio => {
            radio.checked = false;
        });
        
        // Handle special cases
        if (groupName === 'elevationType') {
            const elevationDescription = document.getElementById('elevationDescription');
            if (elevationDescription) {
                elevationDescription.textContent = '';
            }
        }
        
        if (groupName === 'preferredContact') {
            const contactInfoContainer = document.getElementById('contactInfoContainer');
            if (contactInfoContainer) {
                contactInfoContainer.innerHTML = '';
            }
        }
        
        // Update clear button visibility
        this.updateClearButtonVisibility(groupName);
        
        // Update asterisk visibility
        this.updateAsteriskVisibility(groupName);
        
        // Trigger change event for form validation
        if (radioButtons.length > 0) {
            radioButtons[0].dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    /**
     * Clear all evacuation centers
     */
    clearEvacuationCenters() {
        localStorage.removeItem('evacuationCenters');
        this.renderEvacuationCenterTags();
        this.updateClearButtonVisibility('evacuationCenters');
        this.updateAsteriskVisibility('evacuationCenters');
        this.updatePreview();
    }

    /**
     * Update clear button visibility based on field value
     */
    updateClearButtonVisibility(fieldName) {
        const clearButton = document.getElementById(`${fieldName}Clear`);
        if (!clearButton) return;
        
        let hasValue = false;
        
        switch (fieldName) {
            case 'preferredContact':
                const checkedRadio = document.querySelector('input[name="preferredContact"]:checked');
                hasValue = checkedRadio && checkedRadio.value;
                break;
                
            case 'elevationType':
                const elevationSelect = document.getElementById('elevationType');
                hasValue = elevationSelect && elevationSelect.value;
                break;
                
            case 'evacuationCenters':
                const config = this.getConfig();
                hasValue = config.evacuationCenters && config.evacuationCenters.length > 0;
                break;
                
            case 'resourcesOther':
                const resourcesOther = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
                hasValue = resourcesOther && resourcesOther.length > 0;
                break;
                
            default:
                const element = document.getElementById(fieldName);
                if (element) {
                    if (element.tagName === 'SELECT') {
                        hasValue = element.value && element.value !== '';
                    } else {
                        hasValue = element.value && element.value.trim() !== '';
                    }
                }
                break;
        }
        
        if (hasValue) {
            clearButton.classList.add('visible');
        } else {
            clearButton.classList.remove('visible');
        }
    }

    /**
     * Handle input for resources other (Enter key to add)
     */
    handleResourcesOtherInput(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.addResourcesOther();
        }
    }

    /**
     * Add a new custom resource
     */
    addResourcesOther() {
        const input = document.getElementById('resourcesOtherInput');
        const resourceName = input.value.trim();
        
        // Validation
        if (!resourceName) {
            this.showFieldError('resourcesOther', 'Resource name cannot be empty');
            return;
        }
        
        if (resourceName.length > 100) {
            this.showFieldError('resourcesOther', 'Resource name is too long (max 100 characters)');
            return;
        }
        
        // Get current resources from localStorage
        const currentResources = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
        
        // Check for duplicates (case-insensitive)
        if (currentResources.some(resource => resource.toLowerCase() === resourceName.toLowerCase())) {
            this.showFieldError('resourcesOther', 'This resource is already added');
            return;
        }
        
        // Add to array and save to localStorage
        currentResources.push(resourceName);
        localStorage.setItem('resourcesOther', JSON.stringify(currentResources));
        
        // Clear input and errors
        input.value = '';
        this.clearFieldError('resourcesOther');
        
        // Re-render the tags
        this.renderResourcesOtherTags();
        
        // Update asterisk and clear button visibility
        this.updateAsteriskVisibility('resourcesOther');
        this.updateClearButtonVisibility('resourcesOther');
        
        // Update preview
        this.updatePreview();
    }

    /**
     * Remove a custom resource
     */
    removeResourcesOther(resourceName) {
        const currentResources = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
        const updatedResources = currentResources.filter(resource => resource !== resourceName);
        
        localStorage.setItem('resourcesOther', JSON.stringify(updatedResources));
        
        // Re-render the tags
        this.renderResourcesOtherTags();
        
        // Update asterisk and clear button visibility
        this.updateAsteriskVisibility('resourcesOther');
        this.updateClearButtonVisibility('resourcesOther');
        
        // Update preview
        this.updatePreview();
        
        // Clear errors if we now have resources
        if (updatedResources.length > 0) {
            this.clearFieldError('resourcesOther');
        }
    }

    /**
     * Render resources other tags
     */
    renderResourcesOtherTags() {
        const currentResources = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
        const tagsContainer = document.getElementById('resourcesOtherTags');
        
        if (tagsContainer) {
            if (currentResources.length === 0) {
                // Set to empty string to trigger CSS :empty pseudo-selector
                tagsContainer.innerHTML = '';
            } else {
                tagsContainer.innerHTML = currentResources.map(resource => `
                    <span class="evacuation-center-tag">
                        ${resource}
                        <button type="button" class="remove-tag" onclick="configureComponent.removeResourcesOther('${resource.replace(/'/g, "\\'")}')">×</button>
                    </span>
                `).join('');
            }
        }
    }

    /**
     * Clear all custom resources
     */
    clearResourcesOther() {
        localStorage.removeItem('resourcesOther');
        this.renderResourcesOtherTags();
        this.updateClearButtonVisibility('resourcesOther');
        this.updateAsteriskVisibility('resourcesOther');
        this.updatePreview();
    }

    /**
     * Render contact info inputs based on selected preference
     */
    renderContactInfoInputs(config) {
        const contactMethod = config.preferredContact;
        if (!contactMethod) return '';
        
        const smsValue = config.smsNumber || '';
        const emailValue = config.emailAddress || '';
        
        switch (contactMethod) {
            case 'SMS':
                return `
                    <div class="contact-info-inputs">
                        <div class="contact-input-group">
                            <label for="smsNumber">SMS Number<span class="required-asterisk" id="smsNumberAsterisk">*</span></label>
                            <div class="input-with-clear">
                                <input type="tel" id="smsNumber" name="smsNumber" class="config-select" 
                                       value="${smsValue}" required placeholder="Enter 11-digit mobile number" 
                                       pattern="[0-9]{11}" maxlength="11" inputmode="numeric" />
                                <button type="button" class="clear-button" id="smsNumberClear" 
                                        onclick="configureComponent.clearField('smsNumber')" title="Clear field">×</button>
                            </div>
                            <div class="error-message" id="smsNumberError"></div>
                        </div>
                    </div>
                `;
                
            case 'Email':
                return `
                    <div class="contact-info-inputs">
                        <div class="contact-input-group">
                            <label for="emailAddress">Email Address<span class="required-asterisk" id="emailAddressAsterisk">*</span></label>
                            <div class="input-with-clear">
                                <input type="email" id="emailAddress" name="emailAddress" class="config-select" 
                                       value="${emailValue}" required placeholder="Enter email address" />
                                <button type="button" class="clear-button" id="emailAddressClear" 
                                        onclick="configureComponent.clearField('emailAddress')" title="Clear field">×</button>
                            </div>
                            <div class="error-message" id="emailAddressError"></div>
                        </div>
                    </div>
                `;
                
            case 'Both':
                return `
                    <div class="contact-info-inputs">
                        <div class="contact-inputs-row">
                            <div class="contact-input-group">
                                <label for="smsNumber">SMS Number<span class="required-asterisk" id="smsNumberAsterisk">*</span></label>
                                <div class="input-with-clear">
                                    <input type="tel" id="smsNumber" name="smsNumber" class="config-select" 
                                           value="${smsValue}" required placeholder="Enter 11-digit mobile number" 
                                           pattern="[0-9]{11}" maxlength="11" inputmode="numeric" />
                                    <button type="button" class="clear-button" id="smsNumberClear" 
                                            onclick="configureComponent.clearField('smsNumber')" title="Clear field">×</button>
                                </div>
                                <div class="error-message" id="smsNumberError"></div>
                            </div>
                            <div class="contact-input-group">
                                <label for="emailAddress">Email Address<span class="required-asterisk" id="emailAddressAsterisk">*</span></label>
                                <div class="input-with-clear">
                                    <input type="email" id="emailAddress" name="emailAddress" class="config-select" 
                                           value="${emailValue}" required placeholder="Enter email address" />
                                    <button type="button" class="clear-button" id="emailAddressClear" 
                                            onclick="configureComponent.clearField('emailAddress')" title="Clear field">×</button>
                                </div>
                                <div class="error-message" id="emailAddressError"></div>
                            </div>
                        </div>
                    </div>
                `;
                
            default:
                return '';
        }
    }

    /**
     * Attach event listeners to contact fields
     */
    attachContactFieldListeners() {
        const contactFields = ['smsNumber', 'emailAddress'];
        
        contactFields.forEach(fieldName => {
            const element = document.getElementById(fieldName);
            if (element) {
                element.addEventListener('input', () => {
                    this.clearFieldError(fieldName);
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                });
                element.addEventListener('change', () => {
                    this.clearFieldError(fieldName);
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                });
                
                // Special handling for SMS number - only allow numeric input
                if (fieldName === 'smsNumber') {
                    element.addEventListener('keypress', (e) => {
                        // Allow only numbers (0-9)
                        if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
                            e.preventDefault();
                        }
                    });
                    
                    element.addEventListener('paste', (e) => {
                        // Prevent pasting non-numeric content
                        e.preventDefault();
                        const paste = (e.clipboardData || window.clipboardData).getData('text');
                        if (/^[0-9]+$/.test(paste) && paste.length <= 11) {
                            element.value = paste;
                            element.dispatchEvent(new Event('input', { bubbles: true }));
                        }
                    });
                }
                
                // Initial check for asterisk and clear button visibility
                setTimeout(() => {
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                }, 100);
            }
        });
    }

    /**
     * Get contact info display for preview
     */
    getContactInfoDisplay(config) {
        if (!config.preferredContact) return '';
        
        const parts = [];
        
        if (config.preferredContact === 'SMS' || config.preferredContact === 'Both') {
            if (config.smsNumber) {
                parts.push(`SMS: ${config.smsNumber}`);
            }
        }
        
        if (config.preferredContact === 'Email' || config.preferredContact === 'Both') {
            if (config.emailAddress) {
                parts.push(`Email: ${config.emailAddress}`);
            }
        }
        
        return parts.length > 0 ? parts.join(', ') : '<span style="color:var(--text-muted)">Not provided</span>';
    }

    /**
     * Send configuration data to API
     */
    async sendConfigToAPI(config) {
        try {
            // Create a clean config object for API (exclude specified keys)
            const exportConfig = { ...config };
            
            // Remove the keys we don't want in the API payload
            delete exportConfig.lastUpdated;
            delete exportConfig.exportedAt;
            delete exportConfig.exportedBy;
            delete exportConfig.baranggayId; // Remove old baranggayId field
            
            logger.info('Sending configuration to API...');
            
            const response = await fetch('https://a3lpomwsglqdz5s5ofykgvsocq0mkudh.lambda-url.ap-southeast-1.on.aws/configuration', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(exportConfig)
            });
            
            if (response.ok) {
                logger.info('Configuration sent to API successfully');
            } else {
                logger.error('Failed to send configuration to API:', response.status, response.statusText);
            }
        } catch (error) {
            logger.error('Error sending configuration to API:', error);
        }
    }
}
