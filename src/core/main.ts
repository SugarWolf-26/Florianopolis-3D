import * as THREE from 'three';
import cfg from './config.json';
import { getHeight } from '../world/terreno';
import { carregarMapaOSM } from '../world/mapa';

// Floripa 3D — protótipo jogável. O relevo segue provisório até a integração do MDT.
const cena = new THREE.Scene();
cena.background = new THREE.Color('#a9cbd0');
cena.fog = new THREE.Fog('#a9cbd0', 650, 3600);
const camera = new THREE.PerspectiveCamera(68, 1, 0.1, 5000);
const render = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
render.setPixelRatio(Math.min(devicePixelRatio, 1.5));
render.shadowMap.enabled = true;
render.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(render.domElement);
cena.add(new THREE.HemisphereLight('#e8f5ff', '#526044', 2.0));
const sol = new THREE.DirectionalLight('#fff0d5', 2.2);
sol.position.set(-300, 600, 250); sol.castShadow = true; cena.add(sol);

const lado = cfg.tamanhoBloco;
const materialTerreno = new THREE.MeshLambertMaterial({ color: '#78966b' });
function criarTerreno(minX: number, maxX: number, minZ: number, maxZ: number) {
  const margem = lado * 1.5;
  const i0 = Math.floor((minX - margem) / lado), i1 = Math.ceil((maxX + margem) / lado);
  const j0 = Math.floor((minZ - margem) / lado), j1 = Math.ceil((maxZ + margem) / lado);
  for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) {
    const g = new THREE.PlaneGeometry(lado, lado, lado / 8, lado / 8).rotateX(-Math.PI / 2);
    g.translate((i + 0.5) * lado, 0, (j + 0.5) * lado);
    const p = g.attributes.position;
    for (let v = 0; v < p.count; v++) p.setY(v, getHeight(p.getX(v), p.getZ(v)));
    g.computeVertexNormals(); const mesh = new THREE.Mesh(g, materialTerreno); mesh.receiveShadow = true; cena.add(mesh);
  }
}
function criarVia(points: [number, number][], width: number, color: string) {
  if (points.length < 2) return;
  const positions: number[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1,z1] = points[i], [x2,z2] = points[i+1];
    const dx=x2-x1, dz=z2-z1, len=Math.hypot(dx,dz); if (len < 0.1) continue;
    const ox=-dz/len*width/2, oz=dx/len*width/2;
    const y1=getHeight(x1,z1)+0.38, y2=getHeight(x2,z2)+0.38;
    positions.push(x1+ox,y1,z1+oz, x1-ox,y1,z1-oz, x2+ox,y2,z2+oz, x2+ox,y2,z2+oz, x1-ox,y1,z1-oz, x2-ox,y2,z2-oz);
  }
  if (!positions.length) return;
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3)); geo.computeVertexNormals();
  const mesh=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color,side:THREE.DoubleSide})); mesh.receiveShadow=true; mesh.frustumCulled=false; cena.add(mesh);
}
function criarEdificio(points: [number, number][], height: number) {
  if (points.length < 4) return;
  const shape = new THREE.Shape(); points.forEach(([x,z],i) => i===0 ? shape.moveTo(x,-z) : shape.lineTo(x,-z)); shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false}); geometry.rotateX(-Math.PI/2);
  const center=points.reduce((a,p)=>[a[0]+p[0]/points.length,a[1]+p[1]/points.length],[0,0]); geometry.translate(0,getHeight(center[0],center[1]),0);
  const mesh=new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({color:'#c4c0b5'})); mesh.castShadow=true; mesh.receiveShadow=true; cena.add(mesh);
}

