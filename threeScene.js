import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import gsap from 'gsap';

class ThreeScene {
    constructor() {
        this.container = document.getElementById('canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.sodaCan = null;
        this.particles = null;
        this.lights = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetRotationX = 0;
        this.targetRotationY = 0;
        this.clock = new THREE.Clock();
        
        this.init();
        this.createScene();
        this.createCamera();
        this.createRenderer();
        this.createLights();
        this.createParticles();
        this.createSodaCan();
        this.addEventListeners();
        this.animate();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x050505);
        this.scene.fog = new THREE.FogExp2(0x050505, 0.02);
    }

    createCamera() {
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
        this.camera.position.set(0, 0, 8);
        this.camera.lookAt(0, 0, 0);
    }

    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        
        this.container.appendChild(this.renderer.domElement);
    }

    createLights() {
        // Ambient light for base illumination
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.scene.add(ambientLight);
        this.lights.push(ambientLight);

        // Main key light (warm)
        const keyLight = new THREE.DirectionalLight(0xffeedd, 1.5);
        keyLight.position.set(5, 5, 5);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.width = 2048;
        keyLight.shadow.mapSize.height = 2048;
        keyLight.shadow.camera.near = 0.5;
        keyLight.shadow.camera.far = 50;
        keyLight.shadow.bias = -0.0001;
        this.scene.add(keyLight);
        this.lights.push(keyLight);

        // Fill light (cool blue)
        const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.8);
        fillLight.position.set(-5, 2, 3);
        this.scene.add(fillLight);
        this.lights.push(fillLight);

        // Rim light (purple/pink for edge highlight)
        const rimLight = new THREE.DirectionalLight(0xc084fc, 0.6);
        rimLight.position.set(0, -3, -5);
        this.scene.add(rimLight);
        this.lights.push(rimLight);

        // Top light
        const topLight = new THREE.PointLight(0xffffff, 0.5);
        topLight.position.set(0, 8, 0);
        this.scene.add(topLight);
        this.lights.push(topLight);

        // Bottom accent light
        const bottomLight = new THREE.PointLight(0xf472b6, 0.3);
        bottomLight.position.set(0, -5, 2);
        this.scene.add(bottomLight);
        this.lights.push(bottomLight);
    }

    createParticles() {
        const particleCount = 500;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        const colorPalette = [
            new THREE.Color(0x60a5fa),
            new THREE.Color(0xc084fc),
            new THREE.Color(0xf472b6),
            new THREE.Color(0xffffff)
        ];

        for (let i = 0; i < particleCount; i++) {
            // Position particles in a sphere around the scene
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const radius = 15 + Math.random() * 20;

            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = radius * Math.cos(phi);

            const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;

            sizes[i] = Math.random() * 0.1 + 0.02;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const material = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    createSodaCan() {
        // Create a procedural soda can using CylinderGeometry
        const canGroup = new THREE.Group();

        // Can body dimensions (standard soda can proportions)
        const canRadius = 0.8;
        const canHeight = 3.5;
        const canSegments = 64;

        // Main can body with metallic material
        const bodyGeometry = new THREE.CylinderGeometry(
            canRadius, 
            canRadius, 
            canHeight, 
            canSegments, 
            1, 
            true // Open ended, we'll add caps
        );

        // PBR Metallic material for the can body
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: 0x60a5fa,
            metalness: 0.9,
            roughness: 0.2,
            envMapIntensity: 1.5,
            side: THREE.DoubleSide
        });

        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        canGroup.add(body);

        // Can top (metal cap)
        const topGeometry = new THREE.CylinderGeometry(
            canRadius, 
            canRadius, 
            0.15, 
            canSegments
        );

        const capMaterial = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            metalness: 0.95,
            roughness: 0.15,
            envMapIntensity: 1.5
        });

        const top = new THREE.Mesh(topGeometry, capMaterial);
        top.position.y = canHeight / 2 + 0.075;
        top.castShadow = true;
        top.receiveShadow = true;
        canGroup.add(top);

        // Can bottom
        const bottom = new THREE.Mesh(topGeometry, capMaterial);
        bottom.position.y = -canHeight / 2 - 0.075;
        bottom.castShadow = true;
        bottom.receiveShadow = true;
        canGroup.add(bottom);

        // Add a label/band around the middle
        const labelGeometry = new THREE.CylinderGeometry(
            canRadius + 0.005, 
            canRadius + 0.005, 
            canHeight * 0.4, 
            canSegments, 
            1, 
            true
        );

        const labelMaterial = new THREE.MeshStandardMaterial({
            color: 0xf472b6,
            metalness: 0.3,
            roughness: 0.4,
            emissive: 0xf472b6,
            emissiveIntensity: 0.2,
            side: THREE.DoubleSide
        });

        const label = new THREE.Mesh(labelGeometry, labelMaterial);
        label.position.y = 0;
        canGroup.add(label);

        // Add another band
        const label2Geometry = new THREE.CylinderGeometry(
            canRadius + 0.005, 
            canRadius + 0.005, 
            canHeight * 0.15, 
            canSegments, 
            1, 
            true
        );

        const label2Material = new THREE.MeshStandardMaterial({
            color: 0xc084fc,
            metalness: 0.4,
            roughness: 0.3,
            emissive: 0xc084fc,
            emissiveIntensity: 0.3,
            side: THREE.DoubleSide
        });

        const label2 = new THREE.Mesh(label2Geometry, label2Material);
        label2.position.y = canHeight * 0.25;
        canGroup.add(label2);

        // Pull tab on top
        const tabGeometry = new THREE.TorusGeometry(0.15, 0.03, 16, 32);
        const tabMaterial = new THREE.MeshStandardMaterial({
            color: 0xeeeeee,
            metalness: 0.95,
            roughness: 0.1
        });

        const tab = new THREE.Mesh(tabGeometry, tabMaterial);
        tab.rotation.x = Math.PI / 2;
        tab.position.set(0.2, canHeight / 2 + 0.16, 0);
        tab.castShadow = true;
        canGroup.add(tab);

        // Tab connector
        const connectorGeometry = new THREE.BoxGeometry(0.25, 0.02, 0.08);
        const connector = new THREE.Mesh(connectorGeometry, tabMaterial);
        connector.position.set(0.2, canHeight / 2 + 0.16, 0);
        connector.castShadow = true;
        canGroup.add(connector);

        this.sodaCan = canGroup;
        this.sodaCan.position.set(0, 0, 0);
        this.scene.add(this.sodaCan);

        // Store initial position for animations
        this.initialPosition = new THREE.Vector3(0, 0, 0);
        this.initialRotation = new THREE.Euler(0, 0, 0);
    }

    addEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize(), false);

        // Mouse movement for subtle rotation effect
        window.addEventListener('mousemove', (event) => {
            this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        }, false);

        // Touch support for mobile
        window.addEventListener('touchmove', (event) => {
            if (event.touches.length > 0) {
                this.mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
                this.mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
            }
        }, false);
    }

    onWindowResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    updateParticles(time) {
        if (!this.particles) return;

        const positions = this.particles.geometry.attributes.position.array;
        
        for (let i = 0; i < positions.length; i += 3) {
            // Gentle floating motion
            positions[i + 1] += Math.sin(time * 0.5 + i) * 0.002;
            
            // Slow rotation of entire particle system
            const x = positions[i];
            const z = positions[i + 2];
            positions[i] = x * Math.cos(0.0001) - z * Math.sin(0.0001);
            positions[i + 2] = x * Math.sin(0.0001) + z * Math.cos(0.0001);
        }

        this.particles.geometry.attributes.position.needsUpdate = true;
        this.particles.rotation.y = time * 0.02;
    }

    updateCanAnimation(time) {
        if (!this.sodaCan) return;

        // Base floating animation
        const floatAmount = Math.sin(time * 0.5) * 0.1;
        this.sodaCan.position.y = this.initialPosition.y + floatAmount;

        // Subtle rotation based on mouse position
        this.targetRotationY = this.mouseX * 0.3;
        this.targetRotationX = this.mouseY * 0.15;

        // Smooth interpolation
        this.sodaCan.rotation.y += (this.targetRotationY - this.sodaCan.rotation.y) * 0.05;
        this.sodaCan.rotation.x += (this.targetRotationX - this.sodaCan.rotation.x) * 0.05;

        // Constant slow rotation
        this.sodaCan.rotation.y += 0.002;
    }

    updateLights(time) {
        // Subtle light animation for dynamic feel
        this.lights.forEach((light, index) => {
            if (light instanceof THREE.PointLight) {
                light.intensity = 0.5 + Math.sin(time * 0.3 + index) * 0.1;
            }
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const time = this.clock.getElapsedTime();

        this.updateParticles(time);
        this.updateCanAnimation(time);
        this.updateLights(time);

        this.renderer.render(this.scene, this.camera);
    }

    // Public methods for scroll animations
    moveCanToPosition(position, rotation, duration = 1) {
        if (!this.sodaCan) return;

        gsap.to(this.sodaCan.position, {
            x: position.x,
            y: position.y,
            z: position.z,
            duration: duration,
            ease: 'power2.inOut'
        });

        if (rotation) {
            gsap.to(this.sodaCan.rotation, {
                x: rotation.x,
                y: rotation.y,
                z: rotation.z,
                duration: duration,
                ease: 'power2.inOut'
            });
        }
    }

    moveCamera(position, lookAt, duration = 1) {
        if (!this.camera) return;

        gsap.to(this.camera.position, {
            x: position.x,
            y: position.y,
            z: position.z,
            duration: duration,
            ease: 'power2.inOut'
        });

        if (lookAt) {
            const lookAtTarget = { x: lookAt.x, y: lookAt.y, z: lookAt.z };
            gsap.to({ x: 0, y: 0, z: 0 }, {
                x: lookAtTarget.x,
                y: lookAtTarget.y,
                z: lookAtTarget.z,
                duration: duration,
                ease: 'power2.inOut',
                onUpdate: function() {
                    this.camera.lookAt(this.targets[0]);
                }.bind({ camera: this.camera, targets: [lookAtTarget] })
            });
        }
    }

    setLightColor(color, intensity) {
        this.lights.forEach(light => {
            if (light instanceof THREE.DirectionalLight || light instanceof THREE.PointLight) {
                gsap.to(light.color, {
                    r: new THREE.Color(color).r,
                    g: new THREE.Color(color).g,
                    b: new THREE.Color(color).b,
                    duration: 1
                });
                gsap.to(light, {
                    intensity: intensity,
                    duration: 1
                });
            }
        });
    }

    getCan() {
        return this.sodaCan;
    }

    getCamera() {
        return this.camera;
    }

    getScene() {
        return this.scene;
    }
}

// Export instance
const threeScene = new ThreeScene();
export default threeScene;
