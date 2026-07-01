// script.js - Premium Interactivity for Pranav Associates

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Navigation & Hamburger Menu
    // ==========================================
    const navbar = document.getElementById('navbar');
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Toggle
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburgerMenu.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close Menu on Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = hamburgerMenu.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // ==========================================
    // 2. Project Data & Filterable Portfolio Grid
    // ==========================================
    const projects = [
        {
            id: 1,
            title: "Premium Duplex Villa Design & Construction",
            category: "architecture",
            categoryLabel: "Architectural & Structural Design",
            location: "Kompally, Hyderabad",
            client: "Sandeep Reddy",
            area: "4,200 sqft",
            cost: "₹1.15 Crores",
            year: "2025",
            specs: "5 BHK, Earthquake-resistant frame, structural integrity design",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "A complete design-to-build turnkey project in Kompally, Hyderabad. Designed the foundation layouts, architectural blueprint, 3D front elevations, and managed the civil structural engineering, RCC detailing, and structural security. Features spacious high ceilings, automated ventilation systems, and a modern aesthetic profile."
        },
        {
            id: 2,
            title: "Modern Modular Residence Interiors",
            category: "interior",
            categoryLabel: "Turnkey Interiors",
            location: "Nizamabad",
            client: "Dr. Anirudh Sharma",
            area: "2,800 sqft",
            cost: "₹38 Lakhs",
            year: "2025",
            specs: "Minimalist Italian style, modular kitchen, bespoke wardrobes",
            image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Designed and fit-out custom, high-end interiors for a premium client in Nizamabad. Implemented a fully equipped modular kitchen with soft-close acrylic shutters, integrated profiles, custom false ceiling panels with LED cove lighting, automated sliding wardrobes, and carefully selected accents matching a contemporary look."
        },
        {
            id: 3,
            title: "SBI Bank Loan Property Valuation Portfolio",
            category: "valuations",
            categoryLabel: "Certified Asset Valuation",
            location: "Kompally, Hyderabad",
            client: "State Bank of India / R. K. Reddy",
            area: "5,400 sqft Plot",
            cost: "₹4.80 Crores",
            year: "2026",
            specs: "Approved Valuation Report, Depreciation analysis, market research",
            image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Conducted a government-approved property assessment for SBI Bank Collateral valuation in Kompally, Hyderabad. Used the Depreciated Replacement Cost method for the G+2 concrete structures, combined with localized sales comparison metrics. Delivers certified validation papers accepted for loan clearance and wealth declaration audits."
        },
        {
            id: 4,
            title: "G+4 Commercial Complex Structural Blueprint",
            category: "structural",
            categoryLabel: "Structural Engineering",
            location: "Nizamabad",
            client: "SRK Builders & Developers",
            area: "18,500 sqft",
            cost: "₹3.50 Crores",
            year: "2024",
            specs: "Reinforced Concrete drafting, column layouts, municipal blueprints",
            image: "https://images.unsplash.com/photo-1503387762-592dec5804fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Delivered municipal-ready architectural planning blueprints and stability certificates for a multi-tenant commercial center in Nizamabad. Designed the column load layouts, footing sizes, slab reinforcements, and HVAC/Fire layouts, ensuring absolute safety compliance with national building codes."
        },
        {
            id: 5,
            title: "Modern Minimalist Facade Rendering",
            category: "architecture",
            categoryLabel: "Architecture & Elevations",
            location: "Nizamabad",
            client: "K. Venkatesh",
            area: "3,100 sqft",
            cost: "₹85 Lakhs",
            year: "2025",
            specs: "Glass front cladding, landscape blueprints, lighting planning",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Developed a stunning front elevation design featuring a mix of textured concrete plates, custom structural glass frames, and wooden styling elements. Included detailed landscape blueprints and automatic architectural facade illumination paths for a Nizamabad client looking for maximum street curb appeal."
        },
        {
            id: 6,
            title: "Visa Assessment Valuation & Stability Certificate",
            category: "valuations",
            categoryLabel: "Approved Valuation & Engineering",
            location: "Nizamabad",
            client: "P. Rajesh Kumar",
            area: "3,500 sqft Built-up",
            cost: "₹1.75 Crores",
            year: "2026",
            specs: "Wealth stability assessment, visa clearance report",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            desc: "Drafted and certified structural valuation audits and property assets values for visa application procedures. Documented the detailed layout dimensions, building age, materials used, stability assessments, and certified the final asset valuation to satisfy embassy requirements."
        }
    ];

    const portfolioGrid = document.getElementById('portfolio-grid');
    const filterBtns = document.querySelectorAll('.port-filter-btn');

    // Populate Portfolio Items
    function populatePortfolio(items) {
        if (!portfolioGrid) return;
        portfolioGrid.innerHTML = '';
        
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = `portfolio-item reveal active`;
            card.setAttribute('data-id', item.id);
            card.innerHTML = `
                <div class="port-img-box">
                    <span class="port-badge">${item.categoryLabel}</span>
                    <span class="port-location-tag"><i class="fas fa-map-marker-alt"></i> ${item.location}</span>
                    <img src="${item.image}" alt="${item.title}" class="port-img">
                </div>
                <div class="port-info">
                    <h4>${item.title}</h4>
                    <p>${item.desc.substring(0, 110)}...</p>
                    <div class="port-footer">
                        <span class="port-client"><i class="fas fa-user-tie"></i> Client: ${item.client.substring(0, 15)}</span>
                        <span class="port-action">View Details <i class="fas fa-arrow-right"></i></span>
                    </div>
                </div>
            `;
            
            // Add click listener for modal popup
            card.addEventListener('click', () => openCaseStudy(item.id));
            portfolioGrid.appendChild(card);
        });
    }

    // Initialize Grid with all items
    populatePortfolio(projects);

    // Filtering Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            const filteredItems = filter === 'all' 
                ? projects 
                : projects.filter(p => p.category === filter);
                
            populatePortfolio(filteredItems);
        });
    });

    // ==========================================
    // 3. Case Study Modal Details
    // ==========================================
    const modal = document.getElementById('case-study-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalBodyContent = document.getElementById('modal-body-content');

    function openCaseStudy(id) {
        const item = projects.find(p => p.id === id);
        if (!item || !modal) return;
        
        modalBodyContent.innerHTML = `
            <div class="modal-header-section">
                <span class="modal-tag">${item.categoryLabel}</span>
                <h3 class="modal-title">${item.title}</h3>
                <div class="modal-location"><i class="fas fa-map-marker-alt"></i> ${item.location}</div>
            </div>
            
            <div class="modal-gallery-box">
                <img src="${item.image}" alt="${item.title}" class="modal-main-img">
            </div>
            
            <div class="modal-specs-grid">
                <div class="spec-block">
                    <label>Structural Scale / Area</label>
                    <span>${item.area}</span>
                </div>
                <div class="spec-block">
                    <label>Project Value / Valuation</label>
                    <span>${item.cost}</span>
                </div>
                <div class="spec-block">
                    <label>Year of Completion</label>
                    <span>${item.year}</span>
                </div>
            </div>
            
            <div class="modal-content-split">
                <div class="modal-description">
                    <h5>Project Overview</h5>
                    <p>${item.desc}</p>
                </div>
                
                <div class="modal-sidebar">
                    <div class="sidebar-card">
                        <h5>Technical Specs</h5>
                        <div class="sidebar-item">
                            <span>Client Name:</span>
                            <strong>${item.client}</strong>
                        </div>
                        <div class="sidebar-item">
                            <span>Key Focus:</span>
                            <strong>${item.specs}</strong>
                        </div>
                        <div class="sidebar-item">
                            <span>Engineering Audit:</span>
                            <strong>Certified Safe</strong>
                        </div>
                        <div class="sidebar-item" style="border-bottom: none; margin-bottom: 0; padding-bottom: 0;">
                            <span>Status:</span>
                            <strong style="color: var(--primary);">Delivered</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Unlock scrolling
        }
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
    
    // Close Modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ==========================================
    // 4. Blueprint-to-Render Comparison Slider
    // ==========================================
    const comparisonSlider = document.getElementById('comparison-slider');
    const foregroundImg = document.getElementById('foreground-img');
    const sliderHandle = document.getElementById('slider-handle');

    if (comparisonSlider && foregroundImg && sliderHandle) {
        let isDragging = false;
        
        function moveSlider(x) {
            const rect = comparisonSlider.getBoundingClientRect();
            let position = ((x - rect.left) / rect.width) * 100;
            
            // Constrain between 0% and 100%
            if (position < 0) position = 0;
            if (position > 100) position = 100;
            
            foregroundImg.style.width = `${position}%`;
            sliderHandle.style.left = `${position}%`;
        }

        // Mouse Events
        sliderHandle.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.preventDefault();
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveSlider(e.clientX);
        });

        // Touch Events
        sliderHandle.addEventListener('touchstart', (e) => {
            isDragging = true;
        });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            if (e.touches[0]) {
                moveSlider(e.touches[0].clientX);
            }
        });
        
        // Drag over container directly
        comparisonSlider.addEventListener('click', (e) => {
            moveSlider(e.clientX);
        });
    }

    // ==========================================
    // 5. Property Valuation Calculator
    // ==========================================
    // Calculator State
    let calcState = {
        location: 'kompally',
        quality: 'premium',
        builtUpArea: 2500,
        landArea: 200,
        age: 0
    };

    // DOM selectors
    const btnLocations = document.querySelectorAll('[data-location]');
    const btnQualities = document.querySelectorAll('[data-quality]');
    const inputArea = document.getElementById('input-area');
    const inputLand = document.getElementById('input-land');
    const inputAge = document.getElementById('input-age');

    const displayLocationLabel = document.getElementById('display-location');
    const displayQualityLabel = document.getElementById('display-quality');
    const displayAreaVal = document.getElementById('display-area');
    const displayLandVal = document.getElementById('display-land');
    const displayAgeVal = document.getElementById('display-age');

    const displayEstimatedVal = document.getElementById('display-estimated-value');
    const displayEstimatedRange = document.getElementById('display-estimated-range');
    const btnInquiryCalc = document.getElementById('btn-inquiry-calc');

    // Rates Definitions
    const landRates = { // Per Sq. Yard in Indian Rupees (INR)
        kompally: 55000,
        nizamabad: 25000,
        other: 15000
    };

    const constructionRates = { // Per Sq. Foot in Indian Rupees (INR)
        premium: 2400,
        standard: 1750,
        economy: 1200
    };

    function formatIndianCurrency(num) {
        if (num >= 10000000) {
            return '₹ ' + (num / 10000000).toFixed(2) + ' Cr';
        } else if (num >= 100000) {
            return '₹ ' + (num / 100000).toFixed(2) + ' Lakh';
        } else {
            return '₹ ' + num.toLocaleString('en-IN');
        }
    }

    function calculateValuation() {
        // 1. Calculate Land Value
        const landRate = landRates[calcState.location];
        const landValue = calcState.landArea * landRate;

        // 2. Calculate Structure Value (Depreciated Replacement Cost Method)
        const structureRate = constructionRates[calcState.quality];
        const initialStructureValue = calcState.builtUpArea * structureRate;
        
        // Depreciation: 1.2% per year. Max depreciation capped at 70% (30% value remains)
        const depreciationRate = 0.012;
        const totalDepreciation = calcState.age * depreciationRate;
        const depreciatedFactor = Math.max(0.3, 1 - totalDepreciation);
        const depreciatedStructureValue = initialStructureValue * depreciatedFactor;

        // 3. Total Valuation
        const totalValuation = landValue + depreciatedStructureValue;
        
        // Calculate range (+-8% buffer)
        const lowRange = totalValuation * 0.92;
        const highRange = totalValuation * 1.08;

        // Update displays
        displayEstimatedVal.textContent = formatIndianCurrency(totalValuation);
        displayEstimatedRange.textContent = `Range: ${formatIndianCurrency(lowRange)} - ${formatIndianCurrency(highRange)}`;
        
        // Update Inquiry Link text
        if (btnInquiryCalc) {
            const locText = calcState.location === 'kompally' ? 'Kompally, Hyd' : calcState.location === 'nizamabad' ? 'Nizamabad' : 'Other';
            const message = `Hello Pranav Associates, I used your Property Valuation Calculator. Here are my details:%0A- Location: ${locText}%0A- Built-up Area: ${calcState.builtUpArea} sqft%0A- Plot Area: ${calcState.landArea} Sq. Yards%0A- Age: ${calcState.age} years%0A- Construction Quality: ${calcState.quality}%0AEstimated Value: ${formatIndianCurrency(totalValuation)}.%0AI would like to book a certified valuation inspection report.`;
            btnInquiryCalc.href = `https://wa.me/918309737074?text=${message}`;
        }
    }

    // Bind Location Buttons
    btnLocations.forEach(btn => {
        btn.addEventListener('click', () => {
            btnLocations.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            calcState.location = btn.getAttribute('data-location');
            const label = btn.textContent;
            displayLocationLabel.textContent = label;
            
            calculateValuation();
        });
    });

    // Bind Quality Buttons
    btnQualities.forEach(btn => {
        btn.addEventListener('click', () => {
            btnQualities.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            calcState.quality = btn.getAttribute('data-quality');
            displayQualityLabel.textContent = btn.textContent + " Quality";
            
            calculateValuation();
        });
    });

    // Bind Range Sliders
    if (inputArea) {
        inputArea.addEventListener('input', () => {
            calcState.builtUpArea = parseInt(inputArea.value);
            displayAreaVal.textContent = calcState.builtUpArea.toLocaleString('en-IN');
            calculateValuation();
        });
    }

    if (inputLand) {
        inputLand.addEventListener('input', () => {
            calcState.landArea = parseInt(inputLand.value);
            displayLandVal.textContent = calcState.landArea.toLocaleString('en-IN');
            calculateValuation();
        });
    }

    if (inputAge) {
        inputAge.addEventListener('input', () => {
            calcState.age = parseInt(inputAge.value);
            if (calcState.age === 0) {
                displayAgeVal.textContent = "0 Years (New)";
            } else {
                displayAgeVal.textContent = `${calcState.age} Years`;
            }
            calculateValuation();
        });
    }

    // Run initial valuation calculation
    calculateValuation();

    // ==========================================
    // 6. Statistics Counter Animation
    // ==========================================
    const statNums = document.querySelectorAll('.stat-num');
    
    function animateCounters() {
        statNums.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'));
            const duration = 2000; // 2 seconds animation
            const stepTime = 30; // 30ms step intervals
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    num.textContent = target + (num.getAttribute('data-target') === '2' ? '' : '+');
                    clearInterval(timer);
                } else {
                    num.textContent = Math.floor(current) + '+';
                }
            }, stepTime);
        });
    }

    // Observe Stats Section
    const statsRibbon = document.querySelector('.stats-ribbon');
    if (statsRibbon) {
        let animated = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateCounters();
                    animated = true;
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsRibbon);
    }

    // ==========================================
    // 7. General Scroll Reveal Animations
    // ==========================================
    const reveals = document.querySelectorAll('.reveal');

    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Trigger on load

    // ==========================================
    // 8. Contact Form Inquiry to WhatsApp
    // ==========================================
    const projectContactForm = document.getElementById('project-contact-form');
    if (projectContactForm) {
        projectContactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value;
            const phone = document.getElementById('form-phone').value;
            const email = document.getElementById('form-email').value;
            const serviceSelect = document.getElementById('form-service');
            const service = serviceSelect.options[serviceSelect.selectedIndex].text;
            const locationSelect = document.getElementById('form-location');
            const location = locationSelect.options[locationSelect.selectedIndex].text;
            const message = document.getElementById('form-message').value;

            // Formulate WhatsApp message string
            const waText = `Hello Pranav Associates,%0A%0AI would like to submit a project inquiry:%0A- Name: ${name}%0A- Phone: ${phone}%0A- Email: ${email}%0A- Service: ${service}%0A- Location: ${location}%0A- Details: ${message}`;
            
            // Open WhatsApp Chat
            window.open(`https://wa.me/918309737074?text=${waText}`, '_blank');
            
            alert('Thank you! Redirecting you to WhatsApp to send your inquiry details directly to Pranav Associates.');
            projectContactForm.reset();
        });
    }
});
