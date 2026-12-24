
const BOOKING_URL = "https://rose-garden-booking-staging.darkdate256.chatgpt.site/";

function $(s){return document.querySelector(s)}
function $all(s){return document.querySelectorAll(s)}

function header(){
  const links=[
    ["Home","index.html"],
    ["Head Spa","head-spa.html"],
    ["Service & Price","service-price.html"],
    ["Gallery","gallery.html"],
    ["Policies","policies.html"],
  ];
  const html=links.map(l=>`<a href="${l[1]}">${l[0]}</a>`).join("");
  $("#header").innerHTML=`<div class="nav"><a class="brand" href="index.html">${SITE.name}</a><nav class="links">${html}</nav><div class="nav-actions"><a class="book-link" href="${BOOKING_URL}" aria-label="Book nail services online">Book Now</a><a class="call-link" href="${SITE.phoneLink}" aria-label="Call Rose Garden at ${SITE.phone}">Call us</a><button class="menu-btn" aria-label="Open navigation"><span></span><span></span><span></span></button></div></div>`;
  $("#mobile").innerHTML=html+`<a href="${BOOKING_URL}" class="mobile-book">Book Now</a><a href="${SITE.phoneLink}">Call us</a>`;
  $(".menu-btn").onclick=()=>$("#mobile").classList.toggle("open");
  window.addEventListener("scroll",()=>$("#header").classList.toggle("scrolled",scrollY>30));
}

function footer(){
  $("#footer").innerHTML=`<div class="footer-inner">
    <div><div class="footer-brand">${SITE.name}</div><p>${SITE.subtitle}</p></div>
    <div><p><strong>Address:</strong> ${SITE.address}</p><p><strong>Parking:</strong> Continue to the far end of the parking lot by Sno Top.</p><p><strong>Phone:</strong> <a href="${SITE.phoneLink}">${SITE.phone}</a></p><p><strong>Email:</strong> ${SITE.email}</p><p><strong>Hours:</strong><br>${SITE.hours.join("<br>")}</p></div>
    <div><div class="footer-links"><a href="${BOOKING_URL}">Book Now</a><a href="${SITE.facebook}">Facebook</a><a href="${SITE.tiktok}">TikTok</a></div><p class="copyright">© 2026 ${SITE.name} ${SITE.subtitle}.</p></div>
  </div>`;
}

function contactBlock(id){
  $(id).innerHTML = `
    <div class="panel reveal">
      <p class="eyebrow">Contact Us</p>
      <h2>We Look Forward to Welcoming You</h2>
      <a class="btn booking-cta" href="${BOOKING_URL}">Book an Appointment</a>
      <p class="booking-note">For Head Spa and waxing, please call the salon.</p>

      <div class="contact-item">
        <strong>Address</strong>
        ${SITE.address}
      </div>
      <div class="contact-item"><strong>Parking</strong>Continue to the far end of the parking lot by Sno Top.<a class="parking-directions" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">Get directions</a></div>

      <div class="contact-item">
        <strong>Phone</strong>
        <a href="${SITE.phoneLink}">${SITE.phone}</a>
      </div>

      <div class="contact-item">
        <strong>Email</strong>
        <a href="${SITE.emailLink}">${SITE.email}</a>
      </div>

      <div class="contact-item">
        <strong>Business Hours</strong>
        ${SITE.hours.join("<br>")}
      </div>
    </div>

    <div class="map reveal">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2917.7517580548097!2d-75.98753538856396!3d43.00456147101995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d98f08a41850d3%3A0xda7b7d5b52befba0!2sRose%20Garden%20Nail%20%26%20Head%20SPA!5e0!3m2!1sen!2sus!4v1783583468061!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style="border:0;"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin">
      </iframe>
    </div>
  `;
}

function reveal(){
  const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.15});
  $all(".reveal").forEach(el=>obs.observe(el));
}

