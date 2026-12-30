/* ============================================================
   INHOUD: pas hier behandelingen, tarieven en de boekingslink aan.
   Dit bestand wordt gedeeld door de Nederlandse, Engelse (/en/) en
   Turkse (/tr/) pagina.
   prijs: getal in euro's (bijv. 35 of 32.5). null = "op aanvraag".
   ============================================================ */
const BOEKEN_URL = "https://widget.treatwell.nl/salon/509117/menu/";

const BEHANDELINGEN = [
  {naam:"Gellak", foto:"gellak.jpg", tekst:"Wekenlang glanzende nagels zonder beschadigingen. Gellak wordt dun op je eigen nagel aangebracht en is direct droog."},
  {naam:"BIAB", foto:"biab.jpg", tekst:"Builder in a Bottle geeft je natuurlijke nagel extra stevigheid, zodat je eigen nagels mooi kunnen groeien."},
  {naam:"Gelnagels", foto:"gelnagels.jpg", tekst:"Een verlenging of versteviging met gel, in de vorm en lengte die bij jou past. Soepel, sterk en natuurlijk."},
  {naam:"Acrylnagels", foto:"acryl.jpg", tekst:"Stevige, strakke nagels met een lange houdbaarheid. Ideaal als je van lengte en een uitgesproken vorm houdt."},
  {naam:"Nail Art", foto:"nailart.jpg", tekst:"Van een subtiele French of babyboomer tot een uniek ontwerp met steentjes, chrome of handgeschilderde details."},
  {naam:"Manicure", foto:"manicure.jpg", tekst:"Vijlen, nagelriemen verzorgen en een voedende afwerking voor zachte handen en gezonde, verzorgde nagels."}
];

const TARIEVEN = [
  {groep:"Gellak", items:[
    {naam:"Gellak", prijs:null},
    {naam:"Gellak French", prijs:null},
    {naam:"Gellak verwijderen", prijs:null}
  ]},
  {groep:"BIAB", items:[
    {naam:"BIAB nieuwe set", prijs:null},
    {naam:"BIAB nabehandeling", prijs:null, toelichting:"binnen 3-4 weken"}
  ]},
  {groep:"Gelnagels", items:[
    {naam:"Nieuwe set gel", prijs:null},
    {naam:"Opvullen gel", prijs:null, toelichting:"binnen 3-4 weken"}
  ]},
  {groep:"Acrylnagels", items:[
    {naam:"Nieuwe set acryl", prijs:null},
    {naam:"Opvullen acryl", prijs:null, toelichting:"binnen 3-4 weken"}
  ]},
  {groep:"Manicure", items:[
    {naam:"Manicure", prijs:null},
    {naam:"Manicure met gellak", prijs:null}
  ]},
  {groep:"Extra's", items:[
    {naam:"Nail art", prijs:null, toelichting:"per nagel"},
    {naam:"Nagelreparatie", prijs:null, toelichting:"per nagel"},
    {naam:"Kunstnagels verwijderen", prijs:null}
  ]}
];
/* ============================================================ */

/* ============================================================
   VERTALINGEN van behandelingen en tarieven, met de Nederlandse tekst
   als sleutel. Wijzig je hierboven een naam of tekst, pas die hier
   ook aan. Ontbreekt een vertaling, dan wordt Nederlands getoond.
   De vaste paginateksten staan in index.html, en/index.html en
   tr/index.html.
   ============================================================ */
