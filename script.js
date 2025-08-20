// Embedded Systems Portfolio - Static Site JavaScript
// Optimized for performance and minimal overhead

(function() {
    'use strict';

    // Project data - easily editable
    const projects = [
        {
            id: 1,
            title: "IoT Environmental Monitor",
            description: "Real-time environmental monitoring system using ESP32, collecting temperature, humidity, and air quality data with wireless transmission to cloud dashboard.",
            technologies: ["ESP32", "C++", "WiFi", "MQTT", "Sensors"],
            icon: "🌡️",
            github: "#",
            demo: "#"
        },
        {
            id: 2,
            title: "Smart Home Automation",
            description: "Complete home automation system with Arduino controlling lighting, security, and HVAC systems through mobile app interface.",
            technologies: ["Arduino", "Bluetooth", "Relay Control", "Mobile App"],
            icon: "🏠",
            github: "#",
            demo: "#"
        },
        {
            id: 3,
            title: "Robotic Arm Controller",
            description: "Precision robotic arm control system using STM32 microcontroller with inverse kinematics algorithms and real-time servo control.",
            technologies: ["STM32", "Servo Control", "Kinematics", "Real-time"],
            icon: "🤖",
            github: "#",
            demo: "#"
        },
        {
            id: 4,
            title: "CAN Bus Vehicle Monitor",
            description: "Vehicle diagnostic system reading CAN bus data, displaying engine parameters, and logging performance metrics for fleet management.",
            technologies: ["CAN Protocol", "Vehicle Systems", "Data Logging"],
            icon: "🚗",
            github: "#",
            demo: "#"
        },
        {
            id: 5,
            title: "Solar Panel Optimizer",
            description: "MPPT solar charge controller with battery management system, optimizing power harvest and protecting battery health.",
            technologies: ["Power Electronics", "MPPT", "Battery Management"],
            icon: "☀️",
            github: "#",
            demo: "#"
        },
        {
            id: 6,
            title: "Wireless Sensor Network",
            description: "Multi-node wireless sensor network for agricultural monitoring with mesh topology and low-power consumption design.",
            technologies: ["LoRa", "Mesh Network", "Low Power", "Agriculture"],
            icon: "📡",
            github: "#",
            demo: "#"
        }
    ];

    // DOM elements cache
    const elements = {
        navToggle: null,
        navMenu: null,
        navbar: null,
        projectsGrid: null,
        contactForm: null,
        navLinks: null
    };

    // Initialize application
    function init() {
        cacheElements();
        renderProjects();
        setupEventListeners();
        setupSmoothScrolling();
        setupNavbarScroll();
        setupFormValidation();
    }

    // Cache DOM elements for better performance
    function cacheElements() {
        elements.navToggle = document.getElementById('nav-toggle');
        elements.navMenu = document.getElementById('nav-menu');
        elements.navbar = document.getElementById('navbar');
        elements.projectsGrid = document.getElementById('projects-grid');
        elements.contactForm = document.getElementById('contact-form');
        elements.navLinks = document.querySelectorAll('.nav-link');
    }

    // Render projects dynamically
    function renderProjects() {
        if (!elements.projectsGrid) return;

        const projectsHTML = projects.map(project => `
            <div class="project-card" data-testid="card-project-${project.id}">
                <div class="project-image">
                    <span>${project.icon}</span>
                </div>
                <div class="project-content">
                    <h3 class="project-title" data-testid="text-project-title-${project.id}">${project.title}</h3>
                    <p class="project-description" data-testid="text-project-description-${project.id}">${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => 
                            `<span class="tech-tag" data-testid="tag-tech-${tech.toLowerCase().replace(/[^a-z0-9]/g, '-')}">${tech}</span>`
                        ).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.github}" class="project-link" data-testid="link-github-${project.id}" target="_blank" rel="noopener">GitHub</a>
                        <a href="${project.demo}" class="project-link" data-testid="link-demo-${project.id}" target="_blank" rel="noopener">Live Demo</a>
                    </div>
                </div>
            </div>
        `).join('');

        elements.projectsGrid.innerHTML = projectsHTML;
    }

    // Setup event listeners
    function setupEventListeners() {
        // Mobile navigation toggle
        if (elements.navToggle) {
            elements.navToggle.addEventListener('click', toggleMobileNav);
        }

        // Close mobile nav when clicking on links
        if (elements.navLinks) {
            elements.navLinks.forEach(link => {
                link.addEventListener('click', closeMobileNav);
            });
        }

        // Close mobile nav when clicking outside
        document.addEventListener('click', handleOutsideClick);

        // Handle window resize
        window.addEventListener('resize', handleResize);

        // Handle scroll for navbar transparency
        window.addEventListener('scroll', throttle(updateNavbar, 16));
    }

    // Toggle mobile navigation
    function toggleMobileNav() {
        if (!elements.navMenu || !elements.navToggle) return;

        elements.navMenu.classList.toggle('active');
        elements.navToggle.classList.toggle('active');
        elements.navToggle.setAttribute('aria-expanded', 
            elements.navMenu.classList.contains('active'));
    }

    // Close mobile navigation
    function closeMobileNav() {
        if (!elements.navMenu || !elements.navToggle) return;

        elements.navMenu.classList.remove('active');
        elements.navToggle.classList.remove('active');
        elements.navToggle.setAttribute('aria-expanded', 'false');
    }

    // Handle clicks outside navigation
    function handleOutsideClick(event) {
        if (!elements.navMenu || !elements.navToggle) return;

        if (!elements.navbar.contains(event.target) && elements.navMenu.classList.contains('active')) {
            closeMobileNav();
        }
    }

    // Handle window resize
    function handleResize() {
        if (window.innerWidth > 768) {
            closeMobileNav();
        }
    }

    // Setup smooth scrolling for navigation links
    function setupSmoothScrolling() {
        elements.navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navHeight = elements.navbar.offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update active link
                    updateActiveNavLink(targetId);
                }
            });
        });
    }

    // Update active navigation link
    function updateActiveNavLink(activeId) {
        elements.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === activeId) {
                link.classList.add('active');
            }
        });
    }

    // Setup navbar scroll effects
    function setupNavbarScroll() {
        updateNavbar(); // Initial call
    }

    // Update navbar appearance based on scroll position
    function updateNavbar() {
        if (!elements.navbar) return;

        const scrolled = window.scrollY > 50;
        
        if (scrolled) {
            elements.navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            elements.navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            elements.navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            elements.navbar.style.boxShadow = 'none';
        }

        // Update active section based on scroll position
        updateActiveSection();
    }

    // Update active section in navigation
    function updateActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const navHeight = elements.navbar.offsetHeight;
        let activeSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                activeSection = '#' + section.getAttribute('id');
            }
        });

        if (activeSection) {
            updateActiveNavLink(activeSection);
        }
    }

    // Setup form validation and submission
    function setupFormValidation() {
        if (!elements.contactForm) return;

        elements.contactForm.addEventListener('submit', handleFormSubmit);

        // Add real-time validation
        const inputs = elements.contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
        });
    }

    // Handle form submission
    function handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(elements.contactForm);
        const data = Object.fromEntries(formData);

        // Validate all fields
        const isValid = validateForm(data);

        if (isValid) {
            // In a real application, you would send this data to a server
            showFormSuccess();
            elements.contactForm.reset();
        }
    }

    // Validate entire form
    function validateForm(data) {
        let isValid = true;

        // Name validation
        if (!data.name || data.name.trim().length < 2) {
            showFieldError('name', 'Name must be at least 2 characters long');
            isValid = false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!data.email || !emailRegex.test(data.email)) {
            showFieldError('email', 'Please enter a valid email address');
            isValid = false;
        }

        // Subject validation
        if (!data.subject || data.subject.trim().length < 3) {
            showFieldError('subject', 'Subject must be at least 3 characters long');
            isValid = false;
        }

        // Message validation
        if (!data.message || data.message.trim().length < 10) {
            showFieldError('message', 'Message must be at least 10 characters long');
            isValid = false;
        }

        return isValid;
    }

    // Validate individual field
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();

        clearFieldError(e);

        switch (field.name) {
            case 'name':
                if (value.length < 2) {
                    showFieldError('name', 'Name must be at least 2 characters long');
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (value && !emailRegex.test(value)) {
                    showFieldError('email', 'Please enter a valid email address');
                }
                break;
            case 'subject':
                if (value.length < 3) {
                    showFieldError('subject', 'Subject must be at least 3 characters long');
                }
                break;
            case 'message':
                if (value.length < 10) {
                    showFieldError('message', 'Message must be at least 10 characters long');
                }
                break;
        }
    }

    // Show field error
    function showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName);
        if (!field) return;

        // Remove existing error
        clearFieldError({ target: field });

        // Add error styling
        field.style.borderColor = '#e74c3c';

        // Create error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;

        field.parentNode.appendChild(errorDiv);
    }

    // Clear field error
    function clearFieldError(e) {
        const field = e.target;
        field.style.borderColor = '#e1e8ed';

        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    // Show form success message
    function showFormSuccess() {
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.style.cssText = `
            background-color: #d4edda;
            border: 1px solid #c3e6cb;
            color: #155724;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            text-align: center;
        `;
        successDiv.textContent = 'Thank you! Your message has been sent successfully.';

        elements.contactForm.parentNode.insertBefore(successDiv, elements.contactForm);

        // Remove success message after 5 seconds
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }

    // Throttle function for performance
    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Lazy loading for images (if added later)
    function setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // Performance monitoring
    function logPerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const navigation = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', navigation.loadEventEnd - navigation.loadEventStart, 'ms');
                console.log('DOM content loaded:', navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart, 'ms');
            });
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Log performance in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        logPerformance();
    }

})();