function home(){
  if(!document.body.classList.contains("home"))return;
 const heroImgs=[
"../assets/images/home/hero-1.png",
"../assets/images/home/hero-2.png",
"../assets/images/home/hero-3.png",
"../assets/images/home/hero-4.png"
];
  $(".hero-bg").style.setProperty("--hero",`url('${heroImgs[0]}')`);
  let i=0;setInterval(()=>{$(".hero-bg").style.setProperty("--hero",`url('${heroImgs[++i%heroImgs.length]}')`)},3000);
  $("#hero-content").innerHTML=`<img class="logo" src="assets/logo/logo.svg" alt="Rose Garden Logo"><p class="eyebrow">${SITE.city}</p><h1>Where Beauty<br>Meets Relaxation</h1><p class="hero-sub">Luxury nail, waxing, and head spa experience in Manlius, New York.</p><div class="hero-book"><a class="btn booking-cta" href="${BOOKING_URL}">Book Now</a></div><p class="scroll">Scroll</p>`;
  const services=[
    ["Manicure","assets/images/services/manicure.png","Classic manicures, gel color, dip powder, full sets, fills, and refined nail enhancements.","service-price.html"],
    ["Pedicure","assets/images/services/pedicure.png","From regular pedicures to luxurious spa treatments designed to leave your feet refreshed and relaxed.","service-price.html"],
    ["Waxing","assets/images/services/waxing.png","Clean and professional waxing services for brows, face, arms, legs, and more.","service-price.html"],
    ["Head Spa","assets/images/services/head-spa.png","A calming scalp experience designed to relax, refresh, and restore.","head-spa.html"]
  ];
  $("#services").innerHTML=services.map(s=>`<div class="service reveal"><div class="service-img"><img src="${s[1]}" alt="${s[0]}"></div><div class="service-copy"><h3>${s[0]}</h3><p>${s[2]}</p><a class="btn" href="${s[3]}">${s[0]==="Head Spa"?"Explore Head Spa":"View Service & Price"}</a></div></div>`).join("");
  const firstService=$("#services .service-copy");
  if(firstService) firstService.insertAdjacentHTML("beforeend",'<div><a class="finder-home-link" href="service-price.html#nail-finder">Which Nail Service Is Right for Me?</a></div>');
  contactBlock("#home-contact");
}

