// Homepage functionality
class Homepage {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupSmoothScrolling();
        this.setupMap();
        this.setupScrollEffects();
        this.setupMobileMenu();
    }

    setupNavigation() {
        // Handle navigation clicks
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                
                if (targetId === 'dashboard') {
                    this.showDashboard();
                } else {
                    this.scrollToSection(targetId);
                }
            });
        });

        // Handle CTA button clicks
        const ctaButtons = document.querySelectorAll('.btn[href^="#"]');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = button.getAttribute('href').substring(1);
                
                if (targetId === 'dashboard') {
                    this.showDashboard();
                } else {
                    this.scrollToSection(targetId);
                }
            });
        });
    }

    setupSmoothScrolling() {
        // Add smooth scrolling behavior
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    setupMap() {
        // Initialize Leaflet map (using free OpenStreetMap)
        this.initializeLeafletMap();
    }

    initializeLeafletMap() {
        // Add Leaflet CSS and JS
        const leafletCSS = document.createElement('link');
        leafletCSS.rel = 'stylesheet';
        leafletCSS.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        leafletCSS.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
        leafletCSS.crossOrigin = '';
        document.head.appendChild(leafletCSS);

        const leafletJS = document.createElement('script');
        leafletJS.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        leafletJS.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
        leafletJS.crossOrigin = '';
        leafletJS.onload = () => {
            this.createMap();
        };
        document.head.appendChild(leafletJS);
    }

    createMap() {
        // Remove placeholder content
        const mapContainer = document.getElementById('map');
        mapContainer.innerHTML = '';
        
        // Create map centered on a default location (you can change coordinates)
        const map = L.map('map').setView([40.7128, -74.0060], 10); // New York City coordinates

        // Add OpenStreetMap tiles
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        // Add some sample markers for service areas
        const serviceAreas = [
            {
                lat: 40.7589,
                lng: -73.9851,
                title: "B.A.R.A. Manhattan",
                description: "Main healthcare facility"
            },
            {
                lat: 40.6782,
                lng: -73.9442,
                title: "B.A.R.A. Brooklyn",
                description: "Brooklyn branch office"
            },
            {
                lat: 40.7505,
                lng: -73.8367,
                title: "B.A.R.A. Queens",
                description: "Queens healthcare center"
            }
        ];

        // Add markers to map
        serviceAreas.forEach(area => {
            const marker = L.marker([area.lat, area.lng]).addTo(map);
            marker.bindPopup(`
                <div class="map-popup">
                    <h3>${area.title}</h3>
                    <p>${area.description}</p>
                    <button class="btn btn-primary btn-sm" onclick="homepage.contactLocation('${area.title}')">
                        Contact
                    </button>
                </div>
            `);
        });

        // Add a circle to show service coverage
        const circle = L.circle([40.7128, -74.0060], {
            color: '#2563eb',
            fillColor: '#dbeafe',
            fillOpacity: 0.3,
            radius: 15000 // 15km radius
        }).addTo(map);

        circle.bindPopup('B.A.R.A. Service Coverage Area');

        // Store map instance
        this.map = map;
    }

    contactLocation(locationName) {
        alert(`Contacting ${locationName}...`);
        // Here you could implement actual contact functionality
    }

    setupScrollEffects() {
        // Navbar scroll effect
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScrollY = currentScrollY;
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.service-card, .hero-card, .stat');
        animateElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    setupMobileMenu() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');

        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        }
    }

    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    showDashboard() {
        // Hide homepage and show dashboard
        const homepage = document.getElementById('homepage');
        const app = document.getElementById('app');
        
        if (homepage && app) {
            homepage.style.display = 'none';
            app.style.display = 'block';
            
            // Import and initialize dashboard if not already done
            this.initializeDashboard();
        }
    }

    async initializeDashboard() {
        try {
            // This will trigger the existing dashboard initialization
            const dashboardContainer = document.getElementById('dashboard-container');
            if (dashboardContainer && dashboardContainer.style.display === 'none') {
                // Import the main application logic
                const { default: main } = await import('./index.js');
                if (typeof main === 'function') {
                    main();
                }
            }
        } catch (error) {
            console.error('Failed to initialize dashboard:', error);
        }
    }

    static showHomepage() {
        // Static method to show homepage from dashboard
        const homepage = document.getElementById('homepage');
        const app = document.getElementById('app');
        
        if (homepage && app) {
            homepage.style.display = 'block';
            app.style.display = 'none';
        }
    }
}

// Initialize homepage when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize homepage if we're not already in dashboard mode
    const homepage = document.getElementById('homepage');
    if (homepage) {
        window.homepage = new Homepage();
    }
});

export default Homepage;