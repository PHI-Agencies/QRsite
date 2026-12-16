(()=>{
const V=[
{n:"Or & Turquoise",t:["Or &","Turquoise"],img:"a1",bg:"#0a6b62",ac:"#f0c23c"},
{n:"Braise",t:["Braise","Ardente"],img:"a4",bg:"#c23a12",ac:"#ffd23f"},
{n:"Rose Néon",t:["Rose","Néon"],img:"a5",bg:"#b3194a",ac:"#35e0f2"},
{n:"Lagon & Ambre",t:["Lagon","& Ambre"],img:"a9",bg:"#1d3fbf",ac:"#ffb02e"}];
const N=V.length,$=s=>document.querySelector(s),R=document.documentElement,
reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const M=["m5","m2","m4","m1","m3","m6","m7","m8"];
$("#rail").innerHTML=M.map((m,i)=>`<div class="card"><img src="assets/${m}.jpg" alt="Objet avec code QR ${i+1}" loading="lazy"></div>`).join("");
document.querySelectorAll(".card").forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty("--y",((e.clientX-r.left)/r.width-.5)*14+"deg");c.style.setProperty("--x",(.5-(e.clientY-r.top)/r.height)*14+"deg")};c.onpointerleave=()=>{c.style.setProperty("--x","0deg");c.style.setProperty("--y","0deg")}});
document.querySelectorAll(".post>button").forEach(b=>b.onclick=()=>{const p=b.parentElement,o=p.classList.toggle("open");b.setAttribute("aria-expanded",o)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("on")),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
addEventListener("load",()=>setTimeout(()=>$("#ld").classList.add("off"),700));
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const stage=$("#stage"),big=$("#big"),dots=$("#dots"),span=N-.5;
V.forEach((v,i)=>{const b=document.createElement("button");b.style.background=v.bg;b.setAttribute("aria-label",v.n);b.onclick=()=>{const h=stage.offsetHeight-innerHeight;scrollTo({top:stage.offsetTop+h*(i+.5)/span,behavior:reduce?"auto":"smooth"})};dots.append(b)});
let idx=-1;
function setText(i){if(i===idx)return;idx=i;const v=V[i];big.classList.add("sw");
requestAnimationFrame(()=>requestAnimationFrame(()=>{$("#t1").textContent=v.t[0];$("#t2").textContent=v.t[1];$("#nm").textContent="Design "+(i+1)+" / "+N+" · "+v.n;big.classList.remove("sw")}));
R.style.setProperty("--ac",v.ac);[...dots.children].forEach((b,k)=>b.setAttribute("aria-current",k===i))}
try{
const cv=document.createElement("canvas");document.body.prepend(cv);
const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,2));
if(THREE.sRGBEncoding)r.outputEncoding=THREE.sRGBEncoding;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,60);cam.position.z=12;
sc.add(new THREE.AmbientLight(0xffffff,.55));
const key=new THREE.DirectionalLight(0xffffff,1.3);key.position.set(3,4,7);sc.add(key);
const rim=new THREE.PointLight(0xffffff,10,25);rim.position.set(-5,2,-4);sc.add(rim);
const L=new THREE.TextureLoader(),ld=s=>{const t=L.load(s);t.anisotropy=8;if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;return t};
const tex=V.map(v=>ld(TEX[v.img])),logo=ld(TEX.logo);
const cloth=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9,metalness:0});
const bul=(x,y)=>.3*Math.max(0,1-x*x/2.3-y*y/3.2);
function garment(half,neck,w,h,col){
const g=new THREE.Group(),cw=512,ch=Math.round(512*h/w),c=document.createElement("canvas");c.width=cw;c.height=ch;
const x=c.getContext("2d"),k=cw/w,P=p=>[(p[0]+w/2)*k,(h/2-p[1])*k];
x.fillStyle="#000";x.fillRect(0,0,cw,ch);x.fillStyle="#fff";x.beginPath();
let a=P(half[0]),b=P([-half[0][0],half[0][1]]);x.moveTo(...b);const q=P([0,neck]);x.quadraticCurveTo(q[0],q[1],a[0],a[1]);
half.slice(1).forEach(p=>x.lineTo(...P(p)));[...half].reverse().slice(0,-1).forEach(p=>x.lineTo(...P([-p[0],p[1]])));x.fill();
const am=new THREE.CanvasTexture(c),m=new THREE.MeshStandardMaterial({color:col,roughness:.9,alphaMap:am,alphaTest:.5,side:THREE.FrontSide});
const mk=()=>{const geo=new THREE.PlaneGeometry(w,h,70,70),p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,bul(p.getX(i),p.getY(i)));geo.computeVertexNormals();return new THREE.Mesh(geo,m)};
const f=mk(),bk=mk();bk.rotation.y=Math.PI;g.add(f,bk);return g}
function decal(g,map,cx,cy,s,back,tr){
const geo=new THREE.PlaneGeometry(s,s,12,12),p=geo.attributes.position;
for(let i=0;i<p.count;i++)p.setZ(i,bul(cx+p.getX(i),cy+p.getY(i))+.012);geo.computeVertexNormals();
const m=new THREE.MeshStandardMaterial({map,transparent:!!tr,roughness:.6,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.5,polygonOffset:true,polygonOffsetFactor:-2}),d=new THREE.Mesh(geo,m);
d.position.set(cx,cy,0);if(back){d.rotation.y=Math.PI}g.add(d);return d}
const black=0x040404,qrs=[];
// T-shirt
const tee=garment([[.5,1.6],[1.55,1.45],[2.3,.7],[1.95,.25],[1.38,.55],[1.38,-1.6]],1.05,5.2,4,black);
decal(tee,logo,.7,.85,.5,false,true);qrs.push(decal(tee,tex[0],0,-.1,1.7,true));
// Sweat
const hd=garment([[.5,1.7],[1.45,1.55],[2.15,.6],[2.35,-1.9],[1.9,-1.95],[1.58,.05],[1.42,-2.05]],1.1,5.4,4.6,black);
const hood=new THREE.Mesh(new THREE.SphereGeometry(1,32,24),cloth(0x040c30));hood.scale.set(.9,.7,.3);hood.position.set(0,1.5,-.32);hd.add(hood);
decal(hd,logo,.7,.7,.45,false,true);qrs.push(decal(hd,tex[0],0,-.2,1.6,true));
// Sac
const bag=new THREE.Group();
const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
const bd=new THREE.Mesh(new THREE.ExtrudeGeometry(rr(2.1,3,.6),{depth:.6,bevelEnabled:true,bevelThickness:.15,bevelSize:.15,bevelSegments:5,curveSegments:16}),cloth(black));bd.position.z=-.3;bag.add(bd);
const pk=new THREE.Mesh(new THREE.ExtrudeGeometry(rr(1.6,1.3,.25),{depth:.12,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:3}),cloth(0x0b0b0a));pk.position.set(0,-.6,.45);bag.add(pk);
const hn=new THREE.Mesh(new THREE.TorusGeometry(.38,.055,10,28,Math.PI),cloth(0x0a0a0a));hn.position.y=1.6;bag.add(hn);
const gold=new THREE.MeshStandardMaterial({color:0xd4a437,metalness:.9,roughness:.25}),zp=new THREE.Mesh(new THREE.BoxGeometry(1.5,.04,.04),gold);zp.position.set(0,.02,.64);bag.add(zp);
const bq=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshStandardMaterial({map:tex[0],emissive:0xffffff,emissiveMap:tex[0],emissiveIntensity:.5}));bq.position.set(0,-.62,.625);bag.add(bq);
const lg=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshStandardMaterial({map:logo,transparent:true}));lg.position.set(0,.85,.51);bag.add(lg);
[tee,hd,bag].forEach(o=>sc.add(o));
const n=170,pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(Math.random()-.5)*16;pos[i*3+1]=(Math.random()-.5)*10;pos[i*3+2]=(Math.random()-.5)*8-2}
const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
const pm=new THREE.PointsMaterial({size:.09,color:0xffffff,transparent:true,opacity:.7}),pts=new THREE.Points(pg,pm);sc.add(pts);
let mx=0,my=0,su=0,lay;
addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){r.setSize(innerWidth,innerHeight,false);const a=innerWidth/innerHeight;cam.aspect=a;cam.updateProjectionMatrix();
const f=Math.min(1,a/1.7);
lay=a<.95?{t:[0,1.35,.56],h:[-.95,-1.15,.3],b:[.95,-1.15,.34]}:{t:[0,-.1,1.05*f],h:[-4*f,-.2,.64*f],b:[4.2*f,-.2,.7*f]}}
addEventListener("resize",size);size();
const c0=V.map(v=>hex(v.bg)),a0=V.map(v=>hex(v.ac)),col=new THREE.Color();
function place(o,l,t,ph,rot){const fl=reduce?0:Math.sin(t/900+ph)*.1;o.position.set(l[0]+mx*.25,l[1]+fl+(o.userData.out||0),0);o.scale.setScalar(l[2]);o.rotation.y=rot+mx*.5;o.rotation.x=my*.3}
function frame(t){
const h=stage.offsetHeight-innerHeight,y=scrollY-stage.offsetTop,p=Math.max(0,Math.min(1,y/h)),u=p*span;
su+=(u-su)*.1;
const i=Math.min(N-1,Math.floor(su+.001));
if(qrs[0].material.map!==tex[i]){qrs.forEach(d=>{d.material.map=d.material.emissiveMap=tex[i];d.material.needsUpdate=true});[bq.material].forEach(m=>{m.map=m.emissiveMap=tex[i];m.needsUpdate=true})}
setText(i);
const b=Math.max(0,Math.min(N-1.0001,su-.5)),f=Math.floor(b),q=b-f,s=q*q*(3-2*q);
const out=Math.min(1,Math.max(0,(y-h)/(innerHeight*.6)));
if(y<h+innerHeight*.6)R.style.setProperty("--bg","rgb("+lerp(c0[f],c0[f+1],s).map(Math.round).join(",")+")");else R.style.setProperty("--bg","#0d0b09");
cv.style.opacity=1-out;
const ac=lerp(a0[f],a0[f+1],s);rim.color.setRGB(ac[0]/255,ac[1]/255,ac[2]/255);pm.color.copy(rim.color);
tee.userData.out=hd.userData.out=bag.userData.out=out*3;
const A=su*Math.PI*2;
place(tee,lay.t,t,0,A);place(hd,lay.h,t,2,-A);place(bag,lay.b,t,4,A+Math.PI);
pts.rotation.y=t/20000;pts.position.y=(-scrollY*.0008)%5;
if(out<.99)r.render(sc,cam);
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
}catch(e){console.error(e);document.body.prepend(Object.assign(document.createElement("img"),{src:"assets/m5.jpg",alt:"",style:"position:fixed;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35"}));setText(0)}
setText(0);
})();
