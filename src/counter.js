import * as THREE from "three";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

renderer.domElement.style.position = "fixed";
renderer.domElement.style.top = "0";
renderer.domElement.style.left = "0";
renderer.domElement.style.zIndex = "-2";

document.body.appendChild(renderer.domElement);


// ======================
// STARS
// ======================

const starGeometry = new THREE.BufferGeometry();
const starCount = 2000;

const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 200;
}

starGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.3
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);


// ======================
// PLANET
// ======================

const planetGeometry = new THREE.SphereGeometry(1, 32, 32);

const planetMaterial = new THREE.MeshStandardMaterial({
  color: 0x4455ff,
  roughness: 0.7,
  metalness: 0.2
});

const planet = new THREE.Mesh(planetGeometry, planetMaterial);
planet.position.set(3, 1, -5);

scene.add(planet);


// Lights
const light = new THREE.PointLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);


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

  stars.rotation.y += 0.0005;

  planet.rotation.y += 0.003;

  camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
  camera.position.y += (-mouseY * 2 - camera.position.y) * 0.02;

  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}

animate();


// Resize fix
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});