function enhancementStyles(){const style=document.createElement('style');style.textContent=`.nav-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}.book-link{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:10px 16px;border-radius:999px;background:#8a6267;color:#fff!important;font-size:14px;font-weight:700;white-space:nowrap;text-decoration:none}.book-link:hover,.btn.booking-cta:hover{background:#704d53;color:#fff}.btn.booking-cta{background:#8a6267;border-color:#8a6267;color:#fff;font-weight:700;justify-content:center}.hero-book .booking-cta{min-height:52px;padding:0 36px;font-size:15px}.booking-note{margin:12px 0 20px;font-size:15px;line-height:1.5}.page-hero .booking-note{margin:12px auto 0;font-size:15px}.mobile .mobile-book{background:#8a6267;color:#fff;text-align:center;font-weight:700}.nav-actions .call-link{color:#704d53!important;border:1px solid #8a6267;background:rgba(255,250,245,.78)}.nav-actions .call-link:hover{background:#8a6267;color:#fff!important}@media(max-width:1100px){.nav .links{display:none}.nav .menu-btn{display:block}}@media(max-width:540px){.nav{width:calc(100% - 24px)}.nav-actions .call-link{display:none}.nav .brand{font-size:15px;letter-spacing:.08em}.nav .book-link{padding:9px 12px;font-size:13px}.nav .menu-btn{width:32px;padding:0}.nav .menu-btn span{width:23px}}.call-link{display:inline-flex;align-items:center;justify-content:center;padding:10px 15px;border-radius:999px;background:#8a6267;color:white!important;text-decoration:none;font-size:14px;font-weight:600;white-space:nowrap}.call-link:hover{background:#704d53}.nav .brand{min-width:0}.nail-finder{margin:0 0 30px;scroll-margin-top:100px}.nail-finder h2{margin:0 0 10px}.nail-finder p{line-height:1.6}.finder-form{display:grid;gap:16px;margin:20px 0}.finder-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.finder-fields label{display:flex;flex-direction:column;gap:8px;font-weight:600;font-size:15px}.finder-fields select{width:100%;min-width:0;border:1px solid #d8c6c2;border-radius:12px;background:#fff;color:#392f30;font:inherit;padding:12px;min-height:48px}.finder-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.finder-actions button{font:inherit;cursor:pointer;padding:12px 20px;border-radius:999px;border:1px solid #8a6267;background:#8a6267;color:#fff}.finder-actions button[type=reset]{background:transparent;color:#79595e}.finder-result{border:1px solid #e4d4d1;border-radius:14px;background:#fbf6f4;padding:16px;color:#392f30;margin-bottom:22px}.finder-result[hidden]{display:none}.finder-result h3{margin-top:0}.finder-result a{color:#795459;text-decoration:underline}.guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:12px;margin:16px 0}.guide-item{background:#fff;border:1px solid #e9ded7;border-radius:14px;padding:15px}.guide-item h3{font-size:17px;margin:0 0 6px}.guide-item p{font-size:14px;margin:6px 0;color:#5c5251}.guide-price{color:#8a6267;font-weight:700}.finder-menu-link{display:inline-block;text-decoration:underline}.service-copy .finder-home-link{display:inline-block;margin-top:10px;text-decoration:underline;color:inherit;font-weight:600}#price-grid{scroll-margin-top:100px}.parking-directions{display:block;margin-top:7px;text-decoration:underline}@media(max-width:700px){.nav-actions{gap:5px}.nav-actions .call-link{padding:9px 11px;font-size:13px}.finder-fields{grid-template-columns:1fr}.nail-finder{padding:18px!important}.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.guide-item{padding:12px}.guide-item h3{font-size:16px}.guide-item p{font-size:13px}}@media(max-width:350px){.guide-grid{grid-template-columns:1fr}.nav .brand{font-size:14px}}`;document.head.appendChild(style)}

function chooseNailService(current,goal){if(!current||!goal)return {keys:[],note:'Please answer both questions.'};if(current==='unknown')return {keys:[],note:'Please call us before choosing a service so we can assess your existing nail product.'};let note=current==='bare'?'':'Your existing product may need removal or assessment. Final pricing depends on the condition of your nails, length and add-ons.';if(goal==='maintain'){if(current==='builder')return {keys:['fill'],note:'For existing builder gel that can be safely maintained. We will check for lifting or damage.'};return {keys:[],note:'Fills are intended for suitable existing builder gel. Please call us to confirm the best option for your current nail product.'}};let keys={regular:['regular'],gel:['gel'],dip:['dip'],strength:['overlay'],length:['builder-set','gel-x','dip-set']}[goal]||[];return {keys,note}}

