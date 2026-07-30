/**
 * ========================================
 * SCROLL ANIMATIONS WITH GSAP & ScrollTrigger
 * Cinematic storytelling through scroll
 * ========================================
 */

class ScrollAnimation {
    constructor(scene3D) {
        this.scene3D = scene3D;
        this.sections = [];
        this.currentSection = 0;
        this.isMobile = window.innerWidth <= 768;
        this.isTablet = window.innerWidth <= 1024 && window.innerWidth > 768;
        
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);
        
        this.init();
        this.addResponsiveListeners();
    }

    init() {
        // Get all sections
        this.sections = [
            document.getElementById('section1'),
            document.getElementById('section2'),
            document.getElementById('section3'),
            document.getElementById('section4'),
            document.getElementById('section5')
        ];

        // Create timeline for smooth scroll-based animations
        this.createScrollTimeline();
        
        // Animate content in each section
        this.animateSectionContent();
    }

    addResponsiveListeners() {
        window.addEventListener('resize', () => {
            const wasMobile = this.isMobile;
            const wasTablet = this.isTablet;
            
            this.isMobile = window.innerWidth <= 768;
            this.isTablet = window.innerWidth <= 1024 && window.innerWidth > 768;
            
            // Refresh ScrollTrigger on resize
            ScrollTrigger.refresh();
            
            // Adjust positions if viewport type changed
            if (wasMobile !== this.isMobile || wasTablet !== this.isTablet) {
                this.adjustForViewport();
            }
        });
    }

    adjustForViewport() {
        // On mobile, keep can centered with minimal movement
        if (this.isMobile) {
            gsap.to(this.scene3D.can.position, {
                x: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
            gsap.to(this.scene3D.camera.position, {
                x: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        }
    }

    createScrollTimeline() {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: 'main',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
                pin: false,
                invalidateOnRefresh: true
            }
        });

        // Calculate movement values based on viewport
        const canMoveX = this.isMobile ? 0 : (this.isTablet ? -0.6 : -1.2);
        const cameraMoveX = this.isMobile ? 0 : (this.isTablet ? -0.15 : -0.3);
        const canZ = this.isMobile ? 7.5 : 7;

        // SECTION 1 to SECTION 2: Can moves LEFT (max 20% from center)
        // Object occupies ~40% of screen, text uses remaining space
        tl.to(this.scene3D.can.position, {
            x: canMoveX,
            y: 0,
            z: canZ,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section2')
        .to(this.scene3D.can.rotation, {
            y: Math.PI * 0.75,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section2')
        // Camera pans slightly left to follow object
        .to(this.scene3D.camera.position, {
            x: cameraMoveX,
            z: canZ + 0.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section2');

        // SECTION 2 to SECTION 3: Can moves RIGHT (max 20% from center)
        // Keep object fully visible with balanced composition
        tl.to(this.scene3D.can.position, {
            x: Math.abs(canMoveX),
            y: 0.2,
            z: canZ,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section3')
        .to(this.scene3D.can.rotation, {
            y: Math.PI * 1.5,
            x: 0.15,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section3')
        // Camera pans slightly right to follow object
        .to(this.scene3D.camera.position, {
            x: Math.abs(cameraMoveX),
            z: canZ + 0.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section3');

        // SECTION 3 to SECTION 4: Can centers, camera rotates around
        // Subtle movement for premium feel
        tl.to(this.scene3D.can.position, {
            x: 0,
            y: 0,
            z: canZ + 0.2,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section4')
        .to(this.scene3D.can.rotation, {
            y: Math.PI * 2.25,
            x: 0,
            z: 0,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section4')
        .to(this.scene3D.camera.position, {
            x: 0,
            y: 0.3,
            z: canZ + 1,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section4')
        .to(this.scene3D.lights.key.color, {
            r: new THREE.Color(0x8B5CF6).r,
            g: new THREE.Color(0x8B5CF6).g,
            b: new THREE.Color(0x8B5CF6).b,
            duration: 2
        }, 'section4');

        // SECTION 4 to SECTION 5: Can scales up slightly, camera zooms, particles increase
        // Final CTA emphasis while keeping object fully visible
        const finalScale = this.isMobile ? 1.1 : 1.2;
        tl.to(this.scene3D.can.scale, {
            x: finalScale,
            y: finalScale,
            z: finalScale,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section5')
        .to(this.scene3D.can.position, {
            x: 0,
            y: 0.3,
            z: canZ - 0.5,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section5')
        .to(this.scene3D.can.rotation, {
            y: Math.PI * 3,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section5')
        .to(this.scene3D.camera.position, {
            z: canZ,
            duration: 2,
            ease: 'power2.inOut'
        }, 'section5')
        .to(this.scene3D.particles.material, {
            opacity: 0.9,
            size: 0.07,
            duration: 2
        }, 'section5')
        .to(this.scene3D.lights.key, {
            intensity: 1.6,
            duration: 2
        }, 'section5');

        return tl;
    }

    animateSectionContent() {
        // Section 2 animations
        gsap.timeline({
            scrollTrigger: {
                trigger: '#section2',
                start: 'top center',
                end: 'center center',
                scrub: 1,
                toggleActions: 'play reverse play reverse'
            }
        })
        .to('.content-right', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.hero-title', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.8')
        .from('.hero-text', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-btn', {
            opacity: 0,
            scale: 0.8,
            duration: 0.4,
            ease: 'back.out(1.7)'
        }, '-=0.4');

        // Section 3 animations
        gsap.timeline({
            scrollTrigger: {
                trigger: '#section3',
                start: 'top center',
                end: 'center center',
                scrub: 1,
                toggleActions: 'play reverse play reverse'
            }
        })
        .to('.content-left', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.hero-title', {
            opacity: 0,
            y: -50,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.8')
        .from('.hero-text', {
            opacity: 0,
            y: -30,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-btn', {
            opacity: 0,
            scale: 0.8,
            duration: 0.4,
            ease: 'back.out(1.7)'
        }, '-=0.4');

        // Section 4 animations
        gsap.timeline({
            scrollTrigger: {
                trigger: '#section4',
                start: 'top center',
                end: 'center center',
                scrub: 1,
                toggleActions: 'play reverse play reverse'
            }
        })
        .to('.content-center', {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.hero-title', {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.8')
        .from('.hero-text', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-btn', {
            opacity: 0,
            scale: 0.8,
            duration: 0.4,
            ease: 'back.out(1.7)'
        }, '-=0.4');

        // Section 5 (Final CTA) animations
        gsap.timeline({
            scrollTrigger: {
                trigger: '#section5',
                start: 'top center',
                end: 'center center',
                scrub: 1,
                toggleActions: 'play reverse play reverse'
            }
        })
        .to('.content-final', {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.final-title', {
            opacity: 0,
            y: 80,
            duration: 1,
            ease: 'power4.out'
        }, '-=0.8')
        .from('.final-text', {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.final-btn', {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)'
        }, '-=0.4');
    }

    // Refresh ScrollTrigger on window resize
    refresh() {
        ScrollTrigger.refresh();
    }
}

// Export for use in other modules
window.ScrollAnimation = ScrollAnimation;
