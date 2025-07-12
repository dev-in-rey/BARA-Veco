import { logger } from '../utils/logger.js';

export class Reports {
    constructor(user) {
        this.user = user;
        this.reports = [];
        this.filteredReports = [];
        this.currentPage = 1;
        this.itemsPerPage = 10;
        this.sortField = null;
        this.sortDirection = 'asc';
        this.submittedStates = new Map(); // Track submitted states per assessmentId
    }

    render() {
        return `
            <div class="page-header">
                <h1 class="config-header"><i class="material-icons">assessment</i> Disaster Reports</h1>
            </div>
            <div class="table-container">
                <div class="table-header">
                    <h2 class="table-title">Disaster Reports</h2>
                    <div class="table-actions">
                        <button id="refreshReports" class="btn btn-primary btn-refresh" aria-label="Refresh reports data">
                            <span class="btn-icon">
                                <i class="material-icons">refresh</i>
                            </span>
                            <span class="btn-text">Refresh Data</span>
                            <span class="btn-loading" style="display: none;">
                                <span class="spinner"></span>
                            </span>
                        </button>
                    </div>
                </div>
                
                <div class="table-filters">
                    <select id="filterRiskLevel" class="table-filter">
                        <option value="all">All Risk Levels</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                    <select id="filterStatus" class="table-filter">
                        <option value="all">All Status</option>
                        <option value="Approved">Approved</option>
                        <option value="Pending">Pending</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                <div id="reportsTable" class="reports-table">
                    <div class="table-loading">
                        <div class="loading-spinner"></div>
                        <p>Loading reports...</p>
                    </div>
                </div>
                
                <div id="paginationContainer" class="table-pagination" style="display: none;">
                    <div class="pagination-info">
                        <span id="paginationInfo">Showing 0 - 0 of 0 reports</span>
                    </div>
                    <div class="pagination-controls">
                        <button id="firstPageBtn" class="pagination-btn" disabled>
                            <i class="material-icons">first_page</i>
                        </button>
                        <button id="prevPageBtn" class="pagination-btn" disabled>
                            <i class="material-icons">chevron_left</i>
                        </button>
                        <span id="pageNumbers" class="page-numbers"></span>
                        <button id="nextPageBtn" class="pagination-btn" disabled>
                            <i class="material-icons">chevron_right</i>
                        </button>
                        <button id="lastPageBtn" class="pagination-btn" disabled>
                            <i class="material-icons">last_page</i>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Modal for Report Details -->
            <div id="reportModal" class="modal-overlay">
                <div class="modal-container">
                    <div class="modal-header">
                        <h2 id="modalTitle">Report Details</h2>
                        <button id="closeModal" class="modal-close">
                            <i class="material-icons">close</i>
                        </button>
                    </div>
                    <div class="modal-content" id="modalContent">
                        <!-- Report details will be populated here -->
                    </div>
                </div>
            </div>
        `;
    }

