import * as THREE from "three";
import gsap from "gsap";

// ======================
// SCENE
// ======================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000010);

// ======================
// CAMERA
// ======================

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// start far for cinematic entry
camera.position.z = 15;

// ======================
// SCROLL VARIABLES
// ======================

let scrollY = 0;
let lastScrollY = 0;
let scrollSpeed = 0;

window.addEventListener("scroll", () => {
  scrollY = window.scrollY;
  scrollSpeed = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY;
});

// ======================
// CINEMATIC ENTRY
// ======================

gsap.to(camera.position, {
  z: 5,
  duration: 3,
  ease: "power3.out"
});

// ======================
// RENDERER
// ======================

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.domElement.style.position = "fixed";
renderer.domElement.style.top = "0";
renderer.domElement.style.left = "0";
renderer.domElement.style.zIndex = "-1";

document.body.appendChild(renderer.domElement);

// ======================
// STARS
// ======================

const starGeometry = new THREE.BufferGeometry();
const starCount = 2000;

const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 400;
}

starGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.15
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// ======================
// NEBULA (SOFT)
// ======================

const loader = new THREE.TextureLoader();

const nebulaTexture = loader.load(
  "https://threejs.org/examples/textures/lensflare/lensflare0.png"
);

const nebulaMaterial = new THREE.SpriteMaterial({
  map: nebulaTexture,
  color: 0x3366ff,
  transparent: true,
  opacity: 0.08
});

const nebula = new THREE.Sprite(nebulaMaterial);
nebula.scale.set(120, 80, 1);
nebula.position.set(0, 0, -50);

scene.add(nebula);

// ======================
// PLANET (MAIN)
// ======================

const planetGeometry = new THREE.SphereGeometry(0.8, 64, 64);

const planetMaterial = new THREE.MeshStandardMaterial({
  color: 0xd2b48c
});

const planet = new THREE.Mesh(planetGeometry, planetMaterial);
planet.position.set(7, -2, -9);

scene.add(planet);

// SMALL DISTANT PLANET 1

const smallPlanet1 = new THREE.Mesh(
  new THREE.SphereGeometry(0.6, 32, 32),
  new THREE.MeshStandardMaterial({
  color: 0x2255aa,
  roughness: 1
})
);

// far away (depth)
smallPlanet1.position.set(-10, 7, -25);

scene.add(smallPlanet1);

// SMALL DISTANT PLANET 2

const smallPlanet2 = new THREE.Mesh(
  new THREE.SphereGeometry(0.7, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xff8844 })
);

smallPlanet2.position.set(14, -11, -35);

scene.add(smallPlanet2);

// ======================
// SATURN RINGS
// ======================

const ringGeometry = new THREE.RingGeometry(1.5, 2.4, 64);

const ringMaterial = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.7
});

const rings = new THREE.Mesh(ringGeometry, ringMaterial);
rings.rotation.x = Math.PI * 0.35;

planet.add(rings);

// ======================
// LIGHTS
// ======================

const light = new THREE.PointLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);

const ambient = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambient);

// ======================
// SHOOTING STAR
// ======================

const shootingStarGeometry = new THREE.SphereGeometry(0.05, 8, 8);
const shootingStarMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });

const shootingStar = new THREE.Mesh(shootingStarGeometry, shootingStarMaterial);
scene.add(shootingStar);

shootingStar.position.set(-20, 10, -10);

let shootingStarSpeed = 0.5;

// ======================
// MOUSE PARALLAX
// ======================

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// ======================
// ANIMATION LOOP
// ======================

function animate() {

  requestAnimationFrame(animate);

  // stars motion + warp
  stars.rotation.y += 0.0002 + scrollSpeed * 0.00001;
  // planet rotation
  planet.rotation.y += 0.002;
  rings.rotation.z += 0.001;

  smallPlanet1.rotation.y += 0.0008;
smallPlanet2.rotation.y += 0.0006;

  // nebula slow rotation
  nebula.material.rotation += 0.0002;

  // shooting star random appearance
  if (Math.random() < 0.002) {
    shootingStar.position.x = -20;
    shootingStar.position.y = Math.random() * 10;
  }

  shootingStar.position.x += shootingStarSpeed;
  shootingStar.position.y -= shootingStarSpeed * 0.3;

  // cinematic camera movement
  camera.position.z += ((5 + scrollY * 0.002) - camera.position.z) * 0.05;

  // mouse parallax
  camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.02;
  camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.02;

  renderer.render(scene, camera);
}

animate();

// ======================
// RESIZE FIX
// ======================

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});