const DATA = {
  en: {
    "Gellak":"Gel polish", "Gelnagels":"Gel nails", "Acrylnagels":"Acrylic nails", "Extra's":"Extras",
    "Wekenlang glanzende nagels zonder beschadigingen. Gellak wordt dun op je eigen nagel aangebracht en is direct droog.":"Glossy nails for weeks without chipping. Gel polish is applied thinly to your own nail and is dry straight away.",
    "Builder in a Bottle geeft je natuurlijke nagel extra stevigheid, zodat je eigen nagels mooi kunnen groeien.":"Builder in a Bottle gives your natural nail extra strength, so your own nails can grow beautifully.",
    "Een verlenging of versteviging met gel, in de vorm en lengte die bij jou past. Soepel, sterk en natuurlijk.":"An extension or overlay in gel, in the shape and length that suits you. Flexible, strong and natural.",
    "Stevige, strakke nagels met een lange houdbaarheid. Ideaal als je van lengte en een uitgesproken vorm houdt.":"Strong, sleek nails that last. Ideal if you love length and a bold shape.",
    "Van een subtiele French of babyboomer tot een uniek ontwerp met steentjes, chrome of handgeschilderde details.":"From a subtle French or baby boomer to a unique design with gems, chrome or hand-painted details.",
    "Vijlen, nagelriemen verzorgen en een voedende afwerking voor zachte handen en gezonde, verzorgde nagels.":"Filing, cuticle care and a nourishing finish for soft hands and healthy, well-groomed nails.",
    "Gellak French":"French gel polish", "Gellak verwijderen":"Gel polish removal",
    "BIAB nieuwe set":"BIAB new set", "BIAB nabehandeling":"BIAB infill", "binnen 3-4 weken":"within 3-4 weeks",
    "Nieuwe set gel":"New set gel", "Opvullen gel":"Gel infill", "Nieuwe set acryl":"New set acrylic", "Opvullen acryl":"Acrylic infill",
    "Manicure met gellak":"Manicure with gel polish", "Nail art":"Nail art", "per nagel":"per nail",
    "Nagelreparatie":"Nail repair", "Kunstnagels verwijderen":"Removal of artificial nails"
  },
  tr: {
    "Gellak":"Kalıcı oje", "Gelnagels":"Jel tırnak", "Acrylnagels":"Akrilik tırnak", "Manicure":"Manikür", "Extra's":"Ekstralar",
    "Wekenlang glanzende nagels zonder beschadigingen. Gellak wordt dun op je eigen nagel aangebracht en is direct droog.":"Haftalarca parlak kalan, soyulmayan tırnaklar. Kalıcı oje kendi tırnağınıza ince bir kat olarak uygulanır ve hemen kurur.",
    "Builder in a Bottle geeft je natuurlijke nagel extra stevigheid, zodat je eigen nagels mooi kunnen groeien.":"Builder in a Bottle doğal tırnağınıza ekstra dayanıklılık verir; böylece kendi tırnaklarınız sağlıklı şekilde uzar.",
    "Een verlenging of versteviging met gel, in de vorm en lengte die bij jou past. Soepel, sterk en natuurlijk.":"Size uygun şekil ve uzunlukta jel ile uzatma veya güçlendirme. Esnek, sağlam ve doğal.",
    "Stevige, strakke nagels met een lange houdbaarheid. Ideaal als je van lengte en een uitgesproken vorm houdt.":"Uzun süre dayanan sağlam ve düzgün tırnaklar. Uzunluğu ve belirgin bir şekli sevenler için ideal.",
    "Van een subtiele French of babyboomer tot een uniek ontwerp met steentjes, chrome of handgeschilderde details.":"Sade bir French veya babyboomer'dan taşlı, krom veya elle boyanmış detaylı özgün tasarımlara kadar.",
    "Vijlen, nagelriemen verzorgen en een voedende afwerking voor zachte handen en gezonde, verzorgde nagels.":"Törpüleme, tırnak eti bakımı ve besleyici bir bitiş; yumuşak eller ve sağlıklı, bakımlı tırnaklar için.",
    "Gellak French":"French kalıcı oje", "Gellak verwijderen":"Kalıcı oje çıkarma",
    "BIAB nieuwe set":"BIAB yeni set", "BIAB nabehandeling":"BIAB dolgu", "binnen 3-4 weken":"3-4 hafta içinde",
    "Nieuwe set gel":"Jel yeni set", "Opvullen gel":"Jel dolgu", "Nieuwe set acryl":"Akrilik yeni set", "Opvullen acryl":"Akrilik dolgu",
    "Manicure met gellak":"Kalıcı ojeli manikür", "Nail art":"Nail art", "per nagel":"tırnak başına",
    "Nagelreparatie":"Tırnak tamiri", "Kunstnagels verwijderen":"Takma tırnak çıkarma"
  }
};

