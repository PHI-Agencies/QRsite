(()=>{
const CLAIRS=[
{n:"Rose soleil",t:["Rose","Soleil"],bg:"#b3195f",ac:"#ffc24a",glow:"#ff4f9a",img:"assets/qr-rose-soleil.webp"},
{n:"Rouge et vert",t:["Rouge","& Vert"],bg:"#0c6b34",ac:"#ff5a4f",glow:"#19b356",img:"assets/qr-rouge-et-vert.webp"},
{n:"Rose et bleu",t:["Rose","& Bleu"],bg:"#1d3fbf",ac:"#ff5fa2",glow:"#4a78ff",img:"assets/qr-rose-et-bleu.webp"},
{n:"Violet rubis",t:["Violet","Rubis"],bg:"#5a138f",ac:"#ff4d6d",glow:"#a640e0",img:"assets/qr-violet-rubis.webp"},
{n:"Braise ardente",t:["Braise","Ardente"],bg:"#a8260f",ac:"#ffd23f",glow:"#ff5a2a",img:"assets/qr-braise-ardente.webp"},
{n:"Lagon et or",t:["Lagon","& Or"],bg:"#0a6b72",ac:"#f0c23c",glow:"#19a9c4",img:"assets/qr-lagon-et-or.webp"}];
const NOIRS=[
{n:"Or et turquoise",t:["Or &","Turquoise"],bg:"#0a6b62",ac:"#f0c23c",glow:"#0fa898",img:TEX.a1},
{n:"Braise",t:["Braise","Ardente"],bg:"#c23a12",ac:"#ffd23f",glow:"#e0481a",img:TEX.a4},
{n:"Rose néon",t:["Rose","Néon"],bg:"#b3194a",ac:"#35e0f2",glow:"#e0256a",img:TEX.a5},
{n:"Lagon et ambre",t:["Lagon","& Ambre"],bg:"#1d3fbf",ac:"#ffb02e",glow:"#2f5cf0",img:TEX.a9}];
let V=CLAIRS;
const $=s=>document.querySelector(s),R=document.documentElement,
reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,
WA="https://wa.me/22667472504?text=";

document.head.insertAdjacentHTML("beforeend",`<style>
body{background:var(--bg);transition:background .8s}
.hero{position:relative;isolation:isolate}
#fx{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
.view .big{z-index:-1;top:42%;font-size:clamp(3.6rem,17vw,11rem)}
.tee{filter:drop-shadow(0 26px 30px #0008)}
#stage{height:100vh;height:100svh;min-height:600px}
.hero{height:100%;display:flex;flex-direction:column;align-items:center;gap:.6rem;text-align:center;overflow:hidden;
padding:calc(4.6rem + env(safe-area-inset-top,0px)) 1rem calc(.8rem + env(safe-area-inset-bottom,0px))}
.hero .tag{font:800 clamp(1.4rem,6vw,2.4rem) "Bricolage Grotesque",sans-serif;line-height:1}
.view{flex:1;min-height:0;width:100%;container-type:size;display:grid;place-items:center;position:relative;isolation:isolate}
.view::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(closest-side,var(--glow),transparent);opacity:.7;transition:background .4s}
.tee{all:unset;cursor:pointer;width:min(100cqw,91cqh,560px);aspect-ratio:640/696;perspective:1200px;touch-action:pan-y}
.tee:focus-visible{outline:3px solid var(--ac)}
.flip{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.3,.7,.2,1)}
.flip.back{transform:rotateY(180deg)}
.side{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.side.dos{transform:rotateY(180deg)}
.side>img{position:absolute;max-width:none}
.shirt{inset:0;width:100%;height:100%}
.logo{left:60%;top:23.5%;width:12.5%;border-radius:50%}
.qr{left:32.5%;top:23.5%;width:36%;aspect-ratio:1;border-radius:4px;transition:opacity .25s}
.opts{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap}
.noir .qr{mix-blend-mode:normal!important;border-radius:8px}
.toggle{display:flex;background:#0004;border-radius:99px;padding:4px}
.toggle button{all:unset;cursor:pointer;min-width:4.2rem;line-height:2.5rem;border-radius:99px;font-weight:700}
.toggle button[aria-pressed=true]{background:var(--fg);color:var(--ink)}
.arc{position:relative;width:100%;max-width:460px;height:138px;flex:none}
.arc>*{position:absolute;left:0;top:0;width:58px;height:58px;padding:3px;border:3px solid transparent;border-radius:14px;background:#fff;cursor:pointer;box-shadow:0 6px 16px #0006}
.arc>[aria-current=true]{border-color:var(--ac)}
.arc img{width:100%;height:100%;object-fit:contain}
.arc a{display:grid;place-content:center;text-align:center;background:#25d366;color:#06310f;font:800 .72rem/1.15 "Bricolage Grotesque",sans-serif;text-decoration:none}
.qr.in{animation:in .7s cubic-bezier(.2,.8,.2,1)}
@keyframes in{from{opacity:0;transform:translateY(90%) scale(.25)}}
.buy{display:flex;width:100%;max-width:440px;align-items:center;justify-content:space-between;gap:1rem;text-align:left}
.buy b{display:block;font:800 1.7rem "Bricolage Grotesque",sans-serif;line-height:1.1}
.buy small{display:block;line-height:1.3;opacity:.75}
.buy .cta{background:var(--ac);padding:.85rem 1.4rem}
.toggle button:focus-visible,.arc>:focus-visible{outline:3px solid var(--ac);outline-offset:2px}
@media(min-width:800px){
.hero{display:grid;grid-template:"h h" auto "a v" minmax(0,1fr) "a t" auto "a b" auto/200px minmax(0,1fr);justify-items:center;padding-inline:2rem 9rem}
.hero .tag{grid-area:h}.view{grid-area:v}.opts{grid-area:t}.more{grid-area:b}
.arc{grid-area:a;width:100%;height:100%;min-height:380px}
.arc>*{width:72px;height:72px}.arc a{font-size:.9rem}
}
.plan.duo{padding:1rem;border-color:#3a342b;text-align:center}
.duo h3{font-size:2rem;margin:.6rem 0}
.duo .two{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.duo .opt{display:flex;flex-direction:column;align-items:center;gap:.5rem;padding:1.3rem .4rem;border-radius:1.4rem;color:#15120d}
.duo .or{background:linear-gradient(145deg,#fff0b0,#e5b532 45%,#b98a14)}
.duo .argent{background:linear-gradient(145deg,#fff,#c9ced6 45%,#9299a3)}
.duo .opt b{font:800 clamp(2rem,9vw,2.8rem)/1 "Bricolage Grotesque",sans-serif}
.duo .opt span{font-weight:700;line-height:1.25}.duo .opt small{line-height:1.25;min-height:2.5em}
.duo .opt .cta{margin-top:auto;background:#15120d;color:#fff;padding:.6rem 1.1rem}
.duo ul{text-align:left;margin:.4rem .6rem}.duo .free{font-weight:700;color:var(--fg);padding-bottom:.4rem}
.plan.pack{border:2px solid #f0c23c;background:linear-gradient(160deg,#2a2314,#0d0b09 60%)}
.pack .p{color:#f0c23c}.pack>small{opacity:.7;line-height:1.35}
.more{font-weight:700;text-underline-offset:4px;padding:.4rem 1rem}
.plan.duo{grid-column:1/-1;border:0;padding:0;background:none;gap:1.4rem;text-align:center}
.plan.duo:hover{transform:none}
.duo h3{font-size:2.2rem}
.duo .two{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;max-width:640px;width:100%;margin:auto;padding:12px 0}
.duo .float{display:flex;animation:floaty 4s ease-in-out infinite}
.duo .float+.float{animation-delay:-2s}
@keyframes floaty{50%{transform:translateY(-12px)}}
.duo .opt{position:relative;overflow:hidden;flex:1;gap:.7rem;padding:1.8rem .5rem 1.3rem;border:1px solid #fff9;transform:perspective(700px) rotateX(var(--x,0deg)) rotateY(var(--y,0deg)) scale(var(--z,1));transition:transform .25s,box-shadow .25s}
.duo .opt::after{content:"";position:absolute;top:-20%;bottom:-20%;width:35%;left:-60%;transform:skewX(-18deg);background:linear-gradient(90deg,transparent,#fffc,transparent);animation:shine 5s ease-in-out infinite;pointer-events:none}
.duo .argent::after{animation-delay:1.2s}
@keyframes shine{0%,60%{left:-60%}90%,100%{left:160%}}
.duo .or{box-shadow:0 14px 34px #e5b53240}.duo .argent{box-shadow:0 14px 34px #c9ced635}
.duo .opt:active{--z:1.05}
@media(hover:hover){.duo .opt:hover{--z:1.06}.duo .or:hover{box-shadow:0 22px 50px #e5b53280}.duo .argent:hover{box-shadow:0 22px 50px #c9ced66b}}
.duo .opt .cta{position:relative;z-index:1}
.duo ul{list-style:none;padding:0;margin:0;color:var(--mut)}
</style>`);
const card=(cls,prix,tech,note)=>`<div class="float"><div class="opt ${cls}"><b>${prix}</b><span>FCFA<br>${tech==="DTF"?"DTF":"Sublimation"}</span><small>${note}</small><a class="cta" target="_blank" rel="noopener" href="${WA+encodeURIComponent("Bonjour, je veux commander le t-shirt QR à "+prix+" FCFA (impression "+tech+").")}">Commander</a></div></div>`;
const plan=$(".plan.hot");$(".plans").closest("section").id="tarifs";plan.classList.remove("hot");plan.classList.add("duo");
plan.innerHTML=`<h3>T-shirt QR</h3><div class="two">${card("or","7 000","DTF","T-shirt blanc ou noir")}${card("argent","5 000","sublimation","T-shirt clair uniquement")}</div><ul><li>Logo sur le pectoral gauche · QR coloré dans le dos</li><li>Design unique, testé au scan</li></ul><p class="free">Livraison gratuite partout au Burkina Faso</p>`;
plan.insertAdjacentHTML("afterend",`<div class="plan pack rv"><h3 style="font-size:2rem">Pack Entreprise</h3><div class="p">50 000 <small>FCFA</small></div><p>Votre entreprise sur vos t-shirts et sur le web.</p><ul><li>2 t-shirts QR en impression DTF</li><li>Un site web d’une page : présentation, services, photos, contacts et WhatsApp</li><li>Votre QR code relié à votre site</li><li>Une série de retouches incluse</li><li>Livraison gratuite des t-shirts au Burkina Faso</li></ul><small>Nom de domaine personnalisé non inclus. Boutique en ligne ou plusieurs pages : sur devis.</small><a class="cta" target="_blank" rel="noopener" href="${WA+encodeURIComponent("Bonjour, je suis intéressé par le Pack Entreprise à 50 000 FCFA.")}">Commander le pack</a></div>`);

$("#stage").innerHTML=`<div class="hero">
<canvas id="fx" style="position:absolute;z-index:-2"></canvas>
<p class="tag">Portez votre lien</p>
<div class="view"><h1 class="big" id="big"><span><i></i></span><span><i></i></span></h1><button class="tee" aria-label="Retourner le t-shirt"><span class="flip">
<span class="side"><img class="shirt" src="assets/tee-face.webp" alt="T-shirt blanc, face"><img class="logo" src="${TEX.logo}" alt="Logo QR PHI"></span>
<span class="side dos"><img class="shirt" src="assets/tee-dos.webp" alt="T-shirt blanc, dos"><img class="qr" style="mix-blend-mode:multiply" alt="Code QR au dos"></span>
</span></button></div>
<div class="opts"><div class="toggle"><button data-b="0">Face</button><button data-b="1">Dos</button></div><div class="toggle"><button data-c="blanc" aria-pressed="true">Blanc</button><button data-c="noir" aria-pressed="false">Noir</button></div></div>
<div class="arc" role="group" aria-label="Choisir un code QR"></div>
<a class="more" href="#tarifs">Voir les tarifs ↓</a>
</div>`;

let i=0,back=false,timer,color="blanc";
const order=()=>$("nav .cta").href=WA+encodeURIComponent("Bonjour, je veux commander le t-shirt QR "+color+", design "+V[i].n+".");
const flip=b=>{back=b;$(".flip").classList.toggle("back",b);document.querySelectorAll("[data-b]").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.b===+b))};
let M,ring,pos=0,goal=0;
const build=()=>{$(".arc").innerHTML=`${V.map(v=>`<button aria-label="${v.n}"><img src="${v.img}" alt=""></button>`).join("")}<a target="_blank" rel="noopener" href="${WA+encodeURIComponent("Bonjour, je veux créer mon QR code personnalisé.")}">Créer<br>le mien</a>`;M=V.length+1;ring=[...$(".arc").children];pos=goal=0;
document.querySelectorAll(".arc>button").forEach((b,k)=>b.onclick=()=>{stop();pick(k);flip(true)})};
const place=()=>{const b=$(".arc"),w=b.clientWidth,h=b.clientHeight,s=ring[0].offsetWidth,side=innerWidth>=800;
ring.forEach((e,k)=>{const a=2*Math.PI*(k-pos)/M,near=(Math.cos(a)+1)/2;
const x=side?w/2+Math.cos(a)*(w-s)/2.2:w/2+Math.sin(a)*(w-s-8)/2,y=side?h/2+Math.sin(a)*(h-s)/2.2:h/2-Math.cos(a)*(h-s-8)/2;
const d=Math.acos(Math.cos(a)),o=Math.min(1,.12+d*1.3);
e.style.transform=`translate(${x-s/2}px,${y-s/2}px) scale(${1.08-near*.18})`;e.style.opacity=k===M-1?1:o;e.style.zIndex=Math.round(20-near*10)})};
const spin=()=>{pos+=(goal-pos)*(reduce?1:.07);place();requestAnimationFrame(spin)};
const pick=k=>{i=k;const v=V[k],q=$(".qr");
let d=((k-goal)%M+M)%M;if(d>M/2+1)d-=M;goal+=d;
q.classList.remove("in");setTimeout(()=>{q.src=V[i].img;void q.offsetWidth;q.classList.add("in")},back?250:0);
R.style.setProperty("--ac",v.ac);R.style.setProperty("--bg",v.bg);
const big=$("#big");big.classList.add("sw");setTimeout(()=>{big.querySelectorAll("i").forEach((e,n)=>e.textContent=V[i].t[n]);big.classList.remove("sw")},60);R.style.setProperty("--glow",v.glow);
document.querySelectorAll(".arc>button").forEach((b,n)=>b.setAttribute("aria-current",n===k));
order()};
const next=()=>{if(!document.hidden&&scrollY<innerHeight/2)pick((i+1)%V.length)};
let wait;const stop=()=>{clearTimeout(timer);clearInterval(timer);clearTimeout(wait);if(!reduce)wait=setTimeout(()=>{flip(true);timer=setInterval(next,3500)},9000)};
document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{stop();flip(b.dataset.b==="1")});
let x0=null,swiped=false;const tee=$(".tee");
tee.onpointerdown=e=>{x0=e.clientX;swiped=false};
tee.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40){swiped=true;stop();flip(!back)}x0=null};
tee.onclick=()=>{if(!swiped){stop();flip(!back)}swiped=false};
const fx=$("#fx"),g=fx.getContext("2d"),P=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+.8,s:Math.random()*.0004+.0001,p:Math.random()*6}));
const size=()=>{fx.width=fx.clientWidth;fx.height=fx.clientHeight};size();addEventListener("resize",size);
const draw=t=>{if(scrollY<innerHeight){g.clearRect(0,0,fx.width,fx.height);P.forEach((p,n)=>{if(!reduce)p.y=(p.y-p.s+1)%1;g.globalAlpha=.3+.7*Math.abs(Math.sin(t/700+p.p));g.fillStyle=g.shadowColor=n%3?V[i].ac:"#fff";g.shadowBlur=10;g.beginPath();g.arc(p.x*fx.width,p.y*fx.height,p.r,0,7);g.fill()})}if(!reduce)requestAnimationFrame(draw)};
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{color=b.dataset.c;const x=color==="noir"?"-noir":"";
document.querySelectorAll(".shirt").forEach((e,n)=>e.src="assets/tee-"+(n?"dos":"face")+x+".webp");
$(".tee").classList.toggle("noir",!!x);document.querySelectorAll("[data-c]").forEach(y=>y.setAttribute("aria-pressed",y===b));V=x?NOIRS:CLAIRS;build();pick(0);flip(true);stop()});
new Image().src="assets/tee-face-noir.webp";new Image().src="assets/tee-dos-noir.webp";
build();document.querySelectorAll(".duo .opt").forEach(c=>{c.onpointermove=e=>{if(reduce)return;const r=c.getBoundingClientRect();c.style.setProperty("--y",((e.clientX-r.left)/r.width-.5)*14+"deg");c.style.setProperty("--x",(.5-(e.clientY-r.top)/r.height)*14+"deg")};
c.onpointerleave=c.onpointercancel=()=>{c.style.setProperty("--x","0deg");c.style.setProperty("--y","0deg")}});
pick(0);flip(false);requestAnimationFrame(draw);spin();
if(!reduce)timer=setTimeout(()=>{flip(true);timer=setInterval(next,3500)},1800);

$("#rail").innerHTML=["m5","m2","m4","m1","m3","m6","m7","m8"].map((m,n)=>`<div class="card"><img src="assets/${m}.jpg" alt="Objet avec code QR ${n+1}" loading="lazy"></div>`).join("");
document.querySelectorAll(".post>button").forEach(b=>b.onclick=()=>{const o=b.parentElement.classList.toggle("open");b.setAttribute("aria-expanded",o)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("on")),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
const hide=()=>$("#ld").classList.add("off");
addEventListener("load",()=>setTimeout(hide,400));setTimeout(hide,4000);
})();
