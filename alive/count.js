/* Counts visits for every one of Luci's sites. Stats: https://lucineis.goatcounter.com
   Add this line to a new site, just before </body>, and it's counted too:
   <script src="/alive/count.js" defer></script>
   No cookies, and nothing personal is kept. To stop counting your own visits, open
   https://lucineis.github.io/#itsme once in each browser you use (#countme turns it back on). */
(()=>{
if(window.__luciCount)return;window.__luciCount=1;
// "it's me": don't count this browser. Safe to open as often as you like
const me=()=>{const h=location.hash;if(h!=="#itsme"&&h!=="#countme")return;
 let ok=true;try{h==="#itsme"?localStorage.setItem("skipgc","t"):localStorage.removeItem("skipgc")}catch(e){ok=false}
 setTimeout(()=>alert(!ok?"This browser won't let me remember that, so your visits will still count here.":h==="#itsme"?"Hi Luci! Your visits and taps won't be counted in this browser.":"Okay, this browser counts again."),300)};
me();addEventListener("hashchange",me);
const site=location.pathname.split("/")[1]||"",q=[],seen=new Set;
const gc=window.goatcounter=window.goatcounter||{};
gc.path=()=>location.pathname.replace(/index\.html$/,"");   // leave ?v=3 and the like out of the list
const flush=()=>{while(gc.count&&q.length)gc.count(q.shift())};
const ev=(path,title)=>{if(seen.has(path))return;seen.add(path);q.push({path:()=>path,title,event:true});flush()};
// who's who on this site
const get=n=>{try{return(0,eval)(n)}catch(e){}};
const men=()=>{for(const n of["MEN","LORDS","KINGS","men"]){const v=get(n);if(Array.isArray(v)&&v[0]&&v[0].id)return v}return[]};
const name=id=>{const m=men().find(m=>m.id===id);return m?(m.name||m.s||id):null};
const who=()=>{let h="";try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}return h&&name(h)?h:""};
let last="";
// a man's page was opened
const look=()=>{const id=who();last=id||last;if(id)ev(site+"/"+id,"Opened "+name(id))};
for(const k of["pushState","replaceState"]){const o=history[k];history[k]=function(){const r=o.apply(this,arguments);setTimeout(look);return r}}
addEventListener("hashchange",look);
// some sites open him without changing the address, so read the name on the page that opened
document.addEventListener("click",()=>setTimeout(()=>{const d=document.querySelector("dialog[open]");if(!d)return;
 const t=[...d.querySelectorAll("h1,h2,h3")].map(h=>h.textContent.trim()),m=men().find(m=>m.name&&t.includes(m.name));if(m){last=m.id;ev(site+"/"+m.id,"Opened "+m.name)}},300));
// links that leave the site: Play buttons, Discord and anything else
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(!a||!/^https?:/.test(a.href)||a.host===location.host)return;
 if(/janitorai/i.test(a.host)){const id=who()||(a.closest("[id],[data-man]")||{dataset:{}}).dataset.man||last||"bot";ev("play/"+(site||"bar")+"/"+id,"Tapped Play: "+(name(id)||a.textContent.trim().slice(0,40)))}
 else ev("link/"+(site||"bar")+"/"+a.host,"Tapped a link to "+a.host)},true);
const s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";s.dataset.goatcounter="https://lucineis.goatcounter.com/count";s.onload=flush;document.head.append(s);
look();
})();
