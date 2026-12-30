// griffinkatz.co behaviour. All page text lives in index.html.
document.documentElement.classList.add("js");history.scrollRestoration="manual";
// Cal.com booking link: every [data-book] button opens it in a pop-up (falls back to the page in a new tab).
const CAL_LINK="doctorgriff/15min";

/* =================== RENDER =================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* =================== BEHAVIOUR =================== */
// Cal.com pop-up embed (official loader snippet)
(function(C,A,L){let p=function(a,ar){a.q.push(ar)};let d=C.document;C.Cal=C.Cal||function(){let cal=C.Cal;let ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true}if(ar[0]===L){const api=function(){p(api,arguments)};const namespace=ar[1];api.q=api.q||[];if(typeof namespace==="string"){cal.ns[namespace]=cal.ns[namespace]||api;p(cal.ns[namespace],ar);p(cal,["initNamespace",namespace])}else p(cal,ar);return}p(cal,ar)}})(window,"https://app.cal.com/embed/embed.js","init");
Cal("init","discovery",{origin:"https://cal.com"});
Cal.ns.discovery("ui",{theme:"dark",cssVarsPerTheme:{dark:{"cal-brand":"#ffffff"}},hideEventTypeDetails:false,layout:"month_view"});
$$("[data-book]").forEach(a=>a.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();Cal.ns.discovery("modal",{calLink:CAL_LINK,config:{layout:"month_view",theme:"dark"}})}));
// marquee speed: ~110px per second regardless of track length
const mqSpeed=()=>$$(".marquee .track").forEach(t=>{t.style.animationDuration=(t.scrollWidth/2/110)+"s"});
// smooth scroll
let lenis; if(window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches){lenis=new Lenis({lerp:.09,smoothWheel:true});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const id=a.getAttribute("href");if(id.length<2)return;e.preventDefault();closeMenu();if(id==="#top"){lenis?lenis.scrollTo(0):scrollTo({top:0,behavior:"smooth"});return}const el=$(id);el&&(lenis?lenis.scrollTo(el,{offset:-60}):el.scrollIntoView({behavior:"smooth"}))}));

// hero layout: both words fill --fitw at their natural proportions (never stretched).
// Side by side: the name is centered on the photo and the links sit below it. Stacked: name, links, card.
const pen=document.createElement("canvas").getContext("2d");
const fitHero=()=>{$$("[data-fit]").forEach(el=>{const t=el.querySelector(".mask>span")||el;el.style.width=el.style.marginLeft="";const base=el.clientWidth;el.style.fontSize="100px";const r=document.createRange();r.selectNodeContents(t);const w=r.getBoundingClientRect().width;
  // skip the blank sliver left of the first letter so G and K start on the same line
  const cs=getComputedStyle(el);pen.font=cs.fontWeight+" 100px "+cs.fontFamily;const lb=-pen.measureText(t.textContent.trim()[0].toUpperCase()).actualBoundingBoxLeft,fs=100*base/(w-lb),sh=lb*fs/100;
  el.style.fontSize=fs+"px";el.style.width=(base+sh)+"px";el.style.marginLeft=-sh+"px"});
 const fa=$(".f-giant .a"),fb=$(".f-giant .b");fb.style.top=fa.offsetHeight+"px";$(".f-giant").style.height=(fa.offsetHeight+fb.offsetHeight*.94)+"px";
 const w1=$(".h-w1"),w2=$(".h-w2"),proof=$(".h-proof"),card=$(".h-card"),ph=$(".ph",card),hero=$("#hero"),W=innerWidth,pad=proof.offsetLeft;hero.style.height=$("#main").style.marginTop="";const H=hero.clientHeight;
 const inset=parseFloat(w1.style.fontSize)*.036,ink=w1.offsetHeight+parseFloat(w2.style.fontSize)*.763-inset; // visible letters, without the line box
 const place=top=>{w1.style.top=(top-inset)+"px";w2.style.top=(top-inset+w1.offsetHeight)+"px"};
 // roomiest arrangement of links + badge that fits: one labelled row, two rows, or logos only
 const pick=room=>{for(const m of ["p-line","p-stack","p-mini"]){proof.classList.remove("p-line","p-stack","p-mini");proof.classList.add(m);const k=[...proof.children],w=m==="p-stack"?Math.max(...k.map(x=>x.offsetWidth)):k.reduce((s,x)=>s+x.offsetWidth,12);if(w<=proof.clientWidth&&proof.offsetHeight<=room)break}return proof.offsetHeight};
 card.style.top=card.style.left=card.style.right=card.style.width=card.style.maxHeight="";
 if(matchMedia("(min-width:1025px),(min-width:641px) and (orientation:landscape)").matches){
  // clear space under the 60px header, and trim the photo a little (never below 78% of its width) so the banner fits on screen
  if(H>500){card.style.top="92px";const f=card.offsetHeight-ph.offsetHeight,mq=$(".marquee").offsetHeight;card.style.maxHeight=Math.min(H-108,Math.max(f+card.offsetWidth*.78,H-124-mq))+"px"}
  const gap=Math.max(18,Math.min(44,H*.05)),min=H>500?84:62,ph2=pick(H-24-min-ink-gap),mid=card.offsetTop+ph.offsetHeight/2;
  const top=Math.max(min,Math.min(mid-ink/2,H-24-ph2-gap-ink));place(top);proof.style.top=(top+ink+gap)+"px";
  // the hero ends just under the card, so the logo banner follows without a big empty band
  const end=Math.max(card.offsetTop+card.offsetHeight,top+ink+gap+ph2)+32;if(H>500&&end<H)hero.style.height=$("#main").style.marginTop=end+"px";return}
 const phone=W<=640,gap=phone?20:36,top=phone?Math.max(74,Math.min(96,H*.1)):H*.1;place(top);
 const foot=card.offsetHeight-ph.offsetHeight,ph2=pick(phone?0:H-top-ink-gap*2-foot-316),y=top+ink+gap+ph2+gap,cardW=W-2*pad;
 // phones: the hero grows with its content, so a short screen never crops the face
 const free=phone?Math.max(cardW*.62,Math.min(cardW,H-y-16-foot))+foot:H-y-16;if(phone){const need=Math.max(H,y+free+16);hero.style.height=$("#main").style.marginTop=need+"px"}proof.style.top=(top+ink+gap)+"px";
 const cw=phone?cardW:Math.min(cardW,Math.max(320,(free-foot)*1.6));
 card.style.top=y+"px";card.style.maxHeight=free+"px";card.style.width=cw+"px";card.style.left=(W-cw)/2+"px";card.style.right="auto"};
