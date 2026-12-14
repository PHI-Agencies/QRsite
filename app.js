(()=>{
const V=[
{n:"Or & Turquoise",t:["Or &","Turquoise"],img:"a1",bg:"#0a6b62",ac:"#f0c23c"},
{n:"Braise",t:["Braise","Ardente"],img:"a4",bg:"#c23a12",ac:"#ffd23f"},
{n:"Rose Néon",t:["Rose","Néon"],img:"a5",bg:"#b3194a",ac:"#35e0f2"},
{n:"Lagon & Ambre",t:["Lagon","& Ambre"],img:"a9",bg:"#1d3fbf",ac:"#ffb02e"}];
const N=V.length,$=s=>document.querySelector(s),R=document.documentElement,
reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const M=["m4","m2","m1","m3","m5","m6","m7","m8"];
$("#rail").innerHTML=M.map((m,i)=>`<div class="card"><img src="assets/${m}.jpg" alt="Objet avec code QR ${i+1}" loading="lazy"></div>`).join("");
document.querySelectorAll(".card").forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--y",((e.clientX-r.left)/r.width-.5)*14+"deg");c.style.setProperty("--x",(.5-(e.clientY-r.top)/r.height)*14+"deg")};c.onpointerleave=()=>{c.style.setProperty("--x","0deg");c.style.setProperty("--y","0deg")}});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("on")),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
addEventListener("load",()=>setTimeout(()=>$("#ld").classList.add("off"),700));
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,t)=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(",")+")";
const stage=$("#stage"),big=$("#big"),dots=$("#dots");
V.forEach((v,i)=>{const b=document.createElement("button");b.style.background=v.bg;b.setAttribute("aria-label",v.n);b.onclick=()=>{const h=stage.offsetHeight-innerHeight;scrollTo({top:stage.offsetTop+h*i/(N-1),behavior:reduce?"auto":"smooth"})};dots.append(b)});
let idx=-1;
function setText(i){if(i===idx)return;idx=i;const v=V[i];big.classList.add("sw");
requestAnimationFrame(()=>requestAnimationFrame(()=>{$("#t1").textContent=v.t[0];$("#t2").textContent=v.t[1];$("#nm").textContent="Design "+(i+1)+" / "+N+" · "+v.n;big.classList.remove("sw")}));
R.style.setProperty("--ac",v.ac);[...dots.children].forEach((b,k)=>b.setAttribute("aria-current",k===i))}
let T;
try{
const cv=document.createElement("canvas");document.body.prepend(cv);
const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,50);cam.position.z=8.5;
sc.add(new THREE.AmbientLight(0xffffff,.9));
const k=new THREE.DirectionalLight(0xffffff,1.6);k.position.set(3,4,5);sc.add(k);
const rim=new THREE.PointLight(0xffffff,30,20);rim.position.set(-4,1,-3);sc.add(rim);
const L=new THREE.TextureLoader(),tex=V.map(v=>{const t=L.load(TEX[v.img]);t.anisotropy=8;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return t});
if(THREE.sRGBEncoding)r.outputEncoding=THREE.sRGBEncoding;
const g=new THREE.Group(),dark=new THREE.MeshStandardMaterial({color:0x0c0c0c,metalness:.55,roughness:.28}),gold=new THREE.MeshStandardMaterial({color:0xd4a437,metalness:.9,roughness:.25});
const P=[[0,-1.3],[.84,-1.3],[.86,-1.24],[.98,1.3],[1,1.36],[0,1.36]].map(p=>new THREE.Vector2(p[0],p[1]));
g.add(new THREE.Mesh(new THREE.LatheGeometry(P,64),dark));
const sl=new THREE.Mesh(new THREE.CylinderGeometry(.964,.899,1.4,64,1,true,-.75,1.5),new THREE.MeshStandardMaterial({map:tex[0],emissive:0xffffff,emissiveMap:tex[0],emissiveIntensity:.55,roughness:.5}));sl.position.y=.15;g.add(sl);
const lid=new THREE.Mesh(new THREE.CylinderGeometry(1.03,1.03,.14,64),dark);lid.position.y=1.42;g.add(lid);
[[1.37,.99],[-1.27,.85]].forEach(a=>{const t=new THREE.Mesh(new THREE.TorusGeometry(a[1],.03,12,64),gold);t.rotation.x=Math.PI/2;t.position.y=a[0];g.add(t)});
sc.add(g);
const n=170,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*14;pos[i*3+1]=(Math.random()-.5)*10;pos[i*3+2]=(Math.random()-.5)*8-1}
const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
const pm=new THREE.PointsMaterial({size:.09,color:0xffffff,transparent:true,opacity:.75}),pts=new THREE.Points(pg,pm);sc.add(pts);
let mx=0,my=0,u=0,su=0;
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;const w=cam.aspect<.8;g.scale.setScalar(w?.78:1);g.position.x=0;cam.updateProjectionMatrix()}
addEventListener("resize",size);size();
const c0=V.map(v=>hex(v.bg)),a0=V.map(v=>hex(v.ac));
function frame(t){
const h=stage.offsetHeight-innerHeight,y=scrollY-stage.offsetTop;
u=Math.max(0,Math.min(1,y/h))*(N-1);su+=(u-su)*.09;
const i=Math.min(N-1,Math.round(su)),f=Math.floor(Math.min(su,N-1.0001)),q=su-f,s=q*q*(3-2*q);
if(sl.material.map!==tex[i]){sl.material.map=sl.material.emissiveMap=tex[i];sl.material.needsUpdate=true}
setText(i);
const inStage=y<h+innerHeight*.6;
if(inStage){R.style.setProperty("--bg",mix(c0[f],c0[Math.min(N-1,f+1)],s))}else{R.style.setProperty("--bg","#0d0b09")}
const out=Math.min(1,Math.max(0,(y-h)/(innerHeight*.6)));cv.style.opacity=1-out;
rim.color.setRGB(...mix(a0[f],a0[Math.min(N-1,f+1)],s).match(/\d+/g).map(v=>v/255));
pm.color.copy(rim.color);
g.rotation.y=su*Math.PI*2+mx*.6;g.rotation.x=my*.35+.08;
g.position.y=(reduce?0:Math.sin(t/900)*.12)+(innerWidth/innerHeight<.8?.35:0)+out*2;
pts.rotation.y=t/20000;pts.position.y=-scrollY*.0008%5;
if(cv.style.opacity>0.01)r.render(sc,cam);
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
}catch(e){document.body.prepend(Object.assign(document.createElement("img"),{src:"assets/m4.jpg",alt:"",style:"position:fixed;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35"}));setText(0)}
setText(0);
})();
