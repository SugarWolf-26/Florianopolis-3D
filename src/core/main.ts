import * as THREE from 'three';
import cfg from './config.json';
import { getHeight } from '../world/terreno';

const cena = new THREE.Scene();
cena.background = new THREE.Color('#9fc4c9');
cena.fog = new THREE.Fog('#9fc4c9', 400, 1100);
const camera = new THREE.PerspectiveCamera(60, 1, 1, 2000);
const render = new THREE.WebGLRenderer({ antialias: true });
render.setPixelRatio(Math.min(devicePixelRatio, 1.5));
document.body.appendChild(render.domElement);
cena.add(new THREE.HemisphereLight('#ffffff', '#4a5a40', 2));
const sol = new THREE.DirectionalLight('#fff1d6', 1.5);
sol.position.set(1, 2, 1);
cena.add(sol);

const lado = cfg.tamanhoBloco;
const material = new THREE.MeshLambertMaterial({ color: '#6f8f5f' });
for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) {
  const g = new THREE.PlaneGeometry(lado, lado, lado / 8, lado / 8).rotateX(-Math.PI / 2);
  g.translate((i + 0.5) * lado, 0, (j + 0.5) * lado);
  const p = g.attributes.position;
  for (let v = 0; v < p.count; v++) p.setY(v, getHeight(p.getX(v), p.getZ(v)));
  g.computeVertexNormals();
  cena.add(new THREE.Mesh(g, material));
}
const ajustar = () => {
  render.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
};
addEventListener('resize', ajustar);
ajustar();
render.setAnimationLoop((t) => {
  const a = t / 15000;
  camera.position.set(Math.cos(a) * 450, 180, Math.sin(a) * 450);
  camera.lookAt(0, 0, 0);
  render.render(cena, camera);
});
