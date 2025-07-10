/**
 * Reports Component - BARA Dashboard Reports Page
 * Handles report generation, viewing, and management
 */

import { logger } from '../utils/logger.js';

export class Reports {
    constructor(user) {
        this.user = user;
        this.reports = [];
        this.filteredReports = [];
        // Pagination state
        this.currentPage = 1;
        this.itemsPerPage = 10;
    }

    /**
     * Render the reports page content
     */
    render() {
        return `
            <div class="page-header">
                <h1 class="config-header"><i class="material-icons">assessment</i> Disaster Reports</h1>
            </div>
            <section class="reports-section">
                <!-- Filter Section -->
                <div class="reports-filters">
                    <div class="filters-left">
                        <div class="filter-group">
                            <label for="filterRiskLevel">Risk Level:</label>
                            <select id="filterRiskLevel" class="filter-select">
                                <option value="all">All</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                        <div class="filter-group">
                            <label for="filterStatus">Status:</label>
                            <select id="filterStatus" class="filter-select">
                                <option value="all">All</option>
                                <option value="Approved">Approved</option>
                                <option value="Pending">Pending</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        </div>
                    </div>
                    <div class="filters-right">
                        <button id="refreshReports" class="btn-refresh" aria-label="Refresh reports data">
                            <span class="btn-icon">
                                <i class="material-icons">refresh</i>
                            </span>
                            <span class="btn-text">Refresh Data</span>
                            <span class="btn-loading" style="display: none;">
                                <i class="material-icons rotating">hourglass_empty</i>
                            </span>
                        </button>
                    </div>
                </div>



                <!-- Reports Table -->
                <div class="reports-table-container">
                    <div id="reportsTable" class="reports-table">
                        <div class="table-loading">
                            <div class="loading-spinner"></div>
                            <p>Loading reports...</p>
                        </div>
                    </div>
                    <!-- Pagination Controls -->
                    <div id="paginationContainer" class="pagination-container" style="display: none;">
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
            </section>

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

    /**
     * Attach event listeners specific to reports page
     */
    attachEventListeners(showNotification) {
        // Make this instance globally accessible for retry button
        window.reportsInstance = this;

        // Load reports on page load
        this.loadReports();

        // Refresh button
        const refreshBtn = document.getElementById('refreshReports');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.showRefreshLoading(true);
                this.loadReports().finally(() => {
                    this.showRefreshLoading(false);
                });
            });
        }

        // Filter listeners
        const filterRiskLevel = document.getElementById('filterRiskLevel');
        const filterStatus = document.getElementById('filterStatus');

        if (filterRiskLevel) {
            filterRiskLevel.addEventListener('change', () => this.applyFilters());
        }
        if (filterStatus) {
            filterStatus.addEventListener('change', () => this.applyFilters());
        }

        // Pagination event listeners
        this.attachPaginationEventListeners();

        // Modal event listeners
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

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    /**
     * Attach pagination event listeners
     */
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

    /**
     * Load reports from API
     */
    async loadReports() {
        try {
            const tableContainer = document.getElementById('reportsTable');
            if (!tableContainer) return;

            // Show loading state
            tableContainer.innerHTML = `
                <div class="table-loading">
                    <div class="loading-spinner"></div>
                    <p>Loading reports...</p>
                </div>
            `;

            // Hide pagination during loading
            const paginationContainer = document.getElementById('paginationContainer');
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
            }

            // API call to fetch reports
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
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            logger.info('API Response:', data);

            // Handle the API response - assuming it returns an array of reports
            // If the response structure is different, adjust accordingly
            if (Array.isArray(data)) {
                this.reports = data;
            } else if (data && Array.isArray(data.reports)) {
                this.reports = data.reports;
            } else if (data && typeof data === 'object') {
                // If single report object is returned, wrap it in array
                this.reports = [data];
            } else {
                throw new Error('Invalid API response format');
            }

            this.filteredReports = [...this.reports];
            this.currentPage = 1; // Reset to first page
            this.renderTable();
            this.updatePagination();

        } catch (error) {
            logger.error('Error loading reports:', error);
            logger.error('Error type:', error.name);
            logger.error('Error message:', error.message);
            
            const tableContainer = document.getElementById('reportsTable');
            if (tableContainer) {
                let errorMessage = 'Error loading reports. Please try again.';
                
                // Check for CORS-specific errors
                if (error.message.includes('CORS') || error.message.includes('blocked') || error.name === 'TypeError') {
                    errorMessage = 'CORS error detected. Please check Lambda CORS configuration.';
                }
                
                tableContainer.innerHTML = `
                    <div class="table-error">
                        <i class="material-icons">error</i>
                        <p>${errorMessage}</p>
                        <p><small>Error: ${error.message}</small></p>
                        <button class="btn-primary" onclick="window.reportsInstance.loadReports()">Retry</button>
                    </div>
                `;
            }

            // Hide pagination on error
            const paginationContainer = document.getElementById('paginationContainer');
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
            }
        }
    }

    /**
     * Get current page data
     */
    getCurrentPageData() {
        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        return this.filteredReports.slice(startIndex, endIndex);
    }

    /**
     * Get total number of pages
     */
    getTotalPages() {
        return Math.ceil(this.filteredReports.length / this.itemsPerPage);
    }

    /**
     * Go to specific page
     */
    goToPage(pageNumber) {
        const totalPages = this.getTotalPages();
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            this.currentPage = pageNumber;
            this.renderTable();
            this.updatePagination();
        }
    }

    /**
     * Render the reports table with pagination
     */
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
            // Hide pagination when no data
            const paginationContainer = document.getElementById('paginationContainer');
            if (paginationContainer) {
                paginationContainer.style.display = 'none';
            }
            return;
        }

        // Get current page data
        const currentPageData = this.getCurrentPageData();

        const tableHTML = `
            <table class="reports-data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Risk Level</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${currentPageData.map(report => `
                        <tr>
                            <td>
                                <button class="id-link" data-id="${report.uniqueIdentifier || 'N/A'}">
                                    ${report.uniqueIdentifier || 'N/A'}
                                </button>
                            </td>
                            <td>
                                <span class="risk-badge risk-${(report.riskLevel || 'unknown').toLowerCase()}">
                                    ${report.riskLevel || 'Unknown'}
                                </span>
                            </td>
                            <td>${report.timeStamp ? this.formatTimestamp(report.timeStamp) : 'N/A'}</td>
                            <td>
                                <span class="status-badge status-${(report.status || 'unknown').toLowerCase()}">
                                    ${report.status || 'Unknown'}
                                </span>
                            </td>
                            <td>
                                <div class="action-buttons-group action-buttons-left">
                                    <button class="btn-view-details" 
                                            data-id="${report.uniqueIdentifier || 'N/A'}" 
                                            aria-label="View details for report ${report.uniqueIdentifier || 'N/A'}"
                                            title="View full report details">
                                        <span class="btn-icon">
                                            <i class="material-icons">visibility</i>
                                        </span>
                                        <span class="btn-text">View Details</span>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        tableContainer.innerHTML = tableHTML;

        // Attach click listeners to ID links and view details buttons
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

        // Show pagination
        const paginationContainer = document.getElementById('paginationContainer');
        if (paginationContainer) {
            paginationContainer.style.display = 'flex';
        }
    }

