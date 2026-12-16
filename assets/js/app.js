(function(){
"use strict";
var C=window.MIRADOR, $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- Traductions EN (le français est lu directement dans la page) ---------- */
var EN={nav_rooms:"Rooms",nav_resto:"Restaurant",nav_events:"Events",nav_stays:"Stays",nav_gallery:"Gallery",nav_contact:"Contact",book:"Book",
hero_eyebrow:"Belalanda · Tuléar II · Madagascar",hero_title:"Where the sea meets<br><em>the golden horizon</em>",
hero_lead:"Oceanfront bungalows, a panoramic restaurant open 24/7 and an infinity pool, 30 km north of Tuléar.",hero_book:"Book my stay",hero_discover:"Discover the hotel",
f_rooms:"rooms",f_resto:"restaurant",f_seats:"seats",f_hall:"guests in hall",
about_eyebrow:"Since 2016",about_title:"An authentic address on Madagascar's south-west coast",
about_p1:"Founded by Mrs Claudine Laurencia, Mira d'Or blends Malagasy authenticity, Indian Ocean generosity and modern comfort. Set on a dune facing the Mozambique Channel, the hotel offers a 180° view of the horizon.",
about_p2:"Just 2 km from Mangily, it is the ideal base for the Ranobe lagoon, the Ifaty baobabs and Vezo culture.",
t1:"Direct beach access",t2:"Infinity pool facing the ocean",t3:"Local cuisine and grilled seafood",t4:"Meeting and reception rooms",
rooms_eyebrow:"Accommodation",rooms_title:"Choose your view",
r1_t:"Double bungalow, sea view",r1_d:"Beachfront terrace, wake up to the ocean. Ideal for couples.",
r2_t:"Family room — forest side",r2_d:"More space for 3 to 4 guests, hill views and a natural atmosphere.",
r3_t:"Guest house with kitchen",r3_d:"Private bedroom, open kitchen and lounge. Perfect for longer family stays.",
from:"from",per_night:"/ night",soon:"Coming soon",rates_note:"Indicative rates in ariary, per room per night. Final confirmation by the hotel.",
resto_eyebrow:"Restaurant & bar",resto_title:"A panoramic table, day and night",
resto_p:"Our 200-seat restaurant is open 24/7. Grilled fish and seafood, Malagasy cuisine and international dishes, served facing the ocean.",
rs1:"Grilled seafood",rs2:"Bar and sea-view terrace",rs3:"Games room: pool, foosball, air hockey",resto_cta:"Book a table",
ev_eyebrow:"Events",ev_title:"Weddings, seminars and receptions",
ev_p:"Two rooms — 80 and 40 guests — and an exceptional waterside setting for weddings, corporate seminars and private parties.",
ev1:"Room for 80 guests",ev2:"Room for 40 guests",ev3:"On-site catering and lodging",ev_cta:"Request a quote",
st_eyebrow:"Themed stays",st_title:"More than a night's stay",
p1_t:"Lagoon & Baobabs",p1_d:"3 nights, Ranobe lagoon excursion and Ifaty visit.",
p2_t:"Discover the South",p2_d:"5 nights and a Fort-Dauphin – Tuléar 4x4 circuit.",
p3_t:"Wedding & Reception",p3_d:"All-inclusive weekend for your private events.",
p4_t:"Wellness retreat",p4_d:"Sunrise yoga, massages, grilled seafood.",
st_note:"À-la-carte excursions: lagoon pirogue, diving, Vezo villages. Request your stay in the form below.",
g_eyebrow:"Gallery",g_title:"The hotel in pictures",
b_eyebrow:"Direct booking",b_title:"Book your stay",
b_lead:"Best rate when you book direct. Your request is sent to the hotel by WhatsApp or e-mail; we confirm within 24 h.",
l_type:"Booking type",o_room:"Accommodation",o_table:"Restaurant table",o_event:"Event / quote",l_room:"Room",
l_in:"Check-in",l_date:"Date",l_out:"Check-out",l_time:"Time",l_adults:"Adults",l_kids:"Children",l_name:"Full name",l_tel:"Phone / WhatsApp",l_mail:"E-mail (optional)",l_msg:"Special request",
send_wa:"Send via WhatsApp",send_mail:"Send by e-mail",
fine:"No online payment: you pay at the hotel. Your data is used only to process your request.",
c_eyebrow:"Find us",c_title:"On the RN9, between Tuléar and Mangily",c_manager:"Manager",c_co:"Co-manager",
c_access:"30 km north of Tuléar, 2 km from Mangily village. Visible from the main road.",call:"Call",map:"Directions"};
var T={fr:{est_none:"Choisissez vos dates pour voir une estimation.",nights:["nuit","nuits"],est:"Estimation",
 e_dates:"Indiquez une date d'arrivée.",e_out:"La date de départ doit être après l'arrivée.",e_name:"Merci d'indiquer votre nom.",e_tel:"Merci d'indiquer un numéro de téléphone.",e_adults:"Au moins 1 adulte.",
 hi:"Bonjour, je souhaite faire une demande de réservation :",who:"Nom",tel:"Tél",mail:"E-mail",room:"Chambre",table:"Table restaurant",event:"Événement / devis",
 inn:"Arrivée",out:"Départ",date:"Date",time:"Heure",guests:"Personnes",ad:"adulte(s)",kd:"enfant(s)",msg:"Remarque",total:"Total indicatif",thanks:"Merci !",subj:"Demande de réservation — Mira d'Or",kidsfree:"enfants de moins de 5 ans offerts sur l'hébergement"},
 en:{est_none:"Pick your dates to see an estimate.",nights:["night","nights"],est:"Estimate",
 e_dates:"Please enter an arrival date.",e_out:"Check-out must be after check-in.",e_name:"Please enter your name.",e_tel:"Please enter a phone number.",e_adults:"At least 1 adult.",
 hi:"Hello, I would like to make a booking request:",who:"Name",tel:"Phone",mail:"E-mail",room:"Room",table:"Restaurant table",event:"Event / quote",
 inn:"Check-in",out:"Check-out",date:"Date",time:"Time",guests:"Guests",ad:"adult(s)",kd:"child(ren)",msg:"Note",total:"Indicative total",thanks:"Thank you!",subj:"Booking request — Mira d'Or",kidsfree:"children under 5 stay free"}};

var lang=(function(){try{return localStorage.getItem("mirador_lang")}catch(e){return null}})()||((navigator.language||"fr").slice(0,2)==="en"?"en":"fr");
if(lang!=="en")lang="fr";

$$("[data-i18n],[data-i18n-html]").forEach(function(el){el.dataset.fr=el.innerHTML;});
function t(k){return T[lang][k]}
function money(n){return new Intl.NumberFormat(lang==="en"?"en-GB":"fr-FR").format(n)+" "+C.currency}

function applyLang(){
  document.documentElement.lang=lang;
  $$("[data-i18n],[data-i18n-html]").forEach(function(el){
    var k=el.getAttribute("data-i18n")||el.getAttribute("data-i18n-html");
    el.innerHTML=(lang==="en"&&EN[k]!==undefined)?EN[k]:el.dataset.fr;
  });
  $("#lang").textContent=lang==="en"?"FR":"EN";
  $$("[data-price]").forEach(function(b){b.textContent=money(C.rates[b.dataset.price])});
  syncType();update();
  try{localStorage.setItem("mirador_lang",lang)}catch(e){}
}
$("#lang").addEventListener("click",function(){lang=lang==="fr"?"en":"fr";applyLang()});

/* ---------- Menu mobile, année, lightbox ---------- */
var burger=$("#burger"),menu=$("#menu");
burger.addEventListener("click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
$$("#menu a").forEach(function(a){a.addEventListener("click",function(){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")})});
$("#yr").textContent=new Date().getFullYear();
var lb=$("#lb"),lbi=$("img",lb);
$$("[data-lb]").forEach(function(b){b.addEventListener("click",function(){lbi.src=b.dataset.lb;lb.hidden=false})});
lb.addEventListener("click",function(){lb.hidden=true});
document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.hidden=true});

/* ---------- Réservation ---------- */
var f=$("#bk"),typeEl=$("#type"),inEl=$("#in"),outEl=$("#out");
var today=new Date();today.setHours(0,0,0,0);
function iso(d){return d.toISOString().slice(0,10)}
function localIso(d){var z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return iso(z)}
inEl.min=localIso(today);outEl.min=localIso(today);

function syncType(){
  var ty=typeEl.value;
  $$("[data-for]").forEach(function(l){l.hidden=l.dataset.for!==(ty==="room"?"room":(ty==="table"?"table":"none"))});
  var lab=$("#l_in");lab.textContent=(ty==="room")?(lang==="en"?EN.l_in:"Arrivée"):(lang==="en"?EN.l_date:"Date");
}
function nights(){
  if(!inEl.value||!outEl.value)return 0;
  var a=new Date(inEl.value),b=new Date(outEl.value);return Math.round((b-a)/864e5);
}
function update(){
  var est=$("#est"),ty=typeEl.value;
  if(ty!=="room"){est.textContent=ty==="table"?"":"";est.style.display="none";return}
  est.style.display="";
  var n=nights();
  if(n<=0){est.textContent=t("est_none");return}
  var total=C.rates[$("#room").value]*n;
  est.innerHTML="<b>"+t("est")+" :</b> "+n+" "+t("nights")[n>1?1:0]+" × "+money(C.rates[$("#room").value])+" = <b>"+money(total)+"</b><br><small>"+t("kidsfree")+" · "+(lang==="en"?"indicative, confirmed by the hotel":"indicatif, confirmé par l'hôtel")+"</small>";
}
inEl.addEventListener("change",function(){
  if(inEl.value){var d=new Date(inEl.value);d.setDate(d.getDate()+1);outEl.min=localIso(d);if(!outEl.value||outEl.value<=inEl.value)outEl.value=localIso(d)}
  update();
});
["change","input"].forEach(function(ev){f.addEventListener(ev,function(e){if(e.target===typeEl)syncType();update()})});

function validate(){
  var err=[],ty=typeEl.value;
  $$("input",f).forEach(function(i){i.classList.remove("bad")});
  function bad(el,m){el.classList.add("bad");err.push(m)}
  if(!inEl.value)bad(inEl,t("e_dates"));
  if(ty==="room"&&inEl.value&&nights()<=0)bad(outEl,t("e_out"));
  if(+$("#adults").value<1)bad($("#adults"),t("e_adults"));
  if(!$("#name").value.trim())bad($("#name"),t("e_name"));
  if(!$("#tel").value.trim()||$("#tel").value.replace(/\D/g,"").length<7)bad($("#tel"),t("e_tel"));
  var box=$("#err");
  if(err.length){box.textContent=err[0];box.hidden=false;return false}
  box.hidden=true;return true;
}
function fmtDate(v){if(!v)return"";var p=v.split("-");return p[2]+"/"+p[1]+"/"+p[0]}
function message(){
  var ty=typeEl.value,L=[t("hi"),""];
  var roomLabel=$("#room").options[$("#room").selectedIndex].text;
  L.push("• "+(ty==="room"?t("room")+" : "+roomLabel:(ty==="table"?t("table"):t("event"))));
  if(ty==="room"){var n=nights();L.push("• "+t("inn")+" : "+fmtDate(inEl.value)+" — "+t("out")+" : "+fmtDate(outEl.value)+" ("+n+" "+t("nights")[n>1?1:0]+")")}
  else{L.push("• "+t("date")+" : "+fmtDate(inEl.value)+(ty==="table"?" — "+t("time")+" : "+$("#time").value:""))}
  L.push("• "+t("guests")+" : "+$("#adults").value+" "+t("ad")+(+$("#kids").value?", "+$("#kids").value+" "+t("kd"):""));
  if(ty==="room")L.push("• "+t("total")+" : "+money(C.rates[$("#room").value]*nights()));
  L.push("• "+t("who")+" : "+$("#name").value.trim(),"• "+t("tel")+" : "+$("#tel").value.trim());
  if($("#mail").value.trim())L.push("• "+t("mail")+" : "+$("#mail").value.trim());
  if($("#msg").value.trim())L.push("• "+t("msg")+" : "+$("#msg").value.trim());
  return L.join("\n");
}
f.addEventListener("submit",function(e){
  e.preventDefault();if(!validate())return;
  window.open("https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(message()),"_blank","noopener");
});
var mb=$("#mailbtn");
if(!C.email)mb.hidden=true;
mb.addEventListener("click",function(){
  if(!validate())return;
  location.href="mailto:"+C.email+"?subject="+encodeURIComponent(t("subj"))+"&body="+encodeURIComponent(message());
});
$("#wafloat").href="https://wa.me/"+C.whatsapp;
$("#call").href="tel:+"+C.whatsapp;

applyLang();
})();
