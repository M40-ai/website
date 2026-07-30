/**
 * ========================================
 * THREE.JS SCENE SETUP
 * Premium 3D Soda Can with Particles
 * ========================================
 */

class ThreeScene {
    constructor() {
        this.container = document.getElementById('canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.can = null;
        this.particles = null;
        this.lights = {};
        this.mouse = { x: 0, y: 0 };
        this.targetRotation = { x: 0, y: 0 };
        this.clock = new THREE.Clock();
        
        this.init();
        this.createScene();
        this.createCamera();
        this.createRenderer();
        this.createLighting();
        this.createCan();
        this.createParticles();
        this.addEventListeners();
        this.animate();
    }

    init() {
        // Initialize Three.js globals if needed
        window.THREE = THREE;
    }

    createScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x050505);
        this.scene.fog = new THREE.FogExp2(0x050505, 0.02);
    }

    createCamera() {
        const fov = 45;
        const aspect = this.container.clientWidth / this.container.clientHeight;
        const near = 0.1;
        const far = 1000;

        this.camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
        this.camera.position.set(0, 0, 8);
        this.camera.lookAt(0, 0, 0);
    }

    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        
        this.container.appendChild(this.renderer.domElement);
    }

    createLighting() {
        // Ambient light for base illumination
        this.lights.ambient = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(this.lights.ambient);

        // Main key light (studio lighting)
        this.lights.key = new THREE.DirectionalLight(0xffffff, 1.2);
        this.lights.key.position.set(5, 5, 5);
        this.lights.key.castShadow = true;
        this.lights.key.shadow.mapSize.width = 2048;
        this.lights.key.shadow.mapSize.height = 2048;
        this.lights.key.shadow.camera.near = 0.5;
        this.lights.key.shadow.camera.far = 50;
        this.lights.key.shadow.bias = -0.0001;
        this.scene.add(this.lights.key);

        // Fill light (blue accent)
        this.lights.fill = new THREE.DirectionalLight(0x3B82F6, 0.6);
        this.lights.fill.position.set(-5, 2, 3);
        this.scene.add(this.lights.fill);

        // Rim light (purple accent)
        this.lights.rim = new THREE.DirectionalLight(0x8B5CF6, 0.8);
        this.lights.rim.position.set(0, 5, -5);
        this.scene.add(this.lights.rim);

        // Bottom light (orange accent)
        this.lights.bottom = new THREE.DirectionalLight(0xF97316, 0.4);
        this.lights.bottom.position.set(0, -5, 3);
        this.scene.add(this.lights.bottom);

        // Point lights for reflections
        const pointLight1 = new THREE.PointLight(0x3B82F6, 0.5, 20);
        pointLight1.position.set(3, 2, 3);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0x8B5CF6, 0.5, 20);
        pointLight2.position.set(-3, 2, 3);
        this.scene.add(pointLight2);
    }

    createCan() {
        // Create a realistic soda can using CylinderGeometry
        const canGroup = new THREE.Group();

        // Can body dimensions (standard soda can proportions)
        const canRadius = 0.8;
        const canHeight = 3.5;
        const canSegments = 64;

        // Main can body material (metallic with gradient)
        const bodyMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x3B82F6,
            metalness: 0.9,
            roughness: 0.15,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            envMapIntensity: 1.5,
            reflectivity: 0.9,
            side: THREE.DoubleSide
        });

        // Create gradient effect using vertex colors or multiple materials
        const bodyGeometry = new THREE.CylinderGeometry(canRadius, canRadius, canHeight, canSegments);
        
        // Add some detail lines to the can
        const topRimGeometry = new THREE.TorusGeometry(canRadius, 0.05, 16, canSegments);
        const topRimMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0.95,
            roughness: 0.1,
            clearcoat: 1.0
        });
        const topRim = new THREE.Mesh(topRimGeometry, topRimMaterial);
        topRim.rotation.x = Math.PI / 2;
        topRim.position.y = canHeight / 2;
        canGroup.add(topRim);

        const bottomRimGeometry = new THREE.TorusGeometry(canRadius, 0.05, 16, canSegments);
        const bottomRim = new THREE.Mesh(bottomRimGeometry, topRimMaterial);
        bottomRim.rotation.x = Math.PI / 2;
        bottomRim.position.y = -canHeight / 2;
        canGroup.add(bottomRim);

        // Can body with custom shader for gradient
        const gradientShader = {
            uniforms: {
                colorTop: { value: new THREE.Color(0x3B82F6) },
                colorBottom: { value: new THREE.Color(0x8B5CF6) },
                time: { value: 0 }
            },
            vertexShader: `
                varying vec2 vUv;
                varying vec3 vNormal;
                varying vec3 vPosition;
                
                void main() {
                    vUv = uv;
                    vNormal = normalize(normalMatrix * normal);
                    vPosition = position;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 colorTop;
                uniform vec3 colorBottom;
                uniform float time;
                varying vec2 vUv;
                varying vec3 vNormal;
                varying vec3 vPosition;
                
                void main() {
                    float gradientFactor = vUv.y;
                    vec3 baseColor = mix(colorBottom, colorTop, gradientFactor);
                    
                    // Add subtle animation
                    float pulse = sin(time * 2.0 + vUv.y * 10.0) * 0.05;
                    baseColor += pulse;
                    
                    // Fresnel effect for metallic look
                    vec3 viewDir = normalize(cameraPosition - vPosition);
                    float fresnel = pow(1.0 - dot(viewDir, vNormal), 3.0);
                    baseColor += fresnel * 0.3;
                    
                    gl_FragColor = vec4(baseColor, 1.0);
                }
            `
        };

        const bodyShaderMaterial = new THREE.ShaderMaterial({
            uniforms: gradientShader.uniforms,
            vertexShader: gradientShader.vertexShader,
            fragmentShader: gradientShader.fragmentShader,
            transparent: false
        });

        const body = new THREE.Mesh(bodyGeometry, bodyShaderMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        canGroup.add(body);

        // Top cap
        const topCapGeometry = new THREE.CylinderGeometry(canRadius * 0.9, canRadius * 0.9, 0.1, canSegments);
        const capMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xcccccc,
            metalness: 0.95,
            roughness: 0.2,
            clearcoat: 0.8
        });
        const topCap = new THREE.Mesh(topCapGeometry, capMaterial);
        topCap.position.y = canHeight / 2 + 0.05;
        canGroup.add(topCap);

        // Bottom cap
        const bottomCap = new THREE.Mesh(topCapGeometry, capMaterial);
        bottomCap.position.y = -canHeight / 2 - 0.05;
        canGroup.add(bottomCap);

        // Pull tab on top
        const tabGroup = new THREE.Group();
        const tabBaseGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.02, 32);
        const tabBase = new THREE.Mesh(tabBaseGeometry, capMaterial);
        tabBase.position.y = canHeight / 2 + 0.06;
        tabGroup.add(tabBase);

        const tabRingGeometry = new THREE.TorusGeometry(0.1, 0.02, 8, 32);
        const tabRing = new THREE.Mesh(tabRingGeometry, capMaterial);
        tabRing.rotation.x = Math.PI / 2;
        tabRing.position.y = canHeight / 2 + 0.07;
        tabRing.position.z = 0.3;
        tabGroup.add(tabRing);

        canGroup.add(tabGroup);

        // Store shader material reference for animation
        this.canShaderUniforms = bodyShaderMaterial.uniforms;

        this.can = canGroup;
        this.scene.add(this.can);

        // Add a subtle glow plane behind the can
        const glowGeometry = new THREE.PlaneGeometry(10, 10);
        const glowMaterial = new THREE.ShaderMaterial({
            uniforms: {
                color1: { value: new THREE.Color(0x3B82F6) },
                color2: { value: new THREE.Color(0x8B5CF6) },
                time: { value: 0 }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 color1;
                uniform vec3 color2;
                uniform float time;
                varying vec2 vUv;
                
                void main() {
                    float dist = length(vUv - 0.5);
                    float glow = exp(-dist * 3.0);
                    vec3 color = mix(color1, color2, sin(time * 0.5) * 0.5 + 0.5);
                    gl_FragColor = vec4(color, glow * 0.3);
                }
            `,
            transparent: true,
            blending: THREE.AdditiveBlending,
            side: THREE.DoubleSide,
            depthWrite: false
        });

        this.glowPlane = new THREE.Mesh(glowGeometry, glowMaterial);
        this.glowPlane.position.z = -2;
        this.scene.add(this.glowPlane);
    }

    createParticles() {
        const particleCount = 200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);
        const opacities = new Float32Array(particleCount);

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 30;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;

            sizes[i] = Math.random() * 0.1 + 0.02;
            opacities[i] = Math.random() * 0.5 + 0.2;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
        geometry.setAttribute('opacity', new THREE.BufferAttribute(opacities, 1));

        const material = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.05,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        // Store initial positions for animation
        this.particleData = [];
        for (let i = 0; i < particleCount; i++) {
            this.particleData.push({
                speed: Math.random() * 0.5 + 0.2,
                amplitude: Math.random() * 0.5 + 0.2,
                phase: Math.random() * Math.PI * 2
            });
        }
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.onResize());
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    }

    onResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    onMouseMove(event) {
        // Normalize mouse position (-1 to 1)
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Smooth target rotation based on mouse (reduced for subtle effect)
        // Keep rotation minimal to ensure object stays fully visible
        this.targetRotation.x = this.mouse.y * 0.15;
        this.targetRotation.y = this.mouse.x * 0.15;
    }

    updateParticles(delta, time) {
        if (!this.particles) return;

        const positions = this.particles.geometry.attributes.position.array;
        const sizes = this.particles.geometry.attributes.size.array;

        for (let i = 0; i < this.particleData.length; i++) {
            const data = this.particleData[i];
            
            // Floating motion
            positions[i * 3 + 1] += Math.sin(time * data.speed + data.phase) * data.amplitude * delta;
            
            // Gentle rotation around center
            const angle = time * 0.1 + data.phase;
            const radius = Math.sqrt(positions[i * 3] ** 2 + positions[i * 3 + 2] ** 2);
            if (radius > 0.1) {
                positions[i * 3] = Math.cos(angle) * radius;
                positions[i * 3 + 2] = Math.sin(angle) * radius;
            }
        }

        this.particles.geometry.attributes.position.needsUpdate = true;
        this.particles.rotation.y += delta * 0.05;
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = this.clock.getDelta();
        const elapsed = this.clock.getElapsedTime();

        // Update shader uniforms
        if (this.canShaderUniforms) {
            this.canShaderUniforms.time.value = elapsed;
        }

        if (this.glowPlane && this.glowPlane.material.uniforms) {
            this.glowPlane.material.uniforms.time.value = elapsed;
        }

        // Animate can rotation (idle) - subtle continuous rotation
        if (this.can) {
            // Only apply idle rotation when not being controlled by scroll
            this.can.rotation.y += delta * 0.15;
            
            // Floating motion (subtle)
            this.can.position.y = Math.sin(elapsed * 1.2) * 0.15;
            
            // Mouse interaction (smooth lerp) - keep minimal for visibility
            this.can.rotation.x += (this.targetRotation.x - this.can.rotation.x) * 0.03;
            this.can.rotation.z += (-this.targetRotation.y - this.can.rotation.z) * 0.03;
        }

        // Update particles
        this.updateParticles(delta, elapsed);

        // Render
        this.renderer.render(this.scene, this.camera);
    }

    // Public methods for scroll animations
    setCanPosition(x, y, z, duration = 1) {
        gsap.to(this.can.position, {
            x: x,
            y: y,
            z: z,
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    setCanRotation(x, y, z, duration = 1) {
        gsap.to(this.can.rotation, {
            x: x,
            y: y,
            z: z,
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    setCameraPosition(x, y, z, duration = 1) {
        gsap.to(this.camera.position, {
            x: x,
            y: y,
            z: z,
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    setCameraLookAt(x, y, z, duration = 1) {
        const lookAtVector = new THREE.Vector3(x, y, z);
        
        gsap.to(this.camera.position, {
            onUpdate: function() {
                this.camera.lookAt(lookAtVector);
            }.bind(this),
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    rotateCan(yRotation, duration = 1) {
        gsap.to(this.can.rotation, {
            y: this.can.rotation.y + yRotation,
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    scaleCan(scale, duration = 1) {
        gsap.to(this.can.scale, {
            x: scale,
            y: scale,
            z: scale,
            duration: duration,
            ease: 'power2.inOut'
        });
    }

    changeLightColor(color, intensity, duration = 1) {
        gsap.to(this.lights.key.color, {
            r: new THREE.Color(color).r,
            g: new THREE.Color(color).g,
            b: new THREE.Color(color).b,
            duration: duration
        });
        
        gsap.to(this.lights.key, {
            intensity: intensity,
            duration: duration
        });
    }

    increaseParticles(count, duration = 1) {
        // Animate particle opacity and size for increased effect
        gsap.to(this.particles.material, {
            opacity: 0.9,
            size: 0.08,
            duration: duration
        });
    }

    resetParticles(duration = 1) {
        gsap.to(this.particles.material, {
            opacity: 0.6,
            size: 0.05,
            duration: duration
        });
    }
}

// Export for use in other modules
window.ThreeScene = ThreeScene;
