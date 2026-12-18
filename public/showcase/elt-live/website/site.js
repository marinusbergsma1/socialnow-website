/* ELT Live · website · bouwt elke pagina op uit content/<taal>.json (zie LEESMIJ.md en REGIE-LOG §2).
   Afspraken met het OS:
   - ?taal=en|nl|it|zh   taal kiezen (wordt onthouden); ?lang= werkt ook nog
   - ?inhoud=/pad?x={taal} andere inhoudsbron (alleen eigen domein, pad begint met één /)
   - ?voorbeeld=1        preview in de OS-chat: [Albert vult aan] zichtbaar, elt-herlaad/elt-markeer/elt-geladen werken, niets klikbaar
   - ?bewerk=1           (niet meer in gebruik) klik-bewerken: elk element met data-inhoud stuurt postMessage "elt-bewerk"
   - ?kleur=a|b          alleen ter vergelijking (A antraciet, B donkergrijs); zonder = het vaste bijna-zwart
   Geen inline scripts of style-attributen; alleen eigen bestanden (CSP van het OS). */
(function () {
  "use strict";

  var TALEN = [["en", "English"], ["nl", "Nederlands"], ["it", "Italiano"], ["zh", "中文"]];
  var CODES = TALEN.map(function (x) { return x[0]; });
  var MARKER = "[Albert vult aan]";

  var q = new URLSearchParams(location.search);
  var BEWERK = false;
  var KLEUR = false;
  var html = document.documentElement;
  if (KLEUR) html.classList.add("kleur-" + KLEUR);
  if (BEWERK) html.classList.add("bewerk");
  // ?voorbeeld=1: preview in de OS-chat. Markers zichtbaar en de berichten werken, maar niets is klikbaar of omlijnd.
  var VOORBEELD = false;
  var PREVIEW = BEWERK || VOORBEELD;   // markers tonen, geen inkomeffecten
  if (VOORBEELD) html.classList.add("voorbeeld");

  // inhoudsbron: standaard content/<taal>.json, of een eigen pad van het OS (alleen same-origin)
  var inhoudUrl = t => 'content/'+t+'.json';
  // De showcase telt geen bezoeken of aanvragen mee in het klantdashboard.
  async function tel(event) { if (event === 'aanvraag') throw Error('Open de ELT-website'); }
  var gevraagd = q.get("taal") || q.get("lang");
  var taal = CODES.indexOf(gevraagd) >= 0 ? gevraagd : null;
  if (taal) { try { sessionStorage.setItem("elt_taal", taal); } catch (e) {} }
  else { try { taal = sessionStorage.getItem("elt_taal"); } catch (e) {} }
  if (CODES.indexOf(taal) < 0) taal = "en";

  // parameters die bij interne links mee moeten (preview in het OS, kleurvergelijking)
  var MEE = [];
  var link = function (href) {
    if (href.startsWith("contact.html")) return "https://elt.socialnow.nl/website/contact.html?taal="+taal+(href.includes("#")?"#aanvraag":"");
    if (!MEE.length || /^(https?:|mailto:|tel:|#)/.test(href)) return href;
    var delen = href.split("#"), u = new URLSearchParams(delen[0].split("?")[1] || "");
    MEE.forEach(function (k) { u.set(k, q.get(k)); });
    u.set("taal", taal);
    return delen[0].split("?")[0] + "?" + u.toString() + (delen[1] ? "#" + delen[1] : "");
  };

  var pagina = document.body.getAttribute("data-pagina");
  var site = document.getElementById("site");
  var I, A, U;   // huidige inhoud, algemeen, ui

  /* ---------- hulpjes ---------- */
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var leeg = function (v) { return v == null || v === "" || String(v).trim() === MARKER; };
  var waarde = function (pad) {
    return pad.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, I);
  };
  // [Albert vult aan] is alleen zichtbaar in de bewerkpreview (?bewerk=1); publiek valt de marker weg
  var zonderMarker = function (s) { return String(s == null ? "" : s).split(MARKER).join("").replace(/[ \t]{2,}/g, " ").trim(); };
  var t = function (s) {
    if (PREVIEW) return esc(s).replace(/\[([^\]]+)\]/g, '<mark class="aanvul">[$1]</mark>');
    return esc(zonderMarker(s));
  };
  var leegPubliek = function (v) { return !PREVIEW && (v == null || zonderMarker(v) === ""); };
  var di = function (pad, soort) { return ' data-inhoud="' + pad + '"' + (soort ? ' data-inhoud-soort="' + soort + '"' : ""); };
  var tx = function (pad) { return t(waarde(pad)); };
  // element met tekst uit de inhoud
  var el = function (tag, pad, cls, extra) {
    if (leegPubliek(waarde(pad))) return "";
    return "<" + tag + (cls ? ' class="' + cls + '"' : "") + di(pad) + (extra || "") + ">" + tx(pad) + "</" + tag + ">";
  };
  // tekst met alinea's (lege regel = nieuwe alinea), in één bewerkbaar blok
  var alineas = function (pad, cls) {
    var s = String(waarde(pad) || "");
    var delen = s.split(/\n\s*\n/).filter(function (p) { return PREVIEW || zonderMarker(p) !== ""; });
    if (!delen.length && !PREVIEW) return "";
    return '<div class="' + (cls || "lees-blok") + '"' + di(pad) + ">" + delen.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("") + "</div>";
  };
  var label = function (pad) { if (leegPubliek(waarde(pad))) return ""; return '<p class="label"' + di(pad) + '><span class="streep" aria-hidden="true"></span>' + tx(pad) + "</p>"; };
  var knop = function (pad, href, soort) {
    if (leegPubliek(waarde(pad))) return "";
    return '<a class="knop ' + (soort || "") + '" href="' + esc(link(href)) + '"' + di(pad) + ">" + esc(waarde(pad)) + '<span class="pijl" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10m-4-4 4 4-4 4"/></svg></span></a>';
  };
  // foto of video uit de inhoud; .mp4 wordt een stille, herhalende video
  var foto = function (pad, altPad, cls, posterPad) {
    var src = waarde(pad);
    if (leeg(src)) return "";
    var alt = altPad ? waarde(altPad) : "";
    var eerst = /podium-foto|paginakop-foto/.test(cls || "");
    if (/\.mp4$/i.test(src)) {
      var poster = posterPad ? waarde(posterPad) : "";
      return '<video class="' + (cls || "") + '" src="' + esc(src) + '"' + (poster ? ' poster="' + esc(poster) + '"' : "") + ' autoplay muted loop playsinline preload="metadata" aria-label="' + esc(alt) + '"' + di(pad, "foto") + "></video>";
    }
    return '<img class="' + (cls || "") + '" src="' + esc(src) + '" alt="' + esc(alt) + '"' + (eerst ? ' fetchpriority="high"' : ' loading="lazy"') + di(pad, "foto") + ">";
  };
  var achtergrond = function (pad) {
    var src = waarde(pad);
    return leeg(src) ? "" : '<img class="achtergrond" src="' + esc(src) + '" alt="" aria-hidden="true" loading="lazy"' + di(pad, "foto") + ">";
  };
  // plaatshouder voor een foto die nog komt (klikbaar in bewerkmodus)
  // publiek: geen marker; alleen een rustige vlakte met initialen (team) of niets (cases)
  var fotoPlek = function (pad, cls, tekst, publiekTonen) {
    if (!PREVIEW) return publiekTonen ? '<div class="' + cls + ' foto-plek foto-plek-stil" aria-hidden="true"><span>' + esc(tekst) + "</span></div>" : "";
    return '<div class="' + cls + ' foto-plek"' + di(pad, "foto") + "><span>" + esc(tekst) + '</span><mark class="aanvul">' + esc(MARKER) + "</mark></div>";
  };
  var ikoon = function (naam) { var b = (window.ICONEN || {})[naam]; return b ? '<svg class="ic" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + b + "</svg>" : ""; };
  var STAPIKOON = ["strategie", "creatie", "productie", "nazorg"];
  var VORMIKOON = ["congres", "event", "productintroductie", "stand", "meeting"];
  // LinkedIn-link; zolang er geen adres is een zichtbare plek
  var linkedin = function (pad, tekst) {
    var u = waarde(pad);
    if (!leeg(u) && !/^https:\/\/(?:[a-z]+\.)?linkedin\.com\//i.test(u)) return "";
    if (leeg(u) && !PREVIEW) return "";
    if (leeg(u)) return '<span class="aanvul-link"' + di(pad) + ">" + esc(tekst) + ' <mark class="aanvul">' + esc(MARKER) + "</mark></span>";
    return '<a href="' + esc(u) + '" rel="noopener noreferrer" target="_blank"' + di(pad) + ">" + esc(tekst) + "</a>";
  };

  // Originele ELT-woordmerken op donkere en lichte achtergronden.
  var LOGO = { donker: "beeld/logo/elt-strategic-wit.png", licht: "beeld/logo/elt-strategic-zwart.png", b: 1604, h: 472 };
  var logoAlt = "ELT Live";

  /* ---------- kop en menu ---------- */
  function kopbalk() {
    var hier = location.pathname.split("/").pop() || "index.html";
    var links = A.menu.map(function (m, i) {
      if (!/^(aanpak|wat-we-doen|over-ons|contact)\.html$/.test(m.link)) return "";
      return '<li><a href="' + esc(link(m.link)) + '"' + (hier === m.link ? ' aria-current="page"' : "") + di("algemeen.menu." + i + ".tekst") + ">" + esc(m.tekst) + "</a></li>";
    }).join("");
    return '<header class="kopbalk" id="kopbalk"><div class="kopbalk-in">' +
      '<a class="merk" href="' + esc(link("index.html")) + '" aria-label="' + esc(A.bedrijfsnaam) + ", " + esc(U.naarHome) + '">' +
      '<img class="merk-wit" src="' + LOGO.donker + '" alt="' + logoAlt + '" width="' + LOGO.b + '" height="' + LOGO.h + '">' +
      '<img class="merk-zwart" src="' + LOGO.licht + '" alt="" aria-hidden="true" width="' + LOGO.b + '" height="' + LOGO.h + '"></a>' +
      '<nav class="menu" id="menu" aria-label="' + esc(U.hoofdmenu) + '"><ul>' + links + "</ul>" + knop("algemeen.knopAanvraag", "contact.html#aanvraag", "knop-groot menu-cta") + "</nav>" +
      '<div class="kopbalk-acties">' + taalkiezer() + knop("algemeen.knopAanvraag", "contact.html#aanvraag", "knop-klein") +
      '<button class="menuknop" id="menuknop" type="button" aria-expanded="false" aria-controls="menu"><span></span><span></span><span class="sr">' + esc(U.menu) + "</span></button></div>" +
      "</div></header>";
  }

  function taalkiezer() {
    return '<details class="talen"><summary aria-label="' + esc(U.taal) + ' · ' + taal.toUpperCase() + '">' + taal.toUpperCase() + '</summary><div>' + TALEN.map(function (x) {
      var u = new URLSearchParams(location.search);
      u.set("taal", x[0]); u.delete("lang");
      return '<a href="?' + esc(u.toString()) + esc(location.hash) + '" hreflang="' + x[0] + '" lang="' + x[0] + '" data-taal="' + x[0] + '"' + (x[0] === taal ? ' aria-current="true"' : "") + '>' + x[1] + "</a>";
    }).join("") + "</div></details>";
  }

  function afsluiter() {
    return '<section class="afsluiter met-achtergrond">' + achtergrond("algemeen.afsluiter.foto") + '<div class="breed">' + label("ui.planGesprek") +
      el("h2", "algemeen.afsluiter.kop", "kop-xl") + '<div class="afsluiter-rij">' + el("p", "algemeen.afsluiter.tekst", "groot") + "</div></div></section>";
  }

  function partner(i, metPijl) {
    var p = I.overOns.partners[i], pad = "overOns.partners." + i + ".naam";
    var tekst = el("span", pad);
    if (!/^https:\/\/(?:bourgonje\.nl|www\.gravitymedia\.com|www\.studiogagarin\.nl|www\.starlive\.nl)\//i.test(p.link)) return tekst;
    return '<a href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer">' + tekst +
      (metPijl ? '<span aria-hidden="true"> ↗</span>' : "") + "</a>";
  }

  function voet() {
    var partners = (I.overOns.partners || []).map(function (_, i) { return "<li>" + partner(i, false) + "</li>"; }).join("");
    var menu = A.menu.map(function (m, i) {
      if (!/^(aanpak|wat-we-doen|over-ons|contact)\.html$/.test(m.link)) return "";
      return '<li><a href="' + esc(link(m.link)) + '"' + di("algemeen.menu." + i + ".tekst") + ">" + esc(m.tekst) + "</a></li>";
    }).join("");
    return '<footer class="voet voet-def licht">' +
      '<div class="breed v-slot"><div class="slot-tekst"><img class="voet-slot" src="beeld/logo/elt-payoff-wit.png" alt="Every little thing matters" width="2051" height="268"></div>' +
      '<div class="voet-knop">' + knop("algemeen.afsluiter.knop", "contact.html#aanvraag", "knop-groot") + "</div></div>" +
      '<div class="breed v-kolommen">' +
        '<div class="v-intro"><a class="v-merk" href="' + esc(link("index.html")) + '" aria-label="' + esc(A.bedrijfsnaam) + ", " + esc(U.naarHome) + '"><img src="' + LOGO.licht + '" alt="' + logoAlt + '" width="' + LOGO.b + '" height="' + LOGO.h + '"></a></div>' +
        '<div class="v-kol">' + el("h3", "ui.contact") + "<address><span" + di("algemeen.adres") + ">" + esc(A.adres) + '</span><br><a href="tel:' + esc(A.telefoonLink) + '"' + di("algemeen.telefoon") + ">" + esc(A.telefoon) + '</a><br><a href="mailto:' + esc(A.email) + '"' + di("algemeen.email") + ">" + esc(A.email) + "</a></address></div>" +
        '<div class="v-kol">' + el("h3", "ui.paginas") + "<ul>" + menu + "</ul></div>" +
        '<div class="v-kol">' + el("h3", "ui.partners") + "<ul>" + partners + "</ul></div>" +
      "</div>" +
      '<div class="breed v-onder"><span>© ' + new Date().getFullYear() + " " + esc(A.bedrijfsnaam) + ". <span" + di("ui.rechten") + ">" + esc(U.rechten) + "</span></span>" +
      '<span class="v-maker"><span' + di("ui.gemaaktDoor") + ">" + esc(U.gemaaktDoor) + '</span> <a href="https://socialnow.nl" rel="noopener noreferrer" target="_blank" aria-label="SocialNow"><img src="beeld/logo/socialnow-licht-2048.png" alt="" width="26" height="26"><span>SocialNow</span></a></span></div></footer>';
  }

  /* ---------- paginakop met foto (binnenpagina's) ---------- */
  function paginakop(sleutel, extra) {
    return '<section class="paginakop">' + foto(sleutel + ".foto", sleutel + ".fotoOmschrijving", "paginakop-foto") +
      '<div class="breed paginakop-in">' + label(sleutel + ".label") + el("h1", sleutel + ".kop", "kop-xl") + el("p", sleutel + ".inleiding", "groot") + (extra || "") + "</div></section>";
  }
  var lijst = function (pad, cls, itemCls) {
    return "<ul" + (cls ? ' class="' + cls + '"' : "") + ">" + waarde(pad).map(function (x, i) { return el("li", pad + "." + i, itemCls); }).join("") + "</ul>";
  };

  /* ---------- pagina's ---------- */
  var bouw = {
    home: function () {
      var h = I.home;
      return '<section class="podium">' + foto("home.foto", "home.fotoOmschrijving", "podium-foto") +
        '<div class="breed podium-in"><time class="podium-datum" data-inhoud="home.datum" hidden></time>' + el("h1", "home.kop", "kop-held") +
        '<div class="podium-onder">' + el("p", "home.inleiding", "groot") + '<div class="knoppen">' +
        knop("algemeen.knopAanvraag", "contact.html#aanvraag", "knop-groot") + knop("home.knopTwee", "aanpak.html", "knop-rand") + "</div></div></div>" +
        '<p class="podium-voet breed">' + el("span", "algemeen.voetnoot") + el("span", "algemeen.plaats") + "</p></section>" +

        '<section class="sectie licht"><div class="breed twee"><div>' + label("home.wie.label") + el("h2", "home.wie.kop", "kop-l") + '</div><div class="lees">' +
        h.wie.tekst.map(function (p, i) { return el("p", "home.wie.tekst." + i); }).join("") + el("p", "home.wie.nadruk", "nadruk") + "</div></div></section>" +

        '<section class="sectie sectie-vlak vormen-sectie"><div class="breed"><div class="vormen-kop">' + label("ui.watWeMaken") + el("h2", "ui.vormenKop", "kop-l") + "</div>" +
        knop("ui.allesOverWatWeDoen", "wat-we-doen.html", "knop-rand vormen-knop") + '</div><ul class="vormkaarten">' +
        I.watWeDoen.vormen.map(function (v, i) {
          var p = "watWeDoen.vormen." + i;
          return '<li class="vorm-kaart"><a href="' + esc(link("wat-we-doen.html")) + '"><span class="vorm-beeld">' + foto(p + ".foto", p + ".naam") + '</span><span class="nr">0' + (i + 1) + "</span>" + el("span", p + ".naam", "vorm-naam") + "</a></li>";
        }).join("") +
        "</ul></section>" +

        '<section class="sectie licht"><div class="breed beeldtekst">' + foto("home.begin.foto", "home.begin.fotoOmschrijving") + "<div>" + label("home.begin.label") +
        el("h2", "home.begin.kop", "kop-l") + el("p", "home.begin.tekst", "groot") +
        '<ol class="cues">' + I.aanpak.stappen.map(function (s, i) {
          var basis = "aanpak.stappen." + i;
          return '<li><span class="nr">0' + (i + 1) + '</span><div>' + el("strong", basis + ".naam") + el("p", basis + ".tekst") + "</div></li>";
        }).join("") + "</ol>" +
        knop("ui.zoWerkenWe", "aanpak.html", "knop-rand") + "</div></div></section>" +

        '<section class="sectie spot"><div class="breed spot-rij"><div class="spot-tekst">' + label("home.details.label") + el("h2", "home.details.kop", "kop-l") +
        (leeg(h.details.tekst) && !PREVIEW ? "" : el("p", "home.details.tekst", "spot-inleiding")) +
        lijst("home.details.punten", "spotlijst") +
        '<img class="signatuur" src="beeld/logo/elt-payoff-wit.png" alt="Every little thing matters" width="2051" height="268" loading="lazy"></div>' +
        foto("home.details.foto", "home.details.fotoOmschrijving", "spot-foto", "home.details.poster") + "</div></section>";
    },

    aanpak: function () {
      var p = I.aanpak;
      return paginakop("aanpak") +
        '<section class="sectie licht"><div class="breed"><ol class="draaiboek">' + p.stappen.map(function (s, i) {
          var b = "aanpak.stappen." + i;
          return '<li><div class="cue-kol"><span class="cue">0' + (i + 1) + "</span>" + ikoon(STAPIKOON[i]) + "</div><div>" + el("p", b + ".naam", "cue-naam") + el("h2", b + ".kop", "kop-m") + "</div>" + el("p", b + ".tekst") + "</li>";
        }).join("") + "</ol></div></section>" +
        '<section class="sectie sectie-vlak"><div class="breed beeldtekst beeld-breed">' + foto("aanpak.rol.foto", "aanpak.rol.fotoOmschrijving", "", "aanpak.rol.poster") + "<div>" + el("h2", "aanpak.rol.kop", "kop-l") +
        lijst("aanpak.rol.punten", "vinklijst") + "</div></div></section>";
    },

    "wat-we-doen": function () {
      var p = I.watWeDoen;
      return paginakop("watWeDoen") +
        '<section class="sectie licht"><div class="breed"><ul class="vormen">' + p.vormen.map(function (v, i) {
          var b = "watWeDoen.vormen." + i;
          return "<li>" + ikoon(VORMIKOON[i]) + '<span class="nr">0' + (i + 1) + "</span>" + el("h2", b + ".naam", "kop-m") + el("p", b + ".tekst") + "</li>";
        }).join("") + "</ul></div></section>" +
        (p.activiteiten ? '<section class="sectie licht activiteiten"><div class="breed twee"><div>' + label("watWeDoen.activiteiten.label") +
        el("h2", "watWeDoen.activiteiten.kop", "kop-l") + el("p", "watWeDoen.activiteiten.tekst", "groot") +
        "</div>" + lijst("watWeDoen.activiteiten.punten", "vinklijst") + "</div></section>" : "") +
        '<section class="sectie sectie-vlak"><div class="breed">' + label("ui.eenTeam") + el("h2", "watWeDoen.disciplines.kop", "kop-l smal") + foto("watWeDoen.disciplines.foto", "watWeDoen.disciplines.fotoOmschrijving", "band-foto") + '<ul class="kolommen">' +
        p.disciplines.punten.map(function (d, i) { var b = "watWeDoen.disciplines.punten." + i; return "<li>" + ikoon(STAPIKOON[i]) + el("h3", b + ".naam") + el("p", b + ".tekst") + "</li>"; }).join("") + "</ul></div></section>";
    },

    "over-ons": function () {
      var p = I.overOns;
      return '<section class="paginakop">' + foto("overOns.kopFoto", "overOns.kopFotoOmschrijving", "paginakop-foto") + '<div class="breed paginakop-in">' + label("overOns.label") + el("h1", "overOns.kop", "kop-xl") + el("p", "overOns.inleiding", "groot") +
        "</div></section>" +
        '<section class="sectie licht" id="team"><div class="breed">' + label("overOns.teamKop") + '<ul class="team">' + p.team.map(function (m, i) {
          var b = "overOns.team." + i;
          var ini = String(m.naam || "").split(" ").map(function (d) { return d[0] || ""; }).filter(function (c) { return c && c === c.toUpperCase(); }).join("");
          return '<li id="team-' + esc(m.id) + '">' + (leeg(m.foto) ? fotoPlek(b + ".foto", "team-foto team-leeg", ini, true) : foto(b + ".foto", b + ".naam", "team-foto")) +
            el("h2", b + ".naam", "kop-m") + el("p", b + ".rol", "team-rol") + alineas(b + ".tekst", "team-tekst") +
            (leegPubliek(m.linkedin) ? "" : '<p class="team-link">' + linkedin(b + ".linkedin", "LinkedIn") + "</p>") + "</li>";
        }).join("") + "</ul></div></section>" +
        '<section class="sectie sectie-vlak"><div class="breed beeldtekst">' + foto("overOns.foto", "overOns.fotoOmschrijving") + "<div>" + label("overOns.partnersLabel") +
        el("h2", "overOns.partnersKop", "kop-l") + p.partnersTekst.map(function (x, i) { return el("p", "overOns.partnersTekst." + i); }).join("") +
        '<ul class="partners">' + p.partners.map(function (x, i) { var b = "overOns.partners." + i; return "<li><h3>" + partner(i, true) + "</h3>" + el("p", b + ".tekst") + "</li>"; }).join("") + "</ul></div></div></section>";
    },

    contact: function () {
      var p = I.contact;
      var keuzes = function (naam, pad) {
        return waarde(pad).map(function (o, i) { return '<label class="keuze"><input type="radio" name="' + naam + '" value="' + esc(o) + '">' + el("span", pad + "." + i) + "</label>"; }).join("");
      };
      var veld = function (id, pad, verplicht, attr) {
        return '<div class="veld"><label for="' + id + '"><span' + di(pad) + ">" + esc(waarde(pad)) + "</span>" + (verplicht ? ' <span class="vereist" aria-hidden="true">*</span>' : "") + '</label><input id="' + id + '" name="' + id + '"' + (attr || "") + (verplicht ? " required" : "") + "></div>";
      };
      return '<section class="paginakop paginakop-kaal"><div class="breed paginakop-in">' + label("contact.label") + el("h1", "contact.kop", "kop-xl") + el("p", "contact.inleiding", "groot") + "</div></section>" +
        '<section class="sectie licht" id="aanvraag"><div class="breed contact-rij">' +
        '<form class="formulier" id="formulier" novalidate>' + el("h2", "contact.formulierKop", "kop-m") +
        '<div class="velden2">' + veld("naam", "ui.naam", true, ' autocomplete="name"') + veld("organisatie", "ui.organisatie", true, ' autocomplete="organization"') +
        veld("email", "ui.email", true, ' type="email" autocomplete="email"') + veld("telefoon", "ui.telefoon", false, ' type="tel" autocomplete="tel"') + "</div>" +
        '<fieldset class="veld">' + el("legend", "ui.soortMoment") + '<div class="keuzes">' + keuzes("soort", "contact.soortenEvent") + "</div></fieldset>" +
        '<div class="velden2">' + veld("datum", "ui.datum", false, ' placeholder="' + esc(U.datumVoorbeeld) + '"') +
        '<div class="veld"><label for="gasten"' + di("ui.gasten") + ">" + esc(U.gasten) + '</label><select id="gasten" name="gasten"><option value="">' + esc(U.kiesAantal) + "</option>" +
        p.aantallenGasten.map(function (o, i) { return "<option" + di("contact.aantallenGasten." + i) + ">" + esc(o) + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="veld"><label for="vraag"><span' + di("ui.vraag") + ">" + esc(U.vraag) + '</span> <span class="vereist" aria-hidden="true">*</span></label><textarea id="vraag" name="vraag" rows="6" required placeholder="' + esc(U.vraagVoorbeeld) + '"></textarea></div>' +
        '<p class="fout" id="fout" role="alert" hidden' + di("ui.fout") + ">" + esc(U.fout) + "</p>" +
        '<button class="knop knop-groot" type="submit"><span' + di("ui.verstuur") + ">" + esc(U.verstuur) + '</span><span class="pijl" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10m-4-4 4 4-4 4"/></svg></span></button>' +
        el("p", "ui.privacy", "klein") + "</form>" +
        '<div class="bedankt" id="bedankt" hidden tabindex="-1">' + el("h2", "contact.bedankt.kop", "kop-l") + el("p", "contact.bedankt.tekst", "groot") +
        (p.bedankt.stappen ? el("h3", "contact.bedankt.vervolg") + lijst("contact.bedankt.stappen", "stappen") +
        knop("contact.bedankt.knop", "aanpak.html", "knop-rand") : "") + "</div>" +
        '<aside class="contactkaart">' + (leeg(p.belFoto) ? "" : '<img class="contactkaart-band" src="' + esc(p.belFoto) + '" alt="" aria-hidden="true"' + di("contact.belFoto", "foto") + ">") + el("h2", "contact.belKop", "kop-m") + el("p", "contact.belTekst") +
        '<p class="contactregel"><span>' + ikoon("telefoon") + el("span", "ui.telefoonKort") + '</span><a href="tel:' + esc(A.telefoonLink) + '"' + di("algemeen.telefoon") + ">" + esc(A.telefoon) + "</a></p>" +
        '<p class="contactregel"><span>' + ikoon("mail") + el("span", "ui.emailKort") + '</span><a href="mailto:' + esc(A.email) + '"' + di("algemeen.email") + ">" + esc(A.email) + "</a></p>" +
        '<p class="contactregel"><span>' + ikoon("locatie") + el("span", "ui.adres") + "</span>" + el("span", "algemeen.adres") + "</p></aside>" +
        "</div></section>";
    },

    "404": function () {
      return '<section class="paginakop paginakop-404"><img class="paginakop-foto" src="beeld/stock/zaal-leeg-lichtcirkel.webp" alt="" aria-hidden="true">' +
        '<div class="breed paginakop-in">' + label("ui.nietGevondenLabel") + el("h1", "ui.nietGevondenKop", "kop-xl") + el("p", "ui.nietGevondenTekst", "groot") +
        '<div class="knoppen">' + knop("ui.naarHomeKnop", "index.html", "knop-groot") + knop("ui.contact", "contact.html", "knop-rand") + "</div></div></section>";
    }
  };

  var TITELS = { home: "home.titel", aanpak: "aanpak.titel", "wat-we-doen": "watWeDoen.titel", "over-ons": "overOns.titel", contact: "contact.titel" };

  /* ---------- opbouwen ---------- */
  function render() {
    A = I.algemeen; U = I.ui;
    html.lang = taal === "zh" ? "zh-Hans" : taal;
    CODES.forEach(function (c) { html.classList.toggle("taal-" + c, c === taal); });
    document.title = pagina === "404" ? U.nietGevondenKop + " · " + A.bedrijfsnaam : (TITELS[pagina] && waarde(TITELS[pagina])) || A.bedrijfsnaam;
    var md = document.querySelector('meta[name="description"]'); if (md && A.omschrijving) md.setAttribute("content", A.omschrijving);
    var maak = bouw[pagina] || bouw["404"];
    site.innerHTML = kopbalk() + '<main id="inhoud">' + maak() + "</main>" + (pagina === "contact" || pagina === "404" ? "" : afsluiter()) + voet();
    orden(I._volgorde?.[pagina]);
    if(pagina==='home'){
      ['blogs','reviews'].forEach(function(key){
        if(!Array.isArray(I[key])||!I[key].length)return;
        var section=document.createElement('section');
        section.className='sectie licht';
        var inner=document.createElement('div');inner.className='breed';
        var title=document.createElement('h2');title.className='kop-l';
        title.textContent=key==='blogs'?'Blog':'Reviews';inner.append(title);
        I[key].forEach(function(item){
          var article=document.createElement('article');article.className='lees';
          var h=document.createElement('h3');h.className='kop-m';h.textContent=item.titel;
          article.append(h);
          item.tekst.split(/\n+/).forEach(function(t){var p=document.createElement('p');p.textContent=t;article.append(p)});
          inner.append(article);
        });
        section.append(inner);site.querySelector('main').append(section);
      });
    }
    if (pagina === "home") pasOpeningsblokAan(A.knopMaat, I.home.datum);
    gedrag();
  }

  function orden(rij){
    const hoofd=site.querySelector('main');
    const delen=Array.from(hoofd.children).filter(n=>n.tagName==='SECTION');
    delen.forEach((n,i)=>{if(!n.dataset.blok)n.dataset.blok=String(i)});
    if(!rij)rij=delen.map((_,i)=>i);
    if(rij.length!==delen.length||rij.every((id,i)=>Number(delen[i].dataset.blok)===id))return;
    const origineel=Object.fromEntries(delen.map(n=>[n.dataset.blok,n]));
    if(rij.every(i=>origineel[i]))hoofd.append(...rij.map(i=>origineel[i]));
  }
  function pasOpeningsblokAan(maat, datum) {
    var knop = site.querySelector(".podium-onder .knop-groot"), tijd = site.querySelector(".podium-datum");
    if (knop) knop.style.setProperty("--maat", String(Math.max(75, Math.min(155, Number(maat) || 100)) / 100));
    if (!tijd) return;
    var dag = /^\d{4}-\d{2}-\d{2}$/.test(datum || "") ? new Date(datum + "T12:00:00Z") : null;
    tijd.hidden = !dag || !Number.isFinite(dag.getTime());
    tijd.dateTime = tijd.hidden ? "" : datum;
    tijd.textContent = tijd.hidden ? "" : dag.toLocaleDateString(taal, {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
  }

  /* ---------- gedrag per opbouw ---------- */
  var rustig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var kanIO = "IntersectionObserver" in window;
  var FX = !rustig && kanIO && !PREVIEW;   // in de bewerkpreview geen inkomeffecten: alles staat meteen stil en zichtbaar
  var waarnemers = [];
  var io = function (cb, opt) { var o = new IntersectionObserver(cb, opt); waarnemers.push(o); return o; };
  var scrollTeksten = [];

  function opScroll() {
    var kb = document.getElementById("kopbalk"); if (!kb) return;
    var vlakken = document.querySelectorAll("main > section, .afsluiter, .voet");
    kb.classList.toggle("vast", window.scrollY > 24);
    var y = kb.offsetHeight / 2, licht = false;
    for (var i = 0; i < vlakken.length; i++) {
      var r = vlakken[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { licht = vlakken[i].classList.contains("licht"); break; }
    }
    kb.classList.toggle("op-licht", licht);
  }

  // splitst tekst in losse woorden (span per woord); spaties blijven echte spaties
  function splitsWoorden(e, cls) {
    var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), nodes = [], n = 0;
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (tn) {
      var frag = document.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach(function (d) {
        if (!d) return;
        if (/^\s+$/.test(d)) { frag.appendChild(document.createTextNode(d)); return; }
        var sp = document.createElement("span"); sp.className = cls; sp.style.setProperty("--i", n++); sp.textContent = d; frag.appendChild(sp);
      });
      tn.parentNode.replaceChild(frag, tn);
    });
    return e.querySelectorAll("." + cls);
  }

  document.addEventListener("click", function(e) {
    var menu = document.querySelector(".talen[open]");
    if (menu && !menu.contains(e.target)) menu.open = false;
  });
  function gedrag() {
    waarnemers.forEach(function (o) { o.disconnect(); }); waarnemers = []; scrollTeksten = [];
    document.body.classList.remove("menu-open");
    opScroll();

    var mk = document.getElementById("menuknop");
    var talen = document.querySelector(".talen");
    talen.addEventListener("focusout", function (event) {
      if (event.relatedTarget && !talen.contains(event.relatedTarget)) talen.open = false;
    });
    mk.closest("header").addEventListener("keydown", function (event) {
      if (event.key === "Escape" && talen.open) {
        talen.open = false; talen.querySelector("summary").focus(); return;
      }
      if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
        mk.click(); mk.focus();
      }
    });
    mk.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      mk.setAttribute("aria-expanded", open);
    });

    // spotlicht: de regel in beeld licht op
    var spot = document.querySelectorAll(".spotlijst li");
    if (spot.length && kanIO && !PREVIEW) {
      var so = io(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var idx = Array.prototype.indexOf.call(spot, e.target);
          spot.forEach(function (l, i) { l.classList.toggle("aan", i === idx); if (i <= idx) l.classList.add("gezien"); });
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      spot.forEach(function (l) { so.observe(l); });
      spot[0].classList.add("aan", "gezien");
      if (rustig) spot.forEach(function (l) { l.classList.add("gezien"); });
    } else { spot.forEach(function (l) { l.classList.add("gezien"); }); }

    if (FX) {
      html.classList.add("fx");
      // rustig binnenkomen bij scrollen
      var ro = io(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("zicht"); ro.unobserve(e.target); } }); }, { rootMargin: "0px 0px -4% 0px" });
      document.querySelectorAll(".sectie .breed > *, .draaiboek li, .vormen li, .case, .team li").forEach(function (e) {
        if (e.getBoundingClientRect().top < innerHeight) return;
        e.classList.add("verborgen"); ro.observe(e);
      });
      // Koppen op de bedankkaart blijven beschikbaar wanneer het formulier wisselt.
      var ko = io(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ko.unobserve(e.target); } }); }, { rootMargin: "0px 0px -4% 0px" });
      document.querySelectorAll("main h1, main h2, .afsluiter h2").forEach(function (k) {
        if (k.closest("[hidden]") || taal === "zh") return;
        if (k.getBoundingClientRect().top < innerHeight && !k.classList.contains("kop-held")) return;
        splitsWoorden(k, "bw"); k.classList.add("blur-kop");
        if (k.classList.contains("kop-held")) { requestAnimationFrame(function () { requestAnimationFrame(function () { k.classList.add("in"); }); }); setTimeout(function () { k.classList.add("in"); }, 150); }   // ook als frames even stilstaan (tab op de achtergrond)
        else ko.observe(k);
      });
      // iconen tekenen zich één keer
      var ico = io(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ico.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      document.querySelectorAll(".ic").forEach(function (ic) { ico.observe(ic); });
      // vormen op home schuiven één voor één open
      var vk = document.querySelector(".vormkaarten");
      if (vk) {
        vk.querySelectorAll(".vorm-kaart").forEach(function (li, i) { li.style.setProperty("--k", i); });
        io(function (es, o) { es.forEach(function (e) { if (e.isIntersecting) { vk.classList.add("in"); o.disconnect(); } }); }, { rootMargin: "0px 0px -10% 0px" }).observe(vk);
      }
      // woord voor woord: een paar sleutelteksten
      document.querySelectorAll('body[data-pagina="home"] .beeldtekst .groot, body[data-pagina="aanpak"] .paginakop .groot, body[data-pagina="over-ons"] .paginakop .groot').forEach(function (p) {
        var woorden = splitsWoorden(p, "ww"); p.classList.add("woord-voor-woord");
        if (p.getBoundingClientRect().top < innerHeight * 0.85) woorden.forEach(function (wd, i) { setTimeout(function () { wd.classList.add("aan"); }, 250 + i * 35); });
        else scrollTeksten.push({ el: p, woorden: woorden });
      });
      werkWoordenBij();
    } else {
      html.classList.remove("fx");
    }

    // aanvraagformulier: lokaal alleen controleren en bedanken (verzendroute: zie OPLEVERING.md)
    var form = document.getElementById("formulier");
    if (form) form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      if (PREVIEW) return;
      var ok = true;
      ["naam", "organisatie", "email", "vraag"].forEach(function (id) {
        var v = document.getElementById(id), goed = v.value.trim() !== "" && (id !== "email" || /\S+@\S+\.\S+/.test(v.value));
        v.setAttribute("aria-invalid", !goed); if (!goed) ok = false;
      });
      document.getElementById("fout").hidden = ok;
      if (!ok) { form.querySelector('[aria-invalid="true"]').focus(); return; }
      const knop=form.querySelector('button[type=submit]');
      if(knop.disabled)return;
      knop.disabled=true;
      try{
        const fd=new FormData(form)
        await tel('aanvraag',{...Object.fromEntries(fd),soort:fd.getAll('soort').join(', ')})
      }catch(e){
        knop.disabled=false;
        const fout=document.getElementById('fout')
        fout.hidden=false
        fout.textContent={nl:'Versturen mislukt. Probeer het later opnieuw.',en:'Please try again later.',it:'Riprova più tardi.',zh:'请稍后重试。'}[taal]
        return
      }
      form.hidden = true;
      var b = document.getElementById("bedankt");
      var naam = form.elements.naam.value.trim().split(/\s+/)[0].slice(0, 60);
      b.querySelector("h2").textContent = I.contact.bedankt.kop.replace("{naam}", function () { return naam; });
      b.hidden = false; b.classList.add("zicht"); b.scrollIntoView({ block: "center" }); b.focus();
    });

    draad.meet();
  }

  function werkWoordenBij() {
    scrollTeksten.forEach(function (s) {
      var r = s.el.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, (innerHeight * 0.95 - r.top) / (innerHeight * 0.3)));
      var tot = Math.round(p * s.woorden.length);
      s.woorden.forEach(function (wd, i) { wd.classList.toggle("aan", i < tot); });
    });
  }

  /* ---------- De rode draad: één oranje lijn die zich tekent terwijl je scrollt ----------
     Loopt in de linkermarge (nooit door tekst) van de paginakop tot de aanvraagknop. */
  var draad = (function () {
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "draad"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("focusable", "false");
    document.body.appendChild(svg);
    var doelen = "main h1, main .label, .afsluiter .label, .cues li .nr, .draaiboek .cue, .vormen .nr, .case-meta, .formulier h2, .spotlijst li";
    var vervolg = null, voetKnop = null;
    var stam, lengte = 0, start = 0, rechtTot = 0, takken = [], punten = [], cta = null, bezig = false;
    var maak = function (n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; };
    var pag = function (r) { return { x: r.left + scrollX, y: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, w: r.width, h: r.height }; };

    function meet() {
      html.classList.add("meten"); void document.body.offsetHeight;
      try { meetNu(); } finally { html.classList.remove("meten"); }
    }
    function meetNu() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      takken = []; punten = []; stam = null; vervolg = null;
      var breed = document.querySelector("main .breed");
      if (!breed) return;
      var br = breed.getBoundingClientRect(), pad = parseFloat(getComputedStyle(breed).paddingLeft);
      var gx = Math.round(br.left + scrollX + pad / 2), inhoudX = br.left + scrollX + pad, R = Math.round;
      var W = document.documentElement.clientWidth, H = site.offsetHeight;
      svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H);

      var knopen = Array.prototype.slice.call(document.querySelectorAll(doelen)).filter(function (e) { return e.offsetParent !== null; }).map(function (e) {
        var r = pag(e.getBoundingClientRect());
        var lh = parseFloat(getComputedStyle(e).lineHeight) || 40;
        var y = e.tagName === "H1" ? r.y + Math.min(r.h, lh) / 2
              : e.matches(".spotlijst li") ? r.y + parseFloat(getComputedStyle(e).paddingTop) + lh / 2
              : r.y + r.h / 2;
        var streep = e.querySelector && e.querySelector(".streep"), tekstX = null;
        if (streep) {
          var tn = Array.prototype.filter.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }).pop();
          if (tn) { var rg = document.createRange(); rg.selectNodeContents(tn); var tr0 = pag(rg.getBoundingClientRect()); y = tr0.y + tr0.h / 2; tekstX = tr0.x; }
        }
        var blok = e.closest(".beeldtekst"), media = blok && blok.querySelector("img, video");
        return { el: e, y: R(y), licht: !!e.closest(".licht"), naar: streep ? pag(streep.getBoundingClientRect()).x : null, tekstX: tekstX,
                 boven: media ? R(Math.min(pag(media.getBoundingClientRect()).y, r.y) - 30) : null };
      }).sort(function (a, b) { return a.y - b.y; });
      if (!knopen.length) return;
      start = knopen[0].y;

      var knop = document.querySelector(".voet-slot") || document.querySelector(".afsluiter .knop") || document.querySelector(".formulier .knop");
      cta = knop;
      var d = "M" + gx + " " + start, rr = innerWidth < 760 ? 9 : 14;
      var PO_Y = 32 / 268;
      var k, ym;
      if (knop && knop.classList.contains("voet-slot")) {
        k = pag(knop.getBoundingClientRect());
        ym = k.y + k.h * PO_Y; rechtTot = ym - rr;
        d += " V" + rechtTot + " Q" + gx + " " + ym + " " + (gx + rr) + " " + ym + " H" + (k.x + k.w * 0.145);
      } else if (knop) {
        k = pag(knop.getBoundingClientRect());
        if (k.x - inhoudX < 12) {
          ym = R(k.y + k.h / 2); rechtTot = ym - rr;
          d += " V" + rechtTot + " Q" + gx + " " + ym + " " + (gx + rr) + " " + ym + " H" + R(k.x);
        } else {
          var yb = R(k.b + 26), kx = R(k.x + k.w / 2); rechtTot = yb - rr;
          d += " V" + rechtTot + " Q" + gx + " " + yb + " " + (gx + rr) + " " + yb + " H" + (kx - rr) + " Q" + kx + " " + yb + " " + kx + " " + (yb - rr) + " V" + R(k.b);
        }
      } else { rechtTot = knopen[knopen.length - 1].y; d += " V" + rechtTot; }

      maak("path", { d: d, class: "draad-spoor" });
      stam = maak("path", { d: d, class: "draad-lijn" });
      lengte = stam.getTotalLength();
      stam.style.strokeDasharray = lengte; stam.style.strokeDashoffset = lengte;

      voetKnop = document.querySelector(".voet-knop .knop");
      var slot = document.querySelector(".voet-slot");
      if (slot && voetKnop) {
        var sl = pag(slot.getBoundingClientRect()), kb = pag(voetKnop.getBoundingClientRect());
        var ry = sl.y + sl.h * PO_Y, px = sl.r - sl.w * 0.156, kcx = R(kb.x + kb.w / 2), kt = R(kb.y), r2 = rr, d2;
        if (kb.x - px > 0 && ry >= kb.y && ry <= kb.b) {
          d2 = "M" + px + " " + ry + " H" + R(kb.x);
        } else if (kcx - sl.r > 4 * r2) {
          d2 = "M" + px + " " + ry + " H" + (kcx - r2) + " Q" + kcx + " " + ry + " " + kcx + " " + (ry + r2) + " V" + kt;
        } else {
          var xe = R(Math.min(sl.r + 44, W - 12)), ym2 = R(sl.b + (kb.y - sl.b) / 2), qq = Math.min(r2, Math.floor((kb.y - sl.b) / 4));
          d2 = "M" + px + " " + ry + " H" + (xe - qq) + " Q" + xe + " " + ry + " " + xe + " " + (ry + qq) + " V" + (ym2 - qq) + " Q" + xe + " " + ym2 + " " + (xe - qq) + " " + ym2 +
               " H" + (kcx + qq) + " Q" + kcx + " " + ym2 + " " + kcx + " " + (ym2 + qq) + " V" + kt;
        }
        maak("path", { d: d2, class: "draad-spoor" });
        var p2 = maak("path", { d: d2, class: "draad-lijn" }), l2 = p2.getTotalLength();
        p2.style.strokeDasharray = l2; p2.style.strokeDashoffset = l2;
        vervolg = { el: p2, l: l2, tot: kt };
      }

      var GAT = 12;
      document.querySelectorAll(".label.met-tak").forEach(function (l) { l.classList.remove("met-tak"); });
      knopen.forEach(function (n) {
        if (!n.naar || n.tekstX === null) return;
        var eindX = R(n.tekstX - GAT), td, br2 = rr;
        if (n.naar - inhoudX > 24 && n.boven !== null) {
          var ya = n.boven, ly = n.y, xd = R(n.naar);
          br2 = Math.min(rr, Math.floor((eindX - xd) / 2), Math.floor((ly - ya) / 2));
          td = "M" + gx + " " + ya + " H" + (xd - br2) + " Q" + xd + " " + ya + " " + xd + " " + (ya + br2) +
               " V" + (ly - br2) + " Q" + xd + " " + ly + " " + (xd + br2) + " " + ly + " H" + eindX;
          n.y = ya;
        } else {
          td = "M" + gx + " " + n.y + " H" + eindX;
        }
        if (eindX - gx < 8) return;
        n.el.classList.add("met-tak");
        var tk = maak("path", { d: td, class: "draad-tak" });
        var tl = tk.getTotalLength(); tk.style.strokeDasharray = tl; tk.style.strokeDashoffset = tl;
        takken.push({ el: tk, y: n.y, l: tl });
      });
      knopen.forEach(function (n) {
        var c = maak("circle", { cx: gx, cy: n.y, r: innerWidth < 760 ? 4.5 : 5.5, class: "draad-punt" + (n.licht ? " op-licht" : "") });
        punten.push({ el: c, y: n.y });
      });
      teken();
    }

    function teken() {
      bezig = false;
      if (!stam) return;
      var alles = rustig || PREVIEW;
      var tip = alles ? Infinity : scrollY + innerHeight * 0.75;
      var recht = rechtTot - start;
      var getekend = Math.max(0, Math.min(recht, tip - start));
      var venster = Math.max(16, Math.min(120, document.documentElement.scrollHeight - innerHeight * 0.25 - rechtTot - 4));
      var totaal = lengte + (vervolg ? vervolg.l : 0), g = getekend;
      if (vervolg) {
        var eindTip = Math.min(vervolg.tot + 40, document.documentElement.scrollHeight - innerHeight * 0.25 - 2);
        if (tip - start > recht) g = recht + Math.min(1, (tip - start - recht) / Math.max(40, eindTip - rechtTot)) * (totaal - recht);
        if (alles || scrollY + innerHeight >= document.documentElement.scrollHeight - 2) g = totaal;
        getekend = Math.min(lengte, g);
      } else if (tip - start > recht) getekend = Math.min(lengte, recht + (tip - start - recht) / venster * (lengte - recht));
      stam.style.strokeDashoffset = lengte - getekend;
      var bereikt = start + Math.min(getekend, recht);
      takken.forEach(function (tk) { var aan = tk.y <= bereikt + 1; tk.el.classList.toggle("aan", aan); tk.el.style.strokeDashoffset = aan ? 0 : tk.l; });
      punten.forEach(function (p) { p.el.classList.toggle("aan", p.y <= bereikt + 1); });
      var klaar = getekend >= lengte - 1;
      if (cta) cta.classList.toggle("draad-aan", klaar);
      if (vervolg) {
        var v = Math.max(0, Math.min(vervolg.l, g - lengte));
        vervolg.el.style.strokeDashoffset = vervolg.l - v;
        voetKnop.classList.toggle("draad-aan", v >= vervolg.l - 1);
      }
    }

    addEventListener("scroll", function () { if (!bezig) { bezig = true; requestAnimationFrame(teken); } }, { passive: true });
    var hermeet; var opnieuw = function () { clearTimeout(hermeet); hermeet = setTimeout(meet, 150); };
    addEventListener("resize", opnieuw); addEventListener("load", meet);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(meet);
    if ("ResizeObserver" in window) new ResizeObserver(opnieuw).observe(site);
    return { meet: meet, opnieuw: opnieuw };
  })();

  // vensterbrede luisteraars: één keer
  addEventListener("scroll", opScroll, { passive: true });
  ["load", "resize", "hashchange", "pageshow"].forEach(function (ev) { addEventListener(ev, function () { requestAnimationFrame(opScroll); }); });
  var woordBezig = false;
  addEventListener("scroll", function () { if (scrollTeksten.length && !woordBezig) { woordBezig = true; requestAnimationFrame(function () { woordBezig = false; werkWoordenBij(); }); } }, { passive: true });

  /* ---------- klik-bewerken voor het OS (REGIE-LOG §2) ---------- */
  var IN_FRAME = window.parent && window.parent !== window;
  var meld = function (bericht) { if (IN_FRAME) window.parent.postMessage(bericht, location.origin); };

  if (VOORBEELD && !BEWERK) {
    // in het voorbeeld: interne pagina's wel (met dezelfde parameters), externe links en mail/tel niet
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest("a[href]");
      if (a && (a.target === "_blank" || /^(mailto:|tel:)/.test(a.getAttribute("href")) || a.origin !== location.origin)) ev.preventDefault();
    }, true);
  }

  if (BEWERK) {
    document.addEventListener("click", function (ev) {
      // Cmd/Ctrl-klik op een interne link: toch naar die pagina (in hetzelfde venster, met dezelfde parameters)
      var a0 = ev.target.closest && ev.target.closest("a[href]");
      if (a0 && (ev.metaKey || ev.ctrlKey) && a0.origin === location.origin && a0.target !== "_blank") {
        ev.preventDefault(); ev.stopPropagation(); location.href = a0.href; return;
      }
      // menuknop (mobiel) en taalknop blijven gewoon werken
      if (ev.target.closest && ev.target.closest("#menuknop, [data-taal]")) return;
      var doel = ev.target.closest && ev.target.closest("[data-inhoud]");
      // klik op een lege plek in een sectie met een foto erachter (achter een donkere laag): die foto bewerken
      if (!doel && ev.target.closest) {
        var sec = ev.target.closest("section");
        var vrij = sec && (ev.target === sec || ev.target.classList.contains("breed") || ev.target.classList.contains("paginakop-in") || ev.target.classList.contains("podium-in"));
        if (vrij) doel = sec.querySelector(":scope > img[data-inhoud], :scope > video[data-inhoud]");
      }
      if (doel) {
        ev.preventDefault(); ev.stopPropagation();
        var pad = doel.getAttribute("data-inhoud");
        var soort = doel.getAttribute("data-inhoud-soort") === "foto" ? "foto" : "tekst";
        var w = waarde(pad);
        meld({ type: "elt-bewerk", pad: pad, soort: soort, waarde: w == null ? "" : w, taal: taal });
        document.querySelectorAll(".bewerk-gekozen").forEach(function (x) { x.classList.remove("bewerk-gekozen"); });
        doel.classList.add("bewerk-gekozen");
        return;
      }
      // in de preview: externe links en mail/tel niet openen; interne pagina's wel (met dezelfde parameters)
      var a = ev.target.closest && ev.target.closest("a[href]");
      if (a && (a.target === "_blank" || /^(mailto:|tel:)/.test(a.getAttribute("href")) || a.origin !== location.origin)) ev.preventDefault();
    }, true);
  }

  function markeer(paden) {
    var lijstPaden = [].concat(paden || []);
    var gevonden = [];
    document.querySelectorAll("[data-inhoud]").forEach(function (e) {
      var p = e.getAttribute("data-inhoud");
      if (lijstPaden.some(function (x) { return p === x || p.indexOf(x + ".") === 0; })) gevonden.push(e);
    });
    gevonden.forEach(function (e) { e.classList.remove("elt-markeer"); void e.offsetWidth; e.classList.add("elt-markeer"); });
    if (gevonden[0]) {
      var r = gevonden[0].getBoundingClientRect();
      // alleen binnen de site scrollen (scrollIntoView zou ook het OS-venster eromheen verschuiven)
      if (r.top < 80 || r.bottom > innerHeight) scrollTo({ top: Math.max(0, scrollY + r.top - innerHeight / 2 + Math.min(r.height, innerHeight / 2) / 2), behavior: rustig ? "auto" : "smooth" });
    }
    setTimeout(function () { gevonden.forEach(function (e) { e.classList.remove("elt-markeer"); }); }, 3000);
  }

  window.addEventListener("message", function (ev) {
    if (ev.origin !== location.origin || !ev.data || typeof ev.data !== "object") return;
    if (IN_FRAME && ev.source !== window.parent) return;
    if (VOORBEELD && IN_FRAME && ev.data.type === "elt-webvoorstel") {
      var v = ev.data.velden;
      if (!v || typeof v !== "object") return;
      orden(JSON.parse(v.volgorde||'{}')[pagina]);
      var extra = JSON.parse(v.pagina || '{}');
      site.querySelectorAll('[data-inhoud]').forEach(function(n){
        var k=n.dataset.inhoud;
        if(!n._basis)n._basis=Array.from(n.childNodes).map(function(x){return x.cloneNode(true)});
        if(!(k in extra)){
          if(n._bewerkt){n.replaceChildren(...n._basis.map(function(x){return x.cloneNode(true)}));n._bewerkt=false}
          return
        }
        if(n._bewerkt===extra[k])return;
        n._bewerkt=extra[k];
        if(n.querySelector(':scope>p')){
          n.replaceChildren(...extra[k].split(/\n\s*\n/).map(function(x){var p=document.createElement('p');p.textContent=x;return p}))
        }else{
          var t=Array.from(n.childNodes).find(function(c){return c.nodeType===3&&c.textContent.trim()});
          if(t)t.textContent=extra[k];else n.prepend(document.createTextNode(extra[k]))
        }
      });
      var paden = {kop:"home.kop",tekst:"home.inleiding",knop:"algemeen.knopAanvraag"};
      Object.keys(paden).forEach(function (k) {
        if (typeof v[k] !== "string") return;
        site.querySelectorAll('[data-inhoud="' + paden[k] + '"]').forEach(function (n) {
          if (n.firstChild && n.firstChild.nodeType === Node.TEXT_NODE) n.firstChild.textContent = v[k];
          else n.insertBefore(document.createTextNode(v[k]), n.firstChild);
        });
      });
      var bron = ev.data.beeld;
      if (typeof bron === "string" && (
          /^\/(?:beeldbank\/web|website\/beeld\/stock)\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|webp|png)$/.test(bron) ||
          /^\/api\/bibliotheek\.php\?media=[a-f0-9]{32}&preview$/.test(bron) ||
          /^\/api\/bestand\.php\?id=[a-f0-9]{16}$/.test(bron) ||
          /^\/api\/webvoorstel\.php\?actie=foto&taal=(?:nl|en|it|zh)&revisie=[1-9]\d{0,8}$/.test(bron))) {
        var beeld = site.querySelector(".podium-foto");
        if (beeld && beeld.src !== location.origin + bron) beeld.src = bron;
      }
      if(pagina==="home")pasOpeningsblokAan(v.maat, v.datum);
      draad.opnieuw();
    } else if (ev.data.type === "elt-herlaad") {
      var y = scrollY;
      laad(taal).then(function (inhoud) {
        I = inhoud; render(); scrollTo(0, y); opScroll(); requestAnimationFrame(function () { scrollTo(0, y); opScroll(); draad.meet(); });
        meld({ type: "elt-geladen", taal: taal, pagina: pagina, herladen: true });
        if (ev.data.paden) markeer(ev.data.paden);
      });
    } else if (ev.data.type === "elt-markeer") {
      markeer(ev.data.paden);
    }
  });

  /* ---------- inhoud laden ---------- */
  function laad(t) {
    return fetch(inhoudUrl(t), { cache: "no-store", credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("inhoud " + t + ": " + r.status);
      return r.json();
    });
  }

  function fout() {
    site.innerHTML = '<div class="geen-js"><img src="' + LOGO.donker + '" alt="' + logoAlt + '" width="' + LOGO.b + '" height="' + LOGO.h + '">' +
      "<h1>ELT Live</h1><p>The content could not be loaded. Please try again in a moment.</p>" +
      '<p><a href="mailto:albert@eltlive.com">albert@eltlive.com</a></p></div>';
  }

  laad(taal).catch(function () {
    if (taal === "en") throw new Error("geen inhoud");
    taal = "en"; return laad("en");
  }).then(function (inhoud) {
    I = inhoud;
    render();
    if(Object.hasOwn(TITELS,pagina)){
      tel('weergave').catch(()=>{})
      document.addEventListener('click',e=>{
        if(e.target.closest('a[href*="contact.html"],a[href^="tel:"],a[href^="mailto:"]'))tel('contactklik').catch(()=>{})
      })
    }
    meld({ type: "elt-geladen", taal: taal, pagina: pagina });
  }).catch(fout);
})();