fitHero();addEventListener("resize",()=>{fitHero();mqSpeed()});addEventListener("load",mqSpeed);mqSpeed();document.fonts&&document.fonts.ready.then(fitHero);

// live clock
const tick=()=>{const s=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",timeZone:"America/New_York"});$$("[data-clock]").forEach(e=>e.textContent=s)};tick();setInterval(tick,15000);

// preloader: name letters fly in from spread-out positions, then the panel shrinks into the hero
(()=>{const pre=$("#pre"),nm=$("#pl-name"),sup=nm.querySelector("sup"),txt="GRIFFIN KATZ",mid=(txt.length-1)/2;
 const order=[...txt].map((c,i)=>i).sort(()=>Math.random()-.5);
 nm.innerHTML=[...txt].map((c,i)=>`<span class="lt" style="--x:${((i-mid)*.85).toFixed(2)}em;--dl:${(.08+order.indexOf(i)*.065).toFixed(3)}s">${c===" "?"&nbsp;":c}</span>`).join("");nm.append(sup);
 requestAnimationFrame(()=>requestAnimationFrame(()=>pre.classList.add("go")));
 const reveal=()=>{$$("#hero .mask").forEach(m=>m.classList.add("in"));$$("#hero [data-reveal]").forEach(r=>r.classList.add("in"))};
 setTimeout(()=>pre.classList.add("shrink"),2950);
 setTimeout(()=>{pre.classList.add("done");reveal()},3500);
 setTimeout(()=>{pre.style.display="none"},4300)})();
// reveal + counters
const countUp=el=>{const end=+el.dataset.count,dur=1600,t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=(end*e).toFixed(+(el.dataset.dec||0));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");$$("[data-count]",e.target).forEach(countUp);if(e.target.dataset.count)countUp(e.target);io.unobserve(e.target)}),{threshold:.15,rootMargin:"0px 0px -8% 0px"});
$$("main [data-reveal],footer [data-reveal],main .mask").forEach(el=>io.observe(el));

// scroll-filled statement (word by word)
$$("[data-fill]").forEach(p=>{const walk=(n,m)=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const s=document.createElement("span");s.className="w"+(m?" m":"");s.textContent=w;f.append(s)});c.replaceWith(f)}else if(!c.classList.contains("label"))walk(c,m||c.classList.contains("m"))})};walk(p,false)});
const fill=()=>{$$("[data-fill]").forEach(p=>{const r=p.getBoundingClientRect(),vh=innerHeight,prog=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const ws=$$(".w",p),n=Math.floor(prog*ws.length*1.05);ws.forEach((w,i)=>w.classList.toggle("on",i<n))})};

// services scroll-spy
const navB=$$("[data-svc-nav] button"),panels=$$(".svc-panel");
navB.forEach(b=>b.addEventListener("click",()=>{const t=panels[b.dataset.i];lenis?lenis.scrollTo(t,{offset:-120}):t.scrollIntoView({behavior:"smooth"})}));
const spy=()=>{let a=0;panels.forEach((p,i)=>{if(p.getBoundingClientRect().top<innerHeight*.5)a=i});navB.forEach((b,i)=>b.classList.toggle("on",i===a))};

