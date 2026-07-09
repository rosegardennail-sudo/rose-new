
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
  $("#header").innerHTML=`<div class="nav"><a class="brand" href="index.html">${SITE.name}</a><nav class="links">${html}</nav><button class="menu-btn"><span></span><span></span><span></span></button></div>`;
  $("#mobile").innerHTML=html;
  $(".menu-btn").onclick=()=>$("#mobile").classList.toggle("open");
  window.addEventListener("scroll",()=>$("#header").classList.toggle("scrolled",scrollY>30));
}

function footer(){
  $("#footer").innerHTML=`<div class="footer-inner">
    <div><div class="footer-brand">${SITE.name}</div><p>${SITE.subtitle}</p></div>
    <div><p><strong>Address:</strong> ${SITE.address}</p><p><strong>Phone:</strong> ${SITE.phone}</p><p><strong>Email:</strong> ${SITE.email}</p><p><strong>Hours:</strong><br>${SITE.hours.join("<br>")}</p></div>
    <div><div class="footer-links"><a href="${SITE.facebook}">Facebook</a><a href="${SITE.tiktok}">TikTok</a></div><p class="copyright">© 2026 ${SITE.name} ${SITE.subtitle}.</p></div>
  </div>`;
}

function contactBlock(id){
  $(id).innerHTML = `
    <div class="panel reveal">
      <p class="eyebrow">Contact Us</p>
      <h2>We Look Forward to Welcoming You</h2>

      <div class="contact-item">
        <strong>Address</strong>
        ${SITE.address}
      </div>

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
  $("#hero-content").innerHTML=`<img class="logo" src="assets/logo/logo.svg" alt="Rose Garden Logo"><p class="eyebrow">${SITE.city}</p><h1>Where Beauty<br>Meets Relaxation</h1><p class="hero-sub">Luxury nail, waxing, and head spa experience in Manlius, New York.</p><p class="scroll">Scroll</p>`;
  const services=[
    ["Manicure","assets/images/services/manicure.png","Classic manicures, gel color, dip powder, full sets, fills, and refined nail enhancements.","service-price.html"],
    ["Pedicure","assets/images/services/pedicure.png","From regular pedicures to luxurious spa treatments designed to leave your feet refreshed and relaxed.","service-price.html"],
    ["Waxing","assets/images/services/waxing.png","Clean and professional waxing services for brows, face, arms, legs, and more.","service-price.html"],
    ["Head Spa","assets/images/services/head-spa.png","A calming scalp experience designed to relax, refresh, and restore.","head-spa.html"]
  ];
  $("#services").innerHTML=services.map(s=>`<div class="service reveal"><div class="service-img"><img src="${s[1]}" alt="${s[0]}"></div><div class="service-copy"><h3>${s[0]}</h3><p>${s[2]}</p><a class="btn" href="${s[3]}">${s[0]==="Head Spa"?"Explore Head Spa":"View Service & Price"}</a></div></div>`).join("");
  contactBlock("#home-contact");
}

function prices(){
  if(!document.body.classList.contains("prices"))return;
  const box=$("#price-grid");
  box.innerHTML=Object.entries(SITE.prices).map(([title,rows])=>`<div class="card reveal"><h3>${title}</h3>${rows.map(r=>`<div class="row"><span>${r[0]}</span><span>${r[1]}</span></div>`).join("")}</div>`).join("");
  box.insertAdjacentHTML("beforeend",`<div class="card reveal"><h3>FAQ</h3>${SITE.faq.map((f,i)=>`<details ${i===1?"open":""}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("")}</div>`);
}

function policies(){
  if(!document.body.classList.contains("policies"))return;
  $("#policy-list").innerHTML=SITE.policies.map((p,i)=>`<details ${i===0?"open":""} class="reveal"><summary>${p[0]}</summary><p>${p[1]}</p></details>`).join("");
}

function headspa(){
  if(!document.body.classList.contains("headspa")) return;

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
  header();footer();home();prices();policies();headspa();design();contact();reveal();
});