    /**
     * Update pagination controls
     */
    updatePagination() {
        const totalPages = this.getTotalPages();
        const startIndex = (this.currentPage - 1) * this.itemsPerPage + 1;
        const endIndex = Math.min(this.currentPage * this.itemsPerPage, this.filteredReports.length);

        // Update pagination info
        const paginationInfo = document.getElementById('paginationInfo');
        if (paginationInfo) {
            paginationInfo.textContent = `Showing ${startIndex} - ${endIndex} of ${this.filteredReports.length} reports`;
        }

        // Update button states
        const firstPageBtn = document.getElementById('firstPageBtn');
        const prevPageBtn = document.getElementById('prevPageBtn');
        const nextPageBtn = document.getElementById('nextPageBtn');
        const lastPageBtn = document.getElementById('lastPageBtn');

        if (firstPageBtn) firstPageBtn.disabled = this.currentPage === 1;
        if (prevPageBtn) prevPageBtn.disabled = this.currentPage === 1;
        if (nextPageBtn) nextPageBtn.disabled = this.currentPage === totalPages;
        if (lastPageBtn) lastPageBtn.disabled = this.currentPage === totalPages;

        // Update page numbers
        this.updatePageNumbers(totalPages);
    }

    /**
     * Update page numbers display
     */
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

        // Add ellipsis at the beginning if needed
        if (startPage > 1) {
            pagesHTML += `<button class="page-number-btn" data-page="1">1</button>`;
            if (startPage > 2) {
                pagesHTML += `<span class="page-ellipsis">...</span>`;
            }
        }

        // Add page numbers
        for (let i = startPage; i <= endPage; i++) {
            const isActive = i === this.currentPage ? 'active' : '';
            pagesHTML += `<button class="page-number-btn ${isActive}" data-page="${i}">${i}</button>`;
        }

        // Add ellipsis at the end if needed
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

        // Reset to first page when filters change
        this.currentPage = 1;
        this.renderTable();
        this.updatePagination();
    }

    /**
     * Show report details modal
     */
    showReportModal(id) {
        const report = this.reports.find(r => r.uniqueIdentifier === id);
        if (!report) return;

        const modal = document.getElementById('reportModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');

        modalTitle.textContent = `Report Details - ID: ${report.uniqueIdentifier}`;

        modalContent.innerHTML = `
            <div class="report-details">
                <div class="detail-section">
                    <h3><i class="material-icons">info</i> Basic Information</h3>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <label>Report ID:</label>
                            <span>${report.uniqueIdentifier || 'N/A'}</span>
                        </div>
                        <div class="detail-item">
                            <label>Assessment ID:</label>
                            <span>${report.assessmentId || 'N/A'}</span>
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
            </div>
        `;

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    /**
     * Close the modal
     */
    closeModal() {
        const modal = document.getElementById('reportModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    /**
     * Format timestamp for display
     */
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

    /**
     * Show/hide refresh button loading state
     */
    showRefreshLoading(isLoading) {
        const refreshBtn = document.getElementById('refreshReports');
        const btnText = refreshBtn?.querySelector('.btn-text');
        const btnIcon = refreshBtn?.querySelector('.btn-icon');
        const btnLoading = refreshBtn?.querySelector('.btn-loading');
        
        if (refreshBtn) {
            refreshBtn.disabled = isLoading;
            refreshBtn.classList.toggle('loading', isLoading);
            
            if (btnText) btnText.style.display = isLoading ? 'none' : 'inline';
            if (btnIcon) btnIcon.style.display = isLoading ? 'none' : 'inline';
            if (btnLoading) btnLoading.style.display = isLoading ? 'inline' : 'none';
        }
    }

    /**
     * Enhanced view details with better UX
     */
    enhancedShowReportModal(id, buttonElement) {
        // Add loading state to button
        if (buttonElement) {
            buttonElement.classList.add('loading');
            buttonElement.disabled = true;
        }
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            this.showReportModal(id);
            if (buttonElement) {
                buttonElement.classList.remove('loading');
                buttonElement.disabled = false;
            }
        }, 150);
    }

}