function nailServiceGuide(box){const items=[['regular','Regular Manicure','Manicure','Regular','Classic nail polish on natural nails; ideal for a simple manicure without gel.'],['gel','Gel Manicure','Manicure','Color Gel','Gel color cured under a lamp for a glossy finish on natural nails.'],['dip','Dip Powder','Manicure','Dip Powder','Powder-based color and a firmer coating on natural nails.'],['overlay','Builder Gel Overlay','Full Set / Fill','Builder Gel Overlay','A strengthening builder gel layer over your own nails, without adding length.'],['fill','Builder Gel Fill','Full Set / Fill','Fill','Maintenance of suitable existing builder gel, filling the new growth area.'],['builder-set','Builder Gel Set','Full Set / Fill','Builder Gel Set','Sculpted builder gel extensions for added length and strength.'],['gel-x','Gel-X Set','Full Set / Fill','Gel X Set','Full-cover soft gel tips that add length to natural nails.'],['dip-set','Dip Powder Set','Full Set / Fill','Dip Power Set','Dip powder with added length, when suitable for your nails.']];const price=item=>(SITE.prices[item[2]]||[]).find(r=>r[0]===item[3])?.[1]||'Ask us';const itemCard=item=>`<article class="guide-item"><h3>${item[1]}</h3><strong class="guide-price">${price(item)}</strong><p>${item[4]}</p></article>`;box.insertAdjacentHTML('beforebegin',`<section id="nail-finder" class="card nail-finder"><h2>Which Nail Service Is Right for Me?</h2><p>Not sure which service to choose? Answer two quick questions to find your best options.</p><form id="finder-form" class="finder-form"><div class="finder-fields"><label>1. What is currently on your nails?<select name="current" required><option value="">Choose an option</option><option value="bare">Natural nails / regular polish</option><option value="gel">Gel polish</option><option value="dip">Dip powder</option><option value="builder">Builder gel / hard gel</option><option value="gel-x">Gel-X extensions</option><option value="unknown">Acrylic / other / not sure</option></select></label><label>2. What would you like?<select name="goal" required><option value="">Choose an option</option><option value="regular">A regular polish manicure</option><option value="gel">Gel color on my natural nails</option><option value="dip">Dip powder on my natural nails</option><option value="strength">Strengthen my natural nails without adding length</option><option value="maintain">Fill or maintain my current nails</option><option value="length">Add length with extensions</option></select></label></div><div class="finder-actions"><button type="submit">Find my service</button><button type="reset">Start over</button><a class="finder-menu-link" href="#price-grid">View full price list</a></div></form><div id="finder-result" class="finder-result" role="status" aria-live="polite" hidden></div><h2>Compare Nail Services</h2><div class="guide-grid">${items.map(itemCard).join('')}</div><p>Russian Cuticle Care is available as a +$15 add-on to any hand service. For removal, nail art or special designs, please contact us for an individual quote.</p></section>`);const form=document.getElementById('finder-form');const result=document.getElementById('finder-result');form.addEventListener('submit',event=>{event.preventDefault();const answer=chooseNailService(form.elements.current.value,form.elements.goal.value);result.hidden=false;result.innerHTML=`<h3>${answer.keys.length?'Recommended for you':'Let us help you choose'}</h3>${answer.keys.length?`<div class="guide-grid">${items.filter(item=>answer.keys.includes(item[0])).map(itemCard).join('')}</div>`:''}${answer.note?`<p>${answer.note}</p>`:''}<p><a href="${SITE.phoneLink}">Have a question? Call ${SITE.phone}</a></p>`});form.addEventListener('change',()=>{result.hidden=true;result.innerHTML=''});form.addEventListener('reset',()=>{result.hidden=true;result.innerHTML=''})}

