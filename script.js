// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

/* ==========================================================================
   1. CUSTOM CURSOR TRACKING SYSTEM
   ========================================================================== */
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');
let isMoving = false;

document.addEventListener('mousemove', (e) => {
    isMoving = true;
    gsap.to(cursor, { left: e.clientX, top: e.clientY, duration: 0.25, ease: "power2.out" });
    gsap.to(cursorDot, { left: e.clientX, top: e.clientY, duration: 0.05, ease: "power2.out" });
});

// Interactive hover scaling for tracking circle
const interactiveTargets = document.querySelectorAll('a, button, .glass-card, .burger, input, textarea');
interactiveTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        cursor.style.width = '45px';
        cursor.style.height = '45px';
        cursor.style.backgroundColor = 'rgba(255, 0, 60, 0.1)';
    });
    target.addEventListener('mouseleave', () => {
        cursor.style.width = '25px';
        cursor.style.height = '25px';
        cursor.style.backgroundColor = 'transparent';
    });
});

/* ==========================================================================
   2. SITE PRELOADER IMPLEMENTATION
   ========================================================================== */
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    tl.to('.progress-bar', { width: '100%', duration: 1.2, ease: 'power1.inOut' })
      .to('.preloader', { opacity: 0, duration: 0.6, ease: 'power2.out' })
      .set('.preloader', { display: 'none' })
      .from('.hero-title', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.2')
      .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .from('.cyber-btn', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');
});

/* ==========================================================================
   3. MOBILE NAV SYSTEMS MENU
   ========================================================================== */
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.classList.remove('toggle');
    });
});

/* ==========================================================================
   4. THREE.JS ROBOT CYBER CORE GENERATION
   ========================================================================== */
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// Renderer configuration
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Generating the Futuristic Robot Core Mesh Geometry (Sphere + Ring Assembly)
const particleCount = window.innerWidth < 768 ? 1500 : 3500;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const initialPositions = new Float32Array(particleCount * 3); // Snapshot for resets

for (let i = 0; i < particleCount * 3; i += 3) {
    // Generate spherical coordinates mimicking a condensed AI matrix core
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 1.3 + Math.random() * 0.3; // Core structure thickness radius
   
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    positions[i] = x;
    positions[i+1] = y;
    positions[i+2] = z;

    initialPositions[i] = x;
    initialPositions[i+1] = y;
    initialPositions[i+2] = z;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

// Custom Point Texturing Material Design
const pMaterial = new THREE.PointsMaterial({
    color: 0xff003c,
    size: 0.025,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
});

const particleSystem = new THREE.Points(geometry, pMaterial);
scene.add(particleSystem);

// Window resizing adaptivity
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Continuously running animation frame loop
let clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();
   
    // Default rotation loop matching idle state
    particleSystem.rotation.y = elapsedTime * 0.15;
    particleSystem.rotation.x = elapsedTime * 0.05;
   
    renderer.render(scene, camera);
}
animate();

/* ==========================================================================
   5. GSAP SCROLL-BASED DISSOLVE & CODE MORPH MATRIX
   ========================================================================== */
const codeStrings = [
    '<div>', 'display:flex;', 'color:red;', 'const app = {};', 'function animate()',
    'margin:0;', 'position:absolute;', 'window.addEventListener()', 'THREE.Scene()',
    'import gsap from "gsap";', 'opacity: 1;', 'backdrop-filter: blur()', 'grid-template-columns:'
];

const codeContainer = document.getElementById('code-particles-container');
const totalSnippets = 45;

// Generate hidden code snippet fragments into DOM stack
for(let i=0; i<totalSnippets; i++){
    const span = document.createElement('span');
    span.className = 'code-snippet';
    span.innerText = codeStrings[Math.floor(Math.random() * codeStrings.length)];
    // Random geometric deployment grids
    span.style.left = `${Math.random() * 90}%`;
    span.style.top = `${Math.random() * 85 + 5}%`;
    codeContainer.appendChild(span);
}

const uiSnippets = document.querySelectorAll('.code-snippet');

// Master timeline handling ScrollTrigger calculations
const scrollTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true
    }
});

// Hook custom update loop inside GSAP timeline to explode core Three.js vertices outwards
scrollTimeline.to({}, {
    onUpdate: function() {
        const progress = this.progress(); // Values 0 through 1 representing viewport status
        const posAttr = particleSystem.geometry.attributes.position;
       
        for (let i = 0; i < particleCount * 3; i += 3) {
            // Push points outwards aggressively proportional to scroll progression
            const factor = 1 + progress * 8.5;
            posAttr.array[i] = initialPositions[i] * factor;
            posAttr.array[i+1] = initialPositions[i+1] * factor;
            posAttr.array[i+2] = initialPositions[i+2] * factor;
        }
        posAttr.needsUpdate = true;
        pMaterial.opacity = 0.9 * (1 - progress); // Fade out core robot core
    },
    duration: 1
}, 0);

// Parallel sequence blending standard code overlay arrays on screen space
uiSnippets.forEach((snippet) => {
    scrollTimeline.to(snippet, {
        opacity: () => Math.random() * 0.7 + 0.15,
        y: () => (Math.random() - 0.5) * 350,
        x: () => (Math.random() - 0.5) * 150,
        color: '#ff003c',
        scale: () => Math.random() * 0.4 + 0.9,
        duration: 1
    }, 0);
});

// Fade out code snippet strings gradually when navigating deeply into lower data layers
gsap.to(uiSnippets, {
    scrollTrigger: {
        trigger: "#skills",
        start: "top bottom",
        end: "top center",
        scrub: true
    },
    opacity: 0,
    y: '-=100'
});

/* ==========================================================================
   6. UI EXPERIENCE SCROLL EFFECT DEPLOYMENT
   ========================================================================== */
// Section highlighting logic
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active');
        }
    });
});