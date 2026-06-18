gsap.registerPlugin(ScrollTrigger);

// 1. PRELOADER
const loadBar = document.getElementById('load-bar');
gsap.to(loadBar, { width: '100%', duration: 1.5, ease: 'power2.inOut', onComplete: () => {
    gsap.to('#loader', { y: '-100%', duration: 1, ease: 'expo.inOut' });
}});

// 2. DYNAMIC GRID (20 SUPER CARS)
const grid = document.getElementById('cyberGrid');
const carBrands = ["Toyota Supra", "Dodge Hellcat", "BMW M4", "Chevy Corvette", "Camaro ZL1", "Mustang Shelby"];
const carKeywords = ["supra", "hellcat", "bmw-m4", "corvette", "camaro-zl1", "shelby-gt500"];

for (let i = 1; i <= 20; i++) {
    const brand = carBrands[i % carBrands.length];
    const key = carKeywords[i % carKeywords.length];
    const imgUrl = `https://loremflickr.com/800/600/supercar,${key}?lock=${i+100}`;
    
    grid.innerHTML += `
        <div class="cyber-card group">
            <div class="flex justify-between items-center mb-8">
                <span class="text-[10px] font-black tracking-widest text-cyan-500 uppercase">SPEED_PROTOCOL_${i}</span>
                <i data-lucide="zap" class="w-4 text-cyan-500"></i>
            </div>
            <img src="${imgUrl}" alt="${brand}">
            <div class="mt-10">
                <h3 class="text-2xl font-black italic uppercase tracking-tighter">${brand}</h3>
                <div class="flex justify-between items-center mt-8">
                    <p class="text-zinc-500 font-bold italic text-xl">⚡ NITRO_PWR</p>
                    <button class="bg-cyan-600 text-white px-8 py-3 rounded-full font-black text-[10px] uppercase hover:bg-white hover:text-black transition-all">Engage</button>
                </div>
            </div>
        </div>
    `;
}

// 3. THREE.JS ROBOTIC CORE
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

const group = new THREE.Group();
const geometry = new THREE.OctahedronGeometry(2, 0);
const material = new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true });
const core = new THREE.Mesh(geometry, material);
group.add(core);

const innerGeo = new THREE.SphereGeometry(1, 32, 32);
const innerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x06b6d4, emissiveIntensity: 2 });
const inner = new THREE.Mesh(innerGeo, innerMat);
group.add(inner);

scene.add(group);
const light = new THREE.PointLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light, new THREE.AmbientLight(0xffffff, 0.5));
camera.position.z = 6;

// 4. GSAP SCROLL PHYSICS & BACKGROUND RACE
gsap.to(group.rotation, {
    scrollTrigger: { trigger: "body", scrub: 1, start: "top top", end: "bottom bottom" },
    y: Math.PI * 4, x: Math.PI * 2
});

// Race animation triggered on scroll
gsap.to("#bg-race", {
    scrollTrigger: {
        trigger: "#fleet",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
    },
    x: "200vw",
    ease: "none"
});

function animate() {
    requestAnimationFrame(animate);
    core.rotation.z += 0.01;
    renderer.render(scene, camera);
}
animate();

window.addEventListener('mousemove', (e) => {
    gsap.to("#custom-cursor", { x: e.clientX, y: e.clientY, duration: 0.1 });
});
lucide.createIcons();