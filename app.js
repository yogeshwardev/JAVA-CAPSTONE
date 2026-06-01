/**
 * CrowdSafe AI Landing Page Script
 * Enables interactive tabs, mobile navigation, scroll header transformations, and smooth UI behaviors.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // NAVBAR SCROLL TRANSFORMATION
    // ==========================================
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check


    // ==========================================
    // MOBILE NAVIGATION MENU
    // ==========================================
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuIcon = mobileNavToggle.querySelector('i');

    const toggleMenu = () => {
        const isActive = mobileOverlay.classList.toggle('active');
        
        if (isActive) {
            menuIcon.className = 'ri-close-line';
            document.body.style.overflow = 'hidden'; // Prevent body scroll
        } else {
            menuIcon.className = 'ri-menu-3-line';
            document.body.style.overflow = ''; // Restore body scroll
        }
    };

    mobileNavToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileOverlay.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    // ==========================================
    // INTERACTIVE WORKSPACE TABS
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const showcaseContents = document.querySelectorAll('.showcase-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Deactivate all buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            // Hide all content areas
            showcaseContents.forEach(c => c.classList.remove('active'));

            // Activate current button
            btn.classList.add('active');
            
            // Show corresponding content area
            const activeContent = document.getElementById(`showcase-${targetTab}`);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });


    // ==========================================
    // HERO MOCKUP INTERACTION (Easter Egg)
    // ==========================================
    const heroMockup = document.querySelector('.mockup-body');
    const mockupImg = document.getElementById('mockupImage');
    
    if (heroMockup && mockupImg) {
        let currentMode = 0;
        const modes = [
            { name: 'Blueprint Editor', filter: 'none', text: 'CrowdSafe AI — Blueprint Editor View' },
            { name: 'Crowd Simulator', filter: 'hue-rotate(40deg) saturate(1.1)', text: 'CrowdSafe AI — Real-time Simulation Engine' },
            { name: 'Analytics Dashboard', filter: 'hue-rotate(100deg) brightness(0.9)', text: 'CrowdSafe AI — Analytics & Certification View' }
        ];
        
        const mockupTitle = document.querySelector('.mockup-title');
        
        heroMockup.addEventListener('click', () => {
            currentMode = (currentMode + 1) % modes.length;
            const mode = modes[currentMode];
            
            // Apply visual filter to simulate different views
            mockupImg.style.filter = mode.filter;
            if (mockupTitle) {
                mockupTitle.textContent = mode.text;
            }
            
            // Temporary overlay feedback
            const feedback = document.createElement('div');
            feedback.style.position = 'absolute';
            feedback.style.bottom = '16px';
            feedback.style.right = '16px';
            feedback.style.padding = '6px 12px';
            feedback.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
            feedback.style.border = '1px solid var(--border-color)';
            feedback.style.borderRadius = '6px';
            feedback.style.fontSize = '0.75rem';
            feedback.style.color = 'var(--color-cyan)';
            feedback.style.fontWeight = '600';
            feedback.style.fontFamily = 'Outfit, sans-serif';
            feedback.style.pointerEvents = 'none';
            feedback.style.animation = 'tab-fade-in 0.2s ease-out';
            feedback.textContent = `Switched to: ${mode.name}`;
            
            // Remove previous feedback elements
            const oldFeedback = heroMockup.querySelector('.mode-feedback');
            if (oldFeedback) oldFeedback.remove();
            
            feedback.classList.add('mode-feedback');
            heroMockup.appendChild(feedback);
            
            setTimeout(() => {
                feedback.style.opacity = '0';
                feedback.style.transition = 'opacity 0.5s ease';
                setTimeout(() => feedback.remove(), 500);
            }, 1500);
        });
    }

});