// hero parallax fade as page slides over it
const hero=$("#hero");const heroFx=()=>{const y=scrollY,v=innerHeight;hero.style.visibility=y>Math.max(v*1.2,hero.offsetHeight)?"hidden":"visible";const flat=innerWidth<=640;hero.style.opacity=flat?1:1-Math.min(.6,y/v*.6)};
// solid top bar as soon as the page scrolls, so it never collides with text
const hdr=$("header"),hdrFx=()=>hdr.classList.toggle("solid",scrollY>24);
const onScroll=()=>{fill();spy();heroFx();hdrFx()};
(lenis?lenis.on("scroll",onScroll):addEventListener("scroll",onScroll,{passive:true}));onScroll();

// process accordion
$$("[data-acc] .p").forEach(p=>{const act=()=>{$$("[data-acc] .p").forEach(x=>x.classList.toggle("on",x===p))};p.addEventListener("mouseenter",act);p.addEventListener("click",act);p.addEventListener("focus",act)});

// testimonials slider
let si=0;const slides=$$(".slide");const go=d=>{slides[si].classList.remove("on");si=(si+d+slides.length)%slides.length;slides[si].classList.add("on")};
document.addEventListener("click",e=>{if(e.target.closest("[data-next]"))go(1);if(e.target.closest("[data-prev]"))go(-1)});

// FAQ accordion
$$(".qa button").forEach(b=>b.addEventListener("click",()=>{const q=b.parentElement,open=!q.classList.contains("on");$$(".qa").forEach(x=>{x.classList.remove("on");$("button",x).setAttribute("aria-expanded","false")});if(open){q.classList.add("on");b.setAttribute("aria-expanded","true")}}));

// menu + text scramble
const menu=$("#menu");
const scramble=el=>{const fin=el.dataset.scramble,ch="ABCDEFGHIJKLMNOPQRSTUVWXYZ.#%&";let f=0;const id=setInterval(()=>{el.textContent=[...fin].map((c,i)=>i<f/2?c:ch[Math.random()*ch.length|0]).join("");if(++f>fin.length*2)clearInterval(id)},28)};
let menuFrom=null;
function openMenu(){menuFrom=document.activeElement;menu.classList.add("open");setTimeout(()=>$(".close",menu).focus({preventScroll:true}),60);menu.setAttribute("aria-hidden","false");lenis&&lenis.stop();scramble($("[data-scramble]"))}
function closeMenu(){if(!menu.classList.contains("open"))return;if(menuFrom){menuFrom.focus({preventScroll:true});menuFrom=null}menu.classList.remove("open");menu.setAttribute("aria-hidden","true");lenis&&lenis.start()}
$("[data-menu-open]").addEventListener("click",openMenu);
$$("[data-menu-close]").forEach(x=>x.addEventListener("click",e=>{if(e.target===x)closeMenu()}));
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();if(e.key==="Tab"&&menu.classList.contains("open")){const f=$$("a,button",menu).filter(x=>x.tagName==="A"||x.classList.contains("close")),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});

// copy email
$$("[data-copy]").forEach(m=>{m.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();m.click()}});m.addEventListener("click",()=>{navigator.clipboard?.writeText(m.dataset.copy);const t=$(".toast",m);t.classList.add("on");setTimeout(()=>t.classList.remove("on"),1600)})});

// hero / footer background: drifting monochrome light streaks (stands in for the 3D video loop)
function flow(cv){const c=cv.getContext("2d");let w,h,dpr=Math.min(2,devicePixelRatio||1);const S=[];
 const rs=()=>{w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;c.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener("resize",rs);
 for(let i=0;i<34;i++)S.push({x:Math.random(),y:Math.random(),a:Math.random()*Math.PI,l:.2+Math.random()*.6,s:.00012+Math.random()*.0004,wd:4+Math.random()*34,o:.025+Math.random()*.12});
 let on=false,raf=0;const draw=()=>{raf=0;c.fillStyle="#000";c.fillRect(0,0,w,h);S.forEach(p=>{p.a+=p.s*3;p.x+=Math.cos(p.a)*p.s;p.y+=Math.sin(p.a*.7)*p.s;if(p.x<-.3)p.x=1.3;if(p.x>1.3)p.x=-.3;if(p.y<-.3)p.y=1.3;if(p.y>1.3)p.y=-.3;
  const x=p.x*w,y=p.y*h,dx=Math.cos(p.a)*p.l*w*.5,dy=Math.sin(p.a)*p.l*h*.5;const g=c.createLinearGradient(x-dx,y-dy,x+dx,y+dy);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,`rgba(255,255,255,${p.o})`);g.addColorStop(1,"rgba(255,255,255,0)");
  c.strokeStyle=g;c.lineWidth=p.wd;c.lineCap="round";c.beginPath();c.moveTo(x-dx,y-dy);c.lineTo(x+dx,y+dy);c.stroke()});
  if(on&&!still)raf=requestAnimationFrame(draw)};
 // draw only while the canvas is on screen
 const still=matchMedia("(prefers-reduced-motion: reduce)").matches;draw();
 new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;if(on&&!raf&&!still)draw()}).observe(cv)}
flow($("#flow"));flow($("#flow2"));