// Personagem estudante: silhueta humana articulada, roupa, cabelo e mochila.
function criarEstudante() {
  const root = new THREE.Group();
  const pele = new THREE.MeshStandardMaterial({color:'#bd805c',roughness:.9});
  const moletom = new THREE.MeshStandardMaterial({color:'#254c68',roughness:.95});
  const calca = new THREE.MeshStandardMaterial({color:'#26313c',roughness:1});
  const tenis = new THREE.MeshStandardMaterial({color:'#e1e4e5',roughness:.8});
  const cabelo = new THREE.MeshStandardMaterial({color:'#30251f',roughness:1});
  const mochila = new THREE.MeshStandardMaterial({color:'#a65b32',roughness:.9});
  const add=(geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;root.add(m);return m;};
  // mochila e alças, atrás do tronco
  add(new THREE.BoxGeometry(.53,.72,.25),mochila,0,1.37,-.37);
  add(new THREE.CapsuleGeometry(.055,.48,4,8),mochila,-.22,1.42,-.20).rotation.z=-.12;
  add(new THREE.CapsuleGeometry(.055,.48,4,8),mochila,.22,1.42,-.20).rotation.z=.12;
  add(new THREE.CapsuleGeometry(.29,.52,6,12),moletom,0,1.48,0);
  add(new THREE.CylinderGeometry(.09,.10,.13,12),pele,0,1.83,0);
  add(new THREE.SphereGeometry(.205,20,16),pele,0,2.08,-.015);
  add(new THREE.SphereGeometry(.211,20,12,0,Math.PI*2,0,Math.PI*.52),cabelo,0,2.13,-.015);
  add(new THREE.BoxGeometry(.12,.035,.025),cabelo,-.075,2.08,.204); add(new THREE.BoxGeometry(.12,.035,.025),cabelo,.075,2.08,.204);
  // braços com mangas e mãos
  for (const s of [-1,1]) {
    const arm=add(new THREE.CapsuleGeometry(.085,.48,5,10),moletom,s*.31,1.48,-.01); arm.rotation.z=s*.20;
    const hand=add(new THREE.SphereGeometry(.075,12,10),pele,s*.36,1.16,-.02);
    const leg=add(new THREE.CapsuleGeometry(.105,.55,5,10),calca,s*.13,.61,0); leg.rotation.z=s*.015;
    add(new THREE.BoxGeometry(.19,.12,.34),tenis,s*.13,.16,-.075);
  }
  root.position.y=getHeight(0,0); return root;
}

// Fiat Uno estilizado: hatch compacto de duas caixas, vidros, faróis, lanternas e quatro rodas.
function criarUno() {
  const root=new THREE.Group();
  const vermelho=new THREE.MeshStandardMaterial({color:'#c83c32',metalness:.18,roughness:.48});
  const vidro=new THREE.MeshStandardMaterial({color:'#263f4b',metalness:.35,roughness:.25});
  const borracha=new THREE.MeshStandardMaterial({color:'#17191b',roughness:1});
  const rodaLiga=new THREE.MeshStandardMaterial({color:'#aeb8bb',metalness:.75,roughness:.3});
  const farol=new THREE.MeshStandardMaterial({color:'#fff0bd',emissive:'#55421e'});
  const lanterna=new THREE.MeshStandardMaterial({color:'#8e1717',emissive:'#3b0808'});
  const add=(geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;root.add(m);return m;};
  add(new THREE.BoxGeometry(3.55,.82,1.62),vermelho,0,.83,0);
  add(new THREE.BoxGeometry(2.05,.91,1.43),vermelho,-.18,1.55,0);
  // Janelas individuais translúcidas, deixando o interior visível na câmera de cabine.
  vidro.transparent=true; vidro.opacity=.48; vidro.depthWrite=false;
  add(new THREE.BoxGeometry(.08,.62,1.20),vidro,.79,1.59,0);
  add(new THREE.BoxGeometry(.08,.62,1.20),vidro,-1.18,1.56,0);
  for(const side of [-1,1]) add(new THREE.BoxGeometry(1.10,.58,.025),vidro,-.18,1.60,side*.73);
  // Painel, volante e bancos para a câmera interior.
  const interior=new THREE.MeshStandardMaterial({color:'#20272b',roughness:.95});
  add(new THREE.BoxGeometry(.18,.35,1.32),interior,.70,1.05,0);
  add(new THREE.BoxGeometry(.28,.12,1.30),interior,.48,1.18,0);
  const volante=add(new THREE.TorusGeometry(.22,.035,8,20),interior,.48,1.35,-.43); volante.rotation.y=Math.PI/2;
  for(const side of [-.43,.43]) add(new THREE.BoxGeometry(.42,.60,.40),interior,-.48,1.10,side);
  add(new THREE.BoxGeometry(.06,.68,1.5),vermelho,.77,1.58,0);
  add(new THREE.BoxGeometry(.07,.72,1.5),vermelho,-1.17,1.54,0);
  // para-choques, grade e faróis
  add(new THREE.BoxGeometry(.14,.22,1.72),new THREE.MeshStandardMaterial({color:'#34383a'}),1.78,.55,0);
  add(new THREE.BoxGeometry(.12,.22,1.72),new THREE.MeshStandardMaterial({color:'#34383a'}),-1.78,.55,0);
  add(new THREE.BoxGeometry(.035,.19,.58),new THREE.MeshStandardMaterial({color:'#202629'}),1.86,.83,0);
  for(const s of [-1,1]){add(new THREE.BoxGeometry(.08,.19,.38),farol,1.84,.91,s*.55);add(new THREE.BoxGeometry(.08,.25,.28),lanterna,-1.84,.89,s*.58);}
  // rodas com eixo transversal
  for(const x of [-1.13,1.12]) for(const z of [-.86,.86]) {
    const tire=add(new THREE.CylinderGeometry(.39,.39,.22,20),borracha,x,.48,z); tire.rotation.x=Math.PI/2;
    const hub=add(new THREE.CylinderGeometry(.20,.20,.235,16),rodaLiga,x,.48,z); hub.rotation.x=Math.PI/2;
  }
  // retrovisores e bancos discretos
  for(const s of [-1,1]) add(new THREE.BoxGeometry(.2,.12,.18),vermelho,.55,1.45,s*.82);
  root.position.y=getHeight(0,0); return root;
}

