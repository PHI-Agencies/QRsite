(()=>{
const V=[
{n:"Or et turquoise",img:"a1",ac:"#f0c23c",glow:"#0fa898"},
{n:"Braise ardente",img:"a4",ac:"#ffd23f",glow:"#e0481a"},
{n:"Rose néon",img:"a5",ac:"#35e0f2",glow:"#e0256a"},
{n:"Lagon et ambre",img:"a9",ac:"#ffb02e",glow:"#2f5cf0"}];
const $=s=>document.querySelector(s),R=document.documentElement,
reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,
WA="https://wa.me/22667472504?text=";

document.head.insertAdjacentHTML("beforeend",`<style>
body{background:#2d3035}
#stage{height:100vh;height:100svh;min-height:600px}
.hero{height:100%;display:flex;flex-direction:column;align-items:center;gap:.6rem;text-align:center;overflow:hidden;
padding:calc(4.6rem + env(safe-area-inset-top,0px)) 1rem calc(.8rem + env(safe-area-inset-bottom,0px))}
.hero h1{font-size:clamp(2rem,9vw,4rem);line-height:1}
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
.toggle{display:flex;background:#0004;border-radius:99px;padding:4px}
.toggle button{all:unset;cursor:pointer;min-width:5rem;line-height:2.5rem;border-radius:99px;font-weight:700}
.toggle button[aria-pressed=true]{background:var(--fg);color:var(--ink)}
.arc{display:flex;justify-content:center;gap:4vw;padding-bottom:18px}
.arc button{width:min(17vw,68px);aspect-ratio:1;padding:4px;border:3px solid transparent;border-radius:16px;background:#fff;cursor:pointer;transition:transform .3s,border-color .3s}
.arc button:nth-child(2),.arc button:nth-child(3){translate:0 16px}
.arc button[aria-current=true]{border-color:var(--ac);transform:scale(1.12)}
.arc img{width:100%;height:100%;object-fit:contain}
.buy{display:flex;width:100%;max-width:440px;align-items:center;justify-content:space-between;gap:1rem;text-align:left}
.buy b{display:block;font:800 1.7rem "Bricolage Grotesque",sans-serif;line-height:1.1}
.buy small{display:block;line-height:1.3;opacity:.75}
.buy .cta{background:var(--ac);padding:.85rem 1.4rem}
.toggle button:focus-visible,.arc button:focus-visible{outline:3px solid var(--ac);outline-offset:2px}
@media(min-width:800px){
.hero{display:grid;grid-template:"h h" auto "a v" minmax(0,1fr) "a t" auto "a b" auto/120px minmax(0,1fr);justify-items:center;padding-inline:2rem 9rem}
.hero h1{grid-area:h}.view{grid-area:v}.toggle{grid-area:t}.buy{grid-area:b}
.arc{grid-area:a;flex-direction:column;gap:1.2rem;align-self:center;padding:0}
.arc button{width:76px}
.arc button:nth-child(n){translate:0}.arc button:nth-child(2),.arc button:nth-child(3){translate:32px 0}
}</style>`);

$("#stage").innerHTML=`<div class="hero">
<h1>Portez votre lien</h1>
<div class="view"><button class="tee" aria-label="Retourner le t-shirt"><span class="flip">
<span class="side"><img class="shirt" src="assets/tee-face.webp" alt="T-shirt blanc, face"><img class="logo" src="${TEX.logo}" alt="Logo QR PHI"></span>
<span class="side dos"><img class="shirt" src="assets/tee-dos.webp" alt="T-shirt blanc, dos"><img class="qr" alt="Code QR au dos"></span>
</span></button></div>
<div class="toggle"><button data-b="0">Face</button><button data-b="1">Dos</button></div>
<div class="arc" role="group" aria-label="Choisir un code QR">${V.map(v=>`<button aria-label="${v.n}"><img src="${TEX[v.img]}" alt=""></button>`).join("")}</div>
<div class="buy"><div><b>7 000 FCFA</b><small>Livraison gratuite au Burkina Faso</small></div><a class="cta" target="_blank" rel="noopener">Commander</a></div>
</div>`;

let i=0,back=false,timer;
const flip=b=>{back=b;$(".flip").classList.toggle("back",b);document.querySelectorAll(".toggle button").forEach(x=>x.setAttribute("aria-pressed",+x.dataset.b===+b))};
const pick=k=>{i=k;const v=V[k],q=$(".qr");
q.style.opacity=0;setTimeout(()=>{q.src=TEX[V[i].img];q.style.opacity=1},back?250:0);
R.style.setProperty("--ac",v.ac);R.style.setProperty("--glow",v.glow);
document.querySelectorAll(".arc button").forEach((b,n)=>b.setAttribute("aria-current",n===k));
$(".buy .cta").href=WA+encodeURIComponent("Bonjour, je veux commander le t-shirt QR, design "+v.n+".")};
const stop=()=>{clearTimeout(timer);clearInterval(timer)};
document.querySelectorAll(".arc button").forEach((b,k)=>b.onclick=()=>{stop();pick(k);flip(true)});
document.querySelectorAll(".toggle button").forEach(b=>b.onclick=()=>{stop();flip(b.dataset.b==="1")});
let x0=null,swiped=false;const tee=$(".tee");
tee.onpointerdown=e=>{x0=e.clientX;swiped=false};
tee.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40){swiped=true;stop();flip(!back)}x0=null};
tee.onclick=()=>{if(!swiped){stop();flip(!back)}swiped=false};
pick(0);flip(false);
if(!reduce)timer=setTimeout(()=>{flip(true);timer=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight/2)pick((i+1)%V.length)},3500)},1800);

$("#rail").innerHTML=["m5","m2","m4","m1","m3","m6","m7","m8"].map((m,n)=>`<div class="card"><img src="assets/${m}.jpg" alt="Objet avec code QR ${n+1}" loading="lazy"></div>`).join("");
document.querySelectorAll(".post>button").forEach(b=>b.onclick=()=>{const o=b.parentElement.classList.toggle("open");b.setAttribute("aria-expanded",o)});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("on")),{threshold:.15});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
const hide=()=>$("#ld").classList.add("off");
addEventListener("load",()=>setTimeout(hide,400));setTimeout(hide,4000);
})();
