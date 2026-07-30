import { Lenis } from '@studio-freight/lenis';
import gsap from 'gsap';
import threeScene from './threeScene.js';
import { initScrollAnimations } from './scrollAnimations.js';

class App {
    constructor() {
        this.lenis = null;
        this.cursor = null;
        this.cursorFollower = null;
        this.magneticButtons = [];
        
        this.init();
    }

    init() {
        // Initialize smooth scroll with Lenis
        this.initLenis();
        
        // Initialize custom cursor
        this.initCursor();
        
        // Initialize magnetic buttons
        this.initMagneticButtons();
        
        // Initialize scroll animations after a short delay to ensure 3D scene is ready
        setTimeout(() => {
            initScrollAnimations(threeScene);
            this.hideLoader();
        }, 1000);
        
        // Handle visibility changes to pause/resume rendering
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // Pause when tab is not visible
            } else {
                // Resume when tab becomes visible
            }
        });
    }

    initLenis() {
        this.lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false
        });

        // Sync Lenis with GSAP ScrollTrigger
        this.lenis.on('scroll', (e) => {
            // Can add additional scroll-based effects here
        });

        // Animation frame loop for smooth scrolling
        const raf = (time) => {
            this.lenis.raf(time);
            requestAnimationFrame(raf);
        };

        requestAnimationFrame(raf);
    }

    initCursor() {
        this.cursor = document.getElementById('cursor');
        this.cursorFollower = document.getElementById('cursor-follower');

        if (!this.cursor || !this.cursorFollower) return;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;
        let followerX = 0;
        let followerY = 0;

        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Animate cursor with lerp for smooth following
        const animateCursor = () => {
            // Direct cursor movement (faster)
            cursorX += (mouseX - cursorX) * 0.5;
            cursorY += (mouseY - cursorY) * 0.5;

            // Follower movement (slower, more lag)
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            this.cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
            this.cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;

            requestAnimationFrame(animateCursor);
        };

        animateCursor();

        // Cursor hover states
        const interactiveElements = document.querySelectorAll('a, button, .magnetic-btn, input, textarea');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hovered');
                this.cursorFollower.classList.add('hovered');
                
                gsap.to(this.cursor, {
                    scale: 1.5,
                    duration: 0.3
                });
                
                gsap.to(this.cursorFollower, {
                    scale: 1.5,
                    opacity: 0.5,
                    duration: 0.3
                });
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hovered');
                this.cursorFollower.classList.remove('hovered');
                
                gsap.to(this.cursor, {
                    scale: 1,
                    duration: 0.3
                });
                
                gsap.to(this.cursorFollower, {
                    scale: 1,
                    opacity: 0.3,
                    duration: 0.3
                });
            });
        });
    }

    initMagneticButtons() {
        this.magneticButtons = document.querySelectorAll('.magnetic-btn');

        this.magneticButtons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                // Magnetic pull effect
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

            // Ripple effect on click
            btn.addEventListener('click', (e) => {
                const rect = btn.getBoundingClientRect();
                const ripple = document.createElement('span');
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple-effect 0.6s ease-out;
                    left: ${x}px;
                    top: ${y}px;
                    pointer-events: none;
                `;

                btn.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    hideLoader() {
        const loader = document.getElementById('loader');
        const progressBar = document.getElementById('progress-bar');

        // Simulate loading progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 20;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                // Fade out loader
                gsap.to(loader, {
                    opacity: 0,
                    duration: 0.8,
                    delay: 0.3,
                    onComplete: () => {
                        loader.style.display = 'none';
                    }
                });
            }
            
            progressBar.style.width = `${Math.min(progress, 100)}%`;
        }, 100);
    }

    // Add CSS for ripple animation dynamically
    addRippleAnimation() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple-effect {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const app = new App();
        app.addRippleAnimation();
    });
} else {
    const app = new App();
    app.addRippleAnimation();
}

// Export for potential external access
export default App;