let mapaPronto=false; let alvoX=0,alvoZ=0;
let dirigindo=false;
let personagem!:THREE.Group, carro!:THREE.Group;
let angulo=0, velocidade=0, cameraPessoa=1, cameraCarro=0;
const keys=new Set<string>(), touch=new Set<string>();
const status=document.createElement('div'); status.className='status'; status.textContent='Carregando ruas e edifícios…'; document.body.appendChild(status);
const hud=document.createElement('div'); hud.className='hud'; document.body.appendChild(hud);
const info=document.createElement('div'); info.className='info'; document.body.appendChild(info);
const btn=(label:string,cls:string,action:()=>void)=>{const b=document.createElement('button');b.className=cls;b.textContent=label;b.addEventListener('click',action);hud.appendChild(b);return b;};
const controls=document.createElement('div');controls.className='controls';document.body.appendChild(controls);
function hold(label:string,code:string){const b=document.createElement('button');b.className='move';b.textContent=label;b.addEventListener('pointerdown',e=>{e.preventDefault();touch.add(code);b.setPointerCapture(e.pointerId)});const up=()=>touch.delete(code);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);controls.appendChild(b);}
function atualizarHUD(){info.textContent=dirigindo?`FIAT UNO · ${Math.abs(velocidade*3.6).toFixed(0)} km/h · Câmera ${['Exterior','Interior','Superior'][cameraCarro]}`:`A PÉ · Câmera ${['Primeira pessoa','Terceira pessoa','Superior'][cameraPessoa]}`;}
const cameraBtn=btn('Câmera','action',()=>{if(dirigindo)cameraCarro=(cameraCarro+1)%3;else cameraPessoa=(cameraPessoa+1)%3;atualizarHUD();});
const enterBtn=btn('Entrar no Uno','action',()=>alternarVeiculo());
const resetBtn=btn('Recentrar','action',()=>{if(dirigindo){carro.position.set(alvoX,getHeight(alvoX,alvoZ),alvoZ);velocidade=0;}else{personagem.position.set(alvoX-3,getHeight(alvoX-3,alvoZ),alvoZ);}});
hold('▲','forward');hold('▼','back');hold('◀','left');hold('▶','right');
function alternarVeiculo(){if(!personagem||!carro)return;if(!dirigindo){const d=personagem.position.distanceTo(carro.position);if(d>12){status.textContent='Chegue mais perto do Fiat Uno para entrar.';return;}dirigindo=true;personagem.visible=false;velocidade=0;}else{dirigindo=false;personagem.visible=true;personagem.position.set(carro.position.x-3, getHeight(carro.position.x-3,carro.position.z),carro.position.z);velocidade=0;}enterBtn.textContent=dirigindo?'Sair do Uno':'Entrar no Uno';atualizarHUD();}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys.add(k);if(k==='e'&&!e.repeat)alternarVeiculo();if(k==='c'&&!e.repeat){if(dirigindo)cameraCarro=(cameraCarro+1)%3;else cameraPessoa=(cameraPessoa+1)%3;atualizarHUD();}});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function down(k:string){return keys.has(k)||touch.has(k);}

