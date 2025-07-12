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
            'First Aid Kits', 'Generator', 'Food Supply', 'Rescue Equipment', 'Water Filtration', 'Satellite Phone', 'Other'
        ];
        this.languageOptions = ['English', 'Tagalog', 'Bisaya'];
    }

    /**
     * Build the configure page
     */
    render() {
        const config = this.getConfig();
        const isFirstTime = !config.lastUpdated;
        
        return `
            <div class="page-header" style="display: flex; justify-content: center; width: 100%;">
                <h1 class="config-header"><i class="material-icons">medical_services</i>Configuration</h1>
            </div>
            
            ${isFirstTime ? `` : ''}
            
            <div id="lastUpdatedDisplay" class="last-updated-display" style="display: ${config.lastUpdated ? 'block' : 'none'};">
                Last updated: ${config.lastUpdated}
            </div>
            <form id="configForm" autocomplete="off" class="config-sections" style="max-width: 1300px; margin:auto;">
                <div class="card-container">
                    <div class="card-enhanced">
                        <div class="card-header-enhanced">
                            <h3><i class="material-icons">location_city</i>Location Information</h3>
                        </div>
                        <div class="card-content-enhanced">
                            <div class="form-grid-2">
                                <div class="form-group-enhanced">
                                    <label for="municipality">City or Municipality<span class="required-asterisk" id="municipalityAsterisk">*</span></label>
                                    <div class="input-with-clear">
                                        <input type="text" id="municipality" name="municipality" class="config-select" value="${config.Municipality || ''}" required placeholder="Enter municipality/city name" />
                                        <button type="button" class="clear-button" id="municipalityClear" onclick="configureComponent.clearField('municipality')" title="Clear field">×</button>
                                    </div>
                                    <div class="error-message" id="municipalityError"></div>
                                </div>
                                <div class="form-group-enhanced">
                                    <label for="barangayName">Community Name<span class="required-asterisk" id="barangayNameAsterisk">*</span></label>
                                    <div class="input-with-clear">
                                        <input type="text" id="barangayName" name="barangayName" class="config-select" value="${config.barangay_name || ''}" required placeholder="Enter barangay name" />
                                        <button type="button" class="clear-button" id="barangayNameClear" onclick="configureComponent.clearField('barangayName')" title="Clear field">×</button>
                                    </div>
                                    <div class="error-message" id="barangayNameError"></div>
                                </div>
                            </div>
                            <div class="form-group-enhanced">
                                <label for="population">Total Residents<span class="required-asterisk" id="populationAsterisk">*</span></label>
                                <div class="input-with-clear">
                                    <input type="number" id="population" name="population" class="config-select" min="1" value="${config.population || ''}" required placeholder="Total population of the barangay" />
                                    <button type="button" class="clear-button" id="populationClear" onclick="configureComponent.clearField('population')" title="Clear field">×</button>
                                </div>
                                <div class="help-text">
                                    <i class="material-icons">info</i>
                                    Enter the total number of residents in your barangay
                                </div>
                                <div class="error-message" id="populationError"></div>
                            </div>
                        </div>
                    </div>
                
                    <div class="card-enhanced">
                        <div class="card-header-enhanced">
                            <h3><i class="material-icons">people</i>Population Demographics</h3>
                        </div>
                        <div class="card-content-enhanced">
                            <div class="form-grid-2">
                                <div class="form-group-enhanced">
                                    <label for="children">Children<span class="required-asterisk" id="childrenAsterisk">*</span></label>
                                    <div class="input-with-clear">
                                        <input type="number" id="children" name="children" class="config-select" min="0" value="${config.children || ''}" required placeholder="Number of children" />
                                        <button type="button" class="clear-button" id="childrenClear" onclick="configureComponent.clearField('children')" title="Clear field">×</button>
                                    </div>
                                    <div class="help-text">Ages 0-17</div>
                                    <div class="error-message" id="childrenError"></div>
                                </div>
                                <div class="form-group-enhanced">
                                    <label for="seniorCitizen">Senior Citizens<span class="required-asterisk" id="seniorCitizenAsterisk">*</span></label>
                                    <div class="input-with-clear">
                                        <input type="number" id="seniorCitizen" name="seniorCitizen" class="config-select" min="0" value="${config.seniorCitizen || ''}" required placeholder="Number of senior citizens" />
                                        <button type="button" class="clear-button" id="seniorCitizenClear" onclick="configureComponent.clearField('seniorCitizen')" title="Clear field">×</button>
                                    </div>
                                    <div class="help-text">Ages 60 and above</div>
                                    <div class="error-message" id="seniorCitizenError"></div>
                                </div>
                                <div class="form-group-enhanced">
                                    <label for="pregnant">Pregnant Women<span class="required-asterisk" id="pregnantAsterisk">*</span></label>
                                    <div class="input-with-clear">
                                        <input type="number" id="pregnant" name="pregnant" class="config-select" min="0" value="${config.pregnant || ''}" required placeholder="Number of pregnant women" />
                                        <button type="button" class="clear-button" id="pregnantClear" onclick="configureComponent.clearField('pregnant')" title="Clear field">×</button>
                                    </div>
                                    <div class="help-text">Currently pregnant residents</div>
                                    <div class="error-message" id="pregnantError"></div>
                                </div>
                                <div class="form-group-enhanced">
                                    <label for="pwd">People with Disabilities<span class="required-asterisk" id="pwdAsterisk">*</span></label>
                                    <div class="input-with-clear">
                                        <input type="number" id="pwd" name="pwd" class="config-select" min="0" value="${config.pwd || ''}" required placeholder="Number of PWDs" />
                                        <button type="button" class="clear-button" id="pwdClear" onclick="configureComponent.clearField('pwd')" title="Clear field">×</button>
                                    </div>
                                    <div class="help-text">Persons with disabilities</div>
                                    <div class="error-message" id="pwdError"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card-enhanced">
                        <div class="card-header-enhanced">
                            <h3><i class="material-icons">terrain</i>Environmental & Risk Assessment</h3>
                        </div>
                        <div class="card-content-enhanced">
                            <div class="form-grid-2">
                                <div class="form-group-enhanced">
                                    <label for="elevationType">Area Type<span class="required-asterisk" id="elevationTypeAsterisk">*</span></label>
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
                                <div class="form-group-enhanced">
                                    <label>Flood Risk<span class="required-asterisk" id="floodRiskAsterisk">*</span></label>
                                    <div class="flood-risk-container">
                                        <div class="select-with-clear">
                                            <select id="floodRisk" name="floodRisk" class="config-select" required>
                                                <option value="" disabled ${!config.floodRisk ? 'selected' : ''}>Choose risk level</option>
                                                ${this.floodRiskLevels.map(l => `<option value="${l}" ${config.floodRisk === l ? 'selected' : ''}>${l}</option>`).join('')}
                                            </select>
                                            <button type="button" class="select-clear-button" id="floodRiskClear" onclick="configureComponent.clearField('floodRisk')" title="Clear selection">×</button>
                                        </div>
                                        <div class="expandable-section" id="floodRiskSourceSection">
                                            <div class="expandable-header" onclick="configureComponent.toggleFloodRiskSource()">
                                                <div class="expandable-title">
                                                    <i class="material-icons">assessment</i>
                                                    Risk Assessment Source
                                                </div>
                                                <i class="material-icons expandable-toggle">keyboard_arrow_down</i>
                                            </div>
                                            <div class="expandable-content">
                                                <div class="flood-risk-source">
                                                    <input type="radio" id="floodSelf" name="floodRiskSource" value="self" ${config.floodRiskSource === 'self' ? 'checked' : ''} />
                                                    <label for="floodSelf">Self-assessed</label>
                                                    <input type="radio" id="floodGeo" name="floodRiskSource" value="georisk" ${config.floodRiskSource === 'georisk' ? 'checked' : ''} />
                                                    <label for="floodGeo">GeoRiskPH</label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="error-message" id="floodRiskError"></div>
                                </div>
                            </div>
                            <div class="card-section">
                                <div class="card-section-header">
                                    <i class="material-icons">local_hospital</i>
                                    <h4>Emergency Facilities</h4>
                                </div>
                                <div class="form-group-enhanced">
                                    <label for="evacuationCentersInput">Evacuation Centers</label>
                                    <div class="evacuation-centers-container">
                                        <input type="text" id="evacuationCentersInput" class="config-select evacuation-centers-input" 
                                               placeholder="Add evacuation centers by typing and pressing enter" 
                                               onkeydown="configureComponent.handleEvacuationCenterInput(event)" />
                                        <button type="button" class="evacuation-clear-button" id="evacuationCentersClear" onclick="configureComponent.clearEvacuationCenters()" title="Clear all centers">Clear All</button>
                                    </div>
                                    <div class="help-text">
                                        <i class="material-icons">info</i>
                                        List safe locations where residents can evacuate during emergencies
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
                            </div>
                        </div>
                    </div>
                    <div class="card-enhanced">
                        <div class="card-header-enhanced">
                            <h3><i class="material-icons">settings</i>Communication & Resources</h3>
                        </div>
                        <div class="card-content-enhanced">
                            <div class="card-section">
                                <div class="card-section-header">
                                    <i class="material-icons">contact_phone</i>
                                    <h4>Emergency Contact Settings</h4>
                                </div>
                                <div class="form-group-enhanced">
                                    <label>How to Contact You<span class="required-asterisk" id="preferredContactAsterisk">*</span></label>
                                    <div class="help-text">How should alerts be sent?</div>
                                    <button type="button" class="radio-group-clear" id="preferredContactClear" onclick="configureComponent.clearRadioGroup('preferredContact')" title="Clear selection">Clear</button>
                                    <div class="config-resource-grid" style="width:100%;margin-top:0.5rem;">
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
                                <div class="form-group-enhanced">
                                    <label for="languagePreference">Preferred Language<span class="required-asterisk" id="languagePreferenceAsterisk">*</span></label>
                                    <div class="select-with-clear">
                                        <select id="languagePreference" name="languagePreference" class="config-select" required>
                                            <option value="" disabled ${!config.languagePreference ? 'selected' : ''}>Select</option>
                                            ${this.languageOptions.map(l => `<option value="${l}" ${config.languagePreference === l ? 'selected' : ''}>${l}</option>`).join('')}
                                        </select>
                                        <button type="button" class="select-clear-button" id="languagePreferenceClear" onclick="configureComponent.clearField('languagePreference')" title="Clear selection">×</button>
                                    </div>
                                    <div class="help-text">Used for system alerts and messages</div>
                                    <div class="error-message" id="languagePreferenceError"></div>
                                </div>
                            </div>
                            
                            <div class="card-section">
                                <div class="card-section-header">
                                    <i class="material-icons">inventory</i>
                                    <h4>Emergency Resources</h4>
                                </div>
                                <div class="form-group-enhanced">
                                    <label>Available Emergency Supplies</label>
                                    <div class="help-text">Check all that apply to your barangay</div>
                                    <div class="config-resource-grid" style="width:100%;margin-top:0.5rem;">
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
                            </div>
                        </div>
                    </div>
                </div>
                <div class="action-buttons" style="display:flex;gap:1rem;margin-bottom:1.5rem;">
                    <button type="submit" class="btn btn-primary">
                        <i class="material-icons">save</i>
                        Save Configuration
                    </button>
                    <button type="button" id="clearConfigBtn" class="btn btn-outline">
                        <i class="material-icons">clear</i>
                        Clear Configuration
                    </button>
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
        window.configureComponent = this;
        
        const form = document.getElementById('configForm');
        const clearBtn = document.getElementById('clearConfigBtn');
        const previewBox = document.getElementById('configPreview');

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
                        this.renderResourcesOtherTags();
                    }
                } else if (e.target.value === 'Other' && !e.target.checked) {
                    if (resourcesOtherContainer) {
                        resourcesOtherContainer.innerHTML = '';
                    }
                }
            }
        });

        const updatePreview = () => {
            const config = this.getFormData();
            previewBox.innerHTML = this.getPreviewHTML(config);
        };
        form.addEventListener('input', updatePreview);
        form.addEventListener('change', updatePreview);
        updatePreview();

        // Auto-save draft
        this.setupAutoSave();

        // Add smart defaults
        this.applySmartDefaults();

        setTimeout(() => {
            const requiredFields = ['municipality', 'barangayName', 'population', 'children', 'seniorCitizen', 'pregnant', 'pwd', 'elevationType', 'floodRisk', 'preferredContact', 'languagePreference'];
            requiredFields.forEach(fieldName => {
                this.updateAsteriskVisibility(fieldName);
                this.updateClearButtonVisibility(fieldName);
            });
            this.updateClearButtonVisibility('evacuationCenters');
            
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
                        this.renderResourcesOtherTags();
                }
                this.updateClearButtonVisibility('resourcesOther');
            }
        }, 300);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const config = this.getFormData();
            if (!this.validateConfig(config, showNotification)) return;
            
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

        clearBtn.addEventListener('click', () => {
            if (confirm('Clear all configuration data?')) {
                localStorage.removeItem(this.storageKey);
                localStorage.removeItem('evacuationCenters');
                localStorage.removeItem('resourcesOther');
                form.reset();
                updatePreview();
                
                this.renderEvacuationCenterTags();
                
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
            localStorage.setItem(this.storageKey, JSON.stringify(config));
            
            if (config.evacuationCenters) {
                localStorage.setItem('evacuationCenters', JSON.stringify(config.evacuationCenters));
            }
            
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

    validateConfig(config, showNotification) {
        let isValid = true;
        this.clearAllErrors();

        const requiredFields = [
            { field: 'Municipality', message: 'City or Municipality is required' },
            { field: 'barangay_name', message: 'Community name is required' },
            { field: 'population', message: 'Total residents is required', validate: (val) => val && !isNaN(val) && Number(val) > 0 },
            { field: 'children', message: 'Number of children is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'seniorCitizen', message: 'Number of senior citizens is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'pregnant', message: 'Number of pregnant women is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'pwd', message: 'Number of PWDs is required', validate: (val) => val !== '' && !isNaN(val) && Number(val) >= 0 },
            { field: 'elevationType', message: 'Area type is required' },
            { field: 'floodRisk', message: 'Flood risk level is required' },
            { field: 'evacuationCenters', message: 'At least one evacuation center is required', validate: (val) => Array.isArray(val) && val.length > 0 },
            { field: 'preferredContact', message: 'Contact method is required' },
            { field: 'languagePreference', message: 'Preferred language is required' }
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
            this.showFieldError('population', 'Population breakdown cannot exceed total residents');
            isValid = false;
        }

        if (config.resourcesAvailable.includes('Other') && (!config.resourcesOther || !Array.isArray(config.resourcesOther) || config.resourcesOther.length === 0)) {
            showNotification('Please add at least one custom resource', 'error');
            isValid = false;
        }

        if (!isValid && showNotification) {
            showNotification('Please fix the validation errors before saving', 'error');
        }

        return isValid;
    }

    showFieldError(fieldName, message) {
        const errorDiv = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
        
        if (errorDiv) {
            errorDiv.innerHTML = `
                <i class="material-icons">error</i>
                ${message}
            `;
            errorDiv.style.display = 'flex';
        }
        
        if (inputElement) {
            inputElement.classList.add('error-state');
        }
    }

    clearAllErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.innerHTML = '';
            el.style.display = 'none';
        });
        document.querySelectorAll('.error-state').forEach(el => {
            el.classList.remove('error-state');
        });
    }

    attachValidationListeners() {
        const requiredFields = ['municipality', 'barangayName', 'population', 'children', 'seniorCitizen', 'pregnant', 'pwd', 'elevationType', 'floodRisk', 'preferredContact', 'languagePreference'];
        
        requiredFields.forEach(fieldName => {
            const element = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
            if (element) {
                element.addEventListener('input', () => {
                    this.clearFieldError(fieldName);
                    this.validateFieldRealTime(fieldName);
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                });
                element.addEventListener('change', () => {
                    this.clearFieldError(fieldName);
                    this.validateFieldRealTime(fieldName);
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                });
                element.addEventListener('blur', () => {
                    this.validateFieldRealTime(fieldName);
                });
                
                setTimeout(() => {
                    this.updateAsteriskVisibility(fieldName);
                    this.updateClearButtonVisibility(fieldName);
                }, 100);
            }
        });
        
        const radioButtons = document.querySelectorAll('input[name="preferredContact"]');
        radioButtons.forEach(radio => {
            radio.addEventListener('change', () => {
                this.clearFieldError('preferredContact');
                this.updateAsteriskVisibility('preferredContact');
                this.updateClearButtonVisibility('preferredContact');
            });
        });
        
        setTimeout(() => {
            const evacuationInput = document.getElementById('evacuationCentersInput');
            if (evacuationInput) {
                evacuationInput.addEventListener('input', () => {
                    this.updateClearButtonVisibility('evacuationCenters');
                });
                
                this.updateClearButtonVisibility('evacuationCenters');
            }
        }, 100);
        
        setTimeout(() => {
            requiredFields.forEach(fieldName => {
                this.updateAsteriskVisibility(fieldName);
                this.updateClearButtonVisibility(fieldName);
            });
            this.updateClearButtonVisibility('evacuationCenters');
        }, 200);
    }

    clearFieldError(fieldName) {
        const errorDiv = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
        
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
        
        if (inputElement) {
            inputElement.classList.remove('error-state');
        }
    }

    getPreviewHTML(config) {
        const contactInfo = this.getContactInfoDisplay(config);
        return `
            <ul style="list-style:none;padding:0;">
                <li><b>City:</b> ${config.Municipality || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Community:</b> ${config.barangay_name || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Total Residents:</b> ${config.population || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Children:</b> ${config.children || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Senior Citizens:</b> ${config.seniorCitizen || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Pregnant Women:</b> ${config.pregnant || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>People with Disabilities:</b> ${config.pwd || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Area Type:</b> ${config.elevationType || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                <li><b>Flood Risk:</b> ${config.floodRisk || '<span style="color:var(--text-muted)">N/A</span>'} (${config.floodRiskSource === 'georisk' ? 'GeoRiskPH' : 'Self-assessed'})</li>
                <li><b>Evacuation Centers:</b> ${config.evacuationCenters.length > 0 ? config.evacuationCenters.join(', ') : '<span style="color:var(--text-muted)">None entered yet</span>'}</li>
                <li><b>Contact Method:</b> ${config.preferredContact || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                ${contactInfo ? `<li><b>Contact Info:</b> ${contactInfo}</li>` : ''}
                <li><b>Emergency Supplies:</b> ${config.resourcesAvailable.length ? config.resourcesAvailable.join(', ') : '<span style="color:var(--text-muted)">None</span>'}${config.resourcesAvailable.includes('Other') && config.resourcesOther && config.resourcesOther.length > 0 ? ' (Additional: ' + config.resourcesOther.join(', ') + ')' : ''}</li>
                <li><b>Preferred Language:</b> ${config.languagePreference || '<span style="color:var(--text-muted)">N/A</span>'}</li>
                ${config.lastUpdated ? `<li><b>Last Updated:</b> ${config.lastUpdated}</li>` : ''}
            </ul>
        `;
    }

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

    handleEvacuationCenterInput(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.addEvacuationCenter();
        }
    }

    addEvacuationCenter() {
        const input = document.getElementById('evacuationCentersInput');
        const centerName = input.value.trim();
        
        if (!centerName) {
            this.showFieldError('evacuationCenters', 'Evacuation center name cannot be empty');
            return;
        }
        
        if (centerName.length > 100) {
            this.showFieldError('evacuationCenters', 'Evacuation center name is too long (max 100 characters)');
            return;
        }
        
        const currentCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        
        if (currentCenters.some(center => center.toLowerCase() === centerName.toLowerCase())) {
            this.showFieldError('evacuationCenters', 'This evacuation center is already added');
            return;
        }
        
        currentCenters.push(centerName);
        localStorage.setItem('evacuationCenters', JSON.stringify(currentCenters));
        
        input.value = '';
        this.clearFieldError('evacuationCenters');
        
        this.renderEvacuationCenterTags();
        
        this.updateAsteriskVisibility('evacuationCenters');
        this.updateClearButtonVisibility('evacuationCenters');
        
        this.updatePreview();
    }

    removeEvacuationCenter(centerName) {
        const currentCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
        const updatedCenters = currentCenters.filter(center => center !== centerName);
        
        localStorage.setItem('evacuationCenters', JSON.stringify(updatedCenters));
        
        this.renderEvacuationCenterTags();
        
        this.updateAsteriskVisibility('evacuationCenters');
        this.updateClearButtonVisibility('evacuationCenters');
        
        this.updatePreview();
        
        if (updatedCenters.length > 0) {
            this.clearFieldError('evacuationCenters');
        }
    }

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

    updatePreview() {
        const previewBox = document.getElementById('configPreview');
        if (previewBox) {
            const config = this.getFormData();
            previewBox.innerHTML = this.getPreviewHTML(config);
        }
    }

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

    clearField(fieldName) {
        const element = document.getElementById(fieldName);
        if (element) {
            if (element.tagName === 'SELECT') {
                element.selectedIndex = 0;
            } else {
                element.value = '';
            }
            
            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
            
            this.updateClearButtonVisibility(fieldName);
            
            this.updateAsteriskVisibility(fieldName);
            
            if (fieldName === 'elevationType') {
                const elevationDescription = document.getElementById('elevationDescription');
                if (elevationDescription) {
                    elevationDescription.textContent = '';
                }
            }
        }
    }

    clearRadioGroup(groupName) {
        const radioButtons = document.querySelectorAll(`input[name="${groupName}"]`);
        radioButtons.forEach(radio => {
            radio.checked = false;
        });
        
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
        
        this.updateAsteriskVisibility(groupName);
        
        if (radioButtons.length > 0) {
            radioButtons[0].dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    clearEvacuationCenters() {
        localStorage.removeItem('evacuationCenters');
        this.renderEvacuationCenterTags();
        this.updateClearButtonVisibility('evacuationCenters');
        this.updateAsteriskVisibility('evacuationCenters');
        this.updatePreview();
    }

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

    handleResourcesOtherInput(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            this.addResourcesOther();
        }
    }

    addResourcesOther() {
        const input = document.getElementById('resourcesOtherInput');
        const resourceName = input.value.trim();
        
        if (!resourceName) {
            this.showFieldError('resourcesOther', 'Resource name cannot be empty');
            return;
        }
        
        if (resourceName.length > 100) {
            this.showFieldError('resourcesOther', 'Resource name is too long (max 100 characters)');
            return;
        }
        
        const currentResources = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
        
        if (currentResources.some(resource => resource.toLowerCase() === resourceName.toLowerCase())) {
            this.showFieldError('resourcesOther', 'This resource is already added');
            return;
        }
        
        currentResources.push(resourceName);
        localStorage.setItem('resourcesOther', JSON.stringify(currentResources));
        
        input.value = '';
        this.clearFieldError('resourcesOther');
        
        this.renderResourcesOtherTags();
        
        this.updateAsteriskVisibility('resourcesOther');
        this.updateClearButtonVisibility('resourcesOther');
        
        this.updatePreview();
    }

    removeResourcesOther(resourceName) {
        const currentResources = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
        const updatedResources = currentResources.filter(resource => resource !== resourceName);
        
        localStorage.setItem('resourcesOther', JSON.stringify(updatedResources));
        
        this.renderResourcesOtherTags();
        
        this.updateAsteriskVisibility('resourcesOther');
        this.updateClearButtonVisibility('resourcesOther');
        
        this.updatePreview();
        
        if (updatedResources.length > 0) {
            this.clearFieldError('resourcesOther');
        }
    }

    renderResourcesOtherTags() {
        const currentResources = JSON.parse(localStorage.getItem('resourcesOther') || '[]');
        const tagsContainer = document.getElementById('resourcesOtherTags');
        
        if (tagsContainer) {
            if (currentResources.length === 0) {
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

    /**
     * Toggle flood risk source section
     */
    toggleFloodRiskSource() {
        const section = document.getElementById('floodRiskSourceSection');
        if (section) {
            section.classList.toggle('expanded');
        }
    }

    /**
     * Real-time field validation
     */
    validateFieldRealTime(fieldName) {
        const element = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
        if (!element) return;

        const value = element.value.trim();
        
        switch (fieldName) {
            case 'municipality':
            case 'barangayName':
                if (value.length > 0 && value.length < 2) {
                    this.showFieldError(fieldName, 'Must be at least 2 characters long');
                    return false;
                }
                break;
                
            case 'population':
                if (value && (!Number.isInteger(Number(value)) || Number(value) < 1)) {
                    this.showFieldError(fieldName, 'Must be a positive whole number');
                    return false;
                }
                break;
                
            case 'children':
            case 'seniorCitizen':
            case 'pregnant':
            case 'pwd':
                if (value && (!Number.isInteger(Number(value)) || Number(value) < 0)) {
                    this.showFieldError(fieldName, 'Must be a non-negative whole number');
                    return false;
                }
                
                // Check population breakdown doesn't exceed total
                if (value && this.shouldValidatePopulationBreakdown()) {
                    if (!this.validatePopulationBreakdown()) {
                        this.showFieldError('population', 'Population breakdown cannot exceed total residents');
                        return false;
                    }
                }
                break;
        }
        
        // Add success state for valid fields
        if (value && element.checkValidity()) {
            element.classList.add('success-state');
        } else {
            element.classList.remove('success-state');
        }
        
        return true;
    }

    /**
     * Check if population breakdown validation should run
     */
    shouldValidatePopulationBreakdown() {
        const totalPop = document.getElementById('population')?.value;
        return totalPop && !isNaN(totalPop) && Number(totalPop) > 0;
    }

    /**
     * Validate population breakdown
     */
    validatePopulationBreakdown() {
        const totalPop = Number(document.getElementById('population')?.value) || 0;
        const children = Number(document.getElementById('children')?.value) || 0;
        const seniors = Number(document.getElementById('seniorCitizen')?.value) || 0;
        const pregnant = Number(document.getElementById('pregnant')?.value) || 0;
        const pwd = Number(document.getElementById('pwd')?.value) || 0;
        
        return (children + seniors + pregnant + pwd) <= totalPop;
    }

    /**
     * Show success message for valid fields
     */
    showFieldSuccess(fieldName, message) {
        const errorDiv = document.getElementById(`${fieldName}Error`);
        const inputElement = document.getElementById(fieldName) || document.querySelector(`input[name="${fieldName}"]`) || document.querySelector(`select[name="${fieldName}"]`);
        
        if (errorDiv) {
            errorDiv.innerHTML = `
                <i class="material-icons">check_circle</i>
                ${message}
            `;
            errorDiv.className = 'success-message';
            errorDiv.style.display = 'flex';
        }
        
        if (inputElement) {
            inputElement.classList.add('success-state');
        }
    }

    /**
     * Setup auto-save functionality
     */
    setupAutoSave() {
        const form = document.getElementById('configForm');
        if (!form) return;

        let saveTimeout;
        const autoSaveDelay = 2000; // 2 seconds

        form.addEventListener('input', () => {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(() => {
                this.saveConfigDraft();
            }, autoSaveDelay);
        });
    }

    /**
     * Save configuration draft
     */
    saveConfigDraft() {
        try {
            const config = this.getFormData();
            config.isDraft = true;
            config.lastDraftSave = new Date().toISOString();
            
            localStorage.setItem('abda_configurationDraft', JSON.stringify(config));
            
            // Show subtle indication of auto-save
            this.showDraftSavedIndicator();
        } catch (error) {
            logger.error('Failed to save draft:', error);
        }
    }

    /**
     * Show draft saved indicator
     */
    showDraftSavedIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'draft-saved-indicator';
        indicator.innerHTML = `
            <i class="material-icons">cloud_done</i>
            Draft saved
        `;
        
        document.body.appendChild(indicator);
        
        setTimeout(() => indicator.classList.add('show'), 100);
        setTimeout(() => {
            indicator.classList.remove('show');
            setTimeout(() => indicator.remove(), 300);
        }, 2000);
    }

    /**
     * Apply smart defaults
     */
    applySmartDefaults() {
        const config = this.getConfig();
        
        // If this is a new configuration, apply smart defaults
        if (!config.lastUpdated) {
            // Default flood risk source to self-assessed
            const selfRadio = document.getElementById('floodSelf');
            if (selfRadio && !document.querySelector('input[name="floodRiskSource"]:checked')) {
                selfRadio.checked = true;
            }
            
            // Default language to English if not set
            const languageSelect = document.getElementById('languagePreference');
            if (languageSelect && !languageSelect.value) {
                languageSelect.value = 'English';
            }
            
            // Pre-populate some common evacuation centers
            const evacuationCenters = JSON.parse(localStorage.getItem('evacuationCenters') || '[]');
            if (evacuationCenters.length === 0) {
                this.suggestEvacuationCenters();
            }
        }
        
        // Load draft if available
        this.loadConfigDraft();
    }

    /**
     * Suggest common evacuation centers
     */
    suggestEvacuationCenters() {
        const suggestions = [
            'Barangay Hall',
            'Elementary School',
            'Community Center',
            'Covered Court'
        ];
        
        const suggestionDiv = document.createElement('div');
        suggestionDiv.className = 'evacuation-suggestions';
        suggestionDiv.innerHTML = `
            <div class="suggestion-header">
                <i class="material-icons">lightbulb</i>
                <span>Suggested evacuation centers:</span>
            </div>
            <div class="suggestion-buttons">
                ${suggestions.map(center => `
                    <button type="button" class="btn btn-sm btn-outline suggestion-btn" onclick="configureComponent.addSuggestedCenter('${center}')">
                        <i class="material-icons">add</i>
                        ${center}
                    </button>
                `).join('')}
            </div>
        `;
        
        const evacuationContainer = document.querySelector('.evacuation-centers-container');
        if (evacuationContainer) {
            evacuationContainer.appendChild(suggestionDiv);
        }
    }

    /**
     * Add suggested evacuation center
     */
    addSuggestedCenter(centerName) {
        const input = document.getElementById('evacuationCentersInput');
        if (input) {
            input.value = centerName;
            this.addEvacuationCenter();
            
            // Remove the suggestion button
            const suggestionBtn = document.querySelector(`.suggestion-btn[onclick*="${centerName}"]`);
            if (suggestionBtn) {
                suggestionBtn.remove();
            }
        }
    }

    /**
     * Load configuration draft
     */
    loadConfigDraft() {
        try {
            const draft = localStorage.getItem('abda_configurationDraft');
            if (draft) {
                const draftConfig = JSON.parse(draft);
                const lastSave = new Date(draftConfig.lastDraftSave);
                const daysSinceLastSave = (Date.now() - lastSave.getTime()) / (1000 * 60 * 60 * 24);
                
                // Only load draft if it's less than 7 days old
                if (daysSinceLastSave < 7) {
                    this.showDraftRecoveryPrompt(draftConfig);
                } else {
                    localStorage.removeItem('abda_configurationDraft');
                }
            }
        } catch (error) {
            logger.error('Failed to load draft:', error);
        }
    }

    /**
     * Show draft recovery prompt
     */
    showDraftRecoveryPrompt(draftConfig) {
        const prompt = document.createElement('div');
        prompt.className = 'draft-recovery-prompt';
        prompt.innerHTML = `
            <div class="prompt-content">
                <div class="prompt-header">
                    <i class="material-icons">restore</i>
                    <h3>Draft Found</h3>
                </div>
                <p>We found an unsaved draft from ${new Date(draftConfig.lastDraftSave).toLocaleDateString()}. Would you like to restore it?</p>
                <div class="prompt-actions">
                    <button class="btn btn-primary" onclick="configureComponent.restoreDraft()">
                        <i class="material-icons">restore</i>
                        Restore Draft
                    </button>
                    <button class="btn btn-outline" onclick="configureComponent.dismissDraft()">
                        <i class="material-icons">delete</i>
                        Discard Draft
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(prompt);
        setTimeout(() => prompt.classList.add('show'), 100);
    }

    /**
     * Restore draft configuration
     */
    restoreDraft() {
        try {
            const draft = JSON.parse(localStorage.getItem('abda_configurationDraft'));
            if (draft) {
                // Remove draft flags
                delete draft.isDraft;
                delete draft.lastDraftSave;
                
                // Populate form with draft data
                this.populateFormWithConfig(draft);
                
                // Remove draft from storage
                localStorage.removeItem('abda_configurationDraft');
                
                // Remove prompt
                this.removeDraftPrompt();
                
                logger.info('Draft restored successfully');
            }
        } catch (error) {
            logger.error('Failed to restore draft:', error);
        }
    }

    /**
     * Dismiss draft
     */
    dismissDraft() {
        localStorage.removeItem('abda_configurationDraft');
        this.removeDraftPrompt();
    }

    /**
     * Remove draft prompt
     */
    removeDraftPrompt() {
        const prompt = document.querySelector('.draft-recovery-prompt');
        if (prompt) {
            prompt.classList.remove('show');
            setTimeout(() => prompt.remove(), 300);
        }
    }

    /**
     * Populate form with configuration data
     */
    populateFormWithConfig(config) {
        // Populate basic fields
        Object.keys(config).forEach(key => {
            const element = document.getElementById(key) || document.querySelector(`input[name="${key}"]`) || document.querySelector(`select[name="${key}"]`);
            if (element && config[key]) {
                element.value = config[key];
            }
        });
        
        // Handle special fields
        if (config.floodRiskSource) {
            const radio = document.querySelector(`input[name="floodRiskSource"][value="${config.floodRiskSource}"]`);
            if (radio) radio.checked = true;
        }
        
        if (config.preferredContact) {
            const radio = document.querySelector(`input[name="preferredContact"][value="${config.preferredContact}"]`);
            if (radio) radio.checked = true;
        }
        
        if (config.resourcesAvailable) {
            config.resourcesAvailable.forEach(resource => {
                const checkbox = document.querySelector(`input[name="resourcesAvailable"][value="${resource}"]`);
                if (checkbox) checkbox.checked = true;
            });
        }
        
        // Update UI elements
        this.updatePreview();
        this.renderEvacuationCenterTags();
        this.renderResourcesOtherTags();
    }
}
