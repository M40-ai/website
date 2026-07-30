import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

class ScrollAnimations {
    constructor(threeScene) {
        this.threeScene = threeScene;
        this.sections = [];
        this.isMobile = window.innerWidth <= 768;
        
        this.init();
    }

    init() {
        this.setupNavbarAnimation();
        this.setupSection1Animations();
        this.setupSection2Animations();
        this.setupSection3Animations();
        this.setupSection4Animations();
        this.setupSection5Animations();
        this.setupBackgroundAnimations();
    }

    setupNavbarAnimation() {
        gsap.to('#navbar', {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: 'power3.out',
            delay: 0.5
        });
    }

    setupSection1Animations() {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-1',
                start: 'top top',
                end: 'bottom top',
                scrub: false,
                pin: false
            }
        });

        // Hero title animation
        tl.to('#hero-title', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out'
        }, 0);

        // Hero subtitle animation
        tl.to('#hero-subtitle', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out'
        }, 0.3);

        // CTA button animation
        tl.to('#hero-cta', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        }, 0.6);

        // Hero gradient fade in
        tl.to('#hero-gradient', {
            opacity: 1,
            duration: 2
        }, 0);
    }

    setupSection2Animations() {
        const can = this.threeScene.getCan();
        const camera = this.threeScene.getCamera();

        if (!can || !camera) return;

        // Store initial positions
        const initialCanX = can.position.x;
        const initialCamX = camera.position.x;

        // Create timeline for section 2
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-2',
                start: 'top bottom',
                end: 'center center',
                scrub: 1.5,
                toggleActions: 'play reverse play reverse'
            }
        });

        // Move can only 20% to the left (limited movement)
        const moveAmount = this.isMobile ? 0 : 0.8;
        
        tl.to(can.position, {
            x: initialCanX - moveAmount,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Camera follows slightly
        tl.to(camera.position, {
            x: initialCamX - moveAmount * 0.3,
            z: 7.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Text animations
        tl.to('#feature-1-title', {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out'
        }, 0.3);

        tl.to('#feature-1-text', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        }, 0.5);

        tl.to('#feature-1-btn', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, 0.7);
    }

    setupSection3Animations() {
        const can = this.threeScene.getCan();
        const camera = this.threeScene.getCamera();

        if (!can || !camera) return;

        // Calculate position from section 2
        const previousX = this.isMobile ? 0 : -0.8;
        const moveAmount = this.isMobile ? 0 : 1.6; // Move right by 20% from left position

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-3',
                start: 'top bottom',
                end: 'center center',
                scrub: 1.5,
                toggleActions: 'play reverse play reverse'
            }
        });

        // Move can to the right (20% movement)
        tl.to(can.position, {
            x: previousX + moveAmount,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Camera follows
        tl.to(camera.position, {
            x: (previousX * 0.3) + (moveAmount * 0.3),
            z: 7.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Text animations
        tl.to('#feature-2-title', {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out'
        }, 0.3);

        tl.to('#feature-2-text', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        }, 0.5);

        tl.to('#feature-2-btn', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, 0.7);
    }

    setupSection4Animations() {
        const can = this.threeScene.getCan();
        const camera = this.threeScene.getCamera();

        if (!can || !camera) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-4',
                start: 'top bottom',
                end: 'center center',
                scrub: 1.5,
                toggleActions: 'play reverse play reverse'
            }
        });

        // Return can to center
        tl.to(can.position, {
            x: 0,
            y: 0,
            z: 0,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Camera rotates slightly around object (10 degrees)
        const rotationAngle = Math.PI / 18; // 10 degrees in radians
        const camDistance = 8;
        
        tl.to(camera.position, {
            x: Math.sin(rotationAngle) * camDistance * 0.3,
            z: Math.cos(rotationAngle) * camDistance,
            duration: 2,
            ease: 'power2.inOut',
            onUpdate: function() {
                camera.lookAt(0, 0, 0);
            }
        }, 0);

        // Subtle rotation on the can
        tl.to(can.rotation, {
            y: can.rotation.y + 0.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Cards gradient
        tl.to('#cards-gradient', {
            opacity: 1,
            duration: 1.5
        }, 0.3);

        // Card animations with stagger
        tl.to(['#card-1', '#card-2', '#card-3'], {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        }, 0.5);
    }

    setupSection5Animations() {
        const can = this.threeScene.getCan();
        const camera = this.threeScene.getCamera();

        if (!can || !camera) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section-5',
                start: 'top bottom',
                end: 'center center',
                scrub: 1.5,
                toggleActions: 'play reverse play reverse'
            }
        });

        // Ensure can is perfectly centered
        tl.to(can.position, {
            x: 0,
            y: 0,
            z: 0,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Camera slowly zooms in
        tl.to(camera.position, {
            z: 6.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 0);

        // Final gradient becomes brighter
        tl.to('#final-gradient', {
            opacity: 1,
            duration: 1.5
        }, 0.3);

        // Title animation
        tl.to('#final-title', {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out'
        }, 0.5);

        // Text animation
        tl.to('#final-text', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        }, 0.7);

        // CTA button with magnetic effect
        tl.to('#final-cta', {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.7)'
        }, 0.9);
    }

    setupBackgroundAnimations() {
        // Continuous subtle background animation
        gsap.to('.bg-gradient-radial', {
            scale: 1.1,
            rotation: 5,
            duration: 20,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });

        // Parallax effect for particles based on scroll
        ScrollTrigger.create({
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
                const particles = this.threeScene.getScene()?.children.find(
                    child => child.type === 'Points'
                );
                if (particles) {
                    particles.rotation.y = self.progress * Math.PI * 0.1;
                }
            }
        });
    }

    // Method to reset all animations
    reset() {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        gsap.globalTimeline.clear();
    }
}

// Export instance
let scrollAnimations;

export function initScrollAnimations(threeScene) {
    scrollAnimations = new ScrollAnimations(threeScene);
    return scrollAnimations;
}

export default scrollAnimations;
