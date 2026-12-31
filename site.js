function openBar(){
const $=q=>document.querySelector(q),S=window.SERIES,by=id=>S.find(s=>s.id===id),HOME="/";
// bottle outlines: [path, top of neck, middle of label, liquid level]
const B={
A:["M42 14h16v48c0 14 18 18 18 40v82q0 8-8 8H32q-8 0-8-8v-82c0-22 18-26 18-40z",14,140,78],
B:["M42 44h16v24c20 6 33 24 33 54 0 38-14 70-26 70H35C23 192 9 160 9 122c0-30 13-48 33-54z",44,132,92],
C:["M40 36h20v24h16q9 0 9 9v115q0 8-8 8H23q-8 0-8-8V69q0-9 9-9h16z",36,130,80],
D:["M42 32h16v40l29 90q6 30-14 30H27q-20 0-14-30l29-90z",32,152,104],
E:["M43 12h14v44q0 8 8 14 8 6 8 16v98q0 8-8 8H35q-8 0-8-8V86q0-10 8-16 8-6 8-14z",12,136,84],
F:["M42 30h16v20c0 12 25 14 25 38 0 14-9 18-9 28s13 18 13 44q0 32-14 32H27q-14 0-14-32c0-26 13-34 13-44s-9-14-9-28c0-24 25-26 25-38z",30,154,82],
G:["M42 38h16v20l26 20v82l-18 32H34l-18-32V78l26-20z",38,126,88],
H:["M41 74h18v16c21 4 31 18 31 42 0 44-8 60-20 60H30c-12 0-20-16-20-60 0-24 10-38 31-42z",74,144,106]};
// label pictures, drawn 24 by 24
const I={
bee:'<ellipse cx="12" cy="14" rx="7" ry="5"/><path d="M10 9.500v9M14 9.500v9" stroke="#fff3d6" stroke-width="1.700"/><path d="M10 9C6 2 2 6 9 9.500M14 9c4-7 8-3 1 .5" fill="none" stroke="currentColor" stroke-width="1.400"/>',
candle:'<path d="M9 11h6v10H9zM12 2c3 4 2 7 0 7s-3-3 0-7z"/>',
bolt:'<path d="M14 1L5 14h6l-2 9 10-13h-6z"/>',
hat:'<path d="M7 4h10l-1 12h5v3H3v-3h5z"/>',
key:'<path d="M12 2a5 5 0 0 1 1.500 9.800V22h-3v-2H8v-2h2.500v-6.200A5 5 0 0 1 12 2zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill-rule="evenodd"/>',
heart:'<path d="M12 21C-2 12 5 2 12 8c7-6 14 4 0 13z"/>',
tail:'<path d="M12 22c-4-6-3-9-1-13C7 9 3 7 2 2c5 0 8 2 10 5 2-3 5-5 10-5-1 5-5 7-9 7 2 4 3 7-1 13z"/>',
crown:'<path d="M3 19L2 7l6 5 4-8 4 8 6-5-1 12z"/>',
stars:'<path d="M4 17L10 9l5 5 5-9" fill="none" stroke="currentColor"/><circle cx="4" cy="17" r="2.400"/><circle cx="10" cy="9" r="2"/><circle cx="15" cy="14" r="2"/><circle cx="20" cy="5" r="2.800"/>',
bell:'<path d="M12 2c5 1 6 5 6 9 0 3 1 5 3 7H3c2-2 3-4 3-7 0-4 1-8 6-9zM9.500 19.500h5a2.500 2.500 0 0 1-5 0z"/>',
planet:'<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.400" fill="none" stroke="currentColor" stroke-width="1.600" transform="rotate(-22 12 12)"/>',
mask:'<path d="M1 8c4-3 8 0 11 0s7-3 11 0c0 7-3 10-6 10s-3-3-5-3-2 3-5 3S1 15 1 8zm5 2c0 3 4 3 5 1-1-2-3-2-5-1zm12 0c-2-1-4-1-5 1 1 2 5 2 5-1z" fill-rule="evenodd"/>',
ghost:'<path d="M5 22V10a7 7 0 0 1 14 0v12l-3-3-2 3-2-3-2 3-2-3zM9 9v3h2V9zm4 0v3h2V9z" fill-rule="evenodd"/>',
goblet:'<path d="M6 2h12c0 7-2 10-5 11v6h4v3H7v-3h4v-6C8 12 6 9 6 2z"/>',
apple:'<path d="M12 8c6-4 10 0 9 6-1 5-5 9-9 7-4 2-8-2-9-7C2 8 6 4 12 8zM12 7c0-3 1-5 4-5 0 3-1 5-4 5z"/>',
radio:'<path d="M3 9h18v12H3zM6 12v6h6v-6zm9 1v1.500h4V13zm0 3v1.500h4V16z" fill-rule="evenodd"/><path d="M7 9L17 2" stroke="currentColor" stroke-width="1.600"/>',
chair:'<path d="M6 2h12v11h1v3h-1v6h-2.500v-6h-7v6H6v-6H5v-3h1zm2.500 2.500V13h7V4.500z" fill-rule="evenodd"/>',
lamp:'<path d="M2 9c4 0 5 2 7 2h2c0-3 4-3 4 0 4 0 7-1 8-3 0 6-5 9-8 10l2 3H8l2-3c-5-1-4-7-8-7z"/>',
spider:'<g fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"><path d="M10 10Q5 3 3 8L2 12M10 12Q4 9 2 15v3M10 14Q6 14 5 18l1 4M14 10Q19 3 21 8l1 4M14 12Q20 9 22 15v3M14 14Q18 14 19 18l-1 4"/></g><ellipse cx="12" cy="15.500" rx="4" ry="5"/><circle cx="12" cy="8.500" r="3"/>',
trap:'<path d="M12 22C3 20 1 9 5 3c4 5 6 11 7 19zM12 22c9-2 11-13 7-19-4 5-6 11-7 19z"/><path d="M6 3l5 2M8 7l5 1M9.500 11l4 .5M18 3l-5 2M16 7l-5 1M14.500 11l-4 .5" stroke="currentColor" stroke-width="1.300" stroke-linecap="round"/>',
shoe:'<path d="M12 2c7 0 10 6 9 12l-2 8h-5l2-9c1-4-1-6-4-6S7 9 8 13l2 9H5l-2-8C2 8 5 2 12 2z"/>',
book:'<path d="M12 6C9 3 5 3 1 4v15c4-1 8-1 11 2 3-3 7-3 11-2V4c-4-1-8-1-11 2zm-1 2v9M13 8v9"/>',
drop:'<path d="M12 1c5 8 7 10 7 14a7 7 0 0 1-14 0c0-4 2-6 7-14z"/>',
paw:'<ellipse cx="12" cy="16.500" rx="6" ry="5"/><ellipse cx="4.500" cy="11" rx="2.300" ry="3"/><ellipse cx="9" cy="5.500" rx="2.400" ry="3.300"/><ellipse cx="15" cy="5.500" rx="2.400" ry="3.300"/><ellipse cx="19.500" cy="11" rx="2.300" ry="3"/>',
grave:'<path d="M5 21V10a7 7 0 0 1 14 0v11h3v2H2v-2zm6-13v2H9v2h2v5h2v-5h2v-2h-2V8z" fill-rule="evenodd"/>',
window:'<path d="M12 1c6 4 8 8 8 13v8H4v-8c0-5 2-9 8-13zM11 6c-3 3-4 5-4 7h4zm2 0v7h4c0-2-1-4-4-7zM7 15v4h4v-4zm6 0v4h4v-4z" fill-rule="evenodd"/>',
ask:'<path d="M7 8c0-8 11-7 11-1 0 5-5 5-5 9h-3c0-6 5-5 5-9 0-3-5-3-5 1zM10 18h3.500v4H10z"/>'};
let n=0;
const bottle=s=>{const[p,t,l,v]=B[s.b],k="b"+n++;return`<svg viewBox="0 0 100 194" aria-hidden="true"><defs><linearGradient id="${k}g" x1="0" x2="1"><stop stop-color="${s.d}"/><stop offset=".45" stop-color="${s.c}"/><stop offset="1" stop-color="${s.d}"/></linearGradient><clipPath id="${k}c"><path d="${p}"/></clipPath></defs>
<path d="${p}" fill="#fff" fill-opacity=".13"/><g clip-path="url(#${k}c)"><path class="liq" d="M0 ${v}q25 -6 50 0t50 0V194H0z" fill="url(#${k}g)"/><path d="M0 178h100v16H0z" fill="#000" opacity=".22"/><g class="fz" fill="#fff"><circle cx="44" cy="186" r="3"/><circle cx="57" cy="190" r="2.200"/><circle cx="62" cy="184" r="3.400"/><circle cx="38" cy="190" r="1.800"/></g><path d="M22 ${v-12}h6V186h-6zM32 ${v-12}h2V186h-2z" fill="#fff" opacity=".38"/></g>
<path d="${p}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.800"/>
<path d="M39 ${t}h22v8H39z" fill="#c58f45"/><path d="M39 ${t}h9v8h-9z" fill="#ffe3a8"/><circle cx="50" cy="${t-7}" r="8" fill="${s.d}"/><path d="M50 ${t-15}a8 8 0 0 0-8 8h8z" fill="${s.c}"/>
<rect x="28" y="${l-23}" width="44" height="46" rx="4" fill="#fff3d6"/><rect x="30.500" y="${l-20.5}" width="39" height="41" rx="2.500" fill="none" stroke="#b07a34"/><svg x="36" y="${l-14}" width="28" height="28" viewBox="0 0 24 24" fill="currentColor" color="${s.lab||"#5a1540"}">${I[s.i]}</svg></svg>`};
const Q={id:"surprise",name:"Surprise me",live:1,c:"#ff6b9d",d:"#7a1f6c",b:"G",i:"ask"};
// Luci's painted bottles live in img/bottles. The drawn one above is the backup if a picture doesn't load.
const art=s=>`<img class="bt${s.id==="surprise"?" wide":""}" src="img/bottles/${s.id}.webp" alt="" width="100" height="194" data-b="${s.id}">`;
document.addEventListener("error",e=>{const k=e.target.dataset&&e.target.dataset.b,s=k==="surprise"?Q:by(k);if(k==="cocktail")e.target.outerHTML=drawn;else if(s)e.target.outerHTML=bottle(s)},true);
const HAVE=["unhappily-after"]; // pictures already in img/series
const url=s=>HOME+s.id+"/",img=s=>s.pic||`img/series/${s.id}.jpg?v=2`;
// cocktail glasses fill up whatever's left of the last shelf (24 spots fit every screen size)
const drawn=`<svg viewBox="0 0 100 194"><path d="M21 108h58c-2 24-14 34-29 34s-27-10-29-34z" fill="#ff6b9d"/><path d="M14 92h72c0 34-16 52-36 52S14 126 14 92zM50 144v44M28 190c6-4 38-4 44 0z" fill="#fff" fill-opacity=".13" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="66" cy="101" r="8" fill="#b01030"/><path d="M67 94c2-12 8-18 17-21" fill="none" stroke="#7fae5a" stroke-width="2.400"/></svg>`;
const glass=`<li class="gl" style="--c:#ff6b9d"><button class="btl" data-glass aria-label="A pink cocktail"><img class="bt wide" src="img/bottles/cocktail.webp" alt="" width="100" height="194" data-b="cocktail"><span></span></button></li>`;
// just enough cocktails to finish the last shelf, however many bottles fit across this screen
const glasses=()=>{const cols=+getComputedStyle(document.documentElement).getPropertyValue("--cols")||3;return glass.repeat((cols-(S.length+1)%cols)%cols)};
for(const w of[600,840,1120])matchMedia(`(min-width:${w}px)`).addEventListener("change",()=>draw());
// only keep enough glasses to finish the last shelf, however wide the screen is
const trim=()=>{const L=$(".shelf"),c=getComputedStyle(L).gridTemplateColumns.split(" ").length,k=c-(S.length+1)%c;L.querySelectorAll(".gl").forEach((g,i)=>g.style.display=i<k?"":"none")};addEventListener("resize",trim);
let mood=0;
// the shots tray: one-off men, plus a dealer who hands you anybody in the bar
const T=window.SHOTS||[],one=id=>T.find(s=>s.id===id),dealt=()=>window.QUOTES||[];
const tray=()=>T.concat({id:"dealer",name:"Dealer's choice",c:"#ff8ad0"}).map(s=>`<li style="--c:${s.c}"><button class="shot" data-shot="${s.id}"><img src="img/shots/${s.id}.webp" alt="" width="300" height="420"><span>${s.name}${s.id==="dealer"?"<em>Deals you a man</em>":""}</span></button></li>`).join("");
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let last="";
function deal(){const L=dealt().filter(x=>x[1]!==last&&by(x[0])&&by(x[0]).live),q=L[Math.random()*L.length|0];if(!q)return;last=q[1];const s=by(q[0]);
 dlg.style.setProperty("--c",s.c);
 dlg.innerHTML=`<div class="glow dealt"><img class="sh" src="img/shots/dealer.webp" alt=""></div><div class="in"><div class="top"><div><h2 id="pn"></h2><p class="kind"></p></div><button class="x" aria-label="Close">&times;</button></div><p class="says"></p><a class="go" href="${url(s)}#${q[1]}">Go bother him</a><button class="go no" data-shot="dealer">Deal me another</button></div>`;
 dlg.querySelector("h2").textContent=q[2];dlg.querySelector(".kind").textContent=s.name+(q[4]?". He's thinking:":". He says:");dlg.querySelector(".says").textContent="“"+q[3]+"”";
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
// tip the glass back, then show who was in it
function drink(b){const id=b.dataset.shot,go=()=>id==="dealer"?deal():location.hash==="#"+id?route():location.hash=id,g=b.querySelector("img");
 if(!g||still()||!g.animate)return go();
 b.disabled=true;g.animate([{transform:"none"},{transform:"translateY(-26px) rotate(-8deg)",offset:.35},{transform:"translateY(-34px) rotate(-62deg)",offset:.72},{transform:"translateY(-34px) rotate(-62deg)"}],{duration:620,easing:"ease-in-out"}).finished.catch(()=>0).then(()=>{b.disabled=false;go()})}
// WHAT NIGHT IS IT? You can peek at any night by adding ?day=friday, ?day=valentines or ?day=newyear to the address.
const DAYS=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"],peek=(new URLSearchParams(location.search).get("day")||"").toLowerCase(),now=new Date(),md=(now.getMonth()+1)*100+now.getDate(),
 nye=peek==="newyear"||!peek&&(md===1231||md===101),vday=peek==="valentines"||!peek&&md>=210&&md<=214,wd=DAYS.includes(peek)?DAYS.indexOf(peek):now.getDay(),
 night=nye||vday||peek==="plain"?null:window.NIGHTS[wd];
const store={get(k){try{return JSON.parse(localStorage.getItem("vp-"+k))}catch{return null}},set(k,v){try{localStorage.setItem("vp-"+k,JSON.stringify(v))}catch{}}};
const R=window.REGULARS,ALL=Object.keys(R).length,met=new Set((store.get("met")||[]).filter(k=>R[k])),pet=at=>Object.keys(R).filter(k=>R[k].at===at).map(k=>`<button class="pet ${R[k].cat?"kit":""} p-${k}" data-pet="${k}" aria-label="${R[k].name}"><svg viewBox="0 0 60 60" aria-hidden="true">${R[k].art}</svg></button>`).join("");
function draw(){
 // open bottles first, then Surprise me, then the "Soon" ones. A series moves up by itself when its site opens
 $(".shelf").innerHTML=S.filter(s=>s.live).concat(Q,S.filter(s=>!s.live)).map(s=>`<li style="--c:${s.c}"><button class="btl ${s.live?"":"off"}" data-id="${s.id}">${art(s)}<span>${s.name}${s.live?"":"<em>Soon</em>"}${s.id===store.get("usual")?"<em>Your usual</em>":""}${night&&s.id===night.special?`<em class="spec">Tonight's special</em>`:""}</span></button>${pet(s.id)}</li>`).join("")+glasses();trim();$(".tray").innerHTML=tray();guests();
 $(".cards").innerHTML=S.filter(s=>s.live).map(s=>`<a class="card" href="${url(s)}"><img src="${img(s)}" alt="" loading="lazy" width="1200" height="630"><div><h3>${s.name}</h3><p>${s.line}</p><b>${s.sip||"Take a sip"}</b></div></a>`).join("");
 $(".pick").innerHTML=MOODS.map((m,i)=>`<button data-mood="${i}" aria-pressed="${i===mood}">${m[0]}</button>`).join("");pours();
}
function pours(){$(".pours").innerHTML=MOODS[mood][1].map(by).map(s=>`<button class="mini" data-id="${s.id}">${art(s)}<span><h3>${s.name}</h3>${s.kind}. Tastes like ${s.notes}.${s.live?"":"<small>Website coming soon</small>"}</span></button>`).join("")}
// say hello to everybody
function guests(){document.body.classList.toggle("party",met.size===Object.keys(R).length);
 $(".guests").innerHTML=Object.keys(R).map(k=>`<svg class="${met.has(k)?"known":"far"}" viewBox="0 -4 60 66" aria-hidden="true">${R[k].art}</svg>`).join("");
 $(".guestline").textContent=met.size===Object.keys(R).length?"You know everybody now. They're all wearing hats, and only the goose is happy about it.":met.size?`You've met ${met.size} of the ${ALL} regulars.`:`${ALL} regulars are hanging around the bar, and most of them are cats. Tap them to say hello.`}
let quiet;function say(t,b){const e=$(".say");e.innerHTML="";const h=document.createElement("b");h.textContent=b||"";e.append(h,t);e.classList.add("on");clearTimeout(quiet);quiet=setTimeout(()=>e.classList.remove("on"),4600)}
const CHEERS=["Cheers, gorgeous.","That one's on the house.","Clink. To bad decisions.","Extra cherry, because you're cute.","Hydrate too, please."];let ch=0;
const DEVIL=["Every bottle's a different world. Luci's pouring, so pick your poison.","Halo's off. The drinks just got stronger."];
function sign(){const d=document.body.classList.toggle("devil");$(".sign").querySelector("button").setAttribute("aria-pressed",d);$(".sign p").textContent=DEVIL[+d]}
$(".petsign").innerHTML=pet("sign");$(".stroll").innerHTML=pet("walk");
{const h=new Date().getHours();$(".hour").textContent=h<5?"It's very late. One more?":h<11?"It's a bit early for this. I won't tell.":h<17?"It's five o'clock somewhere.":h<22?"You're right on time. I saved you a stool.":"Last call's never. Stay.";
}
{const b=document.body,fall=(n,f)=>$(".confetti").innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${(i*37+5)%100}%;animation-duration:${6+i%5}s;animation-delay:-${(i*1.7)%9}s${f(i)[0]}">${f(i)[1]||""}</i>`).join(""),
 board=(h,p,btn)=>{const e=$(".board");e.innerHTML="<b></b><span></span>";e.querySelector("b").textContent=h;e.querySelector("span").textContent=p;if(btn){const x=document.createElement("button");x.dataset.id=btn.id;x.textContent=`Tonight's special: ${btn.name}`;e.append(x)}e.hidden=false};
 if(nye){b.classList.add("nye","fest");board(md===101&&!peek?"Happy New Year":"New Year's Eve",md===101&&!peek?"Champagne's on me, gorgeous.":"Somebody gorgeous owes you a kiss at midnight.");fall(22,i=>[";background:"+["#ffd88f","#ff6b9d","#4fe0cf","#fff3d6","#c06ad0"][i%5]])}
 else if(vday){b.classList.add("vday","fest");board(md===214||peek?"Happy Valentine's Day":"Valentine's week","The cupid cat's been let out. Nobody's safe.");
  fall(18,i=>["",`<svg viewBox="0 0 24 24" fill="${["#ff4f7b","#ffb0c8","#ffd88f"][i%3]}">${I.heart}</svg>`]);
  $(".sky").innerHTML=`<button class="cupid" aria-label="The cupid cat"><svg viewBox="-8 -10 80 74" aria-hidden="true"><path class="wing" d="M42 38c8-20 26-22 28-14 1 5-3 7-6 7 3 3 1 7-3 7 1 4-4 6-9 4z" fill="#fff"/>${CAT("#fff7fa","#ffc9da","#ff4f7b",'<path d="M4 34c-9 6-9 20 0 26M4 34v26" fill="none" stroke="#ffd05e" stroke-width="2.600" stroke-linecap="round"/><path d="M-6 47h28" stroke="#ffd05e" stroke-width="2.200"/><path d="M-8 47c0-5 5-4 5 0 0-4 5-5 5 0 0 3-5 6-5 6s-5-3-5-6z" fill="#ff4f7b" transform="translate(-1 -1)"/>')}<ellipse cx="30" cy="2" rx="12" ry="3.400" fill="none" stroke="#ffd05e" stroke-width="2.400"/></svg></button>`}
 else if(night){b.classList.add("d"+wd);board(night.name,night.line,by(night.special));if(wd===4)fall(20,i=>[`;--z:${8+i%4*5}px`])}}
let lo=0;
// mix a drink: find the series closest to the three sliders
let poured="";const TASTE=["sweet","sad","mean"];
function shake(){const want=TASTE.map(k=>+$("#mix-"+k).value),far=s=>TASTE.reduce((n,k,i)=>n+(s[k]-want[i])**2,0),near=S.filter(s=>s.id!==poured).sort((a,b)=>far(a)-far(b)),L=near.filter(s=>far(s)<=far(near[0])+1).slice(0,4),s=L[Math.random()*L.length|0],sh=$(".shaker"),out=$(".served");
 poured=s.id;
 if(sh.animate&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const j=[0,-24,24,-24,24,-16,16,0].map((d,i)=>({transform:`translateY(${i%2?-8:3}px) rotate(${d}deg)`}));sh.animate(j,{duration:850});out.animate([{opacity:0,transform:"translateY(14px)"},{opacity:0,transform:"translateY(14px)",offset:.55},{opacity:1,transform:"none"}],{duration:1150})}out.style.setProperty("--c",s.c);
 out.innerHTML=`<svg viewBox="8 66 84 128" width="96" height="146" aria-hidden="true"><path d="M21 108h58c-2 24-14 34-29 34s-27-10-29-34z" fill="${s.c}"/><path d="M14 92h72c0 34-16 52-36 52S14 126 14 92zM50 144v44M28 190c6-4 38-4 44 0z" fill="#fff" fill-opacity=".13" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><circle cx="66" cy="101" r="8" fill="#b01030"/><path d="M67 94c2-12 8-18 17-21" fill="none" stroke="#7fae5a" stroke-width="2.400"/></svg><div><h3></h3><p></p><button class="go" data-id="${s.id}">Try it</button></div>`;
 out.querySelector("h3").textContent=s.name;out.querySelector("p").textContent=`${s.kind}. Tastes like ${s.notes}.`}
// one fortune a day under the coaster, and more if you keep flipping
const FORTUNE=["Somebody mean is about to be very nice to you. Only you.","Don't sign anything tonight. Especially if he's handsome.","He noticed. He's pretending he didn't.","A goose will be involved.","You'll say you're only staying for one chapter. You won't.","The one you skipped is thinking about you.","Beware of tall men holding candles. Or don't.","He's older than he looks, and sorrier than he sounds.","Your next favorite is one you haven't met yet.","If he tells you to run, he's giving you a head start.","Somebody in this bar would burn down a kingdom for you. It's not the cat.","You're somebody's bad idea tonight. Congratulations.","Eat something first. He'll ask.","He keeps the letter. He always keeps the letter.","Tonight's lucky number is however many cats you can see.","The villain's right about one thing. It's you."];
// the men write on the coasters: one line for tonight, then a shuffled stack
const SAID=window.QUOTES||[];let deck=[],spun=0;
function flip(){const c=$(".coaster"),b=c.querySelector(".back"),w=$(".who");let q;
 if(!spun&&SAID.length){const d=new Date();q=SAID[((d.getFullYear()*372+d.getMonth()*31+d.getDate())*37)%SAID.length]}
 else if(SAID.length){if(!deck.length)deck=SAID.map(x=>[Math.random(),x]).sort((a,z)=>a[0]-z[0]).map(x=>x[1]);q=deck.pop()}
 c.classList.remove("spin");void c.offsetWidth;c.classList.add("over","spin");spun++;
 if(!q){b.textContent=FORTUNE[Math.random()*FORTUNE.length|0];return}
 const s=S.find(x=>x.id===q[0]);b.innerHTML=`<q></q><b></b>`;b.querySelector("q").textContent=q[3];b.style.fontSize=q[3].length>84?"17px":q[3].length>46?"19px":"23px";b.querySelector("b").textContent=q[2]+(q[4]?", in his head":"");
 w.innerHTML=`<a href="${url(s)}#${q[1]}">Go bother ${q[2]}</a><span>${s.name}</span><span>Tap the coaster for another</span>`}
// little paw prints wherever you tap
const PAW='<svg viewBox="0 0 24 24" fill="currentColor">'+I.paw+'</svg>';
function pawprint(e){const p=document.createElement("span");p.className="pawprint";p.style.left=e.pageX+"px";p.style.top=e.pageY+"px";p.style.setProperty("--r",(Math.random()*50-25)+"deg");p.innerHTML=PAW;document.body.append(p);setTimeout(()=>p.remove(),1700)}
const dlg=$("#pour"),cap=t=>t[0].toUpperCase()+t.slice(1);
function pour(s){
 dlg.style.setProperty("--c",s.c);
 dlg.innerHTML=`${s.title?s.man?`<img class="pic man" src="img/shots/${s.id}-man.jpg" alt="">`:`<div class="glow"><img class="sh" src="img/shots/${s.id}.webp" alt=""></div>`:s.live?`<img class="pic" src="${img(s)}" alt="">`:`<div class="glow">${art(s)}</div>`}<div class="in"><div class="top"><div><h2 id="pn">${s.name}</h2>${s.title?`<p class="ttl">${s.title}</p>`:""}<p class="kind">${s.kind}.${s.men?` ${s.men}.`:""}</p></div><button class="x" aria-label="Close">&times;</button></div><p>${s.line}</p><p><b>Tastes like:</b> ${s.notes}.</p><div class="meter">${["sweet","sad","mean"].map(k=>`<div><span>${cap(k)}</span><i style="--w:${s[k]*20}%" role="img" aria-label="${s[k]} out of 5"></i></div>`).join("")}${s.own?`<div class="own${s.own[1]>5?" spillbar":""}" style="--c:${s.c}"><span>${s.own[0]}</span><i style="--w:${Math.min(5,s.own[1])*20}%" role="img" aria-label="${s.own[1]} out of 5"></i></div>`:""}</div>${s.title?s.link?`<a class="go" href="${s.link}" target="_blank" rel="noopener">Knock him back</a>`:`<p class="go no">He's still being poured. His link's coming soon.</p>`:s.live?`<a class="go" href="${url(s)}">${s.sip||"Take a sip"}</a>`:`<p class="go no">This one's still being mixed. Its website is coming soon.</p>`}</div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
function route(){if(location.hash==="#surprise"){const L=S.filter(s=>s.live);history.replaceState(null,"","#"+L[Math.random()*L.length|0].id)}const s=by(location.hash.slice(1))||one(location.hash.slice(1));s?pour(s):dlg.open&&dlg.close()}
document.addEventListener("click",e=>{
 const door=e.target.closest(".card,.go[href]");if(door&&by(door.getAttribute("href").slice(HOME.length).split("/")[0]))store.set("usual",door.getAttribute("href").slice(HOME.length).split("/")[0]);
 const sh=e.target.closest("[data-shot]");if(sh){drink(sh);return}
 const b=e.target.closest("[data-id]"),m=e.target.closest("[data-mood]");
 if(b){let id=b.dataset.id;if(id==="surprise"){const L=S.filter(s=>s.live);id=L[Math.random()*L.length|0].id}
  if(location.hash==="#"+id)route();else location.hash=id}
 else if(e.target.closest("[data-pet]")){const p=e.target.closest("[data-pet]"),k=p.dataset.pet,had=met.size;met.add(k);store.set("met",[...met]);p.classList.remove("hop");void p.offsetWidth;p.classList.add("hop");guests();say(met.size===ALL&&had<ALL?"That's everybody! Hats for the whole bar, and the goose picked first.":wd===2&&night?window.GOSSIP[k]:R[k].say,R[k].name+". ")}
 else if(e.target.closest("[data-glass]"))say(CHEERS[ch++%CHEERS.length]);
 else if(e.target.closest(".neonbtn"))sign();
 else if(e.target.closest("#shake"))shake();
 else if(e.target.closest(".cupid"))say(window.LOVE[lo++%window.LOVE.length],"The cupid cat. ");
 else if(e.target.closest(".coaster"))flip();
 else if(m){mood=+m.dataset.mood;document.querySelectorAll("[data-mood]").forEach((x,i)=>x.setAttribute("aria-pressed",i===mood));pours()}
 else if(e.target===dlg||e.target.closest(".x"))dlg.close();
 else if(!e.target.closest("a,button,input,dialog,label"))pawprint(e);
});
dlg.addEventListener("close",()=>{if(by(location.hash.slice(1))||one(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search)});
addEventListener("hashchange",route);
draw();route();
// every few seconds, one bottle fizzes
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(()=>{if(document.hidden||dlg.open)return;const L=document.querySelectorAll(".btl[data-id]"),b=L[Math.random()*L.length|0];b.classList.add("fizz");setTimeout(()=>b.classList.remove("fizz"),2600)},2400);
// Look for new series websites, and light up their bottles when they're online.
if(location.hostname.endsWith("github.io")||window.PROBE)Promise.all(S.filter(s=>!s.live).map(s=>fetch(`/${s.id}/`,{method:"HEAD"}).then(r=>{if(r.ok){s.live=1;if(!HAVE.includes(s.id))s.pic=`/${s.id}/img/preview.jpg`;return 1}}).catch(()=>0))).then(r=>r.some(Boolean)&&(draw(),dlg.open&&route()));
}
// if one of the files got lost on the way, ask for it once more before opening
Promise.all([["SERIES","series.js"],["REGULARS","regulars.js"],["NIGHTS","nights.js"]].filter(f=>!window[f[0]]).map(f=>new Promise(done=>{const s=document.createElement("script");s.src=f[1]+"?again="+Date.now();s.onload=s.onerror=done;document.head.append(s)}))).then(()=>window.SERIES&&window.REGULARS&&window.NIGHTS&&openBar());