const TEKST = {
  "nl": {
    "op_aanvraag": "op aanvraag",
    "intro_aanvraag": "Vraag de actuele tarieven op via WhatsApp of telefoon. We vertellen je graag wat een behandeling kost.",
    "intro_prijzen": "Alle prijzen zijn inclusief btw. Twijfel je welke behandeling bij je past? Neem gerust contact op."
  },
  "en": {
    "op_aanvraag": "on request",
    "intro_aanvraag": "Ask for our current prices via WhatsApp or by phone. We are happy to tell you what a treatment costs.",
    "intro_prijzen": "All prices include VAT. Not sure which treatment suits you? Feel free to contact us."
  },
  "tr": {
    "op_aanvraag": "fiyat için sorunuz",
    "intro_aanvraag": "Güncel fiyatlarımızı WhatsApp veya telefonla sorabilirsiniz. Bir işlemin ücretini size memnuniyetle söyleriz.",
    "intro_prijzen": "Tüm fiyatlara KDV dahildir. Hangi işlemin size uygun olduğundan emin değil misiniz? Bize ulaşın."
  }
};
/* ============================================================ */

const BASIS = document.currentScript.src.replace(/site\.js.*$/, "");
const taal = TEKST[document.documentElement.lang] ? document.documentElement.lang : "nl";

// oude links (?lang=en / ?lang=tr) doorsturen naar de eigen pagina
const oud = new URLSearchParams(location.search).get("lang");
if (taal === "nl" && (oud === "en" || oud === "tr")) location.replace(oud + "/" + location.hash);

const ui = k => TEKST[taal][k];
const dt = t => (DATA[taal] && DATA[taal][t]) || t;
const euro = p => p == null ? ui("op_aanvraag")
  : "\u20AC\u00A0" + (Number.isInteger(p) ? p.toLocaleString("nl-NL") + ",-"
  : p.toLocaleString("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2}));
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

document.getElementById("kaarten").innerHTML = BEHANDELINGEN.map(b => `
  <article class="kaart in">
    <div class="kaart__beeld"><img src="${BASIS}${b.foto}" alt="${esc(dt(b.naam))}" loading="lazy" width="800" height="800"></div>
    <div class="kaart__tekst"><h3>${esc(dt(b.naam))}</h3><p>${esc(dt(b.tekst))}</p></div>
  </article>`).join("");

const helft = Math.ceil(TARIEVEN.length / 2);
const kolom = groepen => `<div>${groepen.map(g => `
  <div class="groep in"><h3>${esc(dt(g.groep))}</h3><ul>${g.items.map(i => `
    <li><div class="rij"><b>${esc(dt(i.naam))}</b><i></i><span>${euro(i.prijs)}</span></div>${i.toelichting ? `<small>${esc(dt(i.toelichting))}</small>` : ""}</li>`).join("")}
  </ul></div>`).join("")}</div>`;
document.getElementById("tarieflijst").innerHTML = kolom(TARIEVEN.slice(0, helft)) + kolom(TARIEVEN.slice(helft));
const allesOpAanvraag = TARIEVEN.every(g => g.items.every(i => i.prijs == null));
document.getElementById("tariefIntro").textContent = ui(allesOpAanvraag ? "intro_aanvraag" : "intro_prijzen");

document.querySelectorAll(".js-afspraak,.js-online").forEach(a => { a.href = BOEKEN_URL; a.target = "_blank"; a.rel = "noopener"; });
document.getElementById("jaar").textContent = new Date().getFullYear();

const kop = document.getElementById("kop"), nav = document.getElementById("nav"), burger = document.getElementById("burger");
addEventListener("scroll", () => kop.classList.toggle("schaduw", scrollY > 10), {passive:true});
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("zicht"); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll(".in").forEach(el => io.observe(el));
} else document.querySelectorAll(".in").forEach(el => el.classList.add("zicht"));