    attachEventListeners(showNotification) {
        window.reportsInstance = this;

        this.loadReports();

        const refreshBtn = document.getElementById('refreshReports');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.showRefreshLoading(true);
                this.loadReports().finally(() => {
                    this.showRefreshLoading(false);
                });
            });
        }

        const filterRiskLevel = document.getElementById('filterRiskLevel');
        const filterStatus = document.getElementById('filterStatus');

        if (filterRiskLevel) {
            filterRiskLevel.addEventListener('change', () => this.applyFilters());
        }
        if (filterStatus) {
            filterStatus.addEventListener('change', () => this.applyFilters());
        }

        this.attachPaginationEventListeners();

        const modal = document.getElementById('reportModal');
        const closeModal = document.getElementById('closeModal');

        if (closeModal) {
            closeModal.addEventListener('click', () => this.closeModal());
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    attachPaginationEventListeners() {
        const firstPageBtn = document.getElementById('firstPageBtn');
        const prevPageBtn = document.getElementById('prevPageBtn');
        const nextPageBtn = document.getElementById('nextPageBtn');
        const lastPageBtn = document.getElementById('lastPageBtn');

        if (firstPageBtn) {
            firstPageBtn.addEventListener('click', () => this.goToPage(1));
        }
        if (prevPageBtn) {
            prevPageBtn.addEventListener('click', () => this.goToPage(this.currentPage - 1));
        }
        if (nextPageBtn) {
            nextPageBtn.addEventListener('click', () => this.goToPage(this.currentPage + 1));
        }
        if (lastPageBtn) {
            lastPageBtn.addEventListener('click', () => {
                const totalPages = this.getTotalPages();
                this.goToPage(totalPages);
            });
        }
    }

    async loadReports() {
        try {
            const tableContainer = document.getElementById('reportsTable');
            if (!tableContainer) return;

            tableContainer.innerHTML = `
                <div class="skeleton-table">
                    <div class="skeleton-table-header">
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-text"></div>
                    </div>
                    ${Array(5).fill(0).map(() => `
                        <div class="skeleton-table-row">
                            <div class="skeleton skeleton-table-cell"></div>
                            <div class="skeleton skeleton-table-cell"></div>
                            <div class="skeleton skeleton-table-cell"></div>
                            <div class="skeleton skeleton-table-cell"></div>
                            <div class="skeleton skeleton-button"></div>
                        </div>
                    `).join('')}
                </div>
            `;

            const paginationContainer = document.getElementById('paginationContainer');
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
            }

            try {
                const response = await fetch('https://kacj5oyomrsbkoxndp2h6k56tq0okcuo.lambda-url.ap-southeast-1.on.aws/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                    },
                    body: JSON.stringify({
                        "id": "1",
                        "method": "get"
                    })
                });

                logger.info('Response status:', response.status);
                logger.info('Response headers:', response.headers);

                if (!response.ok) {
                    // Handle specific error cases
                    if (response.status === 502) {
                        logger.warn('Server temporarily unavailable (502). Loading sample data...');
                        this.loadSampleData();
                        this.showInfoMessage('Server temporarily unavailable. Showing sample data for demonstration.');
                        return;
                    }
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                logger.info('API Response:', data);

                // Debug: Log the structure of the first report to see available fields
                if (data && data.length > 0) {
                    console.log('First report structure:', data[0]);
                    console.log('Available fields:', Object.keys(data[0]));
                } else if (data && typeof data === 'object') {
                    console.log('Single report structure:', data);
                    console.log('Available fields:', Object.keys(data));
                }

                if (Array.isArray(data)) {
                    this.reports = data.map((report, index) => this.normalizeReportData(report, index));
                } else if (data && Array.isArray(data.reports)) {
                    this.reports = data.reports.map((report, index) => this.normalizeReportData(report, index));
                } else if (data && typeof data === 'object') {
                    this.reports = [this.normalizeReportData(data, 0)];
                } else {
                    throw new Error('Invalid API response format');
                }

                // If no reports were found, add sample data for testing
                if (this.reports.length === 0) {
                    console.log('No reports found in API response, loading sample data');
                    this.loadSampleData();
                    this.showInfoMessage('No reports found in database. Showing sample data for demonstration.');
                    return;
                }

                this.filteredReports = [...this.reports];
                this.currentPage = 1; // Reset to first page
                this.renderTable();
                this.updatePagination();

            } catch (fetchError) {
                logger.error('Fetch error:', fetchError);
                // Fallback to sample data on any fetch error
                this.loadSampleData();
                this.showInfoMessage('Unable to connect to server. Showing sample data for demonstration.');
            }

        } catch (error) {
            logger.error('Error loading reports:', error);
            // Final fallback
            this.loadSampleData();
            this.showInfoMessage('Error loading reports. Showing sample data for demonstration.');
        }
    }

    loadSampleData() {
        console.log('Loading sample data for demonstration');
        const sampleReports = this.getSampleReports();
        this.reports = sampleReports.map((report, index) => this.normalizeReportData(report, index));
        this.filteredReports = [...this.reports];
        this.currentPage = 1;
        this.renderTable();
        this.updatePagination();
    }

    showInfoMessage(message) {
        // Remove any existing info banners
        const existingBanner = document.querySelector('.info-banner');
        if (existingBanner) {
            existingBanner.remove();
        }

        // Create new info banner
        const banner = document.createElement('div');
        banner.className = 'info-banner';
        banner.innerHTML = `
            <div class="info-banner-content">
                <i class="material-icons">info</i>
                <span>${message}</span>
                <button class="info-banner-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="material-icons">close</i>
                </button>
            </div>
        `;

        // Insert at the top of the reports container
        const reportsContainer = document.querySelector('.table-container');
        if (reportsContainer) {
            reportsContainer.insertBefore(banner, reportsContainer.firstChild);
        }
    }

    getCurrentPageData() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        return this.filteredReports.slice(startIndex, endIndex);
    }

    getTotalPages() {
        return Math.ceil(this.filteredReports.length / this.itemsPerPage);
    }

    goToPage(pageNumber) {
        const totalPages = this.getTotalPages();
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            this.currentPage = pageNumber;
            this.renderTable();
            this.updatePagination();
        }
    }

    renderTable() {
        const tableContainer = document.getElementById('reportsTable');
        if (!tableContainer) return;

        if (this.filteredReports.length === 0) {
            tableContainer.innerHTML = `
                <div class="table-empty">
                    <i class="material-icons">inbox</i>
                    <p>No reports found</p>
                </div>
            `;
            const paginationContainer = document.getElementById('paginationContainer');
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
            }
            return;
        }

        const currentPageData = this.getCurrentPageData();

        const tableHTML = `
            <table class="table-enhanced">
                <thead>
                    <tr>
                        <th class="sortable" data-sort="assessmentId">
                            Assessment ID
                            <i class="material-icons sort-icon">arrow_downward</i>
                        </th>
                        <th class="sortable" data-sort="riskLevel">
                            Risk Level
                            <i class="material-icons sort-icon">arrow_downward</i>
                        </th>
                        <th class="sortable" data-sort="timeStamp">
                            Timestamp
                            <i class="material-icons sort-icon">arrow_downward</i>
                        </th>
                        <th class="sortable" data-sort="status">
                            Status
                            <i class="material-icons sort-icon">arrow_downward</i>
                        </th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${currentPageData.map(report => `
                        <tr>
                            <td>
                                <button class="id-link" data-id="${report.assessmentId || 'N/A'}">
                                    ${report.assessmentId || 'N/A'}
                                </button>
                            </td>
                            <td>
                                <span class="risk-badge risk-${(report.riskLevel || 'Unknown').toLowerCase()}">
                                    ${report.riskLevel || 'Unknown'}
                                </span>
                            </td>
                            <td>${report.timeStamp ? this.formatTimestamp(report.timeStamp) : 'N/A'}</td>
                            <td>
                                <span class="status-badge status-${(report.status || 'Unknown').toLowerCase()}">
                                    ${report.status || 'Unknown'}
                                </span>
                            </td>
                            <td>
                                <div class="action-buttons">
                                    <button class="btn btn-sm btn-outline btn-view-details" 
                                            data-id="${report.assessmentId || 'N/A'}" 
                                            aria-label="View details for assessment ${report.assessmentId || 'N/A'}"
                                            title="View full report details">
                                        <i class="material-icons">visibility</i>
                                        Details
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        tableContainer.innerHTML = tableHTML;

        // Add sorting functionality
        const sortableHeaders = tableContainer.querySelectorAll('.sortable');
        sortableHeaders.forEach(header => {
            header.addEventListener('click', (e) => {
                const sortField = e.currentTarget.dataset.sort;
                this.sortReports(sortField);
            });
        });

        const idLinks = tableContainer.querySelectorAll('.id-link');
        const viewDetailsButtons = tableContainer.querySelectorAll('.btn-view-details');

        idLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const id = e.target.dataset.id;
                this.showReportModal(id);
            });
        });

        viewDetailsButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const buttonElement = e.target.closest('.btn-view-details');
                const id = buttonElement.dataset.id;
                this.enhancedShowReportModal(id, buttonElement);
            });
        });

        const paginationContainer = document.getElementById('paginationContainer');
        if (paginationContainer) {
            paginationContainer.style.display = 'flex';
        }
    }

    updatePagination() {
        const totalPages = this.getTotalPages();
        const startIndex = (this.currentPage - 1) * this.itemsPerPage + 1;
        const endIndex = Math.min(this.currentPage * this.itemsPerPage, this.filteredReports.length);

        const paginationInfo = document.getElementById('paginationInfo');
        if (paginationInfo) {
            paginationInfo.textContent = `Showing ${startIndex} - ${endIndex} of ${this.filteredReports.length} reports`;
        }

        const firstPageBtn = document.getElementById('firstPageBtn');
        const prevPageBtn = document.getElementById('prevPageBtn');
        const nextPageBtn = document.getElementById('nextPageBtn');
        const lastPageBtn = document.getElementById('lastPageBtn');

        if (firstPageBtn) firstPageBtn.disabled = this.currentPage === 1;
        if (prevPageBtn) prevPageBtn.disabled = this.currentPage === 1;
        if (nextPageBtn) nextPageBtn.disabled = this.currentPage === totalPages;
        if (lastPageBtn) lastPageBtn.disabled = this.currentPage === totalPages;

        this.updatePageNumbers(totalPages);
    }

    updatePageNumbers(totalPages) {
        const pageNumbers = document.getElementById('pageNumbers');
        if (!pageNumbers) return;

        let pagesHTML = '';
        const maxVisiblePages = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        // Adjust start page if we're near the end
        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        if (startPage > 1) {
            pagesHTML += `<button class="page-number-btn" data-page="1">1</button>`;
            if (startPage > 2) {
                pagesHTML += `<span class="page-ellipsis">...</span>`;
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            const isActive = i === this.currentPage ? 'active' : '';
            pagesHTML += `<button class="page-number-btn ${isActive}" data-page="${i}">${i}</button>`;
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pagesHTML += `<span class="page-ellipsis">...</span>`;
            }
            pagesHTML += `<button class="page-number-btn" data-page="${totalPages}">${totalPages}</button>`;
        }

        pageNumbers.innerHTML = pagesHTML;

        // Add click listeners to page number buttons
        const pageNumberButtons = pageNumbers.querySelectorAll('.page-number-btn');
        pageNumberButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const page = parseInt(e.target.dataset.page);
                this.goToPage(page);
            });
        });
    }

    /**
     * Apply filters to the reports
     */
    applyFilters() {
        const riskFilter = document.getElementById('filterRiskLevel').value;
        const statusFilter = document.getElementById('filterStatus').value;

        this.filteredReports = this.reports.filter(report => {
            const matchesRisk = riskFilter === 'all' || report.riskLevel === riskFilter;
            const matchesStatus = statusFilter === 'all' || report.status === statusFilter;

            return matchesRisk && matchesStatus;
        });

        this.currentPage = 1;
        this.renderTable();
        this.updatePagination();
    }
    


    showReportModal(id) {
        const report = this.reports.find(r => r.assessmentId === id);
        if (!report) return;

        const modal = document.getElementById('reportModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');

        modalTitle.textContent = `Report Details - Assessment ID: ${report.assessmentId}`;

        modalContent.innerHTML = `
            <div class="report-details">
                <div class="detail-section">
                    <h3><i class="material-icons">info</i> Basic Information</h3>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <label>Assessment ID:</label>
                            <span>${report.assessmentId || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Report ID:</label>
                            <span>${report.uniqueIdentifier || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Risk Level:</label>
                            <span class="risk-badge risk-${(report.riskLevel || 'unknown').toLowerCase()}">${report.riskLevel || 'Unknown'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Status:</label>
                            <span class="status-badge status-${(report.status || 'unknown').toLowerCase()}">${report.status || 'Unknown'}</span>
                        </div>

                        <div class="detail-item">
                            <label>Signal Level:</label>
                            <span class="signal-level">${report.signalLevel || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Population Affected:</label>
                            <span>${report.population ? parseInt(report.population).toLocaleString() : 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Elevation:</label>
                            <span>${report.elevation || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Flood Risk:</label>
                            <span class="risk-badge risk-${(report.floodRisk || 'unknown').toLowerCase()}">${report.floodRisk || 'Unknown'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Timestamp:</label>
                            <span>${report.timeStamp ? this.formatTimestamp(report.timeStamp) : 'N/A'}</span>
                        </div>
                    </div>
                </div>

                ${report.situationSummary ? `
                <div class="detail-section">
                    <h3><i class="material-icons">description</i> Situation Summary</h3>
                    <div class="detail-content">
                        <p>${report.situationSummary}</p>
                    </div>
                </div>
                ` : ''}

                ${report.citizenAlertText ? `
                <div class="detail-section">
                    <h3><i class="material-icons">campaign</i> Citizen Alert</h3>
                    <div class="detail-content alert-text">
                        <p>${report.citizenAlertText}</p>
                    </div>
                </div>
                ` : ''}

                ${report.lguActionPlan && report.lguActionPlan.length > 0 ? `
                <div class="detail-section">
                    <h3><i class="material-icons">assignment</i> LGU Action Plan</h3>
                    <div class="detail-content">
                        <ul class="action-list">
                            ${report.lguActionPlan.map(action => `<li>${action}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                ` : ''}

                ${report.resourcesAvailable && report.resourcesAvailable.length > 0 ? `
                <div class="detail-section">
                    <h3><i class="material-icons">inventory</i> Available Resources</h3>
                    <div class="detail-content">
                        <div class="resource-tags">
                            ${report.resourcesAvailable.map(resource => `
                                <span class="resource-tag">${resource}</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
                ` : ''}
                
                <div class="modal-actions">
                    ${this.renderModalActions(report)}
                </div>
            </div>
        `;

        modal.style.display = 'flex';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Add event listeners for the buttons only if they exist (status is "Pending")
        const acceptBtn = document.getElementById('acceptBtn');
        const rejectBtn = document.getElementById('rejectBtn');
        
        if (acceptBtn) {
            acceptBtn.addEventListener('click', (e) => {
                const assessmentId = e.target.closest('button').dataset.assessmentId;
                this.handleAcceptAction(assessmentId);
            });
        }
        
        if (rejectBtn) {
            rejectBtn.addEventListener('click', (e) => {
                const assessmentId = e.target.closest('button').dataset.assessmentId;
                this.handleRejectAction(assessmentId);
            });
        }
    }

    closeModal() {
        const modal = document.getElementById('reportModal');
        if (modal) {
            modal.style.display = 'none';
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    formatTimestamp(timestamp) {
        if (!timestamp) return 'N/A';
        
        try {
            const date = new Date(timestamp);
            if (isNaN(date.getTime())) return 'Invalid Date';
            
            return date.toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
        } catch (error) {
            logger.error('Error formatting timestamp:', error);
            return 'Invalid Date';
        }
    }

    showRefreshLoading(isLoading) {
        const refreshBtn = document.getElementById('refreshReports');
        
        if (refreshBtn) {
            refreshBtn.disabled = isLoading;
            refreshBtn.classList.toggle('loading', isLoading);
            
            if (isLoading) {
                refreshBtn.innerHTML = `
                    <div class="loading-spinner loading-spinner-sm"></div>
                    Loading...
                `;
            } else {
                refreshBtn.innerHTML = `
                    <i class="material-icons">refresh</i>
                    Refresh Data
                `;
            }
        }
    }

    enhancedShowReportModal(id, buttonElement) {
        if (buttonElement) {
            buttonElement.classList.add('loading');
            buttonElement.disabled = true;
        }
        
        setTimeout(() => {
            this.showReportModal(id);
            if (buttonElement) {
                buttonElement.classList.remove('loading');
                buttonElement.disabled = false;
            }
        }, 150);
    }

    async handleAcceptAction(assessmentId) {
        console.log('Accept action triggered for:', assessmentId);
        
        // Find the report
        const report = this.reports.find(r => r.assessmentId === assessmentId);
        if (!report) {
            console.error('Report not found:', assessmentId);
            return;
        }
        
        try {
            // Show loading state
            this.setButtonLoadingState(assessmentId, true);
            
            // Make POST request with dynamic identifiers
            const response = await fetch('https://kacj5oyomrsbkoxndp2h6k56tq0okcuo.lambda-url.ap-southeast-1.on.aws/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    "method": "post",
                    "uniqueIdentifier": report.uniqueIdentifier || "1",
                    "assessmentId": report.assessmentId || "1",
                    "status": "Approved"
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            // Update the report status
            this.updateReportStatus(assessmentId, 'Approved');
            
            // Show submitted state
            this.setButtonSubmittedState(assessmentId, 'Approved');
            
        } catch (error) {
            console.error('Error approving report:', error);
            // Handle error gracefully
            this.setButtonLoadingState(assessmentId, false);
            alert('Error approving report. Please try again.');
        }
    }

    async handleRejectAction(assessmentId) {
        console.log('Reject action triggered for:', assessmentId);
        
        // Find the report
        const report = this.reports.find(r => r.assessmentId === assessmentId);
        if (!report) {
            console.error('Report not found:', assessmentId);
            return;
        }
        
        try {
            // Show loading state
            this.setButtonLoadingState(assessmentId, true);
            
            // Make POST request with dynamic identifiers
            const response = await fetch('https://kacj5oyomrsbkoxndp2h6k56tq0okcuo.lambda-url.ap-southeast-1.on.aws/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    "method": "post",
                    "uniqueIdentifier": report.uniqueIdentifier || "1",
                    "assessmentId": report.assessmentId || "1",
                    "status": "Rejected"
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            // Update the report status
            this.updateReportStatus(assessmentId, 'Rejected');
            
            // Show submitted state
            this.setButtonSubmittedState(assessmentId, 'Rejected');
            
        } catch (error) {
            console.error('Error rejecting report:', error);
            // Handle error gracefully
            this.setButtonLoadingState(assessmentId, false);
            alert('Error rejecting report. Please try again.');
        }
    }

    updateReportStatus(assessmentId, newStatus) {
        // Update in reports array
        const reportIndex = this.reports.findIndex(r => r.assessmentId === assessmentId);
        if (reportIndex !== -1) {
            this.reports[reportIndex].status = newStatus;
        }
        
        // Update in filtered reports
        const filteredIndex = this.filteredReports.findIndex(r => r.assessmentId === assessmentId);
        if (filteredIndex !== -1) {
            this.filteredReports[filteredIndex].status = newStatus;
        }
        
        // Re-render the table to show updated status
        this.renderTable();
        this.updatePagination();
    }

    setButtonLoadingState(assessmentId, isLoading) {
        const acceptBtn = document.getElementById('acceptBtn');
        const rejectBtn = document.getElementById('rejectBtn');
        
        if (acceptBtn && rejectBtn) {
            if (isLoading) {
                acceptBtn.disabled = true;
                rejectBtn.disabled = true;
                acceptBtn.innerHTML = '<div class="loading-spinner loading-spinner-sm"></div> Processing...';
                rejectBtn.innerHTML = '<div class="loading-spinner loading-spinner-sm"></div> Processing...';
            } else {
                acceptBtn.disabled = false;
                rejectBtn.disabled = false;
                acceptBtn.innerHTML = '<i class="material-icons">check</i> Accept';
                rejectBtn.innerHTML = '<i class="material-icons">close</i> Reject';
            }
        }
    }

    setButtonSubmittedState(assessmentId, action) {
        // Mark this assessmentId as submitted
        this.submittedStates.set(assessmentId, {
            action: action,
            timestamp: new Date().toISOString()
        });
        
        const modalActions = document.querySelector('.modal-actions');
        if (modalActions) {
            modalActions.innerHTML = `
                <div class="submitted-state">
                    <i class="material-icons">check_circle</i>
                    <span>Submitted</span>
                </div>
            `;
        }
    }

    renderModalActions(report) {
        // Check if this specific assessmentId has been submitted
        if (this.submittedStates.has(report.assessmentId) || 
            (report.status && report.status.toLowerCase() !== 'pending')) {
            return `
                <div class="submitted-state">
                    <i class="material-icons">check_circle</i>
                    <span>Submitted</span>
                </div>
            `;
        }
        
        // If status is "Pending" and not submitted, show the action buttons
        return `
            <button class="btn btn-success" id="acceptBtn" data-assessment-id="${report.assessmentId}">
                <i class="material-icons">check</i>
                Accept
            </button>
            <button class="btn btn-danger" id="rejectBtn" data-assessment-id="${report.assessmentId}">
                <i class="material-icons">close</i>
                Reject
            </button>
        `;
    }
    

    
    sortReports(field) {
        if (!this.sortField || this.sortField !== field) {
            this.sortField = field;
            this.sortDirection = 'asc';
        } else {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        }
        
        this.filteredReports.sort((a, b) => {
            let aValue = a[field];
            let bValue = b[field];
            
            // Handle different data types
            if (field === 'timeStamp') {
                aValue = new Date(aValue);
                bValue = new Date(bValue);
            } else if (typeof aValue === 'string') {
                aValue = aValue.toLowerCase();
                bValue = bValue.toLowerCase();
            }
            
            if (this.sortDirection === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });
        
        this.currentPage = 1;
        this.renderTable();
        this.updatePagination();
        this.updateSortIcons();
    }
    
    updateSortIcons() {
        const sortableHeaders = document.querySelectorAll('.sortable');
        sortableHeaders.forEach(header => {
            const icon = header.querySelector('.sort-icon');
            if (header.dataset.sort === this.sortField) {
                icon.textContent = this.sortDirection === 'asc' ? 'arrow_upward' : 'arrow_downward';
                header.classList.add('sorted');
            } else {
                icon.textContent = 'arrow_downward';
                header.classList.remove('sorted');
            }
        });
    }

    normalizeReportData(report, index = 0) {
        // Handle common field name variations
        const baseId = report.uniqueIdentifier || report.id || report.reportId || report.report_id;
        
        // Create a unique identifier - use original if it exists and is unique, otherwise generate one
        let uniqueId;
        if (baseId && baseId !== 'N/A' && baseId !== '1') {
            uniqueId = baseId;
        } else {
            // Generate a unique ID using timestamp and index
            const timestamp = Date.now();
            uniqueId = `REPORT-${timestamp}-${index + 1}`;
        }
        
        const normalizedReport = {
            // Report ID variations
            uniqueIdentifier: uniqueId,
            
            // Risk Level variations
            riskLevel: report.riskLevel || report.risk_level || report.risk || report.threatLevel || report.threat_level || 'Unknown',
            
            // Status variations
            status: report.status || report.reportStatus || report.report_status || report.state || report.approvalStatus || report.approval_status || 'Unknown',
            
            // Timestamp variations
            timeStamp: report.timeStamp || report.timestamp || report.created_at || report.createdAt || report.date || report.dateCreated || null,
            
            // Other fields with variations
            situationSummary: report.situationSummary || report.situation_summary || report.summary || report.description || '',
            citizenAlertText: report.citizenAlertText || report.citizen_alert_text || report.alert || report.alertText || '',
            assessmentId: report.assessmentId || report.assessment_id || report.assessment || `ASSESS-${Date.now()}-${index + 1}`,
            signalLevel: report.signalLevel || report.signal_level || report.signal || 'N/A',
            population: report.population || report.affected_population || report.affectedPopulation || 'N/A',
            elevation: report.elevation || report.area_elevation || report.areaElevation || 'N/A',
            floodRisk: report.floodRisk || report.flood_risk || report.flood || 'Unknown',
            lguActionPlan: report.lguActionPlan || report.lgu_action_plan || report.actionPlan || report.action_plan || [],
            resourcesAvailable: report.resourcesAvailable || report.resources_available || report.resources || [],
            
            // Keep all original fields as well
            ...report
        };
        
        // Debug logging for the first report
        if (this.reports.length === 0) {
            console.log('Normalized report data:', normalizedReport);
            console.log('Risk Level found:', normalizedReport.riskLevel);
            console.log('Status found:', normalizedReport.status);
        }
        
        return normalizedReport;
    }

    getSampleReports() {
        return [
            {
                uniqueIdentifier: 'SAMPLE-001',
                riskLevel: 'High',
                status: 'Pending',
                timeStamp: '2023-10-27T10:00:00Z',
                situationSummary: 'Sample summary for testing. This is a high-risk situation.',
                citizenAlertText: 'Sample citizen alert text for testing.',
                assessmentId: 'ASSESS-001',
                signalLevel: 'Signal 4',
                population: 1500,
                elevation: '100m',
                floodRisk: 'High',
                lguActionPlan: ['Action 1', 'Action 2'],
                resourcesAvailable: ['Water', 'Food', 'Medicine']
            },
            {
                uniqueIdentifier: 'SAMPLE-002',
                riskLevel: 'Medium',
                status: 'Approved',
                timeStamp: '2023-10-26T14:30:00Z',
                situationSummary: 'Sample summary for testing. This is a medium-risk situation.',
                citizenAlertText: 'Sample citizen alert text for testing.',
                assessmentId: 'ASSESS-002',
                signalLevel: 'Signal 3',
                population: 500,
                elevation: '50m',
                floodRisk: 'Medium',
                lguActionPlan: ['Action A', 'Action B'],
                resourcesAvailable: ['Tools', 'Gasoline']
            },
            {
                uniqueIdentifier: 'SAMPLE-003',
                riskLevel: 'Low',
                status: 'Rejected',
                timeStamp: '2023-10-25T09:15:00Z',
                situationSummary: 'Sample summary for testing. This is a low-risk situation.',
                citizenAlertText: 'Sample citizen alert text for testing.',
                assessmentId: 'ASSESS-003',
                signalLevel: 'Signal 2',
                population: 100,
                elevation: '20m',
                floodRisk: 'Low',
                lguActionPlan: ['Action X'],
                resourcesAvailable: ['Batteries']
            },
            {
                uniqueIdentifier: 'SAMPLE-004',
                riskLevel: 'High',
                status: 'Pending',
                timeStamp: '2023-10-27T15:00:00Z',
                situationSummary: 'Another sample report for testing buttons.',
                citizenAlertText: 'Another sample citizen alert text for testing.',
                assessmentId: 'ASSESS-004',
                signalLevel: 'Signal 3',
                population: 800,
                elevation: '75m',
                floodRisk: 'High',
                lguActionPlan: ['Action Y', 'Action Z'],
                resourcesAvailable: ['First Aid', 'Shelter']
            }
        ];
    }
}
