import * as THREE from "three";
import { OrbitControls } from "jsm/controls/OrbitControls.js";

const w = window.innerWidth;
const h = window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const fov = 75;
const aspect = w / h;
const near = 0.1;
const far = 1000;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
camera.position.z = 2;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.25;

const scene = new THREE.Scene();





const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const sphereGeo = new THREE.SphereGeometry(0.5, 32, 32);
const torusGeo = new THREE.TorusGeometry(0.3, 0.2, 32, 64);
const planeGeo = new THREE.PlaneGeometry(5, 5);
const trousKnotGeo = new THREE.TorusKnotGeometry(0.3, 0.1, 100, 16);


const meshLamber = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading:true });
const meshPhong = new THREE.MeshPhongMaterial({ color: 0xffffff,flatShading:true });
const meshNormal = new THREE.MeshNormalMaterial();

// const mesh = new THREE.Mesh(trousKnotGeo, meshPhong);
// const mesh1 = new THREE.Mesh(sphereGeo, meshPhong);
// const mesh1 = new THREE.Mesh(torusGeo, meshNormal);
// const mesh1 = new THREE.Mesh(planeGeo, meshLamber);
// scene.add(mesh);
// scene.add(mesh1);
// scene.add(mesh2);
// scene.add(mesh3);



const geo = new THREE.IcosahedronGeometry(1.0, 2);
const mat = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  flatShading: true,
});

const mesh = new THREE.Mesh(geo, mat);

scene.add(mesh);
const wireMat = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
});

const wireMesh = new THREE.Mesh(geo, wireMat);
wireMesh.scale.setScalar(1.01);
mesh.add(wireMesh);

const hemiLight = new THREE.HemisphereLight(0x0099ff, 0xaa5500);
scene.add(hemiLight);
// const sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
// sunLight.position.set(-5, -5, 0);
// scene.add(sunLight);

renderer.render(scene, camera);

function animate(t) {
  requestAnimationFrame(animate);
  mesh.rotation.y = t * 0.0001;
  renderer.render(scene, camera);
  controls.update();
}
animate(0);
