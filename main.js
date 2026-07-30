/**
 * ========================================
 * MAIN APPLICATION ENTRY POINT
 * Initializes all components and interactions
 * ========================================
 */

class App {
    constructor() {
        this.scene3D = null;
        this.scrollAnimation = null;
        this.cursor = null;
        this.cursorFollower = null;
        
        this.init();
    }

    async init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        // Initialize 3D scene
        this.scene3D = new ThreeScene();
        
        // Initialize scroll animations
        this.scrollAnimation = new ScrollAnimation(this.scene3D);
        
        // Setup UI interactions
        this.setupCursor();
        this.setupMagneticButtons();
        this.setupScrollProgress();
        this.setupNavbar();
        this.setupRippleEffect();
        this.setupSmoothScroll();
        
        // Hide loading screen after everything is ready
        setTimeout(() => this.hideLoadingScreen(), 1000);
        
        // Handle window resize
        window.addEventListener('resize', () => this.onResize());
        
        console.log('✨ Premium Interactive Experience Loaded');
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('loaded');
            
            // Remove from DOM after transition
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }
    }

    setupCursor() {
        this.cursor = document.getElementById('cursor');
        this.cursorFollower = document.getElementById('cursor-follower');
        
        if (!this.cursor || !this.cursorFollower) return;
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let followerX = 0, followerY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        const animateCursor = () => {
            // Smooth lerp for cursor
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            
            // Slower lerp for follower
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;
            
            this.cursor.style.transform = `translate(${cursorX - 8}px, ${cursorY - 8}px)`;
            this.cursorFollower.style.transform = `translate(${followerX - 24}px, ${followerY - 24}px)`;
            
            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();
        
        // Cursor hover states
        const interactiveElements = document.querySelectorAll('a, button, .magnetic-btn, input, textarea');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hovered');
                this.cursorFollower.classList.add('hovered');
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hovered');
                this.cursorFollower.classList.remove('hovered');
            });
        });
    }

    setupMagneticButtons() {
        const magneticBtns = document.querySelectorAll('.magnetic-btn');
        
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                gsap.to(btn, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: 'elastic.out(1, 0.3)'
                });
            });
        });
    }

    setupScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        
        if (!progressBar) return;
        
        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            
            progressBar.style.width = `${progress}%`;
        };
        
        window.addEventListener('scroll', updateProgress);
        updateProgress();
    }

    setupNavbar() {
        const navbar = document.getElementById('navbar');
        
        if (!navbar) return;
        
        const updateNavbar = () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        
        window.addEventListener('scroll', updateNavbar);
        updateNavbar();
        
        // Smooth scroll for nav links
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    gsap.to(window, {
                        scrollTo: targetSection.offsetTop,
                        duration: 1,
                        ease: 'power3.inOut'
                    });
                }
            });
        });
    }

    setupRippleEffect() {
        const buttons = document.querySelectorAll('button, .magnetic-btn');
        
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                
                btn.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    setupSmoothScroll() {
        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href !== '#') {
                    e.preventDefault();
                    
                    const target = document.querySelector(href);
                    
                    if (target) {
                        gsap.to(window, {
                            scrollTo: {
                                y: target.offsetTop,
                                offsetY: 0
                            },
                            duration: 1.2,
                            ease: 'power3.inOut'
                        });
                    }
                }
            });
        });
    }

    onResize() {
        // Refresh ScrollTrigger on resize
        if (this.scrollAnimation) {
            this.scrollAnimation.refresh();
        }
        
        // Debounce resize events
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            if (this.scene3D) {
                this.scene3D.onResize();
            }
        }, 250);
    }
}

// Initialize the application when script loads
window.addEventListener('load', () => {
    window.app = new App();
});

// Export for debugging
window.App = App;
