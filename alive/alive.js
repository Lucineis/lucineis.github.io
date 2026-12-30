// Brings Luci's painted banners to life. Every series site loads this one file:
//   <script src="/alive/alive.js" data-scene="the-site-name" defer></script>
// The .webp next to it with the same name is that painting's motion map: which parts ripple, sway, drift and glow.
// If a painting gets replaced, its old map is ignored, so the new picture just stays still until it gets its own map.
(()=>{
const SCENES={"what-the-tide-keeps":{"sig":[91,115,137,135,154,157,128,114,47,64,69,77,98,80,69,53,40,47,64,67,73,68,61,46,38,47,63,75,78,65,51,46,43,61,73,95,105,78,60,41,48,72,77,90,84,78,77,51,54,61,50,51,65,75,63,50,32,30,54,66,84,49,47,40]},"luci-warhammer":{"sig":[33,32,35,75,96,50,31,37,42,59,44,102,114,54,63,46,39,49,90,92,108,94,57,41,44,49,63,52,68,66,50,44,56,32,36,40,47,39,33,58,64,34,39,42,42,35,40,64,66,33,38,49,46,36,33,65,85,52,56,100,91,54,55,81],"p":"motes"},"last-tithe":{"sig":[60,75,17,16,16,16,48,54,57,68,25,22,21,19,56,105,64,67,47,46,46,43,68,113,53,67,73,59,71,68,81,107,68,66,66,86,82,72,87,76,85,98,97,113,117,106,119,88,114,128,117,148,149,116,110,96,72,91,124,153,126,115,96,74],"flash":[0.05,0.1,0.12]},"lords-of-marrowby":{"sig":[59,51,51,50,45,64,54,58,61,69,72,66,56,66,52,51,81,104,111,67,49,57,47,40,63,102,125,76,59,45,44,41,43,76,89,47,37,48,36,59,43,64,50,47,49,53,60,58,63,47,40,44,58,49,56,53,39,61,83,34,46,39,31,33],"p":"motes"},"the-pretty-damned":{"sig":[39,32,47,70,88,66,32,47,31,35,45,46,51,44,32,35,67,46,32,33,27,28,67,60,31,50,29,28,28,29,54,30,48,67,36,27,27,33,53,71,33,57,45,35,35,46,52,28,51,61,52,62,80,74,65,54,54,69,61,84,102,66,63,65],"p":"embers"},"aldermoor":{"sig":[103,76,90,106,110,71,155,87,152,149,144,127,150,120,78,118,90,151,147,170,108,135,160,170,72,81,133,139,166,161,123,134,73,84,97,105,90,115,145,110,75,97,70,107,75,89,97,123,70,74,82,82,84,102,95,85,65,84,79,73,110,97,93,92]},"last-transmission":{"g":0.5,"sig":[11,8,8,6,10,77,24,1,7,8,6,10,21,53,84,6,9,6,8,10,44,62,84,35,9,5,10,15,74,98,96,92,25,8,9,24,70,103,99,78,23,19,31,78,73,99,98,100,14,14,22,48,45,75,87,91,5,12,16,19,34,54,54,71]},"no-heroes-after-dark":{"g":0.6,"sig":[59,50,31,28,26,29,36,63,57,37,28,25,26,30,67,69,60,39,28,25,29,56,85,50,67,44,27,27,33,52,74,65,38,47,42,45,66,85,52,87,72,81,85,81,79,86,67,65,41,61,85,108,79,79,66,34,60,41,34,81,118,100,63,43]},"the-dearly-departed":{"sig":[39,49,72,158,51,45,52,39,55,61,97,159,80,41,50,58,59,78,94,74,55,49,62,50,58,73,88,69,58,86,66,70,78,87,93,67,73,79,77,92,99,64,66,63,50,57,55,49,101,48,42,54,54,69,63,67,81,55,42,37,36,49,47,54],"p":"flies"},"the-dearly-departed@hero-phone":{"sig":[39,58,53,47,39,31,42,33,61,134,83,39,48,44,59,31,103,172,105,69,37,53,42,60,90,88,54,55,53,70,46,58,94,78,59,55,90,82,69,92,73,59,56,66,70,67,63,65,56,62,53,55,65,70,54,62,40,39,37,42,49,50,43,59],"p":"flies"},"the-penitents":{"g":0.75,"sig":[21,4,5,38,20,29,60,46,10,7,6,50,38,70,89,96,9,8,8,27,35,61,93,95,11,9,10,44,51,52,41,23,14,10,22,67,49,36,41,37,16,13,20,55,86,34,25,35,14,14,17,61,102,73,26,65,12,14,20,39,50,57,21,29],"p":"motes"},"born-under-no-star":{"g":0.6,"sig":[19,58,62,70,66,75,67,29,33,83,47,26,27,44,74,51,55,31,19,19,20,20,40,79,80,42,23,24,24,26,36,76,70,85,47,36,31,48,74,78,95,116,97,93,85,90,92,109,68,91,114,120,138,108,100,82,34,50,79,74,90,48,50,49],"p":"shoot"},"blood-and-honey":{"sig":[41,55,55,54,60,66,65,89,71,59,63,70,82,123,103,100,88,84,83,94,121,143,70,82,93,119,111,106,101,90,77,85,101,83,83,85,104,95,76,73,76,88,66,65,72,78,90,92,95,109,106,91,76,85,80,80,102,91,114,95,54,72,63,47]},"unhappily-after":{"sig":[25,34,34,36,36,37,37,32,42,41,37,41,40,41,50,50,59,58,47,58,124,63,73,46,51,55,60,95,157,103,64,35,45,74,91,73,80,60,69,50,36,53,95,82,88,72,63,65,45,44,66,77,95,62,60,88,27,39,66,98,65,46,59,60]},"the-silk-thrones":{"g":0.5,"sig":[39,67,59,58,67,72,71,36,50,116,109,122,104,104,89,54,64,89,94,97,93,94,83,64,65,100,103,125,127,107,105,71,68,86,81,115,127,87,93,77,51,42,62,74,81,64,43,62,58,36,37,40,47,40,45,65,54,47,25,32,33,30,45,57],"p":"snow"},"the-silk-thrones@hero-phone":{"g":0.5,"sig":[69,56,80,76,62,78,70,71,96,96,121,147,105,107,99,85,91,108,83,108,107,73,84,84,106,127,111,138,139,107,123,102,83,120,85,144,152,90,116,78,46,74,55,98,98,57,70,46,42,40,37,46,49,43,45,53,54,48,40,36,37,42,46,51],"p":"snow"},"twisted-wonderland":{"p":"petals"}};
const me=document.currentScript,id=me.dataset.scene,dir=me.src.replace(/[^/]*$/,""),still=matchMedia("(prefers-reduced-motion:reduce)");
const header=document.querySelector("header");if(!header||still.matches)return;
const img=header.querySelector('img[src*="img/hero"]');
let seen=true;new IntersectionObserver(e=>seen=e[e.length-1].isIntersecting).observe(header);
const VS="attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
const FS=`precision highp float;varying vec2 u;uniform sampler2D pic,map;uniform float t,asp;uniform vec3 fl;uniform float bolt,glow;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
vec4 m1(vec2 p){return texture2D(map,vec2(clamp(p.x,.003,.997)*.5,p.y));}
void main(){
 vec4 m=m1(u);vec2 f=(texture2D(map,vec2(clamp(u.x,.003,.997)*.5+.5,u.y)).rg-.50196)/5.;if(dot(f,f)<4e-6)f=vec2(0.);
 vec2 p=u;
 p.x+=m.r*.0021*(sin(u.y*230.+t*2.3)+.7*sin(u.y*121.-t*1.7+u.x*24.)+.5*sin(u.y*61.+t*1.1-u.x*11.));
 p.y+=m.r*.0011*sin(u.y*140.+u.x*37.+t*1.9);
 p+=m.g*vec2(.0030*sin(t*.9+u.y*13.+u.x*5.),.0016*sin(t*.7+u.x*17.));
 float a=fract(t*.11),b=fract(t*.11+.5);
 vec3 c=mix(texture2D(pic,p-f*(a-.5)*1.5).rgb,texture2D(pic,p-f*(b-.5)*1.5).rgb,abs(1.-2.*a));
 float l=max(c.r,max(c.g,c.b)),g=n(vec2(u.x*70.,u.y*150.)+vec2(t*.5,t*1.6));
 c*=1.+m.r*(g-.45)*.5*smoothstep(.12,.7,l);
 float k=n(vec2(u.x,u.y/asp)*7.)*11.+n(vec2(u.x,u.y/asp)*19.+7.)*3.,w=.5+.24*sin(t*2.1+k)+.16*sin(t*5.7+k*1.7)+.1*sin(t*11.3+k*.6);
 c*=1.+m.b*(w-.48)*1.15*glow;c+=m.b*c*max(w-.55,0.)*.55*glow;
 c+=bolt*vec3(.55,.68,1.)*(smoothstep(fl.z*3.2,0.,distance(vec2(u.x,u.y/asp),vec2(fl.x,fl.y/asp)))*.75)*(.25+l);
 gl_FragColor=vec4(c,1.);}`;
function paint(){
 const file=(img.currentSrc||img.src).replace(/[?#].*/,"").replace(/.*\//,"").replace(/\.\w+$/,""),key=file==="hero"?id:id+"@"+file,cfg=SCENES[key];
 if(!cfg||!cfg.sig)return;
 // is this still the painting the map was made for?
 const s=document.createElement("canvas");s.width=s.height=64;const sx=s.getContext("2d",{willReadFrequently:true});sx.drawImage(img,0,0,64,64);
 let off=0;try{for(let y=0;y<8;y++)for(let x=0;x<8;x++){const d=sx.getImageData(x*8,y*8,8,8).data;let v=0;for(let i=0;i<256;i+=4)v+=.299*d[i]+.587*d[i+1]+.114*d[i+2];off+=Math.abs(v/64-cfg.sig[y*8+x])}}catch{return}
 if(off/64>9)return;
 const map=new Image;map.onload=()=>run(map,cfg,file);map.src=dir+key.replace("@","-")+".webp?v=1";
}
let live=0;
function run(map,cfg){
 const my=++live,c=document.createElement("canvas"),gl=c.getContext("webgl",{alpha:false,antialias:false,powerPreference:"low-power"});if(!gl)return;
 const nw=img.naturalWidth,nh=img.naturalHeight,box=img.getBoundingClientRect(),need=Math.max(box.width/nw,box.height/nh)*Math.min(devicePixelRatio||1,2),z=Math.min(1,Math.max(.5,need));
 c.width=Math.round(nw*z);c.height=Math.round(nh*z);c.className="alive";c.setAttribute("aria-hidden","true");
 const sh=(k,src)=>{const o=gl.createShader(k);gl.shaderSource(o,src);gl.compileShader(o);return o},P=gl.createProgram();
 gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 [img,map].forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
  for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)});
 const U=k=>gl.getUniformLocation(P,k);gl.uniform1i(U("pic"),0);gl.uniform1i(U("map"),1);gl.uniform1f(U("asp"),nw/nh);gl.uniform3fv(U("fl"),cfg.flash||[0,0,.01]);gl.uniform1f(U("glow"),cfg.g||1);gl.viewport(0,0,c.width,c.height);const ut=U("t"),ub=U("bolt");
 // lie exactly on top of the still picture, with the same crop
 const st=c.style;
 const fit=()=>{const k=getComputedStyle(img);Object.assign(st,{position:"absolute",left:img.offsetLeft+"px",top:img.offsetTop+"px",width:img.offsetWidth+"px",height:img.offsetHeight+"px",right:"auto",bottom:"auto",margin:0,maxWidth:"none",maxHeight:"none",objectFit:k.objectFit,objectPosition:k.objectPosition,transform:k.transform,filter:k.filter,zIndex:k.zIndex,opacity:k.opacity,pointerEvents:"none",borderRadius:k.borderRadius});const mk=k.maskImage||k.webkitMaskImage;if(mk&&mk!=="none"){st.webkitMaskImage=st.maskImage=mk}};
 img.after(c);fit();new ResizeObserver(fit).observe(img);addEventListener("resize",fit);
 c.addEventListener("webglcontextlost",()=>{live++;c.remove()});
 const old=[...header.querySelectorAll("canvas.alive")].filter(o=>o!==c);old.forEach(o=>o.remove());
 const t0=performance.now()-4545;let last=0,next=4,hit=-9;
 (function loop(now){if(my!==live)return;requestAnimationFrame(loop);if(!seen||document.hidden||now-last<32)return;last=now;const t=(now-t0)/1e3;
  let b=0;if(cfg.flash){if(t>next){hit=t;next=t+5+Math.random()*7}const e=t-hit;b=e<.09?1:e<.16?.15:e<.24?.8:Math.max(0,.6-(e-.24)*2.2)}
  gl.uniform1f(ut,t%3600);gl.uniform1f(ub,b);gl.drawArrays(gl.TRIANGLES,0,3)})(performance.now());
}
if(img){let src="";const go=()=>{if(!img.naturalWidth||img.currentSrc===src)return;src=img.currentSrc;paint()};if(img.complete)go();img.addEventListener("load",go)}
// little things in the air
const kind=(SCENES[id]||{}).p;if(!kind)return;
{const c=document.createElement("canvas"),x=c.getContext("2d");c.setAttribute("aria-hidden","true");c.className="alive-air";
 const host=img?img.closest("picture")||img:header.querySelector(".faces");if(!host)return;host.after(c);
 const wrap=host.offsetParent||header;let W=0,H=0,L=[];const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
 Object.assign(c.style,{position:"absolute",left:0,top:0,right:"auto",bottom:"auto",margin:0,maxWidth:"none",pointerEvents:"none",zIndex:img?getComputedStyle(img).zIndex:"auto"});
 const size=()=>{const r=wrap.getBoundingClientRect(),h=Math.min(r.height,innerHeight*1.2),d=Math.min(devicePixelRatio||1,2);if(Math.abs(r.width-W)<2&&Math.abs(h-H)<80)return;W=r.width;H=h;c.width=W*d;c.height=H*d;c.style.width=W+"px";c.style.height=H+"px";x.setTransform(d,0,0,d,0,0);const N={motes:26,embers:34,petals:18,snow:40,flies:12,shoot:1}[kind];L=Array.from({length:kind==="shoot"?1:Math.round(N*Math.min(1.7,Math.max(.7,W/800)))},()=>make({},1))};
 function make(o,first){o.x=R(0,W);o.s=Math.random();o.p=R(0,6.28);o.y=first?R(0,H):0;
  if(kind==="petals"){o.r=R(5,11);o.vy=R(22,46);o.vx=R(-16,-4);o.c=pick(["#c4122f","#a50d26","#e0304a","#f3dfe0"]);if(!first)o.y=-14}
  if(kind==="snow"){o.r=R(.8,2.4);o.vy=R(12,28);o.vx=R(-5,5);if(!first)o.y=-5}
  if(kind==="embers"){o.r=R(.9,2.4);o.vy=R(-58,-20);o.vx=R(-8,8);o.c=pick(["#ffb347","#ff7a2b","#ffd98a"]);if(!first)o.y=H+5}
  if(kind==="motes"){o.r=R(.7,1.9);o.vy=R(-9,-2);o.vx=R(-5,5);if(!first)o.y=H+4}
  if(kind==="flies"){o.r=R(1.4,2.3);o.x=R(W*.05,W*.95);o.y=R(H*.55,H*.95);o.bx=o.x;o.by=o.y}
  if(kind==="shoot"){o.at=R(1,5);o.x=R(W*.35,W);o.y=R(H*.04,H*.3);o.a=0}return o}
 const dot=(o,col,a,g)=>{x.globalAlpha=a*.28;x.fillStyle=col;x.beginPath();x.arc(o.x,o.y,o.r*g,0,7);x.fill();x.globalAlpha=a;x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.fill()};
 size();new ResizeObserver(size).observe(wrap);let last=performance.now();
 (function air(now){requestAnimationFrame(air);if(!seen||document.hidden){last=now;return}if(now-last<30)return;const d=Math.min(.06,(now-last)/1e3),t=now/1e3;last=now;x.clearRect(0,0,W,H);
  for(const o of L){
   if(kind==="flies"){o.x=o.bx+Math.sin(t*.35+o.p)*34;o.y=o.by+Math.sin(t*.5+o.p*2)*20;dot(o,"#e9ffb0",Math.max(0,Math.sin(t*1.1+o.p*3))*.9,3.6);continue}
   if(kind==="shoot"){o.at-=d;if(o.at>0)continue;o.a+=d/1.1;const e=o.a;if(e>=1){make(o);o.at=R(4,9);continue}const q=W*.34*e,X=o.x-q,Y=o.y+q*.42,g=x.createLinearGradient(X,Y,X+130,Y-55);g.addColorStop(0,"#fff8dc");g.addColorStop(1,"#fff0");x.globalAlpha=Math.sin(e*3.14);x.strokeStyle=g;x.lineWidth=2.2;x.lineCap="round";x.beginPath();x.moveTo(X,Y);x.lineTo(X+130,Y-55);x.stroke();x.fillStyle="#fff";x.beginPath();x.arc(X,Y,2.3,0,7);x.fill();continue}
   o.x+=(o.vx+Math.sin(t*.8+o.p)*(kind==="petals"?22:7))*d;o.y+=o.vy*d;if(o.y>H+18||o.y<-20||o.x<-30||o.x>W+30)make(o);
   const edge=Math.min(1,Math.min(o.y+10,H-o.y+4)/60);
   if(kind==="petals"){x.save();x.globalAlpha=.92*Math.max(0,edge);x.translate(o.x,o.y);x.rotate(t*.7*(o.s-.5)*3+o.p);x.scale(1,.35+.65*Math.abs(Math.sin(t*1.3+o.p)));x.fillStyle=o.c;x.beginPath();x.moveTo(0,-o.r);x.bezierCurveTo(o.r*1.15,-o.r*.7,o.r*.9,o.r*.8,0,o.r);x.bezierCurveTo(-o.r*.9,o.r*.8,-o.r*1.15,-o.r*.7,0,-o.r);x.fill();x.restore()}
   else if(kind==="snow")dot(o,"#fff",.75*Math.max(0,edge),1.7);
   else dot(o,o.c||"#ffd98a",Math.max(0,edge)*(kind==="embers"?.9:.65)*(.55+.45*Math.sin(t*2.4+o.p*5)),3);}
  x.globalAlpha=1})(last)}
})();
