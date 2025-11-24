/* ============================================
   NAFEESATHUL MISRIYA - LANDING PAGE SCRIPTS
   ============================================ */

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// ============================================
// MODAL FUNCTIONS
// ============================================
function openRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Re-initialize Lucide icons for modal content
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function closeRegistrationModal() {
    const modal = document.getElementById('registrationModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('registrationModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeRegistrationModal();
            }
        });
    }
});

// ============================================
// FORM SUBMISSION HANDLER
// ============================================
function handleRegistration(event) {
    event.preventDefault();
    
    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        country: document.getElementById('country').value,
        course: document.getElementById('course').value,
        level: document.getElementById('level').value,
        message: document.getElementById('message').value,
        submittedAt: new Date().toISOString()
    };

    // Log form data (for testing)
    console.log('Registration Data:', formData);
    
    // Show success message with custom alert
    showSuccessMessage();
    
    // Reset form and close modal
    document.getElementById('registrationForm').reset();
    
    // Close modal after 2 seconds
    setTimeout(function() {
        closeRegistrationModal();
    }, 2000);
    
    // In production, you would send this data to your backend
    // Example:
    // fetch('YOUR_API_ENDPOINT/register', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //     console.log('Success:', data);
    //     showSuccessMessage();
    //     document.getElementById('registrationForm').reset();
    //     setTimeout(() => closeRegistrationModal(), 2000);
    // })
    // .catch((error) => {
    //     console.error('Error:', error);
    //     alert('Registration failed. Please try again.');
    // });
}

// ============================================
// SUCCESS MESSAGE FUNCTION
// ============================================
function showSuccessMessage() {
    // Create success notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 16px;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
        z-index: 3000;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideInRight 0.5s ease;
    `;
    
    notification.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="m9 12 2 2 4-4"></path>
        </svg>
        <div>
            <div style="font-size: 1.1rem; margin-bottom: 0.25rem;">Registration Successful! 🎉</div>
            <div style="font-size: 0.9rem; opacity: 0.9;">We'll contact you shortly via email.</div>
        </div>
    `;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(function() {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(function() {
            notification.remove();
        }, 500);
    }, 4000);
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or if it's the login button
            if (href === '#' || href.includes('localhost')) {
                return;
            }
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navLinks = document.getElementById('navLinks');
                if (navLinks) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });
});

// ============================================
// SCROLL ANIMATIONS WITH INTERSECTION OBSERVER
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.feature-card, .course-card, .testimonial-card'
    );
    
    animatedElements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// ============================================
// ESCAPE KEY TO CLOSE MODAL
// ============================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('registrationModal');
        if (modal && modal.classList.contains('active')) {
            closeRegistrationModal();
        }
    }
});

// ============================================
// FORM VALIDATION ENHANCEMENTS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    
    if (form) {
        // Phone number validation
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                // Allow only numbers, +, spaces, and hyphens
                this.value = this.value.replace(/[^\d\s\+\-]/g, '');
            });
        }

        // Email validation feedback
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (this.value && !emailPattern.test(this.value)) {
                    this.style.borderColor = '#ef4444';
                } else {
                    this.style.borderColor = '';
                }
            });
        }

        // Name validation (letters and spaces only)
        const nameInput = document.getElementById('fullName');
        if (nameInput) {
            nameInput.addEventListener('input', function(e) {
                // Allow only letters, spaces, and common name characters
                this.value = this.value.replace(/[^a-zA-Z\s\-\']/g, '');
            });
        }
    }
});

// ============================================
// STATS COUNTER ANIMATION
// ============================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Trigger counter animation when stats come into view
document.addEventListener('DOMContentLoaded', function() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number) {
                    entry.target.dataset.animated = 'true';
                    animateCounter(entry.target, number);
                }
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(stat) {
        statsObserver.observe(stat);
    });
});

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🌙 Welcome to Nafeesathul Misriya', 'color: #870a5a; font-size: 24px; font-weight: bold;');
console.log('%cWomen\'s Virtual Islamic Academy', 'color: #441154; font-size: 16px;');
console.log('%cEmpowering Muslim Women Through Knowledge', 'color: #666; font-size: 14px;');

// ============================================
// EXPORT FUNCTIONS (for testing/debugging)
// ============================================
window.nafeesFunctions = {
    openRegistrationModal,
    closeRegistrationModal,
    toggleMobileMenu,
    handleRegistration
};