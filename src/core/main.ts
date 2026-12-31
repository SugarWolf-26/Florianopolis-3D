import * as THREE from 'three';
import cfg from './config.json';
import { getHeight } from '../world/terreno';
import { carregarMapaOSM } from '../world/mapa';

const cena = new THREE.Scene();
cena.background = new THREE.Color('#9fc4c9');
cena.fog = new THREE.Fog('#9fc4c9', 700, 4200);
const camera = new THREE.PerspectiveCamera(60, 1, 1, 3000);
const render = new THREE.WebGLRenderer({ antialias: true });
render.setPixelRatio(Math.min(devicePixelRatio, 1.5));
document.body.appendChild(render.domElement);
cena.add(new THREE.HemisphereLight('#ffffff', '#4a5a40', 2));
const sol = new THREE.DirectionalLight('#fff1d6', 1.5);
sol.position.set(1, 2, 1); cena.add(sol);

// Terreno provisório: continua explicitamente fictício até integrar o MDT.
const lado = cfg.tamanhoBloco;
const materialTerreno = new THREE.MeshLambertMaterial({ color: '#6f8f5f' });
function criarTerreno(minX: number, maxX: number, minZ: number, maxZ: number) {
  const margem = lado * 1.5;
  const i0 = Math.floor((minX - margem) / lado), i1 = Math.ceil((maxX + margem) / lado);
  const j0 = Math.floor((minZ - margem) / lado), j1 = Math.ceil((maxZ + margem) / lado);
  for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) {
    const g = new THREE.PlaneGeometry(lado, lado, lado / 8, lado / 8).rotateX(-Math.PI / 2);
    g.translate((i + 0.5) * lado, 0, (j + 0.5) * lado);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) p.setY(v, getHeight(p.getX(v), p.getZ(v)));
    g.computeVertexNormals(); cena.add(new THREE.Mesh(g, materialTerreno));
  }
}

function criarVia(points: [number, number][], width: number, color: string) {
  if (points.length < 2) return;
  const positions: number[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1,z1] = points[i], [x2,z2] = points[i+1];
    const dx=x2-x1, dz=z2-z1, len=Math.hypot(dx,dz); if (len < 0.1) continue;
    const ox=-dz/len*width/2, oz=dx/len*width/2;
    const y1=getHeight(x1,z1)+0.35, y2=getHeight(x2,z2)+0.35;
    positions.push(x1+ox,y1,z1+oz, x1-ox,y1,z1-oz, x2+ox,y2,z2+oz, x2+ox,y2,z2+oz, x1-ox,y1,z1-oz, x2-ox,y2,z2-oz);
  }
  if (!positions.length) return;
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3)); geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color, side:THREE.DoubleSide}));
  mesh.frustumCulled=false; cena.add(mesh);
}

function criarEdificio(points: [number, number][], height: number) {
  if (points.length < 4) return;
  const shape = new THREE.Shape();
  points.forEach(([x,z],i) => i===0 ? shape.moveTo(x,-z) : shape.lineTo(x,-z));
  const geometry = new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false});
  // ExtrudeGeometry usa Z como altura; rotaciona para Y cima e ajusta o piso.
  geometry.rotateX(-Math.PI/2);
  const center=points.reduce((a,p)=>[a[0]+p[0]/points.length,a[1]+p[1]/points.length],[0,0]);
  geometry.translate(0,getHeight(center[0],center[1]),0);
  const mesh=new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({color:'#b8b4a8'}));
  cena.add(mesh);
}

let alvoX=0, alvoZ=0, distanciaCamera=450;
const status = document.createElement('div');
status.style.cssText='position:fixed;left:12px;bottom:12px;padding:8px 11px;border-radius:8px;background:#071326dd;color:#eaf4ff;font:12px system-ui;z-index:2';
status.textContent='Carregando dados do mapa…'; document.body.appendChild(status);

void carregarMapaOSM().then(mapa => {
  if (!mapa) { criarTerreno(-768,768,-768,768); status.textContent='OSM não encontrado — terreno de teste'; return; }
  const xs = mapa.roads.flatMap(v => v.points.map(p => p[0])).concat(mapa.buildings.flatMap(b => b.points.map(p => p[0])));
  const zs = mapa.roads.flatMap(v => v.points.map(p => p[1])).concat(mapa.buildings.flatMap(b => b.points.map(p => p[1])));
  const minX=Math.min(...xs), maxX=Math.max(...xs), minZ=Math.min(...zs), maxZ=Math.max(...zs);
  criarTerreno(minX,maxX,minZ,maxZ);
  for (const via of mapa.roads) criarVia(via.points, Math.max(2.5, Math.min(18, via.width)), via.class==='primary'||via.class==='trunk'?'#45484b':'#55585a');
  for (const edificio of mapa.buildings) criarEdificio(edificio.points, edificio.height);
  alvoX=(minX+maxX)/2; alvoZ=(minZ+maxZ)/2; distanciaCamera=Math.max(1000,Math.hypot(maxX-minX,maxZ-minZ)*0.8);
  status.textContent=`OpenStreetMap: ${mapa.roads.length} vias · ${mapa.buildings.length} edifícios · terreno provisório`;
}).catch(() => { status.textContent='Falha ao carregar OSM — terreno de teste'; });

const ajustar=()=>{render.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();};
addEventListener('resize',ajustar); ajustar();
render.setAnimationLoop(t=>{const a=t/15000;camera.position.set(alvoX+Math.cos(a)*distanciaCamera,Math.max(300,distanciaCamera*0.42),alvoZ+Math.sin(a)*distanciaCamera);camera.lookAt(alvoX,0,alvoZ);render.render(cena,camera);});
