// ============================================================
// 3D MODEL - Three.js Finance Visualization
// ============================================================

let scene, camera, renderer;
let cube, sphere, torus;
let is3DInitialized = false;
let mouseX = 0,
    mouseY = 0;

function init3DModel() {
    const container = document.getElementById('hero3DContainer');
    if (!container) return;
    
    // Check if already initialized
    if (is3DInitialized) return;
    
    // Clear container
    container.innerHTML = '';
    
    // ===== SCENE =====
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1120);
    
    // ===== CAMERA =====
    const aspect = container.clientWidth / container.clientHeight;
    camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 1000);
    camera.position.set(0, 2, 8);
    camera.lookAt(0, 0, 0);
    
    // ===== RENDERER =====
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);
    
    // ===== LIGHTS =====
    const ambientLight = new THREE.AmbientLight(0x404060, 0.5);
    scene.add(ambientLight);
    
    const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
    mainLight.position.set(5, 10, 7);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    scene.add(mainLight);
    
    const fillLight = new THREE.DirectionalLight(0x10b981, 0.6);
    fillLight.position.set(-5, 0, 5);
    scene.add(fillLight);
    
    const rimLight = new THREE.DirectionalLight(0x06b6d4, 0.4);
    rimLight.position.set(0, -3, -5);
    scene.add(rimLight);
    
    const pointLight = new THREE.PointLight(0x10b981, 0.8, 10);
    pointLight.position.set(2, 3, 2);
    scene.add(pointLight);
    
    // ===== FLOOR =====
    const floorGeometry = new THREE.CircleGeometry(4, 64);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a2332,
        roughness: 0.7,
        metalness: 0.3,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.5;
    floor.receiveShadow = true;
    scene.add(floor);
    
    // ===== GRID =====
    const gridHelper = new THREE.GridHelper(8, 16, 0x10b981, 0x06b6d4);
    gridHelper.position.y = -1.4;
    gridHelper.material.opacity = 0.2;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);
    
    // ===== MAIN CUBE (Portfolio) =====
    const cubeGeometry = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    const cubeMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x10b981,
        metalness: 0.3,
        roughness: 0.2,
        emissive: 0x10b981,
        emissiveIntensity: 0.1,
        clearcoat: 0.3,
        clearcoatRoughness: 0.4,
        envMapIntensity: 1.0
    });
    cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
    cube.position.set(-2, 0.2, 0);
    cube.castShadow = true;
    scene.add(cube);
    
    // Cube edges glow
    const edgesGeometry = new THREE.EdgesGeometry(cubeGeometry);
    const edgesMaterial = new THREE.LineBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.3
    });
    const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);
    cube.add(edges);
    
    // ===== SPHERE (Savings) =====
    const sphereGeometry = new THREE.SphereGeometry(1.2, 64, 64);
    const sphereMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x8b5cf6,
        metalness: 0.2,
        roughness: 0.1,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.05,
        clearcoat: 0.5,
        clearcoatRoughness: 0.3,
        envMapIntensity: 1.0
    });
    sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.set(2, 0.2, 0);
    sphere.castShadow = true;
    scene.add(sphere);
    
    // ===== TORUS (Investments) =====
    const torusGeometry = new THREE.TorusGeometry(0.9, 0.3, 32, 64);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xf59e0b,
        metalness: 0.4,
        roughness: 0.2,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.05,
        clearcoat: 0.4,
        clearcoatRoughness: 0.3,
        envMapIntensity: 1.0
    });
    torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(0, 1.0, 0);
    torus.castShadow = true;
    scene.add(torus);
    
    // ===== FLOATING PARTICLES =====
    const particleCount = 200;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesPositions = new Float32Array(particleCount * 3);
    const particlesColors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
        const radius = 3 + Math.random() * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        
        particlesPositions[i * 3] = Math.sin(theta) * Math.cos(phi) * radius;
        particlesPositions[i * 3 + 1] = Math.sin(phi) * radius * 0.5;
        particlesPositions[i * 3 + 2] = Math.cos(theta) * Math.cos(phi) * radius;
        
        const color = new THREE.Color(0x10b981).lerp(new THREE.Color(0x06b6d4), Math.random());
        particlesColors[i * 3] = color.r;
        particlesColors[i * 3 + 1] = color.g;
        particlesColors[i * 3 + 2] = color.b;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particlesColors, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.04,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
    
    // ===== FLOATING COINS =====
    const coinGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.03, 16);
    const coinMat = new THREE.MeshPhysicalMaterial({
        color: 0xfbbf24,
        metalness: 0.9,
        roughness: 0.1,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.05
    });
    
    for (let i = 0; i < 12; i++) {
        const coin = new THREE.Mesh(coinGeo, coinMat);
        const angle = (i / 12) * Math.PI * 2;
        const radius = 1.8;
        coin.position.set(
            Math.cos(angle) * radius,
            -1.2 + Math.random() * 0.8,
            Math.sin(angle) * radius
        );
        coin.rotation.x = Math.random() * Math.PI;
        coin.rotation.y = Math.random() * Math.PI;
        coin.scale.setScalar(0.5 + Math.random() * 0.5);
        scene.add(coin);
    }
    
    // ===== MOUSE TRACKING =====
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    
    // ===== RESIZE =====
    window.addEventListener('resize', onResize3D);
    
    // ===== START ANIMATION =====
    is3DInitialized = true;
    animate3D();
}

function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onTouchMove(event) {
    const touch = event.touches[0];
    if (touch) {
        mouseX = (touch.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(touch.clientY / window.innerHeight) * 2 + 1;
    }
}

function onResize3D() {
    const container = document.getElementById('hero3DContainer');
    if (!container || !renderer) return;
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

function animate3D() {
    if (!is3DInitialized) return;
    
    requestAnimationFrame(animate3D);
    
    const time = Date.now() * 0.001;
    
    // Rotate objects
    if (cube) {
        cube.rotation.x += 0.005;
        cube.rotation.y += 0.01;
        cube.position.y = 0.2 + Math.sin(time * 0.8) * 0.1;
    }
    
    if (sphere) {
        sphere.rotation.x += 0.003;
        sphere.rotation.y += 0.007;
        sphere.position.y = 0.2 + Math.sin(time * 0.6 + 1) * 0.1;
    }
    
    if (torus) {
        torus.rotation.x += 0.008;
        torus.rotation.y += 0.012;
        torus.position.y = 1.0 + Math.sin(time * 0.7 + 2) * 0.15;
    }
    
    // Smooth follow mouse
    const targetX = mouseX * 0.5;
    const targetY = mouseY * 0.3;
    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (targetY + 2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0.2, 0);
    
    renderer.render(scene, camera);
}

// ============================================================
// Initialize 3D when DOM is ready and dashboard is shown
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    // Will be called after login
});

console.log('🎨 3D Model Module Loaded!');