void carregarMapaOSM().then(mapa=>{
  if(!mapa)return;
  const xs=mapa.roads.flatMap(v=>v.points.map(p=>p[0])).concat(mapa.buildings.flatMap(b=>b.points.map(p=>p[0])));
  const zs=mapa.roads.flatMap(v=>v.points.map(p=>p[1])).concat(mapa.buildings.flatMap(b=>b.points.map(p=>p[1])));
  const minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
  criarTerreno(minX,maxX,minZ,maxZ);
  for(const via of mapa.roads)criarVia(via.points,Math.max(2.5,Math.min(18,via.width)),via.class==='primary'||via.class==='trunk'?'#45484b':'#55585a');
  for(const edificio of mapa.buildings)criarEdificio(edificio.points,edificio.height);
  // Spawn em trecho real de via próximo ao centro da área baixada.
  const cx=(minX+maxX)/2,cz=(minZ+maxZ)/2;let best:{x:number;z:number;angle:number;d:number}|null=null;
  for(const road of mapa.roads)for(let i=0;i<road.points.length-1;i++){const a=road.points[i],b=road.points[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz;if(l2<1)continue;const t=Math.max(0,Math.min(1,((cx-a[0])*dx+(cz-a[1])*dz)/l2));const x=a[0]+t*dx,z=a[1]+t*dz,d=Math.hypot(x-cx,z-cz);if(!best||d<best.d)best={x,z,angle:Math.atan2(dx,dz),d};}
  alvoX=best?.x??cx;alvoZ=best?.z??cz;angulo=best?.angle??0;
  carro=criarUno();carro.position.set(alvoX,getHeight(alvoX,alvoZ),alvoZ);carro.rotation.y=angulo-Math.PI/2;cena.add(carro);
  personagem=criarEstudante();personagem.position.set(alvoX-4,getHeight(alvoX-4,alvoZ),alvoZ);personagem.rotation.y=angulo;cena.add(personagem);
  mapaPronto=true;status.textContent=`OpenStreetMap · ${mapa.roads.length} vias · ${mapa.buildings.length} edifícios · relevo provisório`;
  atualizarHUD();
}).catch(()=>{status.textContent='Falha ao carregar os dados OSM.';});

function ajustar(){render.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}addEventListener('resize',ajustar);ajustar();
const clock=new THREE.Clock();const desired=new THREE.Vector3(),look=new THREE.Vector3();
render.setAnimationLoop(()=>{
  const dt=Math.min(clock.getDelta(),.04);
  if(mapaPronto){
    if(dirigindo){const throttle=(down('w')||down('arrowup')||down('forward')?1:0)-(down('s')||down('arrowdown')||down('back')?1:0);const steer=(down('a')||down('arrowleft')||down('left')?1:0)-(down('d')||down('arrowright')||down('right')?1:0);
      velocidade+=throttle*12*dt;velocidade*=Math.pow(.985,dt*60);velocidade=THREE.MathUtils.clamp(velocidade,-7,32);angulo+=steer*dt*(.65+Math.min(Math.abs(velocidade)/12,1.8))*Math.sign(velocidade||1);
      carro.position.x+=Math.sin(angulo)*velocidade*dt;carro.position.z+=Math.cos(angulo)*velocidade*dt;carro.position.y=getHeight(carro.position.x,carro.position.z);carro.rotation.y=angulo-Math.PI/2;
    }else{const f=(down('w')||down('arrowup')||down('forward')?1:0)-(down('s')||down('arrowdown')||down('back')?1:0);const turn=(down('a')||down('arrowleft')||down('left')?1:0)-(down('d')||down('arrowright')||down('right')?1:0);angulo+=turn*dt*2.2;if(f){personagem.position.x+=Math.sin(angulo)*f*5*dt;personagem.position.z+=Math.cos(angulo)*f*5*dt;personagem.position.y=getHeight(personagem.position.x,personagem.position.z);personagem.rotation.y=angulo;}}
    const target=dirigindo?carro:personagem;const yaw=dirigindo?angulo:personagem.rotation.y;const pos=target.position;
    if(dirigindo){if(cameraCarro===0){desired.set(pos.x-Math.sin(yaw)*9,pos.y+5.2,pos.z-Math.cos(yaw)*9);look.set(pos.x,pos.y+1.1,pos.z);}else if(cameraCarro===1){desired.set(pos.x+Math.sin(yaw)*.25,pos.y+2.15,pos.z+Math.cos(yaw)*.25);look.set(pos.x+Math.sin(yaw)*15,pos.y+1.8,pos.z+Math.cos(yaw)*15);}else{desired.set(pos.x,pos.y+30,pos.z+.1);look.set(pos.x,pos.y,pos.z);}}
    else{if(cameraPessoa===0){desired.set(pos.x,pos.y+2.02,pos.z);look.set(pos.x+Math.sin(yaw)*12,pos.y+1.9,pos.z+Math.cos(yaw)*12);}else if(cameraPessoa===1){desired.set(pos.x-Math.sin(yaw)*7,pos.y+4,pos.z-Math.cos(yaw)*7);look.set(pos.x,pos.y+1.1,pos.z);}else{desired.set(pos.x,pos.y+22,pos.z+.1);look.set(pos.x,pos.y,pos.z);}}
    camera.position.lerp(desired,1-Math.exp(-dt*5));camera.lookAt(look);
  }else{camera.position.set(0,250,350);camera.lookAt(0,0,0);}
  render.render(cena,camera);
});
