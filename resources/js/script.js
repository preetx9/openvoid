// Optimized for Bootstrap and smooth performance
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlighting with throttling
    let ticking = false;
    
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateActiveNav);
            ticking = true;
        }
    }, { passive: true });

    // Optimized typing animation
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const words = ['Convert', 'Perform', 'Deliver', 'Scale', 'Grow'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                setTimeout(() => isDeleting = true, 1500);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            const typingSpeed = isDeleting ? 80 : 120;
            setTimeout(typeEffect, typingSpeed);
        }

        setTimeout(typeEffect, 1000);
    }

    // Optimized Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate stats only once
                if (entry.target.classList.contains('hero-stats') && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';
                    setTimeout(() => animateStats(), 300);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Duplicate carousel items for seamless loop
    function duplicateCarouselItems() {
        const workCarousel = document.querySelector('.work-carousel');
        const clientsCarousel = document.querySelector('.clients-carousel');
        
        if (workCarousel) {
            const workItems = workCarousel.querySelectorAll('.work-item');
            workItems.forEach(item => {
                const clone = item.cloneNode(true);
                workCarousel.appendChild(clone);
            });
        }
        
        if (clientsCarousel) {
            const clientItems = clientsCarousel.querySelectorAll('.testimonial-card');
            clientItems.forEach(item => {
                const clone = item.cloneNode(true);
                clientsCarousel.appendChild(clone);
            });
        }
    }

    // Initialize carousel duplication
    duplicateCarouselItems();

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.work-item, .testimonial-card, .hero-stats, .reality-stat'
    );
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        el.style.transitionDelay = `${Math.min(index * 0.1, 0.6)}s`;
        observer.observe(el);
    });

    // Optimized stats animation
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const finalValue = stat.textContent;
            const isPercent = finalValue.includes('%');
            const isPlus = finalValue.includes('+');
            const numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
            
            let currentValue = 0;
            const increment = numericValue / 25;
            
            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= numericValue) {
                    currentValue = numericValue;
                    clearInterval(counter);
                }
                
                let displayValue = Math.floor(currentValue);
                if (isPercent) {
                    displayValue += '%';
                } else if (isPlus) {
                    displayValue += '+';
                }
                
                stat.textContent = displayValue;
            }, 40);
        });
    }

    // Enhanced form handling with Bootstrap integration
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalHTML = submitButton.innerHTML;
            
            // Show loading state
            submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Booking Your Call...';
            submitButton.disabled = true;
            
            // Simulate booking process
            setTimeout(() => {
                submitButton.innerHTML = '<i class="bx bx-check me-2"></i>Call Booked!';
                submitButton.classList.remove('btn-primary');
                submitButton.classList.add('btn-success');
                
                setTimeout(() => {
                    showNotification('🎉 Success! We\'ll call you within 2 hours.', 'success');
                    
                    // Reset form
                    setTimeout(() => {
                        contactForm.reset();
                        
                        submitButton.innerHTML = originalHTML;
                        submitButton.classList.remove('btn-success');
                        submitButton.classList.add('btn-primary');
                        submitButton.disabled = false;
                    }, 3000);
                }, 2000);
            }, 2000);
        });

        // Field validation with visual feedback
        const inputs = contactForm.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim()) {
                    this.style.borderColor = 'var(--color-success)';
                } else {
                    this.style.borderColor = 'var(--color-gray)';
                }
            });
        });
    }

    // Bootstrap-optimized notification system
    function showNotification(message, type) {
        const existing = document.querySelector('.toast-notification');
        if (existing) existing.remove();
        
        const notification = document.createElement('div');
        notification.className = 'toast-notification position-fixed';
        notification.innerHTML = `
            <div class="d-flex align-items-center p-3 rounded shadow-lg">
                <i class="bx ${type === 'success' ? 'bx-check-circle' : 'bx-error-circle'} me-2 fs-4"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Styling
        notification.style.cssText = `
            top: 100px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(20px);
            color: white;
            border-radius: 15px !important;
            border: 1px solid var(--color-accent);
            z-index: 1050;
            transform: translateX(100%);
            transition: transform 0.4s ease;
            max-width: 350px;
        `;
        
        const icon = notification.querySelector('i');
        icon.style.color = type === 'success' ? 'var(--color-success)' : '#ef4444';
        
        document.body.appendChild(notification);
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translateX(0)';
        });
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 400);
        }, 5000);
    }

    // Make it globally available
    window.showNotification = showNotification;

    // Optimize Bootstrap navbar collapse for mobile
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });
    }

    // Performance optimization: Preload critical images
    const criticalImages = [
        'https://via.placeholder.com/400x300/292929/ffc815?text=Restaurant+Website'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    // Debounced resize handler
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Handle resize events if needed
        }, 250);
    }, { passive: true });
});

// Contact Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('submitBtn');
      const btnText = document.getElementById('btnText');
      const formMessage = document.getElementById('formMessage');
      const originalBtnText = btnText.textContent;
      
      const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim()
      };
      
      submitBtn.disabled = true;
      btnText.textContent = 'Sending...';
      
      try {
        const response = await fetch('/api/submit-contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (response.ok) {
          formMessage.className = 'alert alert-success mt-3';
          formMessage.innerHTML = '<strong>✓ Success!</strong> Thank you! We\'ll contact you within 24 hours.';
          formMessage.style.display = 'block';
          contactForm.reset();
        } else {
          formMessage.className = 'alert alert-danger mt-3';
          formMessage.innerHTML = '<strong>✗ Error!</strong> Something went wrong. Please try again.';
          formMessage.style.display = 'block';
        }
      } catch (error) {
        console.error('Error:', error);
        formMessage.className = 'alert alert-danger mt-3';
        formMessage.innerHTML = '<strong>✗ Network Error!</strong> Please check your connection.';
        formMessage.style.display = 'block';
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = originalBtnText;
        
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 5000);
      }
    });
  }
});
