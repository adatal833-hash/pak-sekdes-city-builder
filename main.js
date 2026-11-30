import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ed7f2);
scene.fog = new THREE.Fog(0x9ed7f2, 35, 100);
const camera = new THREE.PerspectiveCamera(45, innerWidth/innerHeight, .1, 200);
camera.position.set(18, 16, 24);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement); controls.target.set(0,1,0); controls.enableDamping=true;
scene.add(new THREE.HemisphereLight(0xffffff,0x78906a,2));
const sun=new THREE.DirectionalLight(0xffffff,2.5); sun.position.set(-12,22,10); sun.castShadow=true; scene.add(sun);

const mat=(color)=>new THREE.MeshStandardMaterial({color,roughness:.85});
const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;};
const ground=box(70,.3,70,mat(0x78a85c),0,-.2,0);
box(70,.08,8,mat(0x55585d),0,0,-2);
box(70,.09,0.18,mat(0xf2e5a6),0,.06,-2);
box(8,.08,70,mat(0x55585d),-5,0,0);
box(.18,.09,70,mat(0xf2e5a6),-5,.06,0);

function house(x,z,color){
 const m=mat(color); box(4,2.5,3,m,x,1.25,z);
 const roof=new THREE.Mesh(new THREE.ConeGeometry(2.9,1.5,4),mat(0x914b36)); roof.position.set(x,3.2,z); roof.rotation.y=Math.PI/4; roof.castShadow=true; scene.add(roof);
 box(.8,1.5,.12,mat(0x5b3827),x,0.8,z-1.56);
 box(.75,.7,.12,mat(0x9dd8ef),x-1.1,1.55,z-1.56);
}
house(-12,-10,0xf2d2a0); house(-12,-4,0xe9c28b); house(12,-10,0xf0d9b4); house(12,-4,0xd7e6c4);
box(7,2.7,5,mat(0xe8d7b8),6,1.35,9); // pasar
box(7.6,.35,5.6,mat(0x3c8bba),6,2.9,9);
for(let i=0;i<5;i++) box(.12,2.5,.12,mat(0x6b4930),3+i*1.5,1.4,6.6);
box(3,.4,2,mat(0xd8a34d),-14,.3,8); // lahan
// trees
function tree(x,z){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,1.8,8),mat(0x795035));trunk.position.set(x,.9,z);trunk.castShadow=true;scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(1.25,12,10),mat(0x3c8546));crown.position.set(x,2.4,z);crown.castShadow=true;scene.add(crown);}
[[-20,-15],[-20,5],[20,4],[18,15],[-17,16],[2,-15]].forEach(p=>tree(...p));

// Stylized placeholder Pak Sekdes: khaki uniform, head, arms, legs, cap
const skin=mat(0xb97851), khaki=mat(0xb9a36c), dark=mat(0x34383b);
const body=box(1.05,1.45,.55,khaki,0,2.05,2);
const head=new THREE.Mesh(new THREE.SphereGeometry(.48,20,16),skin); head.position.set(0,3.15,2); head.castShadow=true; scene.add(head);
box(.95,.16,.6,dark,0,3.58,2);
box(.32,.85,.35,khaki,-.72,2.15,2); box(.32,.85,.35,khaki,.72,2.15,2);
box(.32,.95,.35,dark,-.3,.85,2); box(.32,.95,.35,dark,.3,.85,2);
const nose=new THREE.Mesh(new THREE.SphereGeometry(.08,8,8),skin);nose.position.set(0,3.1,2.45);scene.add(nose);
// small sign
box(4,.9,.15,mat(0xf8f0d8),0,4.7,-8);
const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const ctx=canvas.getContext('2d');ctx.fillStyle='#f8f0d8';ctx.fillRect(0,0,512,128);ctx.fillStyle='#234b36';ctx.font='bold 42px sans-serif';ctx.textAlign='center';ctx.fillText('KOTA BRANDAN',256,82);
const tex=new THREE.CanvasTexture(canvas);const sign=new THREE.Mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:tex}));sign.position.set(0,4.7,-7.91);scene.add(sign);

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);} animate();
