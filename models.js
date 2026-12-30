// Modelos 3D hechos con figuras básicas de three.js (sin archivos externos de modelos).
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.35, ...extra });
const dark = mat(0x1c2e29), mid = mat(0x35524a);
const green = mat(0x3dffb0, { emissive: 0x3dffb0, emissiveIntensity: 0.45 });
const cyan = mat(0x38d9f5, { emissive: 0x38d9f5, emissiveIntensity: 0.45 });

function add(parent, geometry, material, [x, y, z], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(...rotation);
  parent.add(mesh);
  return mesh;
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const ball = (r) => new THREE.SphereGeometry(r, 24, 16);
const rod = (r, h) => new THREE.CylinderGeometry(r, r, h, 24);
const front = [Math.PI / 2, 0, 0];

const builders = {
  laptop(g) {
    add(g, box(3, 0.15, 2), mid, [0, -0.8, 0]);
    add(g, box(2.6, 0.04, 1.1), dark, [0, -0.71, -0.2]);
    add(g, box(0.8, 0.04, 0.45), dark, [0, -0.71, 0.65]);
    const lid = new THREE.Group();
    lid.position.set(0, -0.75, -1);
    lid.rotation.x = -0.25;
    g.add(lid);
    add(lid, box(3, 2, 0.1), mid, [0, 1, 0]);
    add(lid, box(2.75, 1.75, 0.02), dark, [0, 1, 0.06]);
    // "líneas de código" en la pantalla
    [[1.2, green], [1.8, cyan], [0.9, green], [1.5, cyan], [0.7, green]].forEach(([w, m], i) =>
      add(lid, box(w, 0.09, 0.02), m, [-1.15 + w / 2 + (i % 2) * 0.2, 1.6 - i * 0.28, 0.08]));
  },
  gamepad(g) {
    add(g, new THREE.CapsuleGeometry(0.75, 1.5, 8, 24), mid, [0, 0, 0], [0, 0, Math.PI / 2]).scale.z = 0.55;
    for (const side of [-1, 1]) {
      add(g, new THREE.CapsuleGeometry(0.42, 0.8, 8, 16), mid, [side * 1.15, -0.55, 0], [0, 0, side * 0.45]);
      add(g, rod(0.24, 0.3), dark, [side * 0.45, -0.3, 0.45], front);
    }
    add(g, box(0.6, 0.2, 0.15), dark, [-0.95, 0.2, 0.42]);
    add(g, box(0.2, 0.6, 0.15), dark, [-0.95, 0.2, 0.42]);
    [[0, 0.25, green], [0, -0.25, cyan], [0.25, 0, green], [-0.25, 0, cyan]].forEach(([x, y, m]) =>
      add(g, ball(0.12), m, [0.95 + x, 0.2 + y, 0.45]));
  },
  robot(g) {
    add(g, box(1.7, 1.2, 1.2), mid, [0, 0.45, 0]);
    add(g, box(1.4, 0.75, 0.05), dark, [0, 0.45, 0.62]);
    for (const x of [-0.35, 0.35]) add(g, ball(0.16), green, [x, 0.55, 0.66]);
    add(g, box(0.6, 0.07, 0.04), cyan, [0, 0.22, 0.66]);
    add(g, rod(0.04, 0.45), dark, [0, 1.25, 0]);
    add(g, ball(0.13), cyan, [0, 1.52, 0]);
    add(g, box(1.2, 0.9, 0.85), mid, [0, -0.75, 0]);
    add(g, ball(0.18), green, [0, -0.7, 0.43]);
    for (const side of [-1, 1]) {
      add(g, ball(0.2), cyan, [side * 0.92, 0.45, 0]);
      add(g, new THREE.CapsuleGeometry(0.16, 0.65, 6, 12), dark, [side * 0.88, -0.75, 0], [0, 0, side * 0.2]);
      add(g, box(0.4, 0.25, 0.6), dark, [side * 0.35, -1.35, 0.08]);
    }
  },
};

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

for (const canvas of document.querySelectorAll("canvas[data-model]")) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    canvas.hidden = true; // sin WebGL: queda solo el texto de la tarjeta
    continue;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0.6, 7);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xdffff2, 0x06110e, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(3, 4, 5);
  scene.add(sun);

  const model = new THREE.Group();
  builders[canvas.dataset.model](model);
  model.rotation.y = -0.5;
  scene.add(model);

  const draw = () => renderer.render(scene, camera);
  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  }).observe(canvas);

  let lastX = null;
  canvas.addEventListener("pointerdown", (e) => { lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (lastX === null) return;
    model.rotation.y += (e.clientX - lastX) * 0.012;
    lastX = e.clientX;
    draw();
  });
  for (const type of ["pointerup", "pointercancel"]) canvas.addEventListener(type, () => { lastX = null; });

  if (!still) {
    // Solo gira mientras se ve en pantalla
    new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(entry.isIntersecting ? () => {
        if (lastX === null) model.rotation.y += 0.008;
        draw();
      } : null);
    }).observe(canvas);
  }
}
