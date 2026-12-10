/* ============================================================
   Fider Pet World — zajednička skripta za sve stranice
   1) Mobilni hamburger meni (drawer sa leve strane)
   2) SR/EN prekidač jezika (prevod bez promene markupa)
   ============================================================ */
(function(){
  'use strict';

  /* ---------- Rečnik: srpski -> engleski ---------- */
  var DICT = {
    /* navigacija / zajedničko */
    "Početna":"Home",
    "Veterinar":"Veterinarian",
    "Nega i šišanje":"Grooming",
    "Prodavnica":"Shop",
    "Kontakt":"Contact",
    "Pozovite":"Call",
    "Pozovite nas":"Call us",
    "Veterinarska ambulanta":"Veterinary clinic",
    "Obavezno zakazivanje":"Appointment required",
    "Obavezno zakazivanje!":"Appointment required!",
    "Meni":"Menu",
    "Glavni meni":"Main menu",

    /* hero */
    "Sve za":"Everything for",
    "ljubimce":"your pets",
    "na jednom mestu":"in one place",

    /* veterinar (sekcija + stranica) */
    "Veterinarska ambulanta FiderVet":"FiderVet veterinary clinic",
    "Stručna i pažljiva briga o zdravlju ljubimaca":"Expert, attentive care for your pets' health",
    "Klinički pregledi":"Clinical examinations",
    "Vakcinacije":"Vaccinations",
    "Laboratorijske analize":"Laboratory tests",
    "Sterilizacija":"Spaying",
    "Kastracija":"Neutering",
    "Sterilizacije":"Spaying",
    "Kastracije":"Neutering",
    "Saznajte više":"Learn more",
    "Opšti pregled":"General examination",
    "Kontrolni pregledi":"Follow-up examinations",
    "Pregled pre vakcinacije":"Pre-vaccination examination",
    "Pregled kože i ušiju":"Skin and ear examination",
    "Pregled starijih ljubimaca":"Examination of senior pets",
    "Vakcinacija štenaca i mačića":"Vaccination of puppies and kittens",
    "Godišnja revakcinacija":"Annual booster",
    "Vakcinacija protiv besnila":"Rabies vaccination",
    "Izdavanje pasoša za ljubimce":"Pet passport issuance",
    "Čipovanje":"Microchipping",
    "Sterilizacija kuja":"Spaying of female dogs",
    "Sterilizacija mačaka":"Spaying of cats",
    "Pregled pre zahvata":"Pre-surgery examination",
    "Kontrola posle zahvata":"Post-surgery check-up",
    "Skidanje konaca":"Suture removal",
    "Kastracija pasa":"Neutering of dogs",
    "Kastracija mačaka":"Neutering of cats",
    "Krvna slika":"Blood count",
    "Biohemijske analize":"Biochemistry panel",
    "Analiza urina":"Urinalysis",
    "Brzi testovi na zarazne bolesti":"Rapid tests for infectious diseases",
    "Pregled stolice na parazite":"Fecal parasite examination",

    /* nega i šišanje */
    "Higijenski tretman":"Hygiene treatment",
    "Premium tretman":"Premium treatment",
    "Ultrazvučno skidanje kamenca":"Ultrasonic tartar removal",
    "od 1.400 din":"from 1.400 RSD",
    "od 3.000 din":"from 3.000 RSD",
    "3.000 din":"3.000 RSD",
    "Pre":"Before",
    "Posle":"After",
    "Pre tretmana":"Before treatment",
    "Posle tretmana":"After treatment",
    "Pogledaj cenovnik":"See price list",

    /* prodavnica sekcija + aplikacija */
    "Izdvajamo iz naše ponude":"Selected from our range",
    "Svi proizvodi":"All products",
    "Fider pet shop aplikacija lojalnosti":"Fider pet shop loyalty app",
    "Uz aplikaciju dobijate popuste i pogodnosti prilikom svake kupovine u Fider pet shop-u.":"With the app you get discounts and perks on every purchase at Fider pet shop.",
    "Preuzmi na":"Get it on",
    "Dostupno na":"Download on",

    /* kontakt */
    "Imate pitanje?":"Have a question?",
    "Popunite formu ili nas pozovite.":"Fill out the form or call us.",
    "Ime":"Name",
    "Telefon":"Phone",
    "(nije obavezan)":"(optional)",
    "Usluga":"Service",
    "Poruka":"Message",
    "Pošaljite upit":"Send inquiry",
    "Telefoni":"Phone numbers",
    "Veterinar – Darko":"Veterinarian – Darko",
    "Veterinar – Jelena":"Veterinarian – Jelena",
    "Radno vreme":"Opening hours",
    "Adresa":"Address",
    "Ponedeljak – Petak: 8–20h":"Monday – Friday: 8am–8pm",
    "Subota: 10–14h":"Saturday: 10am–2pm",
    "Nedelja: 10–12h":"Sunday: 10am–12pm",
    "Otvori u Google mapama":"Open in Google Maps",
    "Mapa: Kralja Petra I 5M, Bor":"Map: Kralja Petra I 5M, Bor",

    /* footer */
    "Veterinar, nega i šišanje i prodavnica za ljubimce na jednom mestu, u Boru.":"Veterinarian, grooming and pet shop all in one place, in Bor.",
    "Usluge":"Services",
    "Veterinar Darko":"Veterinarian Darko",
    "Veterinar Jelena":"Veterinarian Jelena",
    "© 2026 Fider Pet World. Sva prava zadržana.":"© 2026 Fider Pet World. All rights reserved.",

    /* cenovnik */
    "Cenovnik":"Price list",
    "Tretman":"Treatment",
    "Male rase":"Small breeds",
    "Srednje rase":"Medium breeds",
    "Velike rase":"Large breeds",
    "Osnovni tretman":"Basic treatment",
    "Klasični tretman":"Classic treatment",
    "Mesečni premium tretman":"Monthly premium treatment",
    "Kupanje, feniranje, četkanje, sređivanje noktiju i sređivanje ušiju.":"Bath, blow-dry, brushing, nail trimming and ear cleaning.",
    "Šišanje psa, sređivanje noktiju i sređivanje ušiju.":"Dog haircut, nail trimming and ear cleaning.",
    "Kupanje psa, šišanje, feniranje, sređivanje noktiju i sređivanje ušiju.":"Dog bath, haircut, blow-dry, nail trimming and ear cleaning.",
    "Kupanje psa, balzam, stilizovano šišanje, feniranje, sređivanje noktiju, sređivanje ušiju, pranje zuba, balzam za šape, parfem.":"Dog bath, conditioner, styled haircut, blow-dry, nail trimming, ear cleaning, teeth brushing, paw balm, perfume.",
    "Mesečno jedan premium tretman i dva higijenska tretmana.":"One premium treatment and two hygiene treatments per month.",
    "Male rase 1–10 kg":"Small breeds 1–10 kg",
    "Srednje rase 11–25 kg":"Medium breeds 11–25 kg",
    "Velike rase 26–45 kg":"Large breeds 26–45 kg",
    "din":"RSD",
    "Dodatne usluge":"Additional services",
    "Šišanje sanitarnog dela":"Sanitary trim",
    "Sečenje i brušenje noktiju":"Nail clipping and filing",
    "Pranje zuba":"Teeth brushing",
    "Uređivanje šapa":"Paw grooming",
    "Antiparazitski tretman":"Anti-parasite treatment",
    "Čišćenje ušiju":"Ear cleaning",
    "Dodatni tretman uklanjanja podlake uz higijenski tretman":"Additional undercoat removal with a hygiene treatment",
    "300 din":"300 RSD",
    "400 din":"400 RSD",
    "1.000 din/h":"1.000 RSD/h",

    /* prodavnica stranica */
    "Proizvodi":"Products",
    "Pogledajte naše proizvode i ne zaboravite da preuzmete našu aplikaciju za dodatne pogodnosti.":"Browse our products and don't forget to download our app for extra perks.",
    "Pas":"Dog",
    "Mačka":"Cat",
    "Hrana, poslastice, oprema i igračke":"Food, treats, equipment and toys",
    "Hrana":"Food",
    "Poslastice":"Treats",
    "Oprema":"Equipment",
    "Igračke":"Toys",
    "Proizvodi uskoro":"Products coming soon",
    "Za sva pitanja nas pozovite ili popunite formu.":"For any questions, call us or fill out the form.",
    "Popunite formu":"Fill out the form",

    /* <title> stranica */
    "Veterinar – Fider Vet Bor":"Veterinarian – Fider Vet Bor",
    "Cenovnik – Nega i šišanje – Fider Vet Bor":"Price list – Grooming – Fider Vet Bor",
    "Proizvodi – Fider pet shop – Fider Vet Bor":"Products – Fider pet shop – Fider Vet Bor"
  };

  var ATTRS = ['alt','title','aria-label','placeholder'];
  var SKIP  = {SCRIPT:1,STYLE:1,NOSCRIPT:1};

  function translateText(root, en){
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [], n;
    while((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function(t){
      var p = t.parentNode; if(!p) return;
      if(SKIP[p.nodeName]) return;
      if(p.closest && p.closest('[data-noi18n]')) return;
      if(t.__sr === undefined) t.__sr = t.nodeValue;
      var key = t.__sr.trim(); if(!key) return;
      if(en){ var v = DICT[key]; if(v != null) t.nodeValue = t.__sr.replace(key, v); }
      else t.nodeValue = t.__sr;
    });
  }

  function translateAttrs(root, en){
    var els = root.querySelectorAll('['+ATTRS.join('],[')+']');
    [].forEach.call(els, function(el){
      if(el.closest('[data-noi18n]')) return;
      ATTRS.forEach(function(a){
        if(!el.hasAttribute(a)) return;
        var store = '__sr_'+a;
        if(el[store] === undefined) el[store] = el.getAttribute(a);
        var orig = el[store], key = orig.trim(); if(!key) return;
        if(en){ var v = DICT[key]; if(v != null) el.setAttribute(a, orig.replace(key, v)); }
        else el.setAttribute(a, orig);
      });
    });
  }

  function apply(){
    var en = window.FIDER_LANG === 'en';
    translateText(document.body, en);
    translateAttrs(document.body, en);
    if(document.__srTitle === undefined) document.__srTitle = document.title;
    if(en){ var tt = DICT[document.__srTitle.trim()]; document.title = tt != null ? tt : document.__srTitle; }
    else document.title = document.__srTitle;
    document.documentElement.lang = en ? 'en' : 'sr';
    [].forEach.call(document.querySelectorAll('.langsw .lng'), function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === (en ? 'en' : 'sr') ? 'true' : 'false');
    });
  }
  window.applyLang = apply;

  function setLang(l){
    window.FIDER_LANG = (l === 'en') ? 'en' : 'sr';
    try{ localStorage.setItem('lang', window.FIDER_LANG); }catch(e){}
    apply();
    document.dispatchEvent(new Event('fider:lang'));
  }

  /* zapamćeni jezik */
  var saved = 'sr';
  try{ if(localStorage.getItem('lang') === 'en') saved = 'en'; }catch(e){}
  window.FIDER_LANG = saved;

  /* klik na SR/EN */
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.langsw .lng');
    if(b) setLang(b.getAttribute('data-lang'));
  });

  /* ---------- Hamburger drawer ---------- */
  var burger = document.getElementById('burger'),
      drawer = document.getElementById('drawer'),
      ov     = document.getElementById('drawerOv');

  function menu(open){
    if(burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if(drawer) drawer.classList.toggle('open', open);
    if(ov)     ov.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
  }
  if(burger) burger.addEventListener('click', function(){ menu(burger.getAttribute('aria-expanded') !== 'true'); });
  if(ov)     ov.addEventListener('click', function(){ menu(false); });
  if(drawer) drawer.addEventListener('click', function(e){ if(e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') menu(false); });

  /* početni prevod (skripta je na dnu body-ja, DOM je spreman) */
  apply();
})();