function prices(){
  if(!document.body.classList.contains("prices"))return;
  const box=$("#price-grid");
  $(".page-hero").insertAdjacentHTML("beforeend", `<a class="btn booking-cta" href="${BOOKING_URL}">Book an Appointment</a><p class="booking-note">For Head Spa and waxing, please call the salon.</p>`);
  nailServiceGuide(box);
  box.innerHTML=Object.entries(SITE.prices).map(([title,rows])=>`<div class="card reveal"><h3>${title}</h3>${rows.map(r=>`<div class="row"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div>`).join("");
  box.insertAdjacentHTML("beforeend",`<div class="card reveal"><h3>FAQ</h3>${SITE.faq.map((f,i)=>`<details ${i===1?"open":""}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div>`);
}

function policies(){
  if(!document.body.classList.contains("policies"))return;
  $("#policy-list").innerHTML=SITE.policies.map((p,i)=>`<details ${i===0?"open":""} class="reveal"><summary>${p[0]}</summary><p>${p[1]}</p></details>`).join("");
}

function headspa(){
  if(!document.body.classList.contains("headspa")) return;

  $(".page-hero").insertAdjacentHTML("beforeend", `<a class="btn booking-cta" href="${SITE.phoneLink}">Call to Book Head Spa</a><p class="booking-note">Head Spa appointments are available by phone or in the salon only.</p>`);

  const steps = [
    ["Consultation","assets/images/head-spa/scalp-analysis.png","We begin with a brief scalp and hair assessment to understand your concerns and goals."],
    ["Scalp Therapy","assets/images/head-spa/Scalp-Therapy.png","A relaxing scalp massage combined with professional techniques helps stimulate circulation and relieve tension."],
    ["Deep Cleansing","assets/images/head-spa/Deep-Cleansing.png","The scalp is gently cleansed to remove buildup, excess oil, and impurities while preparing the hair for treatment."],
    ["Nourishment","assets/images/head-spa/Nourishment.png","Premium scalp and hair products are applied to hydrate, soothe, and nourish both scalp and hair."],
    ["Relaxation","assets/images/head-spa/Relaxation.png","Enjoy warm water, aromatherapy, and a peaceful environment designed to help you relax."],
    ["Blow Dry","assets/images/head-spa/Blow-Dry.png","Finish your visit with a light blow dry so you are ready to continue your day."]
  ];

  $("#headspa-steps").innerHTML = steps.map((s,i)=>`
    <div class="service reveal">
      <div class="service-img">
        <img src="${s[1]}" alt="${s[0]}">
      </div>
      <div class="service-copy">
        <h3>${s[0]}</h3>
        <p>${s[2]}</p>
      </div>
    </div>
  `).join("");

  $("#headspa-packages").innerHTML = SITE.headSpaPackages.map(p=>`
    <div class="card reveal">
      <h3>${p[0]}</h3>
      <p class="package-price">${p[1]}</p>
      <ul>
        ${p[2].map(step=>`<li>${step}</li>`).join("")}
      </ul>
    </div>
  `).join("");
}
function design(){
  if(!document.body.classList.contains("Gallery"))return;
  $("#client-gallery").innerHTML=[
    ["Client Photo 0","assets/images/design/Client-Gallery0.jpg"],
    ["Client Photo 1","assets/images/design/Client-Gallery2.jpg"],
    ["Client Photo 2","assets/images/design/Client-Gallery3.jpg"],
    ["Client Photo 3","assets/images/design/Client-Gallery4.jpg"],
    ["Client Photo 5","assets/images/design/Client-Gallery6.jpg"],
    ["Client Photo 6","assets/images/design/Client-Gallery7.jpg"]
  ].map(i=>`<div class="mosaic-card reveal"><img src="${i[1]}" alt="${i[0]}"><span>${i[0]}</span></div>`).join("");
  $("#trending-gallery").innerHTML=[
    ["3D art","assets/images/design/3D-art.png"],
    ["animal print","assets/images/design/animal-print.png"],
    ["stripes","assets/images/design/stripes.png"],
    ["French","assets/images/design/french.png"],
    ["Chrome","assets/images/design/chrome.png"],
    ["Cat Eye","assets/images/design/cat-eyes.png"],
    ["Ombre","assets/images/design/ombre.png"],
    ["Polka Dot","assets/images/design/polka-dot.png"]
  ].map(i=>`<div class="mosaic-card reveal"><img src="${i[1]}" alt="${i[0]}"><span>${i[0]}</span></div>`).join("");
  $("#nail-shapes").innerHTML=[
    ["Square","Clean, straight edges with a classic polished look."],
    ["Almond","Soft and elegant with a flattering tapered shape."],
    ["Coffin","Modern and stylish with a squared tip."],
    ["Oval","Natural, soft, and easy to wear."],
    ["Round","Simple, natural, and comfortable for everyday wear."],
    ["Stiletto","A bold pointed shape for dramatic designs."]
  ].map(s=>`<div class="card reveal"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
}

function contact(){
  if(document.body.classList.contains("contact")) contactBlock("#contact-block");
}

document.addEventListener("DOMContentLoaded",()=>{
  enhancementStyles();header();footer();home();prices();policies();headspa();design();contact();reveal();
});
