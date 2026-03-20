document.addEventListener('DOMContentLoaded', () => {
    // Current Year for Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = navLinks.querySelectorAll('a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            icon.style.color = 'var(--clr-brown)';
        } else {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
            if(window.scrollY < 50) {
                icon.style.color = 'var(--clr-white)';
            }
        }
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
            if(window.scrollY < 50) {
                icon.style.color = 'var(--clr-white)';
            }
        });
    });

    // Menu Filtering
    const filterBtns = document.querySelectorAll('.category-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // Open/Closed Status Logic
    const updateOperatingStatus = () => {
        const indicator = document.getElementById('status-indicator');
        const statusText = indicator.querySelector('.status-text');
        
        // Get current local time
        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        
        // Operating Hours: 7:00 AM to 10:00 PM (22:00) as a reasonable assumption for a family restaurant
        const openHour = 7;
        const closeHour = 22;
        
        let isOpen = false;
        
        if (currentHour >= openHour && currentHour < closeHour) {
            isOpen = true;
        }

        if (isOpen) {
            indicator.classList.remove('closed');
            indicator.classList.add('open');
            statusText.textContent = 'Currently Open';
        } else {
            indicator.classList.remove('open');
            indicator.classList.add('closed');
            statusText.textContent = 'Currently Closed';
        }
    };

    updateOperatingStatus();
    // Update status exactly every minute
    setInterval(updateOperatingStatus, 60000);

    // Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });
    
    // Trigger animations for elements immediately visible on load (like hero content)
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-in-up').forEach(el => {
            el.classList.add('visible');
        });
    }, 100);
});
