/* ingilizcekurslari.courses shared renderer. Used by the Node prerender (static) and the hash router (spa). */
(function (root) {
  var TRMAP = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "Ç": "c", "Ğ": "g", "İ": "i", "I": "i", "Ö": "o", "Ş": "s", "Ü": "u", "â": "a", "î": "i", "û": "u" };
  function norm(s) { return String(s || "").replace(/[çğıöşüÇĞİIÖŞÜâîû]/g, function (c) { return TRMAP[c]; }).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fmt(n) { return Number(n).toLocaleString("tr-TR"); }
  function dec(n) { return n.toFixed(1).replace(".", ","); }
  var DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
  var HARD = "fstkçşhp";
  function lastVowel(w) { var m = w.toLowerCase().match(/[aeıioöuü](?=[^aeıioöuü]*$)/); return m ? m[0] : "a"; }
  function sfx(name, back, front, hardBack, hardFront) {
    var w = String(name).trim(); var v = lastVowel(w); var last = w.slice(-1).toLowerCase();
    var isFront = "eiöü".indexOf(v) > -1; var hard = HARD.indexOf(last) > -1;
    if (/(ası|esi|ısı|isi|başı|suyu)$/i.test(w)) return w + "'n" + (isFront ? front : back);
    return w + "'" + (isFront ? (hard ? hardFront : front) : (hard ? hardBack : back));
  }
  function de(n) { return sfx(n, "da", "de", "ta", "te"); }
  function deki(n) { return de(n) + "ki"; }
  function hm(m) { m = m % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function spanTxt(sp) { if (!sp) return "Bilgi yok"; if (!sp.length) return "Kapalı"; return sp.map(function (s) { return s[0] === 0 && s[1] === 1440 ? "24 saat açık" : hm(s[0]) + " ile " + hm(s[1]); }).join(", "); }
  var ICON = {
    pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    star: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    filter: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h18M6 12h12M10 19h4"/></svg>',
    clock: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    scale: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0zM19 7l-3 7a4 4 0 0 0 6 0z"/></svg>',
    globe: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    gift: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 21V7M12 7S10 2 7 4s5 3 5 3zM12 7s2-5 5-3-5 3-5 3z"/></svg>'
  };
  function LOGOF(k) { return '<svg class="mark" width="40" height="38" viewBox="10 10 44 44" aria-hidden="true"><defs><linearGradient id="lb' + k + '" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A52"/><stop offset=".55" stop-color="#FF6A3D"/><stop offset="1" stop-color="#F0432A"/></linearGradient></defs><path d="M23 13h18a11 11 0 0 1 11 11v9a11 11 0 0 1-11 11H30.5l-9.2 8.2a1 1 0 0 1-1.6-1.1l2.3-7.3A11 11 0 0 1 12 33v-9a11 11 0 0 1 11-11z" fill="url(#lb' + k + ')"/><path d="M32 18.6c-4.6 0-8.2 3.5-8.2 7.9 0 5.5 8.2 12.6 8.2 12.6s8.2-7.1 8.2-12.6c0-4.4-3.6-7.9-8.2-7.9zm0 4.7a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4z" fill="#fff" fill-rule="evenodd"/></svg>'; }
  var CONTACT = ""; /* set a working address here and every contact link and the Organization email come back */

  function Site(DATA, mode) {
    var items = DATA.items;
    var TAGS = {}; DATA.tags.forEach(function (t) { TAGS[t[0]] = t[1]; });
    var TAGDESC = {
      ielts: "IELTS sınavının Listening, Reading, Writing ve Speaking bölümlerine hazırlık veren kurslar",
      toefl: "TOEFL iBT sınavına hazırlık veren ve yorumlarda TOEFL geçen kurslar",
      "yds-yokdil": "YDS, e-YDS ve YÖKDİL akademik dil sınavlarına hazırlık veren kurslar",
      pte: "PTE Academic sınavına hazırlık veren kurslar",
      konusma: "Speaking, konuşma kulübü ve pratik derslerle öne çıkan kurslar",
      cocuk: "Çocuk ve genç öğrenciler için İngilizce grupları açan kurslar",
      birebir: "Birebir ve özel ders seçeneği sunan kurslar",
      online: "Online ve uzaktan İngilizce dersi veren kurslar",
      sinav: "Okul ve dil sınavlarına hazırlık programı olan kurslar"
    };
    items.forEach(function (it) {
      it.nr = it.rv ? it.rv.length : (it.nr || 0);
      if (it.rv && it.rv.length) it.sc = it.rv.reduce(function (a, r) { return a + r.r; }, 0) / it.rv.length;
      else if (it.sc == null) it.sc = 0;
      it.we = it.h && ((it.h[5] && it.h[5].length) || (it.h[6] && it.h[6].length)) ? 1 : 0;
      it.rec = (it.sc ? it.sc * 2 : 0) + Math.min(it.nr, 3) * 0.6 + (it.w ? 1 : 0) + (it.h ? 0.8 : 0) + it.t.length * 0.2;
      it.key = it.ils + "/" + it.s;
    });
    var byKey = {}, il = {};
    items.forEach(function (it) {
      byKey[it.key] = it;
      var I = il[it.ils] || (il[it.ils] = { s: it.ils, name: it.il, items: [], ic: {} });
      I.items.push(it);
      var C = I.ic[it.ics] || (I.ic[it.ics] = { s: it.ics, name: it.ic, items: [] });
      C.items.push(it);
    });
    function byRec(a, b) { return b.rec - a.rec || a.n.localeCompare(b.n, "tr"); }
    var ilList = Object.keys(il).map(function (k) { return il[k]; }).sort(function (a, b) { return b.items.length - a.items.length; });
    var ilAlpha = ilList.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "tr"); });
    var nIlce = ilList.reduce(function (a, I) { return a + Object.keys(I.ic).length; }, 0);
    var nRev = items.reduce(function (a, it) { return a + it.nr; }, 0);
    var tagCount = {}; items.forEach(function (it) { it.t.forEach(function (t) { tagCount[t] = (tagCount[t] || 0) + 1; }); });
    var tagOrder = Object.keys(TAGS).sort(function (a, b) { return (tagCount[b] || 0) - (tagCount[a] || 0); });
    var BRAND = "İngilizce Kursları";
    /* short business name: keeps the brand part of keyword-stuffed Google Maps names */
    function nz(w) { return w.replace(/ı/g, "i").replace(/i̇/g, "i"); }
    var GENERIC = {};
    ("ingilizce english dil dili yabancı yabanci kurs kursu kursları kurslari kurslar okul okulu okulları merkez merkezi eğitim egitimi eğitimi egitim eğitimleri akademi akademisi akademik academy course courses school language languages center centre ielts toefl toeic pte yds ydt yökdil yokdil sat act oet gre gmat dgs itep tus dus kpds üds msü fce cae cpe hazırlık hazirlik atlama sınav sınavı sinav sınavları speaking konuşma konusma konuşarak özel ozel ders dersi dersleri birebir online yüzyüze çocuk çocuklar cocuk çocuklara genel business ve and için icin en iyi best şubesi subesi şube sube türkiye turkiye turkey lgs kpss ales yks tyt ayt ingiliz almanca toplu grup yetişkin yetişkinler of the in de da ile studio stüdyo club tercüme çeviri öğretmeni öğretmen teacher hoca caddesi cad sokak sk no yaş arası diğer sınavlara sınavlarına hazırlanma kurumları kurumu danışmanlık danışmanlığı yurtdışı").split(" ").forEach(function (w) { GENERIC[nz(w)] = 1; });
    var PLACEW = {}, MAHW = {};
    items.forEach(function (it) {
      (it.il + " " + it.ic).toLocaleLowerCase("tr").split(/[^a-zçğıöşüâî0-9]+/).forEach(function (w) { if (w.length > 2) PLACEW[nz(w)] = 1; });
      String(it.mh || "").toLocaleLowerCase("tr").split(/[^a-zçğıöşüâî0-9]+/).forEach(function (w) { w = nz(w); if (w.length > 2 && !GENERIC[w]) MAHW[w] = (MAHW[w] || 0) + 1; });
    });
    Object.keys(MAHW).forEach(function (w) { if (MAHW[w] < 3) delete MAHW[w]; });
    function words(seg) { return seg.toLocaleLowerCase("tr").replace(/[’'](n?[ıiuü]n|d[ae]|nd[ae])\b/g, "").split(/[^a-zçğıöşüâîéèäë0-9]+/).filter(Boolean).map(nz); }
    function residue(seg, strict) { return words(seg).filter(function (w) { return w.length > 1 && !GENERIC[w] && !PLACEW[w] && !(strict && MAHW[w]) && !/^\d+$/.test(w); }); }
    function choose(segs, n) {
      if (segs.length > 1 && /(ingilizce|i̇ngilizce|dil|english) (kursu|kursları|course)/i.test(segs[0].toLocaleLowerCase("tr")) && residue(segs[0]).length <= 1) {
        for (var k = 1; k < segs.length; k++) if (residue(segs[k], true).length) return segs[k];
      }
      for (var i = 0; i < segs.length; i++) if (residue(segs[i], true).length) return segs[i];
      for (i = 0; i < segs.length; i++) if (residue(segs[i]).length) return segs[i];
      return segs[0] || n;
    }
    var SHORT = {};
    function shortName(n) {
      n = String(n);
      if (SHORT[n]) return SHORT[n];
      var clean = n.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").replace(/\b(ltd\.?\s*şti\.?|a\.ş\.?|san\.?\s*ve\s*tic\.?)/gi, "").replace(/\s+/g, " ").trim();
      var split = function (x, bare) { return x.split(bare ? /\s*[|–—&-]\s*|\s*\|\s*|\s*[•·]\s*|,\s+|\s*\/\s*|\s*[()]\s*/ : /\s+[|–—-]\s+|\s*\|\s*|\s*[•·]\s*|,\s+|\s*\/\s+|\s+\/\s*|\s*[()]\s*/).map(function (y) { return y.trim(); }).filter(Boolean); };
      var pick = choose(split(clean), clean);
      if (pick.length > 40) pick = choose(split(pick, true), pick);
      if (pick.length > 36) {
        var ws = pick.split(" ");
        while (ws.length > 2) {
          var last = words(ws[ws.length - 1]).join("");
          if (last && (PLACEW[last] || MAHW[last] || /^(şubesi|subesi|şube|sube|kampüsü|kampusu)$/.test(last))) ws.pop(); else break;
        }
        if (residue(ws.join(" ")).length) pick = ws.join(" ");
      }
      return (SHORT[n] = pick || n);
    }
    function qn(n) { return "“" + esc(shortName(n)) + "”"; }

    /* links */
    function href(path, q) {
      if (mode === "spa") {
        var h = path.replace(/^\/|\/$/g, "").split("/").filter(Boolean).join("--");
        return 'href="#' + h + '"' + (q != null ? ' data-q="' + esc(q) + '"' : "");
      }
      return 'href="' + path + '"' + (q ? ' data-q="' + esc(q) + '"' : "");
    }
    function anchor(path, id) {
      if (mode === "spa") return href(path) + ' data-anchor="' + id + '"';
      return 'href="' + (path === CUR ? "" : path) + "#" + id + '"';
    }
    var CUR = "/";
    function pIl(I) { return "/ingilizce-kursu/" + I.s + "/"; }
    function pIc(I, C) { return "/ingilizce-kursu/" + I.s + "/" + C.s + "/"; }
    function pIt(it) { return "/kurs/" + it.ils + "/" + it.s + "/"; }
    function pTag(t) { return "/program/" + t + "/"; }

    function tip(t) { return '<i class="tip" tabindex="0" data-tip="' + esc(t) + '">i</i>'; }
    function scoreHtml(it, withTip) {
      if (!it.nr) return '<span class="score"><small>Yorum örneği yok</small></span>' + (withTip ? tip(it.n + " için veri setinde Google yorum örneği bulunmuyor, bu yüzden sıralamada çalışma saatleri, web sitesi ve program bilgisi ağırlık taşır.") : "");
      return '<span class="score">' + ICON.star + dec(it.sc) + ' <small>' + it.nr + ' yorum örneği</small></span>' + (withTip ? tip("Bu puan " + it.n + " sayfasında gösterilen " + it.nr + " Google yorumunun ortalamasıdır. Google profilindeki toplam puan ve yorum sayısı farklı olabilir.") : "");
    }
    function hrefP(path, preset) {
      if (mode === "spa") return href(path) + ' data-preset="' + esc(preset) + '"';
      return 'href="' + path + '" data-preset="' + esc(preset) + '"';
    }
    function raw(path) { return mode === "spa" ? "#" + path.replace(/^\/|\/$/g, "").split("/").filter(Boolean).join("--") : path; }
    function stars(sc) { return '<span class="stars5" aria-hidden="true">★★★★★<i style="width:' + Math.round(sc / 5 * 100) + '%">★★★★★</i></span>'; }
    var SI = {
      clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
      globe: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
    };
    /* course logos and venue photos, data comes from data/media.json */
    function logo(it, cls) {
      if (!it.lg) return "";
      return '<div class="' + cls + (it.lg[3] ? " dk" : "") + '"><img src="/assets/logos/' + it.lg[0] + '.webp" width="' + it.lg[1] + '" height="' + it.lg[2] + '" alt="' + esc(it.n) + ' logosu" decoding="async"' + (cls === "klogo" ? ' loading="lazy"' : "") + "></div>";
    }
    function gallery(it) {
      if (!it.gp) return "";
      return '<section class="block" id="gorseller"><h2>' + esc(it.n) + ' görselleri</h2><div class="kgal">' + it.gp[0].map(function (id, k) { return '<figure><img src="/assets/kurs/' + id + '.webp" alt="' + esc(it.n) + " binası ve kurs alanı, görsel " + (k + 1) + '" loading="lazy" decoding="async"></figure>'; }).join("") + '</div><p class="kgal-src">' + (it.gp[0].length > 1 ? "Görseller" : "Görsel") + " kursun kendi web sitesinden (" + esc(it.gp[1]) + ") alınmıştır.</p></section>";
    }
    function card(it, opt) {
      opt = opt || {};
      var tg = it.t.slice(0, 2).map(function (t) { return '<span class="tag acc">' + esc(TAGS[t]) + "</span>"; }).join("") + (it.t.length > 2 ? '<span class="tag more">+' + (it.t.length - 2) + " program</span>" : "");
      var sbar = it.nr
        ? '<div class="sbar">' + stars(it.sc) + "<b>" + dec(it.sc) + "</b><small>" + it.nr + " yorum örneği</small>" + tip("Bu puan " + it.n + " sayfasında gösterilen " + it.nr + " Google yorumunun ortalamasıdır. Google profilindeki toplam puan ve yorum sayısı farklı olabilir.") + "</div>"
        : '<div class="sbar"><small>Yorum örneği yok</small>' + tip(it.n + " için veri setinde Google yorum örneği bulunmuyor. Önerilen sıralamada çalışma saati, web sitesi ve program bilgisi ağırlık taşır.") + "</div>";
      return '<article class="card"' + (opt.attrs || "") + ' data-il="' + it.ils + '" data-n="' + esc(norm(it.n + " " + it.ic + " " + it.sm)) + '" data-ic="' + it.ics + '" data-t="' + it.t.join(" ") + '" data-w="' + (it.w ? 1 : 0) + '" data-we="' + it.we + '" data-sc="' + (it.sc ? it.sc.toFixed(2) : 0) + '" data-nr="' + it.nr + '" data-rec="' + it.rec.toFixed(2) + '" data-h=\'' + (it.h ? JSON.stringify(it.h) : "") + '\'>' +
        '<div class="ctop"><span class="tag">' + esc(it.c) + '</span><span class="open u" data-oh>Saat bilgisi</span></div>' + logo(it, "klogo") +
        "<h3><a " + href(pIt(it)) + ' title="' + esc(it.n) + '">' + esc(it.n) + "</a></h3>" +
        '<div class="meta"><div class="mi">' + ICON.pin + "<span>" + esc(it.ic) + ", " + esc(it.il) + '</span></div><div class="mi">' + SI.clock + "<span data-today>Bugün saat bilgisi yok</span></div></div>" +
        sbar + (tg ? '<div class="row">' + tg + "</div>" : "") +
        '<div class="cfoot"><span class="mi">' + SI.globe + "<span>" + (it.w ? "Web sitesi var" : "Web sitesi yok") + '</span></span><span class="go">İncele →</span></div></article>';
    }

    function header() {
      return '<a class="skip" href="#icerik">İçeriğe geç</a><header class="hdr"><div class="wrap"><a class="logo" ' + href("/") + ' aria-label="İngilizce Kursları ana sayfa">' + LOGOF("h") + "<span>İngilizce <b>Kursları</b></span></a>" +
        '<nav class="nav" aria-label="Ana menü"><a ' + anchor("/", "ozellikler") + ">Özellikler</a><a " + href("/ingilizce-kursu/") + ">Kurslar</a><a " + href("/program/") + ">Programlar</a><a " + anchor("/", "nasil-calisir") + ">Nasıl Çalışır</a><a " + anchor("/", "yorumlar") + ">Yorumlar</a><a " + anchor("/", "sss") + ">SSS</a></nav>" +
        '<button class="pwa-ins" type="button" data-install aria-label="Uygulamayı cihaza yükle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>Uygulamayı yükle</button><a class="btn" ' + href("/ingilizce-kursu/") + ">Kursları Keşfet</a></div></header>";
    }
    function footer() {
      var pop = ilList.slice(0, 6).map(function (I) { return "<a " + href(pIl(I)) + ">" + esc(I.name) + " İngilizce kursları</a>"; }).join("");
      var progs = tagOrder.slice(0, 6).map(function (t) { return "<a " + href(pTag(t)) + ">" + esc(TAGS[t]) + "</a>"; }).join("");
      return '<footer class="ftr"><div class="wrap"><div class="cols"><div><a class="logo" style="color:#fff" ' + href("/") + ">" + LOGOF("f") + "<span>İngilizce <b>Kursları</b></span></a><p>" + fmt(items.length) + " İngilizce kursunu " + ilList.length + " ilde çalışma saatleri, programları ve Google yorum örnekleriyle karşılaştırın.</p></div>" +
        "<nav aria-labelledby=\"f-hizli\"><h2 id=\"f-hizli\">Hızlı bağlantılar</h2><a " + href("/ingilizce-kursu/") + ">Tüm iller</a><a " + href("/ara/") + ">Kurs ara</a><a " + href("/program/") + ">Programlar</a><a " + anchor("/", "nasil-calisir") + ">Nasıl çalışır</a><a " + anchor("/", "sss") + ">Sık sorulan sorular</a></nav>" +
        "<nav aria-labelledby=\"f-kurum\"><h2 id=\"f-kurum\">Kurumsal</h2><a " + href("/hakkimizda/") + ">Hakkımızda</a><a " + anchor("/hakkimizda/", "yontem") + ">Sıralama yöntemi</a><a " + anchor("/hakkimizda/", "veri") + ">Veriler nereden geliyor</a>" + (CONTACT ? "<a href=\"mailto:" + CONTACT + "\">İletişim</a>" : "") + "</nav>" +
        "<nav aria-labelledby=\"f-il\"><h2 id=\"f-il\">Popüler iller</h2>" + pop + "</nav><nav aria-labelledby=\"f-prog\"><h2 id=\"f-prog\">Programlar</h2>" + progs + "</nav></div>" +
        '<div class="bot"><span>© 2026 ' + BRAND + ". Tüm hakları saklıdır. <a " + href("/hakkimizda/") + ">Hakkımızda</a> · <a " + anchor("/hakkimizda/", "yontem") + ">Sıralama yöntemi</a></span><span>Veriler Google Haritalar herkese açık profillerinden <time datetime='2026-10'>Ekim 2026</time> itibarıyla derlendi.</span></div></div></footer>";
    }

    /* map geometry, shared by hero background and explorer */
    var MW = 784, MH = 340;
    function px(lo) { return (lo - 25.6) * 40; } function py(la) { return (42.2 - la) * 51.5; }
    function centroid(list) { var xs = 0, ys = 0, n = 0; list.forEach(function (it) { if (it.la != null) { xs += it.lo; ys += it.la; n++; } }); return n ? [px(xs / n), py(ys / n)] : null; }
    function llc(list) { var a = 0, b = 0, n = 0; list.forEach(function (it) { if (it.la != null) { a += it.la; b += it.lo; n++; } }); return n ? [+(a / n).toFixed(4), +(b / n).toFixed(4)] : null; }
    function mapPoints() {
      return items.filter(function (it) { return it.la != null; }).map(function (it) {
        return [it.la, it.lo, it.n, raw(pIt(it)), it.ils, it.ics, it.ic, it.sc ? +it.sc.toFixed(1) : 0, it.nr, it.t.join(" "), it.c, it.we, it.w ? 1 : 0, it.h || 0, it.mh || ""];
      });
    }
    function heroData() {
      var I = il["istanbul"]; if (!I) return [];
      return I.items.filter(function (it) { return it.la != null && it.la > 40.8 && it.la < 41.3 && it.lo > 28.5 && it.lo < 29.45; }).sort(byRec).slice(0, 36).map(function (it) {
        return { la: it.la, lo: it.lo, n: it.n, u: raw(pIt(it)), iu: raw(pIc(I, I.ic[it.ics])), ic: it.ic, c: it.c, sc: it.sc ? +it.sc.toFixed(1) : 0, nr: it.nr, t: it.t.slice(0, 3).map(function (t) { return TAGS[t]; }), h: it.h || 0, w: it.w ? 1 : 0 };
      });
    }
    function heroMap() {
      return '<div class="hmap" data-hmap role="region" aria-label="İstanbul İngilizce kursları uydu haritası"></div>' +
        '<script type="application/json" data-hdata>' + JSON.stringify(heroData()).replace(/</g, "\\u003c") + "<\/script>";
    }
    function explorer() {
      var sum = ilList.map(function (I) {
        var tg = {}, scs = 0, nsc = 0, la = [], lo = [];
        I.items.forEach(function (it) { it.t.forEach(function (t) { tg[t] = (tg[t] || 0) + 1; }); if (it.nr) { scs += it.sc; nsc++; } if (it.la != null) { la.push(it.la); lo.push(it.lo); } });
        var ics = Object.keys(I.ic).map(function (k) { var C = I.ic[k], cc = llc(C.items); return [C.name, raw(pIc(I, C)), C.items.length, cc ? cc[0] : null, cc ? cc[1] : null]; }).filter(function (c) { return c[3] != null; }).sort(function (a, b) { return b[2] - a[2]; });
        return { s: I.s, name: I.name, u: raw(pIl(I)), c: llc(I.items), n: I.items.length, we: I.items.filter(function (it) { return it.we; }).length, web: I.items.filter(function (it) { return it.w; }).length, sc: nsc ? +(scs / nsc).toFixed(2) : 0, tg: tg, ic: ics };
      });
      var meta = { mode: mode, tags: TAGS, order: tagOrder, total: items.length, nIlce: nIlce, tagU: {} };
      tagOrder.forEach(function (t) { meta.tagU[t] = raw(pTag(t)); });
      var top = ilList.slice(0, 6);
      var panel = '<div class="k">TÜRKİYE GENELİ</div><div><div class="xbig">' + fmt(items.length) + '</div><div style="color:#9AA7BD;margin-top:6px">İngilizce kursu, ' + ilList.length + " il ve " + fmt(nIlce) + ' ilçede</div></div>' +
        '<div class="bars">' + top.map(function (I) { return "<a " + href(pIl(I)) + ' data-xsel="' + I.s + '"><span>' + esc(I.name) + '</span><span class="b"><i style="width:' + Math.round(I.items.length / top[0].items.length * 100) + '%"></i></span><em>' + I.items.length + "</em></a>"; }).join("") + "</div>" +
        '<p style="margin:0;color:#9AA7BD;font-size:14px">Haritada bir ile tıklayın, kamera ile uçar ve ilçelerdeki kurslar açılır. Bir kurs noktasına tıklayınca kurs kartı görünür.</p>';
      return '<section class="explorer onDark" id="harita"><div class="wrap"><div class="shead"><div><span class="eyebrow">Canlı kurs haritası</span><h2>' + ilList.length + " ilde İngilizce kurslarını<br>uydudan keşfedin</h2><p>Her il kurs yoğunluğuna göre renklenir, her nokta tek bir kurstur. Program seçin, harita o programa göre yeniden boyanır. İle tıklayınca harita o ile uçar, ilçeler ve kurs kartları açılır.</p></div>" +
        '<button class="btn" data-xtour>▶ Şehir turunu başlat</button></div>' +
        '<div class="xbar"><button class="chip on" data-xp="" style="--pc:#FF5B37"><i class="hfti" aria-hidden="true">★</i>Tüm programlar<i class="hcnt">' + fmt(items.length) + "</i></button>" + tagOrder.map(function (t) { var P = PROG[t] || { em: "", c: "#FF5B37" }; return '<button class="chip" data-xp="' + t + '" style="--pc:' + P.c + '"><i class="hfti" aria-hidden="true">' + esc(P.em) + "</i>" + esc(TAGS[t]) + '<i class="hcnt">' + fmt(tagCount[t] || 0) + "</i></button>"; }).join("") +
        '<span class="xsep"></span><button class="chip" data-xf="open" style="--pc:#16A34A"><i class="hfti" aria-hidden="true">●</i>Şimdi açık</button><button class="chip" data-xf="we" style="--pc:#0EA5A4"><i class="hfti" aria-hidden="true">HS</i>Hafta sonu açık<i class="hcnt">' + fmt(items.filter(function (it) { return it.we; }).length) + "</i></button></div>" +
        '<search class="xsearch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input data-xq autocomplete="off" placeholder="İl, ilçe, mahalle veya kurs adı yazın, örneğin Caferağa" aria-label="Haritada ara"><kbd>Esc bir üst seviye</kbd><div class="xdrop hidden" data-xdrop role="listbox"></div></search>' +
        '<div class="xgrid"><div class="xmap" data-xmap><div class="lmap" data-lmap></div>' +
        '<div class="xhud"><nav class="xcrumb hidden" data-xcrumb></nav><span class="xhint" data-xhint>Bir noktaya tıklayın, kurs kartı açılır</span></div>' +
        '<div class="xtools"><button data-xloc title="Konumuma en yakın kurslar">📍 Yakınımdakiler</button><button data-xfull title="Tam ekran">⛶ Tam ekran</button></div>' +
        '<div class="xwheel" data-xwheel>Yakınlaşmak için Ctrl (Mac için ⌘) tuşuyla kaydırın veya haritaya bir kez tıklayın</div><div class="xmini hidden" data-xmini></div><div class="xtoast" data-xtoast></div>' +
        '<div class="xtitle" data-xtitle></div><div class="xvig" aria-hidden="true"></div><div class="xstrip hidden" data-xstrip></div>' +
        '<div class="xscale" aria-hidden="true"><span>Az kurs</span><i></i><span>Çok kurs</span></div>' +
        '<div class="xlegend"><span><i style="background:#5AA8FF"></i>Tek kurs</span><span><i style="background:#FFB547"></i>Seçili ildeki kurs</span><span><i style="background:#fff"></i>İlçe etiketi, tıklayınca ilçe sayfası</span></div></div>' +
        '<aside class="xpanel" data-xpanel aria-live="polite">' + panel + "</aside></div></div>" +
        '<script type="application/json" data-xdata>' + JSON.stringify({ meta: meta, il: sum }).replace(/</g, "\\u003c") + "<\/script></section>";
    }

    function faqBlock(list) {
      return list.map(function (q) { return '<details class="faq"><summary>' + esc(q[0]) + "</summary><p>" + q[1] + "</p></details>"; }).join("");
    }
    function faqSchema(list) {
      return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: list.map(function (q) { return { "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1].replace(/<[^>]+>/g, "") } }; }) };
    }
    function crumbs(list) {
      return '<nav class="crumb" aria-label="Sayfa yolu"><ol>' + list.map(function (c, i) { return "<li>" + (i ? '<span aria-hidden="true">›</span>' : "") + (c[1] ? "<a " + href(c[1]) + ">" + esc(c[0]) + "</a>" : '<span aria-current="page">' + esc(c[0]) + "</span>") + "</li>"; }).join("") + "</ol></nav>";
    }
    function crumbSchema(list) {
      return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: list.map(function (c, i) { return { "@type": "ListItem", position: i + 1, name: c[0], item: c[1] ? "https://ingilizcekurslari.courses" + c[1] : undefined }; }) };
    }
    function listing(list, opt) {
      opt = opt || {};
      var sorted = list.slice().sort(byRec);
      var tagsHere = {}; list.forEach(function (it) { it.t.forEach(function (t) { tagsHere[t] = (tagsHere[t] || 0) + 1; }); });
      var tchips = tagOrder.filter(function (t) { return tagsHere[t]; }).map(function (t) { return '<button class="chip" data-tag="' + t + '">' + esc(TAGS[t]) + " <small>" + tagsHere[t] + "</small></button>"; }).join("");
      var icSel = "";
      if (opt.ilce) icSel = '<select data-f="ic"><option value="">Tüm ilçeler</option>' + opt.ilce.map(function (C) { return '<option value="' + C.s + '">' + esc(C.name) + " (" + C.items.length + ")</option>"; }).join("") + "</select>";
      return '<div class="listing" data-page="24"><search class="toolbar" aria-label="Kursları süz ve sırala"><div class="wrap"><div class="row">' +
        '<input type="search" data-f="q" placeholder="Kurs adı veya semt ara" aria-label="Listede ara">' + icSel +
        '<select data-f="sort"><option value="rec">Önerilen sıralama</option><option value="sc">Örnek puana göre</option><option value="az">A dan Z ye</option></select>' +
        '<button class="chip" data-tog="open">Şimdi açık</button><button class="chip" data-tog="we">Hafta sonu açık</button><button class="chip" data-tog="w">Web sitesi var</button>' +
        "</div>" + (tchips ? '<div class="row" style="margin-top:8px">' + tchips + "</div>" : "") + '</div></search><div class="wrap">' +
        '<p class="count" data-count>' + fmt(list.length) + " kurs listeleniyor</p>" +
        '<div class="grid g3 cards">' + sorted.map(function (it) { return card(it); }).join("") + "</div>" +
        '<div class="empty hidden" data-empty>Bu filtrelerle eşleşen kurs yok. Filtreleri azaltmayı deneyin.</div>' +
        '<p style="text-align:center;margin:26px 0 0"><button class="btn ghost" data-more>Daha fazla kurs göster</button></p></div></div>';
    }
    function stats(list) {
      var withH = list.filter(function (it) { return it.h; });
      var we = list.filter(function (it) { return it.we; }).length;
      var opens = [], closes = [];
      withH.forEach(function (it) { var d = it.h[0] || it.h[2]; if (d && d.length) { opens.push(d[0][0]); closes.push(d[d.length - 1][1]); } });
      opens.sort(function (a, b) { return a - b; }); closes.sort(function (a, b) { return a - b; });
      var med = function (a) { return a.length ? a[Math.floor(a.length / 2)] : null; };
      return { withH: withH.length, we: we, open: med(opens), close: med(closes), web: list.filter(function (it) { return it.w; }).length };
    }

    function faqTabs(groups) {
      var FQI = { "Genel": ["GE", "#2F6FDE"], "Puan ve yorumlar": ["★", "#F59E0B"], "Çalışma saatleri": ["SA", "#16A34A"], "Programlar": ["PR", "#7C3AED"], "Kurs seçimi": ["KS", "#DB2777"] };
      var nq = groups.reduce(function (a, g) { return a + g[1].length; }, 0);
      return '<div data-ftabs><div class="fqtop"><search class="hsrch">' + ICON.search + '<input type="search" data-fqq autocomplete="off" placeholder="' + nq + ' soru içinde arayın, örneğin hafta sonu" aria-label="Sorularda ara"></search><span class="fqc" data-fqc aria-live="polite"></span></div><div class="ftablist" role="tablist">' + groups.map(function (g, i) { var ic = FQI[g[0]] || [g[0].slice(0, 2).toLocaleUpperCase("tr"), "#FF5B37"]; return '<button role="tab" data-fq="' + i + '" class="' + (i ? "" : "on") + '" aria-selected="' + (i ? "false" : "true") + '" style="--pc:' + ic[1] + '"><i class="hfti" aria-hidden="true">' + esc(ic[0]) + "</i>" + esc(g[0]) + " <small>" + g[1].length + "</small></button>"; }).join("") + "</div>" +
        groups.map(function (g, i) { return '<div class="fpanel" role="tabpanel" data-fp="' + i + '"' + (i ? " hidden" : "") + ">" + faqBlock(g[1]) + "</div>"; }).join("") + "</div>";
    }
    function flat(groups) { return groups.reduce(function (a, g) { return a.concat(g[1]); }, []); }

    var PROG = {
      ielts: { h: "IELTS hazırlık kursları", em: "IE", c: "#E4572E", s: "IELTS hazırlık kursları, Listening, Reading, Writing ve Speaking bölümlerinde 0 ile 9 arası bant puanı veren IELTS sınavına hazırlayan {n} kurstur ve {k} ilde listelenir.", f: ["0 ile 9 bant puanı", "4 bölüm", "Academic ve General Training"] },
      toefl: { h: "TOEFL hazırlık kursları", em: "TO", c: "#2F6FDE", s: "TOEFL hazırlık kursları, Ocak 2026'dan beri 1 ile 6 arası puanla raporlanan TOEFL iBT sınavına hazırlayan {n} kurstur ve {k} ilde listelenir.", f: ["1 ile 6 puan ölçeği", "CEFR uyumlu", "0 ile 120 karşılığı da raporlanır"] },
      "yds-yokdil": { h: "YDS ve YÖKDİL kursları", em: "YD", c: "#7C3AED", s: "YDS ve YÖKDİL kursları, ÖSYM'nin 80 soruluk YDS, e-YDS ve YÖKDİL akademik dil sınavlarına hazırlayan {n} kurstur ve {k} ilde listelenir.", f: ["80 soru", "180 dakika", "Fen, Sağlık, Sosyal alanları"] },
      pte: { h: "PTE Academic kursları", em: "PT", c: "#0EA5A4", s: "PTE Academic kursları, bilgisayarda yapılan ve 10 ile 90 arası puan veren PTE Academic sınavına hazırlayan {n} kurstur ve {k} ilde listelenir.", f: ["10 ile 90 puan", "Bilgisayar tabanlı", "Yaklaşık 2 saat"] },
      sinav: { h: "İngilizce sınav hazırlık kursları", em: "SH", c: "#D97706", s: "İngilizce sınav hazırlık kursları, LGS, YKS YDT İngilizce ve okul sınavlarına hazırlık programı açan {n} kurstur ve {k} ilde listelenir.", f: ["YDT 80 soru", "LGS İngilizce", "Okul sınavları"] },
      cocuk: { h: "Çocuklar için İngilizce kursları", em: "ÇO", c: "#16A34A", s: "Çocuklar için İngilizce kursları, ilkokul ve ortaokul çağındaki öğrencilere yaş grubuna göre İngilizce sınıfı açan {n} kurstur ve {k} ilde listelenir.", f: ["Yaş grubuna göre sınıf", "Cambridge YLE", "Pre A1 ile A2 seviyesi"] },
      konusma: { h: "İngilizce konuşma kursları", em: "KO", c: "#DB2777", s: "İngilizce konuşma kursları, speaking kulübü, konuşma pratiği ve diyalog derslerini öne çıkaran {n} kurstur ve {k} ilde listelenir.", f: ["Speaking club", "Akıcılık odaklı", "CEFR seviyelerine göre"] },
      birebir: { h: "Birebir İngilizce özel ders", em: "1:1", c: "#0891B2", s: "Birebir İngilizce özel ders, programı tek öğrencinin seviyesine ve hedefine göre planlayan {n} kursta verilir ve {k} ilde listelenir.", f: ["Tek öğrenci", "Seviyeye göre plan", "Özel ders"] },
      online: { h: "Online İngilizce kursları", em: "ON", c: "#4F46E5", s: "Online İngilizce kursları, canlı online ve uzaktan İngilizce dersi veren {n} kurstur ve {k} ilde listelenir.", f: ["Canlı ders", "Konumdan bağımsız", "Ev ya da ofisten"] }
    };
    var ANCH = { ielts: "IELTS kursları", toefl: "TOEFL kursları", "yds-yokdil": "YDS kursları", pte: "PTE kursları", sinav: "sınav hazırlık kursları", cocuk: "çocuk İngilizce kursları", konusma: "konuşma kursları", birebir: "İngilizce özel ders", online: "online İngilizce kursları" };
    function tagStats(t) {
      var list = items.filter(function (it) { return it.t.indexOf(t) > -1; }), ilc = {}, we = 0, sc = 0, ns = 0;
      list.forEach(function (it) { ilc[it.ils] = (ilc[it.ils] || 0) + 1; if (it.we) we++; if (it.nr) { sc += it.sc; ns++; } });
      var top = Object.keys(ilc).sort(function (a, b) { return ilc[b] - ilc[a]; }).map(function (s) { return [il[s], ilc[s]]; });
      return { n: list.length, k: top.length, top: top, we: list.length ? Math.round(we / list.length * 100) : 0, sc: ns ? sc / ns : 0 };
    }
    function progDef(t) { var st = tagStats(t); return PROG[t].s.replace("{n}", fmt(st.n)).replace("{k}", st.k); }
    function progCard(t) {
      var P = PROG[t], st = tagStats(t), mx = st.top.length ? st.top[0][1] : 1;
      var pq = [TAGS[t], P.h, progDef(t), P.f.join(" "), st.top.slice(0, 6).map(function (x) { return x[0].name; }).join(" ")].join(" ");
      return '<article class="pc2" style="--pc:' + P.c + '" data-tilt data-pn="' + st.n + '" data-psc="' + (st.sc ? st.sc.toFixed(2) : 0) + '" data-pwe="' + st.we + '" data-pk="' + st.k + '" data-pname="' + esc(P.h) + '" data-pq="' + esc(pq) + '"><div class="pc-glow"></div>' +
        '<div class="pc-top"><span class="pc-em">' + P.em + '</span><span class="pc-n"><b>' + fmt(st.n) + "</b><small>kurs</small></span></div>" +
        "<h3><a " + href(pTag(t)) + ">" + esc(P.h) + "</a></h3><p>" + esc(progDef(t)) + "</p>" +
        '<div class="pc-facts">' + P.f.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("") + "</div>" +
        '<div class="pc-cities">' + st.top.slice(0, 3).map(function (x) { return '<a class="pc-city" ' + hrefP(pIl(x[0]), "program=" + t) + "><span>" + esc(x[0].name) + " " + esc(ANCH[t]) + '</span><i><em style="width:' + Math.round(x[1] / mx * 100) + '%"></em></i><b>' + x[1] + "</b></a>"; }).join("") + "</div>" +
        '<div class="pc-foot"><span title="Cumartesi veya pazar açık kurs oranı">' + st.we + "% hafta sonu açık</span>" + (st.sc ? '<span title="Yorum örneklerinin ortalaması">★ ' + dec(st.sc) + " örnek puan</span>" : "") + '<span class="pc-go">Karşılaştır →</span></div></article>';
    }
    function tileKey(c, z) { var n = Math.pow(2, z), x = Math.floor((c[1] + 180) / 360 * n), y = Math.floor((1 - Math.log(Math.tan(c[0] * Math.PI / 180) + 1 / Math.cos(c[0] * Math.PI / 180)) / Math.PI) / 2 * n); return z + "/" + x + "/" + y; }
    var CITYPH = { istanbul: "Galata Kulesi ve Boğaz Köprüsü", ankara: "Anıtkabir", izmir: "Konak Saat Kulesi", antalya: "Kaleiçi Yat Limanı", bursa: "Bursa", kocaeli: "Osman Gazi Köprüsü", konya: "Mevlana Müzesi", mersin: "Kızkalesi", mugla: "Ölüdeniz, Fethiye", adana: "Taşköprü ve Seyhan Nehri" };
    function cityPhoto(I) {
      if (!CITYPH[I.s]) return "";
      var src = mode === "spa" ? ((typeof window !== "undefined" && window.IK_PHOTOS && window.IK_PHOTOS[I.s]) ? "data:image/jpeg;base64," + window.IK_PHOTOS[I.s] : "") : "/assets/cities/" + I.s + ".jpg";
      var OX = { mersin: "22%", kocaeli: "45%" };
      return src ? '<img class="ct-photo" style="--ox:' + (OX[I.s] || "50%") + '" src="' + src + '" alt="' + esc(CITYPH[I.s] + ", " + I.name) + '" loading="lazy" decoding="async">' : "";
    }
    var HCSS = '.hfti{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 5px;border-radius:7px;background:var(--pc,#FF5B37);color:#fff;font-size:10.5px;font-weight:800;font-style:normal;margin-right:7px;vertical-align:middle;line-height:1}.hcnt{margin-left:7px;font-size:12px;font-weight:800;font-style:normal;opacity:.75;background:rgba(127,127,127,.16);border-radius:999px;padding:1px 7px;font-variant-numeric:tabular-nums}' +
      '.hsrch{display:flex;align-items:center;gap:8px;padding:0 14px;border-radius:999px;background:#fff;border:1px solid var(--line);height:46px;color:var(--muted);max-width:560px}.hsrch:focus-within{box-shadow:0 0 0 3px rgba(255,91,55,.18);border-color:var(--acc)}.hsrch input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:0}' +
      '.ctsearch{margin:16px 0 4px}.ctres{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.ctres:empty{display:none}.ctnone,.fqc{font-size:13.5px;color:var(--muted);font-weight:600}.ct[hidden]{display:none!important}' +
      '.fqtop{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:14px}.fqtop .hsrch{flex:1 1 280px}[data-ftabs].fqing .ftablist{opacity:.45;pointer-events:none}details.faq[hidden]{display:none!important}';
    function cityTiles() {
      var ft = ["ielts", "yds-yokdil", "cocuk", "konusma", "birebir"];
      var tiles = ilList.slice(0, 10).map(function (I, i) {
        var c = llc(I.items), ics = Object.keys(I.ic).map(function (k) { return I.ic[k]; }).sort(function (a, b) { return b.items.length - a.items.length; });
        var tg = {}; I.items.forEach(function (it) { it.t.forEach(function (t) { tg[t] = (tg[t] || 0) + 1; }); });
        var topT = tagOrder.filter(function (t) { return tg[t]; })[0];
        var u = {}; ft.forEach(function (t) { u[t] = raw(pIl(I)); });
        return '<a class="ct' + (i < 2 ? " big" : "") + '" ' + href(pIl(I)) + ' data-tile="' + (c && !CITYPH[I.s] ? tileKey(c, 10) + "," + tileKey(c, 9) : "") + '" data-tg=\'' + esc(JSON.stringify(tg)) + '\' data-u=\'' + esc(JSON.stringify(u)) + '\' data-base="' + raw(pIl(I)) + '" data-n="' + I.items.length + '" data-name="' + esc(I.name) + '"><span class="ct-img"></span>' + cityPhoto(I) + '<span class="ct-shade"></span>' +
          (CITYPH[I.s] ? '<span class="ct-land">📍 ' + esc(CITYPH[I.s]) + "</span>" : "") +
          '<span class="ct-body"><span class="ct-top"><em>' + (i + 1) + '. il</em>' + "<em>" + I.items.filter(function (it) { return it.we; }).length + " hafta sonu açık</em>" + '</span><span class="ct-n" data-ctn>' + fmt(I.items.length) + '</span><span class="ct-l" data-ctl>İngilizce kursu</span>' +
          "<h3>" + esc(I.name) + " İngilizce kursları</h3><small>" + ics.length + " ilçe, en çok " + esc(ics[0].name) + " (" + ics[0].items.length + ")</small></span></a>";
      }).join("");
      var t10 = ilList.slice(0, 10), tot10 = t10.reduce(function (a, I) { return a + I.items.length; }, 0), ftc = {};
      ft.forEach(function (t) { ftc[t] = t10.reduce(function (a, I) { return a + I.items.filter(function (it) { return it.t.indexOf(t) > -1; }).length; }, 0); });
      var allIl = ilAlpha.map(function (I) { return [I.name, raw(pIl(I)), I.items.length]; });
      return '<div class="ctabs" data-ctabs><button class="on" data-ct="" style="--pc:#FF5B37" title="İlk 10 ildeki tüm kurslar"><i class="hfti" aria-hidden="true">★</i>Tüm kurslar<i class="hcnt">' + fmt(tot10) + "</i></button>" + ft.map(function (t) { var P = PROG[t] || { em: "", c: "#FF5B37" }; return '<button data-ct="' + t + '" style="--pc:' + P.c + '" title="İlk 10 ilde ' + ftc[t] + " " + esc(TAGS[t]) + ' kursu"><i class="hfti" aria-hidden="true">' + esc(P.em) + "</i>" + esc(TAGS[t]) + '<i class="hcnt">' + fmt(ftc[t]) + "</i></button>"; }).join("") + "</div>" +
        '<div class="ctsearch" data-ctsearch data-ctall="' + esc(JSON.stringify(allIl)) + '"><search class="hsrch">' + ICON.search + '<input type="search" autocomplete="off" placeholder="' + ilList.length + ' il içinde arayın, örneğin Eskişehir" aria-label="İl ara"></search><div class="ctres" data-ctres aria-live="polite"></div></div>' +
        '<div class="ctgrid">' + tiles + "</div>" + '<p class="ct-credit">Şehir fotoğrafları Unsplash topluluğundan.</p>' +
        '<div class="pills" style="margin-top:18px">' + ilList.slice(10, 26).map(function (I) { return '<a class="chip" ' + href(pIl(I)) + ">" + esc(I.name) + " İngilizce kursları <small>" + I.items.length + "</small></a>"; }).join("") + '<a class="chip on" ' + href("/ingilizce-kursu/") + ">81 ilin tamamı →</a></div>";
    }
    function progSection() {
      var pgCss = '<style>' + HCSS + '.pgh{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.pgtog{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#fff;color:var(--ink);display:inline-grid;place-items:center;cursor:pointer;box-shadow:var(--sh);transition:border-color .2s,color .2s}.pgtog:hover,.pgtog:focus-visible{border-color:var(--acc);color:var(--acc);outline:0}.pgtog svg{transition:transform .3s}.pgopen .pgtog svg{transform:rotate(180deg)}' +
        '.shead p.pgdesc{max-height:0;opacity:0;overflow:hidden;margin-top:0;margin-bottom:0;transition:max-height .4s,opacity .3s,margin .3s}.shead.pgopen p.pgdesc{max-height:260px;opacity:1;margin-top:12px}' +
        '.pgbar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 22px;padding:10px;border:1px solid var(--line);border-radius:22px;background:#fff}.pgbar search{flex:1 1 260px;display:flex;align-items:center;gap:8px;padding:0 14px;border-radius:999px;background:var(--bg);height:44px;color:var(--muted)}.pgbar search:focus-within{box-shadow:0 0 0 3px rgba(255,91,55,.18)}.pgbar input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:16px;color:var(--ink);outline:0}' +
        '.pgsort{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.pgsort>span{font-size:12px;font-weight:800;color:var(--muted);margin-right:2px}.pgsort button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:8px 13px;font:inherit;font-size:13.5px;font-weight:700;color:var(--ink2);cursor:pointer;transition:all .15s}.pgsort button:hover{border-color:var(--acc)}.pgsort button.on{background:var(--ink);color:#fff;border-color:var(--ink)}' +
        '.pgcount{font-size:13px;font-weight:700;color:var(--muted);margin-left:auto;white-space:nowrap}.pc2[hidden]{display:none!important}.pgempty{text-align:center;color:var(--muted);padding:24px 0}@media (max-width:680px){.pgcount{margin-left:0}}</style>';
      return '<section class="progsec" id="programlar">' + pgCss + '<div class="wrap"><div class="shead"><div><span class="eyebrow">Programa göre İngilizce kursları</span><h2 class="pgh">Hedefinize göre İngilizce kursu seçin <button type="button" class="pgtog" data-pgtog aria-expanded="false" aria-controls="pgdesc" aria-label="Açıklamayı göster"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button></h2><p class="pgdesc" id="pgdesc">İngilizce kurs programları, kursların adında ve öğrenci yorumlarında geçen sınav, yaş grubu ve ders biçimine göre ' + tagOrder.length + " grupta toplanır. Her kart programın sınav bilgisini, kurs sayısını ve en çok kurs bulunan 3 ili gösterir.</p></div><a class=\"more\" " + href("/program/") + ">Tüm programlar →</a></div>" +
        '<div class="pgbar" data-pgbar><search>' + ICON.search + '<input data-pgq type="search" autocomplete="off" placeholder="Program, sınav veya il arayın, örneğin IELTS ya da İzmir" aria-label="Programlarda ara"></search>' +
        '<div class="pgsort" role="group" aria-label="Programları sırala"><span>Sırala</span><button type="button" class="on" aria-pressed="true" data-pgs="pn">Kurs sayısı</button><button type="button" aria-pressed="false" data-pgs="psc">Örnek puan</button><button type="button" aria-pressed="false" data-pgs="pwe">Hafta sonu açık</button><button type="button" aria-pressed="false" data-pgs="pk">İl sayısı</button><button type="button" aria-pressed="false" data-pgs="az">A dan Z ye</button></div>' +
        '<span class="pgcount" data-pgcount aria-live="polite">' + tagOrder.length + " program</span></div>" +
        '<div class="pcgrid">' + tagOrder.map(progCard).join("") + "</div>" + '<p class="pgempty" data-pgempty hidden>Bu aramayla eşleşen program yok. Daha kısa bir kelime deneyin.</p>' +
        '<div class="shead" style="margin-top:72px"><div><span class="eyebrow">Şehre göre İngilizce kursları</span><h2>Şehrinizdeki İngilizce kurslarını keşfedin</h2><p>İl sayfaları o ildeki kursları ilçe, program ve çalışma saatine göre listeler. Bir program seçin, kartlar o programdaki kurs sayısını gösterir ve bağlantı filtre seçili olarak açılır.</p></div></div>' +
        cityTiles() + "</div></section>";
    }

    var RVT = [
      ["konusma", "Konuşma pratiği", /speaking|konuşma|konusma|pratik|conversation|akıcı/],
      ["sinav", "Sınav başarısı", /ielts|toefl|yds|yökdil|pte|ydt|lgs|sınav|hazırlık/],
      ["hoca", "Öğretmenler", /hoca|öğretmen|teacher|eğitmen/],
      ["seviye", "Seviye ilerlemesi", /\b(a1|a2|b1|b2|c1|c2)\b|kur |seviye|level/],
      ["online", "Online ders", /online|uzaktan|zoom/],
      ["birebir", "Birebir ders", /birebir|bire bir|özel ders/],
      ["cocuk", "Çocuklar", /çocu|kızım|oğlum|kids/],
      ["ortam", "Ortam ve ilgi", /ortam|mekan|samimi|ilgili|sıcak|güler yüz/]
    ];
    var RVTL = {}; RVT.forEach(function (x) { RVTL[x[0]] = x[1]; });
    function rvDays(d) {
      var m = String(d).toLowerCase().match(/(bir|\d+)\s*(gün|hafta|ay|yıl)/); if (!m) return 9999;
      var n = m[1] === "bir" ? 1 : +m[1]; return n * ({ "gün": 1, "hafta": 7, "ay": 30, "yıl": 365 })[m[2]];
    }
    function photoSrc(slug) {
      if (!CITYPH[slug]) return "";
      if (mode === "spa") return (typeof window !== "undefined" && window.IK_PHOTOS && window.IK_PHOTOS[slug]) ? "data:image/jpeg;base64," + window.IK_PHOTOS[slug] : "";
      return "/assets/cities/" + slug + ".jpg";
    }
    function reviewSection() {
      var pool = [], perCourse = {}, OTHER = /almanca|fransızca|ispanyolca|rusça|arapça|japonca|korece|çince|italyanca/i;
      items.slice().sort(byRec).forEach(function (it) {
        (it.rv || []).forEach(function (r) {
          var t = r.t; if (t.length < 70 || t.length > 520 || /…$/.test(t) || /⭐/.test(t)) return;
          var lo = t.toLocaleLowerCase("tr"); if (OTHER.test(lo) && !/ingilizce|english/.test(lo)) return;
          if ((perCourse[it.key] || 0) >= 1) return;
          var tp = RVT.filter(function (x) { return x[2].test(lo); }).map(function (x) { return x[0]; });
          if (!tp.length && r.r >= 4) return;
          perCourse[it.key] = 1; pool.push({ r: r, it: it, tp: tp, d: rvDays(r.d) });
        });
      });
      var pos = pool.filter(function (x) { return x.r.r >= 4; }), neg = pool.filter(function (x) { return x.r.r <= 3; });
      var sel = pos.slice(0, 66).concat(neg.slice(0, 12));
      var spot = pos.filter(function (x) { return CITYPH[x.it.ils] && x.r.r === 5 && x.r.t.length > 80 && x.r.t.length < 190 && x.tp.length; });
      var seenIl = {}; spot = spot.filter(function (x) { if (seenIl[x.it.ils]) return false; seenIl[x.it.ils] = 1; return true; }).slice(0, 6);
      var allTxt = sel.map(function (x) { return x.r.t; }).join(" ").toLocaleLowerCase("tr");
      var KW = [["hoca", "hoca"], ["speaking", "speaking"], ["samimi", "samimi"], ["ilgili", "ilgili"], ["gramer", "gramer"], ["ielts", "IELTS"], ["yds", "YDS"], ["konuşma", "konuşma"], ["sabırlı", "sabırlı"], ["profesyonel", "profesyonel"], ["motivasyon", "motivasyon"], ["kelime", "kelime"], ["eğlenceli", "eğlenceli"], ["online", "online"], ["birebir", "birebir"], ["native", "native"], ["seviye", "seviye"], ["ortam", "ortam"]];
      var kwc = KW.map(function (k) { return [k[0], k[1], (allTxt.match(new RegExp(k[0], "g")) || []).length]; }).filter(function (k) { return k[2] > 1; }).sort(function (a, b) { return b[2] - a[2]; });
      var mxk = kwc.length ? kwc[0][2] : 1;
      var nAll = 0, n5 = 0, sum = 0; items.forEach(function (it) { (it.rv || []).forEach(function (r) { nAll++; sum += r.r; if (r.r === 5) n5++; }); });
      var ilsIn = {}; sel.forEach(function (x) { ilsIn[x.it.ils] = x.it.il; });
      var ilOpts = Object.keys(ilsIn).sort(function (a, b) { return ilsIn[a].localeCompare(ilsIn[b], "tr"); });
      var tc = {}; sel.forEach(function (x) { x.tp.forEach(function (t) { tc[t] = (tc[t] || 0) + 1; }); });
      function stars(n) { return '<span class="stars">' + "★★★★★".slice(0, n) + '<span style="color:#CBD5E1">' + "★★★★★".slice(n) + "</span></span>"; }
      var spotHtml = spot.map(function (x, i) {
        return '<figure class="rvs' + (i ? "" : " on") + '" data-rvs="' + i + '"><img src="' + photoSrc(x.it.ils) + '" alt="' + esc(CITYPH[x.it.ils] + ", " + x.it.il) + '" loading="lazy"><div class="rvs-shade"></div>' +
          '<blockquote>' + stars(x.r.r) + "<p>" + esc(x.r.t) + '</p><figcaption><a ' + href(pIt(x.it)) + ">" + esc(x.it.n) + "</a><span>Google yorumu · " + esc(x.it.ic) + ", " + esc(x.it.il) + " · " + esc(x.r.d) + "</span></figcaption>" +
          '<div class="rvs-tags">' + x.tp.map(function (t) { return "<em>" + esc(RVTL[t]) + "</em>"; }).join("") + "</div></blockquote></figure>";
      }).join("");
      var TPC = { konusma: ["#DB2777", "🗣"], sinav: ["#D97706", "📝"], hoca: ["#2F6FDE", "👩‍🏫"], seviye: ["#7C3AED", "📈"], online: ["#4F46E5", "💻"], birebir: ["#0891B2", "🎯"], cocuk: ["#16A34A", "🧒"], ortam: ["#0EA5A4", "☕"] };
      function pull(t) { var m = t.match(/^(.{20,160}?[.!?])(\s+[\s\S]*)?$/); return m ? '<strong>' + esc(m[1]) + "</strong>" + esc(m[2] || "") : esc(t); }
      var cards = sel.map(function (x, i) {
        var it = x.it, col = x.tp.length ? TPC[x.tp[0]][0] : "#FF5B37", ph = photoSrc(it.ils);
        var cmp = { u: raw(pIt(it)), n: it.n, ic: it.ic, c: it.c, sc: it.sc ? +it.sc.toFixed(1) : 0, nr: it.nr, t: it.t.slice(0, 3).map(function (t) { return TAGS[t]; }), h: it.h || 0, w: it.w ? 1 : 0, we: it.we };
        return '<article class="rvc" style="--pc:' + col + '" data-tilt data-rt="' + x.r.r + '" data-il="' + it.ils + '" data-tp="' + x.tp.join(" ") + '" data-d="' + x.d + '" data-i="' + i + '" data-q="' + esc(norm(x.r.t + " " + it.n)) + '" data-h=\'' + (it.h ? JSON.stringify(it.h) : "") + '\'><div class="pc-glow"></div>' +
          '<div class="rvc-cover' + (ph ? "" : " noph") + '">' + (ph ? '<img src="' + ph + '" alt="" loading="lazy">' : "") + '<span class="rvc-city">📍 ' + esc(it.ic) + ", " + esc(it.il) + "</span>" + stars(x.r.r) + '<span class="rvc-d">' + esc(x.r.d) + "</span></div>" +
          '<div class="rvc-body"><blockquote class="rvq"><p class="rvc-t" data-orig="' + esc(x.r.t) + '">' + pull(x.r.t) + "</p></blockquote>" +
          (x.r.t.length > 260 ? '<button class="rvc-more">Devamını oku</button>' : "") +
          (x.tp.length ? '<div class="rvc-tags">' + x.tp.slice(0, 3).map(function (t) { return '<button data-rtp="' + t + '" style="--tc:' + TPC[t][0] + '"><i>' + TPC[t][1] + "</i>" + esc(RVTL[t]) + "</button>"; }).join("") + "</div>" : "") +
          '<div class="rvc-f"><span class="rvc-av">' + esc(it.n.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü0-9 ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toLocaleUpperCase("tr")) + "</span><span class=\"rvc-cn\"><cite><a " + href(pIt(it)) + ">" + esc(it.n) + "</a></cite><small>" + (it.nr ? "★ " + dec(it.sc) + " · " + it.nr + " yorum örneği · " : "") + '<span class="open u" data-oh>Saat bilgisi</span></small></span></div>' +
          '<div class="rvc-act"><button class="rvc-map" data-focus="' + esc(raw(pIt(it))) + '">🗺 Haritada göster</button><button class="pcmp" data-cmp="' + esc(JSON.stringify(cmp)) + '">+ Karşılaştır</button><a class="rvc-go" ' + href(pIt(it)) + ">Kurs sayfası →</a></div></div></article>";
      }).join("");
      return '<section class="rvsec" id="yorumlar"><div class="wrap"><div class="shead"><div><span class="eyebrow">Öğrencilerden</span><h2>Kursları en iyi öğrencileri anlatır</h2><p>Öğrenci yorumları, kursların Google profillerinden seçilmeden alınan ' + fmt(nAll) + " yorum örneğidir. Ortalama " + dec(sum / nAll) + " yıldız, yüzde " + Math.round(n5 / nAll * 100) + "'i 5 yıldızlı. Konuya, şehre ve yıldıza göre süzün, eleştirel yorumlar da gizlenmez.</p></div></div>" +
        '<div class="rvspot" data-rvspot>' + spotHtml + '<div class="rvs-nav"><button data-rvp aria-label="Önceki">‹</button>' + spot.map(function (x, i) { return '<button class="dot' + (i ? "" : " on") + '" data-rvd="' + i + '" aria-label="' + esc(x.it.il) + '"><i></i><span>' + esc(x.it.il) + "</span></button>"; }).join("") + '<button data-rvn aria-label="Sonraki">›</button></div></div>' +
        '<div class="rvwall" data-rvwall><div class="rvbar">' +
        '<div class="rvsearch">' + ICON.search + '<input data-rvq placeholder="Yorumlarda ara, örneğin speaking ya da hoca" aria-label="Yorumlarda ara"></div>' +
        '<select data-rvil aria-label="Şehir"><option value="">Tüm şehirler</option>' + ilOpts.map(function (s) { return '<option value="' + s + '">' + esc(ilsIn[s]) + "</option>"; }).join("") + "</select>" +
        '<select data-rvr aria-label="Yıldız"><option value="">Tüm yıldızlar</option><option value="5">Yalnızca 5 yıldız</option><option value="4">4 yıldız ve üzeri</option><option value="neg">Eleştirel (3 ve altı)</option></select>' +
        '<select data-rvs aria-label="Sırala"><option value="rel">Önerilen</option><option value="new">En yeni</option><option value="long">En ayrıntılı</option></select></div>' +
        '<div class="rvtopics"><button class="on" data-rtp="" style="--pc:#FF5B37"><i class="hfti" aria-hidden="true">★</i>Tüm konular <small>' + sel.length + "</small></button>" + RVT.filter(function (x) { return tc[x[0]]; }).map(function (x) { return '<button data-rtp="' + x[0] + '" style="--pc:' + TPC[x[0]][0] + '"><i class="hfti" aria-hidden="true">' + TPC[x[0]][1] + "</i>" + esc(x[1]) + " <small>" + tc[x[0]] + "</small></button>"; }).join("") + "</div>" +
        '<div class="rvcloud"><span>Bu yorumlarda en çok geçenler</span>' + kwc.map(function (k) { var w = .78 + k[2] / mxk * .55; return '<button data-rkw="' + esc(k[0]) + '" style="font-size:' + w.toFixed(2) + 'em">' + esc(k[1]) + "<small>" + k[2] + "</small></button>"; }).join("") + "</div>" +
        '<p class="count" data-rvcount></p><div class="rvgrid" data-rvgrid>' + cards + '</div><div class="empty hidden" data-rvempty>Bu süzgeçlerle yorum bulunamadı. Bir filtreyi kaldırmayı deneyin.</div>' +
        '<p style="text-align:center;margin:22px 0 0"><button class="btn ghost" data-rvmore>Daha fazla yorum göster</button></p></div></div></section>';
    }

    function statBand() {
      var cats = {}; items.forEach(function (it) { cats[it.c] = (cats[it.c] || 0) + 1; });
      var catTop = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).slice(0, 3);
      var icAll = []; ilList.forEach(function (I) { Object.keys(I.ic).forEach(function (k) { icAll.push([I, I.ic[k]]); }); });
      icAll.sort(function (a, b) { return b[1].items.length - a[1].items.length; });
      var sizes = icAll.map(function (x) { return x[1].items.length; }).sort(function (a, b) { return a - b; }), med = sizes[Math.floor(sizes.length / 2)];
      var nAll = 0, sum = 0, n5 = 0, n1 = 0; items.forEach(function (it) { (it.rv || []).forEach(function (r) { nAll++; sum += r.r; if (r.r === 5) n5++; if (r.r === 1) n1++; }); });
      var il100 = ilList.filter(function (I) { return I.items.length >= 100; }).length, top3 = ilList.slice(0, 3).reduce(function (a, I) { return a + I.items.length; }, 0);
      var cards = [
        [fmt(items.length), "Listelenen kurs", fmt(cats[catTop[0]]) + " dil okulu, " + fmt(cats[catTop[1]]) + " İngilizce dil okulu ve " + fmt(cats[catTop[2]]) + " eğitim kurumu tek listede.",
          "Listelenen kurs sayısı, Google Haritalar'daki " + fmt(DATA.total || items.length) + " kaydın ayıklanmış halidir. Sürücü kursu, cami, üniversite bölümü ve yalnızca başka dil öğreten " + fmt((DATA.total || items.length) - items.length) + " kayıt çıkarıldı.", href("/ingilizce-kursu/"), "Tüm kursları gör"],
        [ilList.length, "İl", il100 + " ilde 100'den fazla kurs var, İstanbul " + fmt(ilList[0].items.length) + " kursla ilk sırada.",
          "İl sayısı Türkiye'nin 81 ilinin tamamını kapsar. İlk 3 il (" + ilList.slice(0, 3).map(function (I) { return I.name; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + ") toplam kursların yüzde " + Math.round(top3 / items.length * 100) + "'ini barındırır.", anchor("/", "harita"), "Haritada gör"],
        [fmt(nIlce), "İlçe", "En kalabalık ilçe " + icAll[0][1].name + ", " + icAll[0][0].name + " içinde " + icAll[0][1].items.length + " kursla öne çıkar.",
          "İlçe bilgisi kursun kendi adresinden okunur. Bir ilçede ortanca " + med + " kurs bulunur, " + icAll.filter(function (x) { return x[1].items.length >= 20; }).length + " ilçede 20 ve üzeri kurs vardır.", href(pIc(icAll[0][0], icAll[0][1])), icAll[0][1].name + " kursları"],
        [fmt(nAll), "Yorum örneği", "Örnek yorumların ortalaması " + dec(sum / nAll) + " yıldız, yüzde " + Math.round(n5 / nAll * 100) + "'i 5 yıldızlı.",
          "Yorum örnekleri kursların Google profillerinden seçilmeden alınır. " + fmt(n1) + " tanesi 1 yıldızlıdır ve bu yorumlar da gizlenmeden gösterilir.", anchor("/", "one-cikan"), "En yüksek puanlılar"]
      ];
      /* hover panels: yearly chart from review sample dates + table */
      var REF = new Date(2026, 9, 15), Y0 = 2016, Y1 = 2026, YRS = []; for (var yy = Y0; yy <= Y1; yy++) YRS.push(yy);
      function rvY(d) { var n = rvDays(d); if (n >= 9999) return null; var y = new Date(REF.getTime() - n * 864e5).getFullYear(); return y < Y0 ? Y0 : y; }
      var rvByY = {}, rvSumY = {}, firstY = {}, ilY = {}, icY = {};
      YRS.forEach(function (y) { rvByY[y] = 0; rvSumY[y] = 0; ilY[y] = {}; icY[y] = {}; });
      items.forEach(function (it) { var f = null; (it.rv || []).forEach(function (r) { var y = rvY(r.d); if (y == null) return; rvByY[y]++; rvSumY[y] += r.r; ilY[y][it.ils] = 1; icY[y][it.ils + "/" + it.ics] = 1; if (f == null || y < f) f = y; }); if (f != null) firstY[f] = (firstY[f] || 0) + 1; });
      var cum = 0, cumY = YRS.map(function (y) { cum += firstY[y] || 0; return cum; });
      function kf(v) { return v >= 10000 ? Math.round(v / 1000) + "b" : v >= 1000 ? (v / 1000).toFixed(1).replace(".", ",") + "b" : String(v); }
      function chart(vals, cap, tipf) {
        var W = 340, H = 124, pb = 18, pt = 16, n = vals.length, bw = W / n, mx = Math.max.apply(null, vals) || 1, s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(cap) + '">';
        vals.forEach(function (v, i) {
          var h = Math.max(v ? 2 : 0, (H - pb - pt) * v / mx), x = i * bw + 3, w = bw - 6, y = H - pb - h, cx = (x + w / 2).toFixed(1);
          s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3"' + (i === n - 1 ? ' class="cur"' : "") + "><title>" + esc(tipf(i, v)) + "</title></rect>";
          if (v) s += '<text class="v" x="' + cx + '" y="' + (y - 4).toFixed(1) + '">' + kf(v) + "</text>";
          s += '<text x="' + cx + '" y="' + (H - 4) + '">' + (i ? "'" : "≤") + String(YRS[i]).slice(2) + "</text>";
        });
        return s + "</svg>";
      }
      function avgSc(list) { var s = 0, n = 0; list.forEach(function (it) { if (it.nr) { s += it.sc; n++; } }); return n ? dec(s / n) : "yok"; }
      function tbl(head, rows) { return '<table class="sht"><thead><tr>' + head.map(function (h, i) { return "<th" + (i ? ' class="n"' : "") + ">" + h + "</th>"; }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return "<td" + (i ? ' class="n"' : "") + ">" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
      var NOTE = "Yıl, Google yorumundaki göreli tarih etiketinden Ekim 2026'ya göre hesaplanır ve yaklaşıktır. 2016 ve öncesi ilk çubukta toplanır.";
      function panel(h, cap, svg, table, note) { return '<div class="shov" role="tooltip"><div class="shh">' + h + "</div>" + svg + '<p class="shc">' + cap + "</p>" + table + '<p class="shn">' + note + "</p></div>"; }
      var catAll = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).slice(0, 6);
      var lastIdx = YRS.length - 1;
      var panels = [
        panel("Kurs listesinin yıllara göre birikimi", "İlk yorum örneğini aldığı yıla göre birikimli kurs sayısı. " + fmt(cumY[lastIdx]) + " kursun en az 1 yorum örneği var.",
          chart(cumY, "Birikimli kurs sayısı", function (i, v) { return YRS[i] + " sonunda " + fmt(v) + " kurs, o yıl eklenen " + fmt(firstY[YRS[i]] || 0); }),
          tbl(["Kategori", "Kurs", "Pay", "Puan"], catAll.map(function (c) { var l = items.filter(function (it) { return it.c === c; }); return [esc(c), fmt(l.length), "%" + Math.round(l.length / items.length * 100), avgSc(l)]; })), NOTE),
        panel("Yorum alan il sayısı", "Her yıl en az 1 yorum örneği alan kursu bulunan il sayısı. Tabloda kurs sayısına göre ilk 8 il.",
          chart(YRS.map(function (y) { return Object.keys(ilY[y]).length; }), "Yorum alan il sayısı", function (i, v) { return YRS[i] + " yılında " + v + " il"; }),
          tbl(["İl", "Kurs", "İlçe", "Puan"], ilList.slice(0, 8).map(function (I) { return [esc(I.name), fmt(I.items.length), Object.keys(I.ic).length, avgSc(I.items)]; })), NOTE),
        panel("Yorum alan ilçe sayısı", "Her yıl en az 1 yorum örneği alan kursu bulunan ilçe sayısı. Tabloda en kalabalık 8 ilçe.",
          chart(YRS.map(function (y) { return Object.keys(icY[y]).length; }), "Yorum alan ilçe sayısı", function (i, v) { return YRS[i] + " yılında " + v + " ilçe"; }),
          tbl(["İlçe", "İl", "Kurs", "Puan"], icAll.slice(0, 8).map(function (x) { return [esc(x[1].name), esc(x[0].name), x[1].items.length, avgSc(x[1].items)]; })), "Ortanca ilçede " + med + " kurs var. " + NOTE),
        panel("Yıllara göre yorum örneği", "Yıla göre yorum örneği sayısı. Çubuğun üzerine gelince o yılın ortalama puanı görünür.",
          chart(YRS.map(function (y) { return rvByY[y]; }), "Yıllara göre yorum örneği", function (i, v) { var y = YRS[i]; return y + " yılında " + fmt(v) + " yorum" + (v ? ", ortalama " + dec(rvSumY[y] / v) + " yıldız" : ""); }),
          tbl(["Yıldız", "Yorum", "Pay"], [5, 4, 3, 2, 1].map(function (k) { var c = 0; items.forEach(function (it) { (it.rv || []).forEach(function (r) { if (r.r === k) c++; }); }); return ["★".repeat(k), fmt(c), "%" + Math.round(c / nAll * 100)]; })), NOTE)
      ];
      var SHCSS = '<style>.statband,.statband .wrap,.statband .stats{overflow:visible}.statband{position:relative;z-index:30}.stats .stat{position:relative;outline:0}.stats .stat:focus-visible{box-shadow:0 0 0 2px #FFB547}' +
        '.stat .shov{position:absolute;left:0;top:calc(100% + 12px);width:min(410px,92vw);z-index:60;background:#0B1426;border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:16px 18px 14px;box-shadow:0 28px 60px -18px rgba(0,0,0,.75);color:#E2E8F0;opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .2s,transform .2s,visibility .2s;pointer-events:none;text-align:left;font-size:13px;line-height:1.45}' +
        '.stat .shov::before{content:"";position:absolute;left:0;right:0;top:-14px;height:14px}.stat:hover .shov,.stat:focus-within .shov{opacity:1;visibility:visible;transform:none;pointer-events:auto}' +
        '.stats .stat:nth-child(3) .shov,.stats .stat:nth-child(4) .shov{left:auto;right:0}' +
        '.stat .shov .shh{font-weight:800;font-size:14.5px;color:#fff;margin:0 0 8px}.stat .shov svg{display:block;width:100%;height:auto}.stat .shov rect{fill:#FFB547;opacity:.5;transition:opacity .15s}.stat .shov rect.cur,.stat .shov rect:hover{opacity:1}' +
        '.stat .shov svg text{font-size:10px;font-weight:700;fill:#8FA0BE;text-anchor:middle}.stat .shov svg text.v{fill:#fff}' +
        '.stat .shov .shc{font-size:12.5px;color:#B9C4D8;margin:6px 0 0}.stat .shov .shn{font-size:11.5px;color:#7F8DA6;margin:10px 0 0}' +
        '.stat .shov .sht{width:100%;border-collapse:collapse;margin-top:10px;font-size:13px}.stat .shov .sht th{color:#8FA0BE;font-weight:700;font-size:11.5px;text-align:left;padding:4px 6px;border-bottom:1px solid rgba(255,255,255,.14)}.stat .shov .sht td{padding:5px 6px;border-bottom:1px solid rgba(255,255,255,.06);color:#E2E8F0}.stat .shov .sht .n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}' +
        '@media (hover:none),(max-width:680px){.stat .shov{position:static;width:auto;margin-top:14px;display:none;opacity:1;visibility:visible;transform:none;pointer-events:auto;box-shadow:none}.stat:focus-within .shov{display:block}}</style>';
      return '<div class="statband">' + SHCSS + '<div class="wrap"><div class="stats">' + cards.map(function (c, i) {
        return '<div class="stat" tabindex="0"><div class="row" style="justify-content:space-between"><span class="sl">' + c[1] + "</span>" + tip(c[3]) + "</div><b>" + c[0] + "</b><p>" + esc(c[2]) + '</p><a class="sa" ' + c[4] + ">" + c[5] + " →</a>" + panels[i] + "</div>";
      }).join("") + "</div></div></div>";
    }

    function home() {
      var qual = items.filter(function (it) { return it.nr >= 3 && it.sc >= 4.6 && it.w && it.h; }).sort(byRec);
      var pool = [], inPool = {}, top = [], usedIl = {};
      function add(it) { if (!inPool[it.key]) { inPool[it.key] = 1; pool.push(it); } }
      qual.forEach(function (it) { if (top.length < 8 && !usedIl[it.ils]) { usedIl[it.ils] = 1; top.push(it); add(it); } });
      tagOrder.forEach(function (t) { var src = qual.filter(function (it) { return it.t.indexOf(t) > -1; }); if (src.length < 8) src = src.concat(items.filter(function (it) { return it.nr && it.sc >= 4.5 && it.t.indexOf(t) > -1 && src.indexOf(it) < 0; }).sort(byRec)); src.slice(0, 8).forEach(add); });
      ilList.slice(0, 8).forEach(function (I) { var src = qual.filter(function (it) { return it.ils === I.s; }); if (src.length < 8) src = src.concat(I.items.filter(function (it) { return it.nr && src.indexOf(it) < 0; }).sort(byRec)); src.slice(0, 8).forEach(add); });
      pool.sort(byRec);
      var ftags = tagOrder.filter(function (t) { return pool.filter(function (it) { return it.t.indexOf(t) > -1; }).length >= 4; }).slice(0, 6);
      var fil = ilList.filter(function (I) { return pool.some(function (it) { return it.ils === I.s; }); });
      var fmeta = { mode: mode, all: raw("/ingilizce-kursu/"), tagU: {}, ilU: {}, ilName: {} };
      tagOrder.forEach(function (t) { fmeta.tagU[t] = raw(pTag(t)); }); fil.forEach(function (I) { fmeta.ilU[I.s] = raw(pIl(I)); fmeta.ilName[I.s] = I.name; });

      var nWe = items.filter(function (it) { return it.we; }).length, nWeb = items.filter(function (it) { return it.w; }).length, nH = items.filter(function (it) { return it.h; }).length;
      var n1 = 0, nAll = 0; items.forEach(function (it) { (it.rv || []).forEach(function (r) { nAll++; if (r.r === 1) n1++; }); });
      var icAll = []; ilList.forEach(function (I) { Object.keys(I.ic).forEach(function (k) { icAll.push([I, I.ic[k]]); }); });
      icAll.sort(function (a, b) { return b[1].items.length - a[1].items.length; });
      function cnt(I, f) { return I.items.filter(f).length; }
      var big = ilList.slice(0, 4);

      var quotes = [], qIl = {};
      items.slice().sort(byRec).forEach(function (it) {
        if (quotes.length >= 4 || qIl[it.ils] || !it.rv) return;
        var r = it.rv.find(function (r) { return r.r === 5 && r.t.length > 110 && r.t.length < 300 && !/…$/.test(r.t) && !/⭐/.test(r.t); });
        if (r) { qIl[it.ils] = 1; quotes.push([r, it]); }
      });
      var ieltsIl = ilList.map(function (I) { return [I, cnt(I, function (it) { return it.t.indexOf("ielts") > -1; })]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
      var faqG = [
        ["Genel", [
          ["İngilizce Kursları hangi kursları listeler?", "İngilizce Kursları, Türkiye'nin " + ilList.length + " ilinde Google Haritalar'da İngilizce dil kursu olarak görünen " + fmt(items.length) + " kurum ve eğitim merkezini listeler. Sürücü kursları, camiler, üniversite bölümleri ve yalnızca başka bir dil öğreten okullar listeden çıkarılır."],
          ["İngilizce Kursları kaç il ve ilçeyi kapsar?", "İngilizce Kursları " + ilList.length + " ili ve " + fmt(nIlce) + " ilçeyi kapsar. En çok kurs " + ilList.slice(0, 3).map(function (I) { return I.name + " (" + fmt(I.items.length) + ")"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " illerindedir."],
          ["İngilizce Kursları'nı kullanmak ücretli mi?", "İngilizce Kursları'nda kurs aramak, filtrelemek ve karşılaştırmak ücretsizdir ve üyelik gerektirmez. Ücret ve kayıt koşullarını doğrudan kursun kendisi belirler."],
          ["Bilgiler ne kadar güncel?", "Kurs adı, adresi, telefonu, web sitesi ve çalışma saatleri Ekim 2026 itibarıyla Google Haritalar'daki herkese açık profillerden derlenmiştir. İlçe bilgisi kursun kendi adresinden okunur."]]],
        ["Puan ve yorumlar", [
          ["Kart üzerindeki puan neyi gösterir?", "Kart üzerindeki puan, kurs sayfasında gösterilen Google yorum örneklerinin ortalamasıdır. Kursun Google profilindeki toplam puanı ve yorum sayısı farklı olabilir, bu yüzden puanın yanında kaç yorum örneğine dayandığı yazılır."],
          ["Olumsuz yorumlar neden gösteriliyor?", "Yorumlar seçilmeden kursun Google profilinden alınır. " + fmt(nAll) + " yorum örneğinin " + fmt(n1) + " tanesi 1 yıldızlıdır ve bu yorumlar da diğerleri gibi tarihleriyle gösterilir."],
          ["Yorum örneği olmayan kurslar nasıl sıralanır?", "Yorum örneği olmayan kurslar önerilen sıralamada çalışma saati bilgisi, web sitesi ve program etiketi sayısına göre yer alır. Örnek puana göre sıralamada bu kurslar listenin sonuna düşer."]]],
        ["Çalışma saatleri", [
          ["Şimdi açık etiketi nasıl hesaplanır?", "Şimdi açık etiketi, kursun Google profilindeki haftalık çalışma saatlerini Türkiye saatiyle (UTC+3) karşılaştırarak sayfayı açtığınız anda hesaplanır. " + fmt(nH) + " kursun saat bilgisi kayıtlıdır."],
          ["Hafta sonu açık İngilizce kursu bulabilir miyim?", fmt(nWe) + " kurs cumartesi veya pazar günü açıktır. İl ve ilçe sayfalarında Hafta sonu açık filtresiyle bu kursları ayırabilirsiniz."],
          ["Resmi tatillerde kurslar açık mı?", "Resmi tatillerde kursların saatleri değişebilir ve Google profillerinde 29 Ekim gibi günler için ayrı not düşülür. Gitmeden önce kursu telefonla aramak en güvenli yoldur."]]],
        ["Programlar", [
          ["Hangi programlar için kurs bulabilirim?", "Program sayfaları " + tagOrder.map(function (t) { return TAGS[t] + " (" + tagCount[t] + ")"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " başlıklarında kursları gruplar."],
          ["Program etiketi nasıl atanır?", "Program etiketi, kurs adında veya öğrenci yorumlarında ilgili programın geçmesiyle atanır. Etiket bir programın varlığına işaret eder, güncel program takvimini kursa sormak gerekir."],
          ["IELTS hazırlık veren kursları nasıl bulurum?", "IELTS hazırlık veren " + (tagCount.ielts || 0) + " kurs IELTS program sayfasında listelenir. En çok IELTS kursu " + ieltsIl.map(function (x) { return x[0].name + " (" + x[1] + ")"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " illerindedir."]]],
        ["Kurs seçimi", [
          ["Doğru İngilizce kursunu nasıl seçerim?", "Doğru İngilizce kursu hedefinize, seviyenize ve programınıza uyan kurstur. Aynı ilçedeki kursları yan yana koyun, çalışma saatlerinin size uyduğuna bakın, yorumların tarihini kontrol edin ve kursa seviye tespit sınavı yapıp yapmadığını sorun."],
          ["Kursu aramadan önce hangi bilgileri hazırlamalıyım?", "Kursu aramadan önce mevcut seviyenizi, hedef sınavınızı ve puanınızı, uygun gün ve saatlerinizi ve bütçenizi hazırlayın. Grup mevcudu, ders saati sayısı ve deneme dersi olup olmadığı en çok fark yaratan sorulardır."],
          ["Online mı yüz yüze mi İngilizce kursu seçmeliyim?", "Yüz yüze kurs konuşma pratiği ve düzen arayanlara, online kurs zamanı kısıtlı olanlara uygundur. Online ders veren " + (tagCount.online || 0) + " kurs Online ders program sayfasında listelenir."]]]
      ];
      (function () {
        var G = {}; faqG.forEach(function (g) { G[g[0]] = g[1]; });
        var pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
        var join = function (a) { return a.length > 1 ? a.slice(0, -1).join(", ") + " ve " + a[a.length - 1] : a.join(""); };
        var link = function (path, txt) { return "<a " + href(path) + ">" + esc(txt) + "</a>"; };
        var cats = {}; items.forEach(function (it) { cats[it.c] = (cats[it.c] || 0) + 1; });
        var catTop = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).slice(0, 4);
        var sum = 0, n5 = 0; items.forEach(function (it) { (it.rv || []).forEach(function (r) { sum += r.r; if (r.r === 5) n5++; }); });
        var noRv = items.filter(function (it) { return !it.nr; }).length;
        var ilSc = ilList.map(function (I) { var s = 0, n = 0; I.items.forEach(function (it) { (it.rv || []).forEach(function (r) { s += r.r; n++; }); }); return [I, n ? s / n : 0, n]; }).filter(function (x) { return x[2] >= 30; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
        var sat = items.filter(function (it) { return it.h && it.h[5] && it.h[5].length; }).length, sun = items.filter(function (it) { return it.h && it.h[6] && it.h[6].length; }).length;
        var multi = items.filter(function (it) { return it.t.length >= 2; }).length;
        if (G["Genel"]) G["Genel"].push(
          ["Dil okulu, İngilizce dil okulu ve eğitim kurumu arasında ne fark var?", "Kategori, kursun Google profilinde kendisi için seçtiği işletme türüdür. Listede en çok " + join(catTop.map(function (c) { return esc(c) + " (" + fmt(cats[c]) + ")"; })) + " kategorileri bulunur. Kategori kursun kalitesini değil türünü gösterir, bu yüzden aynı ilçedeki farklı kategorilerdeki kursları birlikte karşılaştırmak en doğru sonucu verir."],
          ["Kurslar listeye hangi ölçüte göre alınır veya çıkarılır?", "Liste, Google Haritalar'daki " + fmt(DATA.total || items.length) + " kaydın ayıklanmasıyla oluşur. Sürücü kursu, cami, üniversite bölümü ve yalnızca başka bir dil öğreten " + fmt((DATA.total || items.length) - items.length) + " kayıt çıkarılır, geriye İngilizce eğitimi veren " + fmt(items.length) + " kurs kalır."],
          ["İl ve ilçe sayfaları neyi gösterir?", "İl ve ilçe sayfaları o bölgedeki kursları tek listede toplar ve çalışma saati, program, hafta sonu ve web sitesi filtreleriyle daraltır. En kalabalık ilçeler " + join(icAll.slice(0, 5).map(function (x) { return link(pIc(x[0], x[1]), x[1].name + ", " + x[0].name) + " (" + x[1].items.length + ")"; })) + " olarak sıralanır."]
        );
        if (G["Genel"] && CONTACT) G["Genel"].push(["Listede olmayan bir kursu nasıl ekletebilirim?", "Listede olmayan bir kurs, Google Haritalar profilindeki adı ve adresiyle birlikte " + CONTACT + " adresine yazılarak bildirilir. Bilgiler herkese açık profilden doğrulandıktan sonra kurs ilgili il ve ilçe sayfasına eklenir."]);
        if (G["Puan ve yorumlar"]) G["Puan ve yorumlar"].push(
          ["Yorum örneklerinin ortalama puanı kaç?", fmt(nAll) + " yorum örneğinin ortalaması " + dec(sum / (nAll || 1)) + " yıldızdır ve yüzde " + pct(n5, nAll) + "'i 5 yıldızlıdır. 1 yıldızlı " + fmt(n1) + " yorum da ortalamaya dahildir, yani puan yalnızca olumlu yorumlardan hesaplanmaz."],
          ["Hangi illerde örnek puan en yüksek?", "En az 30 yorum örneği olan iller arasında en yüksek ortalama " + join(ilSc.map(function (x) { return link(pIl(x[0]), x[0].name) + " (" + dec(x[1]) + ", " + x[2] + " yorum)"; })) + " illerindedir. Az yorumu olan illerde ortalama tek bir yorumla hızla değiştiği için bu illerin sıralaması daha güvenilirdir."],
          ["Kaç kursun hiç yorum örneği yok?", fmt(noRv) + " kursun, yani listenin yüzde " + pct(noRv, items.length) + "'inin veri setinde yorum örneği yoktur. Bu kurslar puana göre sıralamada sona düşer, önerilen sıralamada ise çalışma saati, web sitesi ve program bilgisi ağırlık taşır."],
          ["Yorumları konuya ve şehre göre nasıl süzerim?", "Ana sayfadaki yorum bölümü yorumları konuşma pratiği, sınav başarısı, öğretmenler, seviye ilerlemesi, online ders, birebir ders, çocuklar ve ortam konularına ayırır. Şehir, yıldız ve kelime aramasıyla yalnızca eleştirel yorumlar da ayrıca listelenebilir."]
        );
        if (G["Çalışma saatleri"]) G["Çalışma saatleri"].push(
          ["Kaç kurs cumartesi, kaç kurs pazar açık?", fmt(sat) + " kurs cumartesi, " + fmt(sun) + " kurs pazar günü açıktır. Hafta sonu en az 1 gün açık olan " + fmt(nWe) + " kurs, saat bilgisi kayıtlı kursların yüzde " + pct(nWe, nH) + "'ine karşılık gelir."],
          ["Çalışma saati bilgisi olmayan kurslar nasıl gösterilir?", fmt(items.length - nH) + " kursun Google profilinde saat bilgisi yoktur. Bu kursların kartında saat bilgisi olmadığı yazar ve Şimdi açık filtresinde listelenmezler, bu yüzden gitmeden önce telefonla teyit etmek gerekir."],
          ["Akşam veya iş çıkışı ders veren kursu nasıl bulurum?", "Akşam dersi veren kurs, kartındaki bugünkü kapanış saatine ve kurs sayfasındaki haftalık saat tablosuna bakılarak bulunur. Kapanış saati akşam saatlerine uzanan kurslar iş çıkışı grupları için uygundur, grup saatini ise kursa sormak gerekir."]
        );
        if (G["Programlar"]) G["Programlar"].push(
          ["Hangi ilde hangi program en yaygın?", tagOrder.slice(0, 6).map(function (t) { var st = tagStats(t); return esc(TAGS[t]) + " için " + (st.top[0] ? link(pIl(st.top[0][0]), st.top[0][0].name) + " (" + st.top[0][1] + " kurs)" : "veri yok"); }).join(", ") + " ilk sıradadır."],
          ["Birden fazla programı olan kurs var mı?", fmt(multi) + " kurs, yani listenin yüzde " + pct(multi, items.length) + "'i en az 2 program etiketi taşır. IELTS ve TOEFL hazırlığını aynı çatı altında veren bir kurs, her iki program sayfasında da listelenir."],
          ["Program sayfalarında neler var?", "Her program sayfası sınavın temel bilgisini, programdaki kurs sayısını, en çok kurs bulunan illeri, hafta sonu açık kurs oranını ve örnek puan ortalamasını gösterir. " + join(tagOrder.slice(0, 4).map(function (t) { return link(pTag(t), TAGS[t]); })) + " en kalabalık program sayfalarıdır."]
        );
        if (G["Kurs seçimi"]) G["Kurs seçimi"].push(
          ["Kursları yan yana nasıl karşılaştırırım?", "Kurslar, Nasıl çalışır bölümündeki kısa liste aracında karşılaştırılır. Kurs, il veya ilçe adı yazıp en fazla 3 kursu eklersiniz, tablo örnek puan, yorum sayısı, program, hafta sonu ve web sitesi ölçütlerinde önde olan kursu 👑 ile işaretler."],
          ["Web sitesi olan kursu seçmek neden önemli?", fmt(nWeb) + " kursun, yani yüzde " + pct(nWeb, items.length) + "'inin web sitesi vardır. Web sitesi, ders programını, ücret politikasını ve öğretmen kadrosunu kursu aramadan önce incelemeyi sağlar."],
          ["Deneme dersi ve seviye tespit sınavı istemeli miyim?", "Deneme dersi ve seviye tespit sınavı, kursun sınıf mevcudunu, öğretmenini ve sizi hangi kura yerleştireceğini kayıt olmadan görmenin en kısa yoludur. Kurs bunları sunmuyorsa grup mevcudunu ve haftalık ders saatini yazılı olarak sormak gerekir."]
        );
      })();

      var ben = function (cls, icon, title, num, numTxt, p, links) {
        return '<article class="ben ' + cls + '"><div class="row" style="justify-content:space-between;align-items:flex-start"><div class="ic">' + icon + '</div><div class="num">' + num + "<small>" + numTxt + "</small></div></div><h3>" + title + "</h3><p>" + p + '</p><div class="flinks">' + links + "</div></article>";
      };
      var fl = function (attr, txt, n) { return '<a class="flink" ' + attr + ">" + esc(txt) + (n != null ? " <b>" + fmt(n) + "</b>" : "") + " →</a>"; };
      /* program hover panels shown inside the dark card */
      var benP = tagOrder.map(function (t) {
        var P = PROG[t] || { em: "", c: "#FF5B37" }, st = tagStats(t), list = items.filter(function (it) { return it.t.indexOf(t) > -1; });
        var web = list.filter(function (it) { return it.w; }).length, nr = list.reduce(function (a, it) { return a + it.nr; }, 0);
        var icc = {}; list.forEach(function (it) { var k = it.il + "|" + it.ic; icc[k] = (icc[k] || 0) + 1; });
        var topIc = Object.keys(icc).sort(function (a, b) { return icc[b] - icc[a]; })[0];
        var best = list.filter(function (it) { return it.nr >= 3; }).sort(byRec)[0] || list.slice().sort(byRec)[0];
        var mx = st.top.length ? st.top[0][1] : 1, share = items.length ? Math.round(st.n / items.length * 100) : 0;
        return '<div class="benp" data-benp="' + t + '" style="--pc:' + P.c + '" aria-hidden="true">' +
          '<div class="bp-h"><span class="bp-em">' + esc(P.em) + '</span><div class="bp-n"><b data-bpn="' + st.n + '">' + fmt(st.n) + "</b><small>" + esc(TAGS[t]) + " kursu</small></div></div>" +
          '<p class="bp-s">Tüm kursların %' + share + " kadarı, " + st.k + " ilde. " + (topIc ? esc(topIc.split("|")[1]) + ", " + esc(topIc.split("|")[0]) + " içinde " + icc[topIc] + " kursla en yoğun ilçe." : "") + "</p>" +
          '<div class="bp-k"><span><b>%' + st.we + "</b>hafta sonu açık</span><span><b>%" + Math.round(web / (st.n || 1) * 100) + "</b>web sitesi var</span><span><b>" + (st.sc ? dec(st.sc) : "Yok") + "</b>örnek puan</span><span><b>" + fmt(nr) + "</b>yorum örneği</span></div>" +
          '<div class="bp-b">' + st.top.slice(0, 3).map(function (x) { return "<div><span>" + esc(x[0].name) + '</span><i><em style="width:' + Math.round(x[1] / mx * 100) + '%"></em></i><b>' + x[1] + "</b></div>"; }).join("") + "</div>" +
          (best ? '<p class="bp-f">Öne çıkan kurs <b>' + esc(shortName(best.n)) + "</b>, " + esc(best.ic) + ", " + esc(best.il) + (best.nr ? " · ★ " + dec(best.sc) + " (" + best.nr + " yorum)" : "") + "</p>" : "") + "</div>";
      }).join("");
      var benCss = '<style>.ben.hasp{position:relative;overflow:hidden}.ben.hasp>*:not(.benp):not(style){transition:opacity .25s}.ben.hasp.peek>*:not(.benp):not(style){opacity:0}' +
        '.benp{position:absolute;inset:0;padding:20px 28px;display:flex;flex-direction:column;gap:9px;overflow:auto;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .3s,transform .3s,visibility .3s;background:radial-gradient(120% 80% at 100% 0%,color-mix(in srgb,var(--pc) 32%,transparent),transparent 62%);color:#E2E8F0}.benp.on{opacity:1;visibility:visible;transform:none}' +
        '.bp-h{display:flex;align-items:center;justify-content:space-between;gap:12px}.bp-em{display:inline-grid;place-items:center;min-width:40px;height:40px;padding:0 8px;border-radius:12px;background:var(--pc);color:#fff;font-weight:800;font-size:15px}' +
        '.bp-n{text-align:right}.bp-n b{display:block;font-family:var(--fh);font-size:34px;line-height:1;color:#fff;font-variant-numeric:tabular-nums}.bp-n small{color:#B9C4D8;font-size:13px;font-weight:600}.bp-s{margin:0;font-size:14px;line-height:1.45;color:#B9C4D8}' +
        '.bp-k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.bp-k span{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:6px 10px;font-size:11.5px;color:#9AA7BD;font-weight:600;line-height:1.3}.bp-k b{display:block;font-size:17px;color:#fff;font-family:var(--fh)}' +
        '.bp-b{display:grid;gap:3px}.bp-b div{display:grid;grid-template-columns:96px 1fr 40px;gap:10px;align-items:center;font-size:13px}.bp-b i{height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}.bp-b em{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--pc),#FFB547);transform:scaleX(0);transform-origin:left;transition:transform .7s cubic-bezier(.2,1,.3,1) .1s}.benp.on .bp-b em{transform:scaleX(1)}.bp-b b{text-align:right;color:#fff}' +
        '.bp-f{margin:auto 0 0;font-size:13px;color:#9AA7BD}.bp-f b{color:#fff}.flink.bt-on{border-color:var(--acc);box-shadow:0 0 0 3px rgba(255,91,55,.15)}' +
        '@media (max-width:680px){.bp-k{grid-template-columns:repeat(2,1fr)}.benp{padding:20px}}@media (prefers-reduced-motion:reduce){.benp,.bp-b em{transition:none}}</style>';

      var html = '<section class="hero">' + heroMap() + '<div class="wrap"><span class="pill"><i></i>' + ilList.length + " ilde " + fmt(items.length) + " İngilizce kursu tek listede</span>" +
        "<h1>En İyi İngilizce Kursunu<br><em>Kolayca Bulun</em></h1>" +
        '<p class="sub">İngilizce kursları ' + ilList.length + " il ve " + fmt(nIlce) + " ilçede listelenir. Çalışma saatlerini Türkiye saatiyle görün, IELTS, YDS ve konuşma programlarına göre filtreleyin, gerçek Google yorum örneklerini okuyun.</p>" +
        '<form class="sbox" data-search role="search">' + ICON.search.replace("<svg", '<svg class="lead"') + '<input name="q" placeholder="İl, ilçe, kurs adı veya program yazın" aria-label="Kurs ara"><button class="btn" type="submit">Kurs ara</button></form>' +
        '<div class="chips">' + [["Kadıköy İngilizce kursu", "Kadıköy"], ["IELTS hazırlık Ankara", "IELTS Ankara"], ["İzmir çocuklar için İngilizce", "İzmir çocuk"], ["Şimdi açık kurslar Antalya", "Antalya açık"]].map(function (c) { return '<a class="chip" ' + href("/ara/", c[1]) + ">" + esc(c[0]) + "</a>"; }).join("") + "</div>" +
        "</div></section>" + statBand() +

        explorer() +

        '<section id="ozellikler"><div class="wrap"><div class="shead"><div><span class="eyebrow">İngilizce Kursları avantajları</span><h2>Daha akıllı arayın,<br>doğru kursu bugün bulun</h2><p>Her kart bir filtreye açılır. Bağlantıya tıklayınca liste o filtre seçili olarak gelir.</p></div><a class="btn dark" ' + href("/ingilizce-kursu/") + ">Tüm illere göz atın</a></div><div class=\"bento\">" +
        ben("wide dark hasp", ICON.clock, "Şimdi açık mı, değil mi", fmt(nH), "kursun saati kayıtlı", "Çalışma saatleri Türkiye saatiyle anlık hesaplanır. Şimdi açık filtresi yalnızca şu an kapısı açık kursları bırakır.", big.map(function (I) { return fl(hrefP(pIl(I), "filtre=acik"), "Şimdi açık " + I.name); }).join("")).replace(/<\/article>$/, benCss + benP + "</article>") +
        ben("wide", ICON.globe, "Programa göre etiketler", tagOrder.length, "program", "IELTS, TOEFL, YDS ve YÖKDİL, çocuk grupları, birebir ve online ders etiketleri kurs adından ve yorumlardan çıkarılır.", tagOrder.slice(0, 6).map(function (t) { return fl(href(pTag(t)) + ' data-bt="' + t + '"', TAGS[t], tagCount[t]); }).join("")) +
        ben("", ICON.scale, "Aynı ilçede kıyaslayın", fmt(nIlce), "ilçe sayfası", "Her ilçe sayfası o ilçedeki kursları tek listede toplar, kurs sayfaları en yakın rakipleri gösterir.", icAll.slice(0, 4).map(function (x) { return fl(href(pIc(x[0], x[1])), x[1].name, x[1].items.length); }).join("")) +
        ben("", ICON.chat, "Kaynağı belli yorumlar", fmt(nRev), "yorum örneği", "Yorumlar Google profilinden tarihiyle gelir, olumsuzlar gizlenmez. Listeyi örnek puana göre sıralayın.", big.slice(0, 3).map(function (I) { return fl(hrefP(pIl(I), "sirala=puan"), "En yüksek puanlı " + I.name); }).join("")) +
        ben("", ICON.check, "Hafta sonu ve web sitesi", fmt(nWe), "kurs hafta sonu açık", fmt((DATA.total || items.length) - items.length) + " alakasız kayıt ayıklandı. Kalan kursları hafta sonu açık olanlara veya web sitesi olanlara göre daraltın.", big.slice(0, 2).map(function (I) { return fl(hrefP(pIl(I), "filtre=hafta-sonu"), I.name + " hafta sonu", cnt(I, function (it) { return it.we; })); }).join("") + big.slice(0, 2).map(function (I) { return fl(hrefP(pIl(I), "filtre=web"), I.name + " web sitesi olan", cnt(I, function (it) { return it.w; })); }).join("")) +
        "</div></div></section>" +

        '<section style="padding-top:0;padding-bottom:0"><div class="wrap"><div class="band"><div><span class="eyebrow">Sorunuz mu var?</span><h2>Cevaplayalım</h2></div><div class="row" style="position:relative;z-index:1"><a class="btn light" ' + href("/ingilizce-kursu/") + '>Kurslara göz atın</a><a class="btn ghost" ' + anchor("/", "sss") + ">Sık sorulan sorular</a></div></div></div></section>" +

        '<section id="one-cikan"><div class="wrap" data-feat data-fmeta=\'' + esc(JSON.stringify(fmeta)) + '\'><div class="shead"><div><span class="eyebrow">Öne çıkan kurslar</span><h2>Yorum örnekleri en yüksek<br>İngilizce kursları</h2><p>Programa ve ile göre süzün. Seçim en az 3 yorum örneğinin ortalaması, web sitesi ve çalışma saati bilgisine dayanır.</p></div><a class="more" data-fall ' + href("/ingilizce-kursu/") + ">Tüm kursları görün →</a></div>" +
        '<style>.ftabs button[data-ft]{display:inline-flex;align-items:center;gap:8px}.ftabs .fti{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 5px;border-radius:8px;background:var(--pc);color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.2px;box-shadow:0 4px 10px -4px var(--pc)}.ftabs button[data-ft] small{font-size:12px;font-weight:800;color:var(--muted);background:var(--bg);border-radius:999px;padding:2px 8px;font-variant-numeric:tabular-nums}.ftabs button.on small{background:rgba(255,255,255,.18);color:#fff}</style>' +
        '<div class="ftabs" role="tablist"><button class="on" data-ft="" style="--pc:#FF5B37" title="' + pool.length + ' öne çıkan kurs"><span class="fti" aria-hidden="true">★</span>Tümü<small>' + pool.length + "</small></button>" + ftags.map(function (t) { var P = PROG[t] || { em: "", c: "#FF5B37" }, n = pool.filter(function (it) { return it.t.indexOf(t) > -1; }).length; return '<button data-ft="' + t + '" style="--pc:' + P.c + '" title="' + n + " öne çıkan " + esc(TAGS[t]) + ' kursu"><span class="fti" aria-hidden="true">' + esc(P.em) + "</span>" + esc(TAGS[t]) + "<small>" + n + "</small></button>"; }).join("") +
        '<select data-fc aria-label="İl seç"><option value="">Tüm iller</option>' + fil.map(function (I) { return '<option value="' + I.s + '">' + esc(I.name) + "</option>"; }).join("") + "</select></div>" +
        '<div class="grid g4 cards" data-fgrid>' + pool.map(function (it) { return card(it, { attrs: top.indexOf(it) > -1 ? ' data-top="' + top.indexOf(it) + '"' : "" }); }).join("") + '</div><div class="empty hidden" data-fempty>Bu programda bu ilde öne çıkan kurs yok. <a data-fempty-link href="#">İlin tüm kurslarını görün.</a></div></div></section>' +

        progSection() +

        (function () {
          var STEPS = [["Kursu nerede aradığınızı yazın", "İl, ilçe veya semt adıyla başlayın, isterseniz IELTS ya da çocuk grubu gibi bir program ekleyin.", "Yazmaya başlayın"],
            ["Kısa listeyi karşılaştırın", "Kartlarda bugünkü çalışma saati, açık olup olmadığı, program etiketleri ve yorum örneği puanı yan yana durur.", "Sonuçlara bakın"],
            ["Öğrencilerin yazdıklarını okuyun", "Kurs sayfasında yorumlar tarihleriyle ve yıldızlarıyla, olumsuz olanlar dahil gösterilir.", "Puan ve yorum sayısını tartın"],
            ["Kursla iletişime geçin", "Telefon, web sitesi ve Google Haritalar bağlantısı kurs sayfasında açıkça yazılıdır.", "Kazananı açın"]];
          var HWL = items.map(function (it) { return [it.n, it.ic, it.il, it.sc ? +it.sc.toFixed(1) : 0, it.nr, it.t.join(" "), raw(pIt(it)), it.we, it.w ? 1 : 0, +it.rec.toFixed(1)]; });
          var nWeH = items.filter(function (it) { return it.we; }).length, nWebH = items.filter(function (it) { return it.w; }).length;
          var css = '<style>.hwsteps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;list-style:none;margin:0 0 16px;padding:0}.hwsteps .stepc{position:relative;cursor:pointer;overflow:hidden;transition:transform .25s,box-shadow .25s,border-color .25s;border:1px solid var(--line);outline:0}.hwsteps .stepc:focus-visible{box-shadow:0 0 0 3px rgba(255,91,55,.3)}.hwsteps .stepc.on{border-color:var(--acc);box-shadow:0 18px 40px -20px rgba(255,91,55,.5);transform:translateY(-4px)}.hwsteps .stepc.done .no{color:#16A34A}.hwsteps .stepc.done .no::after{content:" ✓";font-size:.55em}' +
            '.hwgo{display:inline-block;margin-top:10px;font-size:12.5px;font-weight:800;color:var(--acc)}.stepc .hwbar{position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--line2)}.stepc .hwbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--acc),var(--amb));transition:width .6s cubic-bezier(.2,1,.3,1)}.stepc.on .hwbar i,.stepc.done .hwbar i{width:100%}.hwnav{display:none}' +
            '.hwplay{background:#fff;border:1px solid var(--line);border-radius:28px;padding:22px;box-shadow:var(--sh)}.hwtop{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.hwtop .hsrch{flex:1 1 320px;max-width:none}.hwchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.hwchips button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 12px;font:inherit;font-size:13.5px;font-weight:700;color:var(--ink2);cursor:pointer;display:inline-flex;align-items:center;transition:all .15s}.hwchips button:hover{border-color:var(--acc)}.hwchips button.on{background:var(--ink);color:#fff;border-color:var(--ink)}' +
            '.hwsug{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;font-size:13px;color:var(--muted);align-items:center;font-weight:600}.hwsug button{border:0;background:var(--bg);border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;font-weight:700;color:var(--acc);cursor:pointer}.hwcount{margin:14px 0 8px;font-size:13.5px;font-weight:700;color:var(--muted)}' +
            '.hwres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.hwr{border:1px solid var(--line);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:6px;background:var(--bg);animation:rise .35s cubic-bezier(.2,1,.3,1) backwards;min-width:0;transition:border-color .2s,box-shadow .2s}.hwr h4{margin:0;font-size:15px;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.hwr .m{font-size:12.5px;color:var(--muted)}.hwr .b{display:flex;flex-wrap:wrap;gap:4px}.hwr .b span{font-size:11px;font-weight:700;border-radius:999px;padding:2px 8px;background:#fff;border:1px solid var(--line)}' +
            '.hwr .a{display:flex;gap:6px;margin-top:auto;padding-top:4px;align-items:center}.hwr .a button{border:0;border-radius:999px;padding:9px 13px;font:inherit;font-size:12.5px;font-weight:800;background:var(--ink);color:#fff;cursor:pointer}.hwr .a button.on{background:#16A34A}.hwr .a a{margin-left:auto;font-size:12.5px;font-weight:800;color:var(--acc);text-decoration:none}.hwr.pick{border-color:#16A34A;box-shadow:0 0 0 2px rgba(22,163,74,.18)}' +
            '.hwcmp{margin-top:18px}.hwcmpw{overflow-x:auto}.hwct{width:100%;border-collapse:collapse;font-size:14px;min-width:520px}.hwct th,.hwct td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}.hwct thead th{font-size:14.5px;line-height:1.3}.hwct tbody th{font-size:12.5px;color:var(--muted);font-weight:700;white-space:nowrap}.hwct td.win{background:#ECFDF3;font-weight:800}.hwct td.win::after{content:" 👑"}.hwx{border:0;background:none;color:var(--muted);cursor:pointer;font:inherit;font-size:12px;font-weight:700;padding:4px 0}.hwverd{margin:12px 0 0;padding:12px 14px;border-radius:14px;background:#FFF4EC;font-size:14.5px}' +
            '@media (max-width:860px){.hwsteps{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin:0 -22px 8px;padding:6px 22px 12px;scrollbar-width:none}.hwsteps::-webkit-scrollbar{display:none}.hwsteps .stepc{flex:0 0 80%;scroll-snap-align:center}.hwnav{display:flex;justify-content:center;gap:10px;align-items:center;margin-bottom:14px}.hwnav button{width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:18px;cursor:pointer;color:var(--ink)}.hwdots{display:flex;gap:6px}.hwdots i{width:8px;height:8px;border-radius:99px;background:var(--line);transition:width .3s,background .3s}.hwdots i.on{background:var(--acc);width:22px}.hwres{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.hwr{flex:0 0 78%;scroll-snap-align:start}.hwplay{padding:16px;border-radius:22px}}@media (prefers-reduced-motion:reduce){.hwr{animation:none}}</style>';
          return '<section id="nasil-calisir" data-hw>' + css + '<div class="wrap"><div class="shead"><div><span class="eyebrow">Nasıl çalışır</span><h2>Aramadan, aranmaya değer<br>bir kısa listeye</h2><p>4 aşama, hiçbirinde üyelik veya ödeme yok. Aşağıdaki kutuda kendi kısa listenizi hemen kurun, en fazla 3 kursu yan yana koyun.</p></div></div>' +
            '<ol class="steps hwsteps" data-hwsteps>' + STEPS.map(function (s, i) { return '<li class="stepc' + (i ? "" : " on") + '" data-hws="' + i + '" tabindex="0" role="button" aria-label="' + esc(s[0]) + '"><div class="no" aria-hidden="true">0' + (i + 1) + '</div><h3 style="margin-top:10px">' + s[0] + '</h3><p style="color:var(--muted);margin:0">' + s[1] + '</p><span class="hwgo">' + s[2] + ' ↓</span><span class="hwbar" aria-hidden="true"><i></i></span></li>'; }).join("") + "</ol>" +
            '<div class="hwnav"><button type="button" data-hwprev aria-label="Önceki aşama">‹</button><div class="hwdots" aria-hidden="true">' + STEPS.map(function (s, i) { return '<i class="' + (i ? "" : "on") + '"></i>'; }).join("") + '</div><button type="button" data-hwnext aria-label="Sonraki aşama">›</button></div>' +
            '<div class="hwplay"><div class="hwtop"><search class="hsrch">' + ICON.search + '<input type="search" data-hwq autocomplete="off" placeholder="Kurs adı, il veya ilçe yazın, örneğin Kadıköy IELTS" aria-label="Kurs, il veya ilçe ara"></search></div>' +
            '<div class="hwsug">Deneyin' + ["Kadıköy", "Çankaya IELTS", "İzmir çocuk", "Antalya konuşma", "Bursa birebir"].map(function (x) { return '<button type="button" data-hwsq="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") + "</div>" +
            '<div class="hwchips" role="group" aria-label="Program ve filtre">' + tagOrder.map(function (t) { var P = PROG[t] || { em: "", c: "#FF5B37" }; return '<button type="button" data-hwt="' + t + '" style="--pc:' + P.c + '" aria-pressed="false"><i class="hfti" aria-hidden="true">' + esc(P.em) + "</i>" + esc(TAGS[t]) + '<i class="hcnt">' + fmt(tagCount[t] || 0) + "</i></button>"; }).join("") +
            '<button type="button" data-hwf="we" style="--pc:#0EA5A4" aria-pressed="false"><i class="hfti" aria-hidden="true">HS</i>Hafta sonu açık<i class="hcnt">' + fmt(nWeH) + '</i></button><button type="button" data-hwf="w" style="--pc:#2F6FDE" aria-pressed="false"><i class="hfti" aria-hidden="true">WB</i>Web sitesi var<i class="hcnt">' + fmt(nWebH) + "</i></button></div>" +
            '<p class="hwcount" data-hwcount aria-live="polite"></p><div class="hwres" data-hwres></div><div class="hwcmp" data-hwcmp aria-live="polite"></div></div></div>' +
            '<script type="application/json" data-hwdata>' + JSON.stringify({ m: { tags: TAGS }, l: HWL }).replace(/</g, "\\u003c") + "<\/script></section>";
        })() +

        reviewSection() +

        '<section id="sss"><div class="wrap narrow"><div style="text-align:center;margin-bottom:24px"><span class="eyebrow">SSS</span><h2>Sorularınız var mı? Cevapları burada.</h2></div>' + faqTabs(faqG) + "</div></section>" +

        '<section style="padding-top:0"><div class="wrap"><div class="news"><h2>Yeni kurslar ve kampanyalar için bültene abone olun</h2><p style="color:#B9C4D8;margin:0">Şehrinizde açılan yeni İngilizce kurslarını ve sınav dönemi programlarını ayda 1 kez gönderiyoruz.</p><form data-news><input type="email" required placeholder="E-posta adresiniz" aria-label="E-posta"><button class="btn" type="submit">Abone ol</button></form><p data-newsmsg style="margin:10px 0 0;font-size:13px;color:#B9C4D8"></p></div></div></section>';
      return {
        title: "İngilizce Kursları 2026 | " + ilList.length + " İlde " + fmt(items.length) + " Kursu Karşılaştırın",
        desc: "Türkiye'deki " + fmt(items.length) + " İngilizce kursunu il ve ilçeye göre karşılaştırın. Çalışma saatleri, IELTS ve YDS programları, Google yorum örnekleri.",
        html: html,
        schema: [{ "@context": "https://schema.org", "@type": "WebSite", name: BRAND, url: "https://ingilizcekurslari.courses/", potentialAction: { "@type": "SearchAction", target: "https://ingilizcekurslari.courses/ara/?q={search_term_string}", "query-input": "required name=search_term_string" } }, faqSchema(flat(faqG))]
      };
    }

    function allIl() {
      var html = '<header class="phead"><div class="wrap">' + crumbs([["Ana sayfa", "/"], ["İngilizce kursları", null]]) + "<h1>Türkiye'de İngilizce Kursları</h1><p>Türkiye'de İngilizce kursları " + ilList.length + " ile ve " + fmt(nIlce) + " ilçeye dağılan " + fmt(items.length) + " dil kursu ve eğitim merkezinden oluşur. İlinizi seçin, ilçe ve programa göre daraltın.</p></div></header>" +
        '<section><div class="wrap"><div class="shead"><div><h2>En çok kurs bulunan iller</h2></div></div><div class="grid g4">' + ilList.slice(0, 8).map(function (I) {
          var ic = Object.keys(I.ic).map(function (k) { return I.ic[k]; }).sort(function (a, b) { return b.items.length - a.items.length; });
          return '<a class="spec" ' + href(pIl(I)) + "><span>" + esc(I.name) + "<small>" + ic.length + " ilçe, en çok " + esc(ic[0].name) + "</small></span><b>" + fmt(I.items.length) + "</b></a>";
        }).join("") + '</div><h2 style="margin-top:44px">81 il A dan Z ye</h2><div class="grid g4">' +
        ilAlpha.map(function (I) { return '<a class="spec" ' + href(pIl(I)) + "><span>" + esc(I.name) + "</span><b>" + fmt(I.items.length) + "</b></a>"; }).join("") + "</div></div></section>";
      return { title: "Türkiye İngilizce Kursları | 81 İlde " + fmt(items.length) + " Kurs", desc: "81 ildeki İngilizce kurslarını il il inceleyin. Her ilde kurs sayısı, ilçeler ve programlar.", html: html, schema: [crumbSchema([["Ana sayfa", "/"], ["İngilizce kursları", "/ingilizce-kursu/"]])] };
    }

    function ilPage(I) {
      var ics = Object.keys(I.ic).map(function (k) { return I.ic[k]; }).sort(function (a, b) { return b.items.length - a.items.length; });
      var st = stats(I.items);
      var ielts = I.items.filter(function (it) { return it.t.indexOf("ielts") > -1; }).sort(byRec);
      var faqs0 = [
        [de(I.name) + " kaç İngilizce kursu var?", de(I.name) + " " + fmt(I.items.length) + " İngilizce kursu listelenir ve kurslar " + ics.length + " ilçeye dağılır. En çok kurs " + ics.slice(0, 3).map(function (C) { return C.name + " (" + C.items.length + ")"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " ilçelerindedir."],
        [de(I.name) + " IELTS hazırlığı veren İngilizce kursları hangileri?", ielts.length ? de(I.name) + " " + ielts.length + " kursun adında veya yorumlarında IELTS geçer. Öne çıkanlar " + ielts.slice(0, 3).map(function (it) { return it.n; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " kurslarıdır." : de(I.name) + " listelenen kursların adında veya yorumlarında IELTS geçmez. IELTS programını kursa telefonla sormak en doğru yoldur."],
        [de(I.name) + " hafta sonu açık İngilizce kursu var mı?", st.withH ? de(I.name) + " çalışma saati bilinen " + st.withH + " kursun " + st.we + " tanesi cumartesi veya pazar günü açıktır." : de(I.name) + " kursların çalışma saati bilgisi bulunmuyor."],
        [deki(I.name) + " İngilizce kurslarının çalışma saatleri nasıl?", st.open != null ? deki(I.name) + " kurslar hafta içi çoğunlukla " + hm(st.open) + " civarında açılır ve " + hm(st.close) + " civarında kapanır. Bu değerler çalışma saati bilinen " + st.withH + " kursun ortanca değeridir." : deki(I.name) + " kursların çalışma saati bilgisi bulunmuyor."]
      ];
      var tgc = {}; I.items.forEach(function (it) { it.t.forEach(function (t) { tgc[t] = (tgc[t] || 0) + 1; }); });
      var tgs = tagOrder.filter(function (t) { return tgc[t]; });
      var faqG = [["Genel", [faqs0[0]]], ["Programlar", [faqs0[1], [de(I.name) + " hangi İngilizce programları öne çıkıyor?", tgs.length ? de(I.name) + " kurs adlarında ve yorumlarında en çok " + tgs.slice(0, 4).map(function (t) { return TAGS[t] + " (" + tgc[t] + ")"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " programları geçer." : de(I.name) + " kurs adlarında ve yorumlarında program bilgisi geçmez."]]], ["Çalışma saatleri", [faqs0[2], faqs0[3]]]];
      var faqs = flat(faqG);
      var path = pIl(I); CUR = path;
      var cr = [["Ana sayfa", "/"], ["İngilizce kursları", "/ingilizce-kursu/"], [I.name, null]];
      var html = '<header class="phead"><div class="wrap">' + crumbs(cr) + "<h1>" + esc(I.name) + " İngilizce Kursları</h1><p>" + esc(I.name) + " İngilizce kursları " + ics.length + " ilçeye dağılan " + fmt(I.items.length) + " dil kursu ve eğitim merkezinden oluşur. " + fmt(st.we) + " kurs hafta sonu açıktır, " + fmt(st.web) + " kursun web sitesi vardır.</p>" +
        '<div class="pills" style="margin-top:18px">' + ics.slice(0, 14).map(function (C) { return '<a class="chip" style="background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2);color:#fff" ' + href(pIc(I, C)) + ">" + esc(C.name) + " <small>" + C.items.length + "</small></a>"; }).join("") + "</div></div></header>" +
        listing(I.items, { ilce: ics }) +
        '<section><div class="wrap narrow"><h2>' + esc(I.name) + " İngilizce kursları hakkında sık sorulanlar</h2>" + faqTabs(faqG) +
        '<h3 style="margin-top:30px">' + esc(I.name) + " ilçeleri</h3><div class=\"pills\">" + ics.map(function (C) { return '<a class="chip" ' + href(pIc(I, C)) + ">" + esc(C.name) + " <small>" + C.items.length + "</small></a>"; }).join("") + "</div>" +
        '<h3 style="margin-top:30px">Diğer iller</h3><div class="pills">' + ilList.filter(function (x) { return x !== I; }).slice(0, 15).map(function (x) { return '<a class="chip" ' + href(pIl(x)) + ">" + esc(x.name) + "</a>"; }).join("") + "</div></div></section>";
      return {
        title: I.name + " İngilizce Kursları 2026 | " + fmt(I.items.length) + " Kursu Karşılaştırın",
        desc: I.name + " İngilizce kursları, " + ics.length + " ilçede " + fmt(I.items.length) + " kurs. Çalışma saatleri, IELTS ve YDS programları, Google yorum örnekleri.",
        html: html,
        schema: [crumbSchema([["Ana sayfa", "/"], ["İngilizce kursları", "/ingilizce-kursu/"], [I.name, path]]), faqSchema(faqs), { "@context": "https://schema.org", "@type": "ItemList", name: I.name + " İngilizce kursları", numberOfItems: I.items.length, itemListElement: I.items.slice().sort(byRec).slice(0, 20).map(function (it, i) { return { "@type": "ListItem", position: i + 1, url: "https://ingilizcekurslari.courses" + pIt(it), name: it.n }; }) }]
      };
    }

    function icPage(I, C) {
      var st = stats(C.items);
      var path = pIc(I, C); CUR = path;
      var sib = Object.keys(I.ic).map(function (k) { return I.ic[k]; }).filter(function (x) { return x !== C; }).sort(function (a, b) { return b.items.length - a.items.length; });
      var best = C.items.slice().sort(byRec)[0];
      var faqs = [
        [de(C.name) + " kaç İngilizce kursu var?", esc(I.name) + " " + esc(C.name) + " ilçesinde " + C.items.length + " İngilizce kursu listelenir. Çalışma saati bilinen " + st.withH + " kursun " + st.we + " tanesi hafta sonu açıktır."],
        [deki(C.name) + " öne çıkan İngilizce kursu hangisi?", best ? esc(best.n) + ", " + esc(C.name) + " ilçesinde önerilen sıralamada ilk sıradadır." + (best.nr ? " Kursun " + best.nr + " Google yorum örneğinin ortalaması " + dec(best.sc) + " puandır." : "") : ""],
        [deki(C.name) + " kurslar hangi saatlerde açık?", st.open != null ? deki(C.name) + " kurslar hafta içi çoğunlukla " + hm(st.open) + " civarında açılır ve " + hm(st.close) + " civarında kapanır." : deki(C.name) + " kursların çalışma saati bilgisi bulunmuyor, kurslara telefonla ulaşabilirsiniz."]
      ];
      var cr = [["Ana sayfa", "/"], ["İngilizce kursları", "/ingilizce-kursu/"], [I.name, pIl(I)], [C.name, null]];
      var html = '<header class="phead"><div class="wrap">' + crumbs(cr) + "<h1>" + esc(C.name) + " İngilizce Kursları</h1><p>" + esc(C.name) + " İngilizce kursları, " + esc(I.name) + " ilinin " + esc(C.name) + " ilçesinde bulunan " + C.items.length + " dil kursu ve eğitim merkezidir. Kartlarda bugünkü çalışma saati, programlar ve yorum örneği puanı yer alır.</p></div></header>" +
        listing(C.items) +
        '<section><div class="wrap narrow"><h2>' + esc(C.name) + " İngilizce kursları hakkında sık sorulanlar</h2>" + faqBlock(faqs) +
        '<h3 style="margin-top:30px">' + esc(I.name) + " ilindeki diğer ilçeler</h3><div class=\"pills\">" + sib.map(function (x) { return '<a class="chip" ' + href(pIc(I, x)) + ">" + esc(x.name) + " <small>" + x.items.length + "</small></a>"; }).join("") + '<a class="chip on" ' + href(pIl(I)) + ">" + esc(I.name) + " tümü</a></div></div></section>";
      return {
        title: C.name + " İngilizce Kursları 2026 | " + I.name + " " + C.name + " " + C.items.length + " Kurs",
        desc: I.name + " " + C.name + " ilçesindeki " + C.items.length + " İngilizce kursu. Çalışma saatleri, programlar ve Google yorum örnekleri.",
        html: html,
        schema: [crumbSchema([["Ana sayfa", "/"], ["İngilizce kursları", "/ingilizce-kursu/"], [I.name, pIl(I)], [C.name, path]]), faqSchema(faqs)]
      };
    }

    function dist(a, b) { var dx = (a.lo - b.lo) * 0.777, dy = a.la - b.la; return dx * dx + dy * dy; }


    /* review based questions for a course page, built only from the review samples on that page */
    var NAME_STOP = /^(İngilizce|Ingilizce|English|Kurs|Kursu|Dil|Yabancı|Özel|Ders|Sayın|Çok|Bir|Her|Tüm|Ve|Ile|İle|Bu|Şu|Sınav|Hazırlık|Merkez|Kültür|Amerikan|İngiliz|Özellikle|Gerek|Hem|Almanca|Fransızca|Ayrıca|Bütün|Değerli|Sevgili|Kıymetli|Güzel|Harika|Ben|Biz|Kursun|Yani|Genel|Hele|Sonra|Ama|Fakat|Ancak|Eğitmen|Başta|Mesela|Bilhassa|Okul|Hocam|Hoca|Tabi|Tabii|Emeği|Emekleri|Ilgili|İlgili|Gayet|Şimdi|Matematik|Türkçe|Fizik|Kimya|Biyoloji|Tarih|Edebiyat|Müdür|Müdürümüz|Teşekkürler|Teşekkür|Kesinlikle|Herkese|Native|Kurstaki|Tecrübeli|Hiçbir|Kendi|Rehberlik|İdaresiyle|Nitelikli|Herkes|Küçük|İki|Rehber|Sadece|Türk|Deneyimli|Danışmanla|Kurumun|Kursumuz|Rusça|Birkaç|Kurum|Evli|Güven|Sabır|Uzman|Profesyonel|Yabancı|Yerli|Diğer|Yeni|Eski|Genç|Tatlı|Sevimli|Muhteşem|Mükemmel|Başarılı|Ilk|İlk|Ikinci|İkinci|Üç|Dört|Amerikalı|İngiliz|Kanadalı|Yeterli|Bazı|Hangi|Hiç|Gerçek|Şirin)$/;
    function reviewFaqs(it, QS, QN) {
      var rv = it.rv || [];
      if (!rv.length) return [[QS + " hakkında yorum var mı?", "Rehberde " + QN + " için henüz yorum örneği yok. Güncel öğrenci yorumlarını kursun Google Haritalar profilinde okuyabilirsiniz."]];
      var out = [], n = rv.length, avg = rv.reduce(function (a, r) { return a + r.r; }, 0) / n;
      var dec = function (x) { return x.toFixed(1).replace(".", ","); };
      var dist = [5, 4, 3, 2, 1].map(function (k) { var c = rv.filter(function (r) { return r.r === k; }).length; return c ? c + " tanesi " + k + " yıldız" : ""; }).filter(Boolean);
      var newest = rv.slice().sort(function (a, b) { return rvDays(a.d) - rvDays(b.d); })[0];
      out.push([QS + " yorumları nasıl?", "Sayfadaki " + n + " Google yorum örneğinin ortalaması 5 üzerinden " + dec(avg) + ". " + (dist.length > 1 ? n + " yorumun " + dist.join(", ").replace(/, ([^,]*)$/, " ve $1") + "." : "Yorumların tamamı " + rv[0].r + " yıldız.") + " En yeni yorum " + esc(newest.d) + " yazılmış."]);
      var pos = rv.filter(function (r) { return r.r >= 4; }), neg = rv.filter(function (r) { return r.r <= 3; });
      function topics(list) {
        return RVT.map(function (x) { return [x[1], list.filter(function (r) { return x[2].test(r.t.toLocaleLowerCase("tr")); }).length]; }).filter(function (x) { return x[1]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
      }
      var tp = topics(pos);
      if (tp.length) out.push(["Öğrenciler " + QS + " hakkında en çok neyi övüyor?", "Olumlu yorumlarda en sık " + tp.map(function (x) { return x[0].toLocaleLowerCase("tr") + " (" + x[1] + " yorum)"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " konuları geçiyor. Bu özet sayfadaki " + pos.length + " olumlu yorum örneğinden çıkarıldı."]);
      var names = [], seen = {};
      rv.forEach(function (r) {
        var rx = /([A-ZÇĞİÖŞÜ][a-zçğıöşü]{2,})\s+(hoca|bey|hanım|öğretmen)(?=(?:m|mız|miz|ya|ye|yı|yi|ma|me|dan|den|nın|nin|yla|yle)?(?:[’'][a-zçğıöşü]*)?(?![a-zçğıöşü]))/g, m;
        while ((m = rx.exec(r.t))) {
          var nm = m[1], ti = m[2].toLocaleLowerCase("tr");
          if (!/^[A-ZÇĞİÖŞÜ]/.test(nm) || NAME_STOP.test(nm)) continue;
          var full = nm + " " + ti.charAt(0).toLocaleUpperCase("tr") + ti.slice(1);
          if (!seen[nm]) { seen[nm] = 1; names.push(full); }
        }
      });
      if (names.length) out.push([QS + " yorumlarında hangi öğretmenlerin adı geçiyor?", "Yorum örneklerinde " + esc(names.slice(0, 4).join(", ").replace(/, ([^,]*)$/, " ve $1")) + " adı geçiyor. Kadronun güncel durumunu kayıttan önce kursa sorun."]);
      var nt = topics(neg);
      out.push([QS + " hakkında olumsuz yorum var mı?", neg.length ? "Sayfadaki " + n + " yorum örneğinin " + neg.length + " tanesi 3 yıldız veya altında." + (nt.length ? " Bu yorumlarda en sık " + nt.map(function (x) { return x[0].toLocaleLowerCase("tr"); }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " konusu geçiyor." : "") + " Olumsuz yorumlar da yorumlar bölümünde olduğu gibi gösterilir." : "Sayfadaki " + n + " yorum örneğinin hiçbiri 3 yıldız veya altında değil. Bu örnekler kursun Google'daki tüm yorumlarını kapsamaz."]);
      out.push([QS + " puanı Google puanıyla aynı mı?", "Hayır. Buradaki " + dec(avg) + " puan yalnızca sayfadaki " + n + " yorum örneğinin ortalamasıdır. " + QN + " için genel Google puanını ve toplam yorum sayısını Google Haritalar profilinde görebilirsiniz."]);
      return out;
    }


    /* course page review list with filters: sentiment, stars, date, topic, recurring phrases, search and sort */
    var RV_STOP = {};
    ("ve ile bir bu şu o da de çok daha en için gibi ama fakat ancak veya ya hem ki mi mı mu mü ne her hiç biz ben sen siz onlar bana beni bize sizi onun benim bizim sizin olarak olan oldu olduk oldum olur olması oluyor var yok kadar sonra önce şey şekilde gerçekten kesinlikle tüm bütün diye dedi gibi tek iki üç bence yani zaten artık hala hâlâ değil sadece bile tabi tabii aynı göre kendi kendisi kendini ayrıca özellikle genel olarak burada orada böyle öyle şimdi bunu buna bunun bundan onu ona ondan oraya buraya şu an kez defa ise eğer the and for with you very gerek ederiz ederim etmek etti etmiştim istiyorum isterim hanım bey hoca hocam hocamız hocaya hocalar hocalarımız kurs kursu kursa kursta kurstan kursun ingilizce teşekkür teşekkürler memnun memnunum herkese tavsiye ediyorum ederim kurum kurumda kuruma zaman sene yıl devam herkes oldular oldu etmiyorum ediyor tercih iyi güzel").split(" ").forEach(function (w) { RV_STOP[w] = 1; });
    function rvTokens(t) { return t.toLocaleLowerCase("tr").replace(/[’']\S*/g, "").split(/[^a-zçğıöşüâî0-9]+/).filter(function (w) { return w.length > 1; }); }
    function rvPhrases(rv) {
      var c = {}, inDoc = {};
      rv.forEach(function (r, i) {
        var w = rvTokens(r.t), seen = {};
        for (var k = 0; k < w.length; k++) {
          var cand = [];
          if (w[k].length > 3 && !RV_STOP[w[k]]) cand.push(w[k]);
          if (k + 1 < w.length && !RV_STOP[w[k]] && !RV_STOP[w[k + 1]] && w[k].length > 2 && w[k + 1].length > 2) cand.push(w[k] + " " + w[k + 1]);
          cand.forEach(function (g) { if (!seen[g]) { seen[g] = 1; inDoc[g] = (inDoc[g] || 0) + 1; } c[g] = (c[g] || 0) + 1; });
        }
      });
      var min = 2;
      var keys = Object.keys(c).filter(function (g) { return inDoc[g] >= min && !g.split(" ").every(function (w) { return GENERIC[nz(w)] || PLACEW[nz(w)]; }); })
        .sort(function (a, b) { return (inDoc[b] - inDoc[a]) || ((b.indexOf(" ") > 0) - (a.indexOf(" ") > 0)) || c[b] - c[a]; });
      var out = [];
      keys.forEach(function (g) {
        if (out.length >= 8) return;
        if (out.some(function (o) { return (o[0].indexOf(" ") > 0 && (" " + o[0] + " ").indexOf(" " + g + " ") >= 0 && o[1] >= inDoc[g]) || (g.indexOf(" ") > 0 && (" " + g + " ").indexOf(" " + o[0] + " ") >= 0); })) return;
        out.push([g, inDoc[g]]);
      });
      return out;
    }
    function rvSent(r) { return r.r >= 4 ? "pos" : r.r === 3 ? "neu" : "neg"; }
    function reviewBox(it) {
      var rv = it.rv.slice(), n = rv.length;
      var rows = rv.map(function (r, i) {
        var lo = r.t.toLocaleLowerCase("tr"), tp = RVT.filter(function (x) { return x[2].test(lo); }).map(function (x) { return x[0]; });
        return '<article class="rv" data-rv data-i="' + i + '" data-r="' + r.r + '" data-s="' + rvSent(r) + '" data-days="' + rvDays(r.d) + '" data-tp="' + tp.join(" ") + '"><header class="rvh"><span class="stars" role="img" aria-label="5 üzerinden ' + r.r + ' yıldız">' + "★★★★★".slice(0, r.r) + '<span style="color:#CBD5E1">' + "★★★★★".slice(r.r) + '</span></span><span class="rvmeta"><i class="rvs-' + rvSent(r) + '">' + ({ pos: "Olumlu", neu: "Nötr", neg: "Olumsuz" })[rvSent(r)] + "</i>Google yorumu · " + esc(r.d) + "</span></header><blockquote class=\"rvq\"><p data-orig=\"" + esc(r.t) + "\">" + esc(r.t) + "</p></blockquote>" + (tp.length ? '<div class="rvtp">' + tp.map(function (t) { return "<span>" + RVTL[t] + "</span>"; }).join("") + "</div>" : "") + "</article>";
      }).join("");
      if (n < 2) return rows;
      var cnt = function (f) { return rv.filter(f).length; };
      var pos = cnt(function (r) { return r.r >= 4; }), neu = cnt(function (r) { return r.r === 3; }), neg = cnt(function (r) { return r.r <= 2; });
      var avg = rv.reduce(function (a, r) { return a + r.r; }, 0) / n;
      var chip = function (g, v, label, c, tipTxt) { return '<button type="button" class="rvchip" data-g="' + g + '" data-v="' + esc(v) + '"' + (tipTxt ? ' title="' + esc(tipTxt) + '"' : "") + ">" + label + (c != null ? " <small>" + c + "</small>" : "") + "</button>"; };
      var sentC = [["pos", "Olumlu", pos, "4 ve 5 yıldızlı yorumlar"], ["neu", "Nötr", neu, "3 yıldızlı yorumlar"], ["neg", "Olumsuz", neg, "1 ve 2 yıldızlı yorumlar"]].filter(function (x) { return x[2]; }).map(function (x) { return chip("s", x[0], '<i class="dot rvs-' + x[0] + '"></i>' + x[1], x[2], x[3]); }).join("");
      var starC = [5, 4, 3, 2, 1].map(function (k) { var c = cnt(function (r) { return r.r === k; }); return c ? chip("r", String(k), k + "★", c, k + " yıldızlı yorumlar") : ""; }).join("");
      var dB = [["90", "Son 3 ay", function (d) { return d <= 90; }], ["365", "Son 1 yıl", function (d) { return d <= 365; }], ["old", "1 yıldan eski", function (d) { return d > 365; }]];
      var dateC = dB.map(function (x) { var c = cnt(function (r) { return x[2](rvDays(r.d)); }); return c && c < n || (c && x[0] === "90") ? chip("d", x[0], x[1], c) : ""; }).join("");
      var tpc = {}; rv.forEach(function (r) { var lo = r.t.toLocaleLowerCase("tr"); RVT.forEach(function (x) { if (x[2].test(lo)) tpc[x[0]] = (tpc[x[0]] || 0) + 1; }); });
      var topicC = RVT.filter(function (x) { return tpc[x[0]]; }).map(function (x) { return chip("t", x[0], x[1], tpc[x[0]], "Bu konuyu anlatan yorumlar"); }).join("");
      var ph = rvPhrases(rv), phC = ph.map(function (p) { return chip("p", p[0], esc(p[0]), p[1], "“" + p[0] + "” ifadesi geçen yorumlar"); }).join("");
      var bar = '<div class="rvsum"><div class="rvavg"><b>' + avg.toFixed(1).replace(".", ",") + '</b><span>' + n + ' yorum örneği</span></div><div class="rvmix" role="img" aria-label="' + pos + ' olumlu, ' + neu + ' nötr, ' + neg + ' olumsuz yorum">' + (pos ? '<i class="rvs-pos" style="flex:' + pos + '" title="' + pos + ' olumlu yorum"></i>' : "") + (neu ? '<i class="rvs-neu" style="flex:' + neu + '" title="' + neu + ' nötr yorum"></i>' : "") + (neg ? '<i class="rvs-neg" style="flex:' + neg + '" title="' + neg + ' olumsuz yorum"></i>' : "") + '</div><div class="rvleg"><span><i class="dot rvs-pos"></i>' + pos + ' olumlu</span><span><i class="dot rvs-neu"></i>' + neu + ' nötr</span><span><i class="dot rvs-neg"></i>' + neg + " olumsuz</span></div></div>";
      var grp = function (label, html) { return html ? '<div class="rvg"><span class="rvgl">' + label + "</span>" + html + "</div>" : ""; };
      return '<div class="rvbox" data-rvbox>' + bar +
        '<search class="rvtools" aria-label="Yorumları süz"><div class="rvrow"><input type="search" data-rvq placeholder="Yorumlarda ara" aria-label="Yorumlarda ara"><select data-rvsort aria-label="Yorumları sırala"><option value="new">En yeni</option><option value="hi">En yüksek puan</option><option value="lo">En düşük puan</option><option value="long">En uzun</option></select></div>' +
        grp("Duygu", sentC) + grp("Puan", starC) + grp("Tarih", dateC) + grp("Konu", topicC) + grp("Sık geçen ifadeler", phC) +
        '<div class="rvstat"><span data-rvcount>' + n + " yorum gösteriliyor</span><button type=\"button\" class=\"rvclear\" data-rvclear hidden>Filtreleri temizle</button></div></search>" +
        '<div class="rvlist" data-rvlist>' + rows + '</div><p class="rvempty" data-rvempty hidden>Bu filtrelerle eşleşen yorum yok.</p></div>';
    }


    /* weekly hours: verbal summary, stat chips and a timeline per day */
    function hoursViz(it, SN, QN) {
      var h = it.h, DN = DAYS;
      var dur = function (sp) { return (sp || []).reduce(function (a, s) { return a + Math.max(0, Math.min(s[1], 1440) - s[0]); }, 0); };
      var hrs = function (m) { var x = Math.round(m / 6) / 10; return (x % 1 ? x.toFixed(1).replace(".", ",") : String(x)); };
      var openDays = h.map(function (sp, i) { return sp && sp.length ? i : -1; }).filter(function (i) { return i >= 0; });
      var total = h.reduce(function (a, sp) { return a + dur(sp); }, 0);
      var starts = [], ends = [];
      h.forEach(function (sp, i) { (sp || []).forEach(function (s) { starts.push([s[0], i]); ends.push([Math.min(s[1], 1440), i]); }); });
      if (!starts.length) return '<p>' + QN + " için haftalık çalışma saati kayıtlı değil.</p>";
      var early = starts.slice().sort(function (a, b) { return a[0] - b[0]; })[0], late = ends.slice().sort(function (a, b) { return b[0] - a[0]; })[0];
      var lo = Math.max(0, Math.floor(Math.min.apply(null, starts.map(function (x) { return x[0]; })) / 60) * 60 - 60);
      var hi = Math.min(1440, Math.ceil(Math.max.apply(null, ends.map(function (x) { return x[0]; })) / 60) * 60 + 60);
      if (hi - lo < 8 * 60) { lo = Math.max(0, lo - 120); hi = Math.min(1440, hi + 120); }
      var span = hi - lo, pct = function (m) { return ((m - lo) / span * 100).toFixed(2); };
      var key = function (i) { return JSON.stringify(h[i] || null); };
      var wkSame = [0, 1, 2, 3, 4].every(function (i) { return key(i) === key(0); }), weSame = key(5) === key(6);
      var weOpen = [5, 6].filter(function (i) { return h[i] && h[i].length; });
      var longest = h.map(function (sp, i) { return [dur(sp), i]; }).sort(function (a, b) { return b[0] - a[0]; });
      var shortestOpen = longest.filter(function (x) { return x[0] > 0; }).slice(-1)[0];
      var v = [];
      v.push(QN + " haftada " + openDays.length + " gün açıktır ve haftalık toplam " + hrs(total) + " saat hizmet verir.");
      if (wkSame && weSame && key(0) === key(5) && h[0] && h[0].length) v.push("Haftanın her günü " + spanTxt(h[0]) + " çalışır.");
      else if (wkSame && h[0] && h[0].length) v.push("Hafta içi her gün " + spanTxt(h[0]) + (weOpen.length === 2 && weSame ? ", hafta sonu " + spanTxt(h[5]) + " çalışır." : weOpen.length === 0 ? " çalışır, hafta sonu kapalıdır." : " çalışır, " + weOpen.map(function (i) { return DN[i].toLocaleLowerCase("tr") + " " + spanTxt(h[i]); }).join(" ve ") + (weOpen.length === 1 ? ", " + DN[[5, 6].filter(function (i) { return weOpen.indexOf(i) < 0; })[0]].toLocaleLowerCase("tr") + " kapalıdır." : ".")));
      else v.push("En erken açılış " + DN[early[1]].toLocaleLowerCase("tr") + " " + hm(early[0]) + ", en geç kapanış " + DN[late[1]].toLocaleLowerCase("tr") + " " + (late[0] >= 1440 ? "24:00" : hm(late[0])) + " saatindedir.");
      var namesFor = function (m) { var ds = h.map(function (sp, i) { return dur(sp) === m ? DN[i].toLocaleLowerCase("tr") : null; }).filter(Boolean); return ds.length <= 2 ? ds.join(" ve ") : null; };
      if (!(wkSame && weSame) && longest[0][0] !== shortestOpen[0] && namesFor(longest[0][0]) && namesFor(shortestOpen[0])) v.push("En uzun çalışma günü " + namesFor(longest[0][0]) + " (" + hrs(longest[0][0]) + " saat), en kısa çalışma günü " + namesFor(shortestOpen[0]) + " (" + hrs(shortestOpen[0]) + " saat) olarak görünür.");
      if (late[0] >= 19 * 60) v.push("Kapanış " + (late[0] >= 1440 ? "24:00" : hm(late[0])) + " olduğu için iş veya okul çıkışında ziyaret etmek mümkündür.");
      var lateStr = late[0] >= 1440 ? "24:00" : hm(late[0]);
      var chip = function (b, l, t) { return '<div class="hst tip" tabindex="0" data-tip="' + esc(t) + '"><b>' + b + "</b><span>" + l + "</span></div>"; };
      var chips = chip(hrs(total) + " sa", "haftalık süre", "Haftalık toplam " + hrs(total) + " saat, 7 günün açık kalınan sürelerinin toplamıdır.") +
        chip(openDays.length + "/7", "açık gün", openDays.length + " gün açık, " + (7 - openDays.length) + " gün kapalı.") +
        chip(hm(early[0]), "en erken açılış", "En erken açılış " + DN[early[1]] + " günü " + hm(early[0]) + ".") +
        chip(lateStr, "en geç kapanış", "En geç kapanış " + DN[late[1]] + " günü " + lateStr + ".") +
        chip(weOpen.length === 2 ? "Açık" : weOpen.length ? DN[weOpen[0]] : "Kapalı", "hafta sonu", weOpen.length === 2 ? "Cumartesi ve pazar açık." : weOpen.length ? "Hafta sonu yalnızca " + DN[weOpen[0]].toLocaleLowerCase("tr") + " açık." : "Cumartesi ve pazar kapalı.");
      var ticks = "";
      for (var t = lo; t <= hi; t += (span > 14 * 60 ? 180 : 120)) ticks += '<span style="left:' + pct(t) + '%">' + hm(t === 1440 ? 0 : t).slice(0, 2) + "</span>";
      var rows = DN.map(function (d, i) {
        var sp = h[i], bars = (sp || []).map(function (s) { var e = Math.min(s[1], 1440); return '<i class="hseg" style="left:' + pct(Math.max(s[0], lo)) + "%;width:" + ((Math.min(e, hi) - Math.max(s[0], lo)) / span * 100).toFixed(2) + '%" title="' + d + " " + hm(s[0]) + " ile " + (e >= 1440 ? "24:00" : hm(e)) + ", " + hrs(e - s[0]) + ' saat"></i>'; }).join("");
        return '<tr data-day="' + i + '"><th scope="row">' + d + '</th><td class="htrack-c"><div class="htrack" data-lo="' + lo + '" data-hi="' + hi + '">' + (bars || '<em class="hclosed">Kapalı</em>') + "</div></td><td>" + spanTxt(sp) + (sp && sp.length ? '<small class="hdur">' + hrs(dur(sp)) + " sa</small>" : "") + "</td></tr>";
      }).join("");
      return '<div class="hviz"><p class="hverb">' + v.join(" ") + '</p><p class="hnow" data-hnow hidden></p><div class="hstats">' + chips + "</div>" +
        '<table class="hrs hrsv" data-hrs><caption class="sr">' + esc(SN) + ' haftalık çalışma saatleri</caption><thead><tr><th scope="col"><span class="sr">Gün</span></th><th scope="col"><div class="hticks" aria-hidden="true">' + ticks + '</div><span class="sr">Zaman çizelgesi</span></th><th scope="col"><span class="sr">Saatler</span></th></tr></thead><tbody>' + rows + "</tbody></table></div>";
    }


    /* course page summary: lead sentence, fact rows and a district comparison card */
    function summaryBox(it, I, C, SN, QN) {
      var peers = C.items.slice().sort(byRec), rank = peers.indexOf(it) + 1, n = peers.length;
      var wk = function (x) { return x.h ? x.h.reduce(function (a, sp) { return a + (sp || []).reduce(function (b, s) { return b + Math.max(0, Math.min(s[1], 1440) - s[0]); }, 0); }, 0) / 60 : null; };
      var avg = function (arr) { arr = arr.filter(function (x) { return x != null; }); return arr.length ? arr.reduce(function (a, x) { return a + x; }, 0) / arr.length : null; };
      var dec = function (x, k) { return x.toFixed(k == null ? 1 : k).replace(".", ","); };
      var dSc = avg(peers.map(function (x) { return x.sc || null; })), dWk = avg(peers.map(wk)), dTg = avg(peers.map(function (x) { return x.t.length; }));
      var dWe = Math.round(peers.filter(function (x) { return x.we; }).length / n * 100);
      var progs = it.t.map(function (t) { return TAGS[t]; });
      var lead = QN + ", " + esc(I.name) + " " + esc(C.name) + " ilçesindeki " + n + " İngilizce kursundan biridir" + (n > 1 ? " ve önerilen sıralamada " + rank + ". sıradadır" : "") + ". " +
        (progs.length ? "Kurs adı ve öğrenci yorumları " + esc(progs.join(", ").replace(/, ([^,]*)$/, " ve $1")) + " programlarına işaret eder. " : "") +
        (it.we ? "Kurs hafta sonu da açıktır, " + esc(C.name) + " genelinde hafta sonu açık kursların oranı yüzde " + dWe + "." : it.h ? "Kurs hafta sonu kapalıdır, " + esc(C.name) + " genelinde hafta sonu açık kursların oranı yüzde " + dWe + "." : "");
      var IC = {
        pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
        cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
        tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>'
      };
      var ico = function (k) { return '<span class="ozi" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + "</svg></span>"; };
      var row = function (k, label, val) { return '<div class="ozr">' + ico(k) + "<dt>" + label + "</dt><dd>" + val + "</dd></div>"; };
      var chips = it.t.length ? it.t.map(function (t) { return '<a class="ozchip" ' + href(pTag(t)) + ">" + esc(TAGS[t]) + "</a>"; }).join("") : '<span class="ozmut">Program etiketi yok</span>';
      var contact = [it.ph ? "Telefon" : null, it.w ? "Web sitesi" : null, it.la != null ? "Harita konumu" : null].filter(Boolean);
      var facts = '<dl class="ozf">' +
        row("pin", "Konum", (it.mh ? esc(it.mh) + ", " : "") + "<a " + href(pIc(I, C)) + ">" + esc(C.name) + "</a>, <a " + href(pIl(I)) + ">" + esc(I.name) + "</a>") +
        row("cap", "Kategori", esc(it.c)) +
        row("tag", "Programlar", '<span class="ozchips">' + chips + "</span>") +
        row("clock", "Çalışma düzeni", it.h ? (wk(it) ? dec(wk(it)) + " saat/hafta" : "") + (it.we ? " · hafta sonu açık" : " · hafta sonu kapalı") : "Saat bilgisi yok") +
        row("phone", "İletişim", contact.length ? contact.join(", ") : "Kayıtlı iletişim yok") + "</dl>";
      var bar = function (label, mine, dist, max, fmtF, tipTxt) {
        if (mine == null || dist == null) return "";
        var w1 = Math.max(4, Math.min(100, mine / max * 100)), w2 = Math.max(4, Math.min(100, dist / max * 100)), up = mine >= dist;
        return '<div class="ozc tip" tabindex="0" data-tip="' + esc(tipTxt) + '"><div class="ozch"><span>' + label + '</span><b class="' + (up ? "up" : "dn") + '">' + fmtF(mine) + "</b></div>" +
          '<div class="ozbar"><i class="me" style="width:' + w1.toFixed(1) + '%"></i></div><div class="ozbar dist"><i style="width:' + w2.toFixed(1) + '%"></i></div><small>İlçe ortalaması ' + fmtF(dist) + "</small></div>";
      };
      var side = '<aside class="ozside" aria-label="' + esc(C.name) + ' karşılaştırması">' +
        (n > 1 ? '<div class="ozrank"><div class="ozring" style="--p:' + Math.round((n - rank + 1) / n * 100) + '"><b>' + rank + "</b><span>/ " + n + '</span></div><div><strong>' + esc(C.name) + " sıralaması</strong><p>Önerilen sıralama yorum örneği puanı, yorum sayısı, web sitesi, çalışma saati ve program etiketlerine göre hesaplanır. <a " + anchor("/hakkimizda/", "yontem") + ">Yöntem</a></p></div></div>" : "") +
        bar("Yorum örneği puanı", it.sc || null, dSc, 5, function (x) { return dec(x); }, SN + " yorum örneği puanı " + (it.sc ? dec(it.sc) : "") + ", " + C.name + " ortalaması " + (dSc ? dec(dSc) : "") + ".") +
        bar("Haftalık açık saat", wk(it), dWk, Math.max(wk(it) || 0, dWk || 0, 1) * 1.1, function (x) { return dec(x) + " sa"; }, SN + " haftada " + (wk(it) ? dec(wk(it)) : "") + " saat, " + C.name + " ortalaması " + (dWk ? dec(dWk) : "") + " saat açıktır.") +
        bar("Program etiketi", it.t.length, dTg, Math.max(it.t.length, dTg || 0, 1) * 1.2, function (x) { return x % 1 ? dec(x) : String(x); }, SN + " " + it.t.length + " program etiketi taşır, " + C.name + " ortalaması " + (dTg != null ? dec(dTg) : "") + ".") +
        '<div class="ozleg"><span><i class="me"></i>' + esc(SN.length > 22 ? "Bu kurs" : SN) + '</span><span><i></i>' + esc(C.name) + " ortalaması</span></div></aside>";
      return '<div class="ozgrid"><div class="ozmain"><p class="def ozlead">' + lead + "</p>" + facts +
        (it.t.length ? '<p class="note">Program etiketleri kurs adından ve öğrenci yorumlarından çıkarılır. Güncel program takvimini kursa sorun.</p>' : "") + "</div>" + side + "</div>";
    }


    /* course page hero: satellite backdrop of the course location, time of day tint, live clock, mini map and quick actions */
    var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/";
    function tileGrid(la, lo, z, cols, rows, layer, cls) {
      var n = Math.pow(2, z), xt = (lo + 180) / 360 * n, r = la * Math.PI / 180, yt = (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n;
      var x0 = Math.floor(xt) - Math.floor(cols / 2), y0 = Math.floor(yt) - Math.floor(rows / 2), px = Math.round((xt - x0) * 256), py = Math.round((yt - y0) * 256), out = "";
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) out += '<img src="' + ESRI + layer + "/MapServer/tile/" + z + "/" + (y0 + y) + "/" + (x0 + x) + '" alt="" loading="eager" decoding="async" style="left:' + x * 256 + "px;top:" + y * 256 + 'px">';
      return '<div class="' + cls + '" style="width:' + cols * 256 + "px;height:" + rows * 256 + "px;--px:" + px + "px;--py:" + py + 'px" aria-hidden="true">' + out + "</div>";
    }
    function heroKurs(it, I, C, cr, QN, tagTxt) {
      var geo = it.la != null && mode !== "spa", ph = photoSrc(I.s);
      var bg = geo ? tileGrid(it.la, it.lo, 15, 7, 5, "World_Imagery", "khbg") : ph ? '<div class="khbg khph" style="background-image:url(\'' + ph + '\')" aria-hidden="true"></div>' : "";
      var mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=" + (it.la != null ? it.la + "," + it.lo : encodeURIComponent(it.n + " " + (it.a || ""))) + "&destination_place_id=";
      var ico = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
      var I_ROUTE = ico('<path d="M3 11l18-8-8 18-2-8z"/>'), I_TEL = ico('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'), I_WEB = ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'), I_DIST = ico('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>');
      var chips = '<div class="khchips"><span class="khchip khclock" data-khclock><span class="khtod" aria-hidden="true"></span><b data-khtime>' + esc(C.name) + "</b></span>" +
        "<a class=\"khchip\" " + href(pIc(I, C)) + ">" + esc(C.name) + " · " + C.items.length + " kurs</a>" +
        "<a class=\"khchip\" " + href(pIl(I)) + ">" + esc(I.name) + " · " + I.items.length + " kurs</a>" +
        (it.la != null ? '<button type="button" class="khchip khdist" data-khdist data-la="' + it.la + '" data-lo="' + it.lo + '">' + I_DIST + "<span>Bana uzaklığı</span></button>" : "") + "</div>";
      var acts = '<div class="khacts">' + (it.la != null || it.a ? '<a class="khbtn pri" href="' + mapsUrl + '" target="_blank" rel="noopener">' + I_ROUTE + "Yol tarifi al</a>" : "") +
        (it.ph ? '<a class="khbtn" href="tel:' + esc(String(it.ph).replace(/[^\d+]/g, "")) + '">' + I_TEL + esc(it.ph) + "</a>" : "") +
        (it.w ? '<a class="khbtn" href="' + esc(it.w) + '" target="_blank" rel="noopener nofollow">' + I_WEB + "Web sitesi</a>" : "") + "</div>";
      var nb = it.la == null ? [] : I.items.filter(function (x) { return x !== it && x.la != null; }).map(function (x) { return [dist(x, it), x]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 30)
        .map(function (p) { var x = p[1]; return [+x.la.toFixed(5), +x.lo.toFixed(5), shortName(x.n), raw(pIt(x)), x.sc ? +x.sc.toFixed(1) : 0, x.h ? 1 : 0, x.ic]; });
      var kdata = esc(JSON.stringify({ la: it.la, lo: it.lo, n: shortName(it.n), ic: C.name, nb: nb }));
      var mini = it.la != null ? '<aside class="khmap" aria-label="' + esc(shortName(it.n)) + ' konumu"><div class="khmapv" data-kmap="' + kdata + '">' + (mode !== "spa" ? tileGrid(it.la, it.lo, 17, 3, 3, "World_Imagery", "khtiles") + tileGrid(it.la, it.lo, 17, 3, 3, "Reference/World_Transportation", "khtiles khref") : '<div class="khnomap"></div>') +
        '<span class="khpin" aria-hidden="true"><i></i></span></div><div class="khmapc"><div><b>' + esc(it.mh ? it.mh + ", " : "") + esc(C.name) + "</b><small>" + esc(it.a || I.name) + '</small></div><button type="button" class="khexp" data-kmapx aria-label="Haritayı büyüt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></button></div></aside>' : "";
      return '<header class="phead khero" data-khero data-tod="gece">' + bg + '<div class="khshade" aria-hidden="true"></div><div class="wrap khgrid"><div class="khtext">' + crumbs(cr) + logo(it, "khlogo") + "<h1>" + esc(it.n) + "</h1><p>" + QN + ", " + esc(I.name) + " " + esc(C.name) + " ilçesinde " + esc(catLow(it.c)) + " olarak kayıtlı bir İngilizce kursudur" + (tagTxt.length ? " ve " + esc(tagTxt.join(", ").replace(/, ([^,]*)$/, " ve $1")) + " programlarıyla öne çıkar" : "") + ".</p>" + chips + acts + "</div>" + mini + "</div></header>";
    }

    function itemPage(it) {
      var SN = shortName(it.n), QN = qn(it.n), QS = "“" + SN + "”";
      var I = il[it.ils], C = I.ic[it.ics];
      var path = pIt(it); CUR = path;
      var near = C.items.filter(function (x) { return x !== it; }).sort(byRec).slice(0, 6);
      if (near.length < 6 && it.la != null) {
        I.items.filter(function (x) { return x !== it && near.indexOf(x) < 0 && x.la != null; }).sort(function (a, b) { return dist(a, it) - dist(b, it); }).slice(0, 6 - near.length).forEach(function (x) { near.push(x); });
      }
      var tagTxt = it.t.map(function (t) { return TAGS[t]; });
      var hoursRows = it.h ? DAYS.map(function (d, i) { return '<tr data-day="' + i + '"><th scope="row">' + d + "</th><td>" + spanTxt(it.h[i]) + "</td></tr>"; }).join("") : "";
      var mapsUrl = "https://www.google.com/maps?ftid=" + it.k;
      var webHost = it.w ? it.w.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "") : "";
      var faqs = [
        [QS + " nerede?", QN + ", " + esc(it.a || (it.ic + ", " + it.il)) + " adresinde bulunur."],
        [QS + " hangi saatlerde açık?", it.h ? QN + " pazartesi " + spanTxt(it.h[0]) + ", cumartesi " + spanTxt(it.h[5]) + " ve pazar " + spanTxt(it.h[6]) + " çalışır." : QN + " için çalışma saati bilgisi bulunmuyor, ziyaret öncesi telefonla teyit edin."],
        [QS + " telefon numarası nedir?", it.ph ? QN + " telefon numarası " + esc(it.ph) + " olarak kayıtlıdır." : QN + " için telefon numarası kayıtlı değildir."]
      ];
      if (tagTxt.length) faqs.push([QS + " hangi programlarda öne çıkıyor?", QN + " kurs adında ve öğrenci yorumlarında " + esc(tagTxt.join(", ").replace(/, ([^,]*)$/, " ve $1")) + " programları geçer."]);
      faqs = faqs.concat(reviewFaqs(it, QS, QN));
      var cr = [["Ana sayfa", "/"], ["İngilizce kursları", "/ingilizce-kursu/"], [I.name, pIl(I)], [C.name, pIc(I, C)], [SN, null]];
      var toc = [["ozet", "Özet"], ["saatler", "Çalışma saatleri"], ["iletisim", "İletişim"], ["yorumlar", "Yorumlar"], ["yakin", "Yakındaki kurslar"], ["sss", "SSS"]];
      var html = heroKurs(it, I, C, cr, QN, tagTxt) +
        '<div class="wrap"><dl class="facts">' +
        '<div class="fact"><dt><span>Durum ' + tip("Durum, kursun haftalık saatleri Türkiye saatiyle karşılaştırılarak hesaplanır ve sayfa açıkken her 30 saniyede yenilenir. Kapanışa veya açılışa 1 saatten az kaldığında uyarı gösterilir.") + '</span></dt><dd><b><span class="open u" data-oh data-h=\'' + (it.h ? JSON.stringify(it.h) : "") + "'>Saat bilgisi yok</span></b><small class=\"fsub\" data-oh-sub></small></dd></div>" +
        '<div class="fact"><dt><span><em class="flbl" data-today-lbl>Bugün</em> ' + tip("Bugünün açılış ve kapanış saati, günün çalışma süresi içinde nerede olduğunuzu gösteren çubuk ve yarının saatleri. Resmi tatillerde kurs farklı saatlerde çalışabilir.") + '</span></dt><dd><b data-today data-h=\'' + (it.h ? JSON.stringify(it.h) : "") + "'>Bilgi yok</b><span class=\"fprog\" data-today-bar hidden><i></i></span><small class=\"fsub\" data-today-sub></small></dd></div>" +
        '<div class="fact"><dt><span>Yorum örneği ' + tip(it.nr ? "Puan, aşağıda listelenen " + it.nr + " Google yorumunun ortalamasıdır. Google profilindeki toplam puan farklı olabilir." : "Veri setinde bu kurs için yorum örneği yok.") + "</span></dt><dd><b>" + (it.nr ? "★ " + dec(it.sc) + " / " + it.nr + " yorum" : "Yok") + "</b></dd></div>" +
        '<div class="fact"><dt><span>Kategori ' + tip("Kursun Google Haritalar'da seçtiği işletme kategorisi.") + "</span></dt><dd><b>" + esc(it.c) + "</b></dd></div></dl></div>" +
        '<section style="padding-top:32px"><div class="wrap"><div class="layout"><nav class="toc" aria-labelledby="toc-h"><b id="toc-h">BU SAYFADA</b>' + toc.map(function (t) { return "<a " + anchor(path, t[0]) + ">" + t[1] + "</a>"; }).join("") + '</nav><article class="kbody" aria-labelledby="ozet-h">' +
        '<section class="block oz" id="ozet" aria-labelledby="ozet-h"><h2 id="ozet-h">' + esc(SN) + " özeti</h2>" + summaryBox(it, I, C, SN, QN) + "</section>" + gallery(it) +
        '<section class="block" id="saatler" aria-labelledby="saatler-h"><h2 id="saatler-h">' + esc(SN) + " çalışma saatleri</h2>" + (it.h ? hoursViz(it, SN, QN) + '<p class="note">Saatler Türkiye saatiyle (UTC+3) gösterilir, resmi tatillerde değişebilir.</p>' : "<p>Bu kurs için çalışma saati bilgisi bulunmuyor. Ziyaretten önce telefonla teyit edin.</p>") + "</section>" +
        '<section class="block" id="iletisim" aria-labelledby="iletisim-h"><h2 id="iletisim-h">' + esc(SN) + ' iletişim bilgileri</h2><address class="contact">' +
        '<div class="ci"><span>Telefon</span>' + (it.ph ? '<a href="tel:' + esc(it.ph.replace(/[^\d+]/g, "")) + '">' + esc(it.ph) + "</a>" : "<b>Kayıtlı değil</b>") + "</div>" +
        '<div class="ci"><span>Web sitesi</span>' + (it.w ? '<a href="' + esc(it.w) + '" rel="nofollow noopener" target="_blank">' + esc(webHost) + "</a>" : "<b>Kayıtlı değil</b>") + "</div>" +
        '<div class="ci" style="grid-column:1/-1"><span>Adres</span><b>' + esc(it.a || "Kayıtlı değil") + '</b></div></address><p style="margin:16px 0 0"><a class="btn" href="' + mapsUrl + '" target="_blank" rel="noopener">' + ICON.pin + "Google Haritalar'da aç</a></p></section>" +
        '<section class="block" id="yorumlar" aria-labelledby="yorumlar-h"><h2 id="yorumlar-h">' + esc(SN) + " yorumları</h2>" + (it.rv && it.rv.length ? reviewBox(it) + '<p class="note">Yorumlar kursun Google profilinden alınmıştır, kısaltılmış yorumların tamamı Google Haritalar\'da okunabilir.</p>' : "<p>Bu kurs için henüz yorum örneği yok.</p>") + "</section>" +
        '<section class="block" id="yakin" aria-labelledby="yakin-h"><h2 id="yakin-h">' + esc(SN) + " yakınındaki İngilizce kursları</h2><div class=\"grid g2 cards\">" + near.map(function (x) { return card(x); }).join("") + '</div><p style="margin:18px 0 0"><a class="more" ' + href(pIc(I, C)) + ">" + esc(C.name) + " İngilizce kurslarının tamamı →</a></p></section>" +
        '<section class="block" id="sss" aria-labelledby="sss-h"><h2 id="sss-h">' + esc(SN) + " hakkında sık sorulanlar</h2>" + faqBlock(faqs) + "</section></article></div></div></section>";
      var org = { "@context": "https://schema.org", "@type": ["EducationalOrganization", "LocalBusiness"], name: it.n, url: "https://ingilizcekurslari.courses" + path, address: { "@type": "PostalAddress", streetAddress: it.a, addressLocality: it.ic, addressRegion: it.il, addressCountry: "TR" } };
      if (it.ph) org.telephone = it.ph;
      if (it.w) org.sameAs = [it.w];
      if (it.la != null) org.geo = { "@type": "GeoCoordinates", latitude: it.la, longitude: it.lo };
      if (it.h) {
        var en = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], spec = [];
        it.h.forEach(function (d, i) { (d || []).forEach(function (s) { spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: en[i], opens: hm(s[0]), closes: s[1] >= 1440 ? "23:59" : hm(s[1]) }); }); });
        org.openingHoursSpecification = spec;
      }
      return {
        title: SN + " | " + C.name + " " + I.name + " İngilizce Kursu",
        desc: it.n + ", " + C.name + " " + I.name + ". Çalışma saatleri, telefon, adres" + (tagTxt.length ? ", " + tagTxt.join(", ") : "") + " ve Google yorum örnekleri.",
        html: html,
        schema: [org, crumbSchema(cr.map(function (c, i) { return i === cr.length - 1 ? [c[0], path] : c; })), faqSchema(faqs)]
      };
    }

    function tagIndex() {
      var html = '<header class="phead"><div class="wrap">' + crumbs([["Ana sayfa", "/"], ["Programlar", null]]) + "<h1>İngilizce Kurs Programları</h1><p>İngilizce kurs programları, kursların adında ve öğrenci yorumlarında geçen sınav, yaş grubu ve ders biçimi bilgisine göre " + tagOrder.length + " grupta toplanır.</p></div></header>" +
        '<section class="progsec"><div class="wrap"><div class="pcgrid">' + tagOrder.map(progCard).join("") + "</div></div></section>";
      return { title: "İngilizce Kurs Programları | IELTS, YDS, Çocuk, Birebir", desc: "IELTS, TOEFL, YDS ve YÖKDİL, çocuk, birebir ve online İngilizce kurslarını programa göre bulun.", html: html, schema: [] };
    }
    function tagPage(t) {
      var list = items.filter(function (it) { return it.t.indexOf(t) > -1; });
      var ilc = {}; list.forEach(function (it) { ilc[it.ils] = (ilc[it.ils] || 0) + 1; });
      var topIl = Object.keys(ilc).sort(function (a, b) { return ilc[b] - ilc[a]; });
      CUR = pTag(t);
      var html = '<header class="phead"><div class="wrap">' + crumbs([["Ana sayfa", "/"], ["Programlar", "/program/"], [TAGS[t], null]]) + "<h1>" + esc(PROG[t].h.charAt(0).toLocaleUpperCase("tr") + PROG[t].h.slice(1)) + "</h1><p>" + esc(progDef(t)) + " En çok kurs " + topIl.slice(0, 3).map(function (s) { return il[s].name + " (" + ilc[s] + ")"; }).join(", ").replace(/, ([^,]*)$/, " ve $1") + " illerindedir.</p>" +
          '<div class="pc-facts onDarkF">' + PROG[t].f.map(function (f) { return "<span>" + esc(f) + "</span>"; }).join("") + "</div></div></header>" +
        listing(list);
      return { title: PROG[t].h.charAt(0).toLocaleUpperCase("tr") + PROG[t].h.slice(1) + " 2026 | " + fmt(list.length) + " Kurs " + topIl.length + " İlde", desc: TAGS[t] + " İngilizce kursları, " + topIl.length + " ilde " + fmt(list.length) + " kurs. Çalışma saatleri ve yorum örnekleri.", html: html, schema: [crumbSchema([["Ana sayfa", "/"], ["Programlar", "/program/"], [TAGS[t], pTag(t)]])] };
    }
    function searchPage() {
      CUR = "/ara/";
      var html = '<header class="phead"><div class="wrap">' + crumbs([["Ana sayfa", "/"], ["Kurs ara", null]]) + '<h1>İngilizce kursu ara</h1><p>İl, ilçe, semt, kurs adı veya program yazın. Örneğin "IELTS Ankara", "Kadıköy çocuk" ya da "Antalya açık".</p>' +
        '<form class="sbox" data-search role="search" style="margin-left:0"><input name="q" data-sq placeholder="Ne arıyorsunuz?" aria-label="Kurs ara"><button class="btn" type="submit">' + ICON.search + "Ara</button></form></div></header>" +
        '<section style="padding-top:0"><div class="wrap"><p class="count" data-scount role="status"></p></div><div data-sres></div></section>';
      return { title: "İngilizce Kursu Ara | " + BRAND, desc: "İl, ilçe, kurs adı veya programla İngilizce kursu arayın.", html: html, schema: [], noindex: true };
    }

    function search(q) {
      var toks = norm(q).split(" ").filter(Boolean);
      var STOP = { ingilizce: 1, kursu: 1, kurslari: 1, kurs: 1, kurslar: 1, dil: 1, en: 1, iyi: 1, icin: 1, hazirlik: 1, ve: 1, ile: 1, de: 1, da: 1 };
      var flags = { open: false, we: false };
      var SYN = { cocuklar: "cocuk", kids: "cocuk", speaking: "konusma", yokdil: "yds", ozel: "birebir", uzaktan: "online" };
      var need = [];
      toks.forEach(function (t) {
        if (STOP[t]) return;
        if (t === "acik" || t === "simdi") { flags.open = true; return; }
        if (t === "hafta" || t === "sonu") { flags.we = true; return; }
        need.push(SYN[t] || t);
      });
      var res = items.filter(function (it) {
        if (!it._hay) it._hay = " " + norm(it.n + " " + it.il + " " + it.ic + " " + it.sm + " " + it.c + " " + it.t.join(" ") + " " + it.t.map(function (t) { return TAGS[t]; }).join(" ")) + " ";
        if (flags.we && !it.we) return false;
        return need.every(function (t) { return it._hay.indexOf(" " + t) > -1; });
      });
      if (!need.length && !flags.we && !flags.open) res = [];
      res.sort(byRec);
      return { list: res, open: flags.open };
    }

    /* ---------- about ---------- */
    function aboutPage() {
      CUR = "/hakkimizda/";
      var raw = DATA.total || items.length, nW = 0, nH = 0, nP = 0, nG = 0;
      items.forEach(function (it) { if (it.w) nW++; if (it.h) nH++; if (it.ph) nP++; if (it.la != null) nG++; });
      var pct = function (n) { return "yüzde " + Math.round(n / items.length * 100); };
      var stats = [
        [fmt(items.length), "kurs", "Listelenen kurs sayısı " + fmt(items.length) + ", Google Haritalar'daki " + fmt(raw) + " kaydın İngilizce eğitimi vermeyen " + fmt(raw - items.length) + " kayıt çıkarıldıktan sonra kalan halidir."],
        [ilList.length, "il", "İl sayısı " + ilList.length + ", rehberin Türkiye'nin her ilinde en az 1 İngilizce kursu listelediğini gösterir. En kalabalık il " + fmt(ilList[0].items.length) + " kursla " + ilList[0].name + "."],
        [fmt(nIlce), "ilçe", "İlçe sayısı " + fmt(nIlce) + ", kursun adresinden okunan ilçe bilgisine göre hesaplanır. Her ilçenin kendi kurs listesi sayfası vardır."],
        [fmt(nRev), "yorum örneği", "Yorum örneği sayısı " + fmt(nRev) + ", kurs sayfalarında tarihleri ve yıldızlarıyla gösterilen öğrenci yorumlarının toplamıdır. Bu sayı Google'daki toplam yorum sayısı değildir."],
        [tagOrder.length, "program", "Program sayısı " + tagOrder.length + ", IELTS, YDS ve YÖKDİL, çocuk İngilizcesi ve birebir ders gibi grupların toplamıdır. Etiketler kurs adından ve yorumlardan okunur."]
      ].map(function (x) { return '<div class="abst tip" tabindex="0" data-tip="' + esc(x[2]) + '"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>"; }).join("");
      var src = [
        ["Ad ve kategori", "Kursun Google Haritalar'daki adı ve işletme kategorisi, örneğin dil okulu veya eğitim kurumu."],
        ["Adres, il ve ilçe", "Açık adres, posta kodu ve adresten okunan il, ilçe ve mahalle bilgisi."],
        ["Telefon ve web sitesi", fmt(nP) + " kursun telefonu, " + fmt(nW) + " kursun web sitesi kayıtlı."],
        ["Çalışma saatleri", fmt(nH) + " kursun haftalık saatleri var, bu sayede kartlar şu an açık olup olmadığını gösterir."],
        ["Harita konumu", fmt(nG) + " kursun enlem ve boylamı haritada ve yol tarifinde kullanılır."],
        ["Yorum örnekleri", "Her kurs için en fazla birkaç öğrenci yorumu, yıldızı ve göreli tarihiyle, olumsuz olanlar dahil."]
      ].map(function (x) { return '<div class="absrc"><dt><h3>' + x[0] + "</h3></dt><dd><p>" + esc(x[1]) + "</p></dd></div>"; }).join("");
      var w = [
        ["Yorum örneği puanı", "×2", "Kurs sayfasındaki yorum örneklerinin ortalama yıldızı 2 ile çarpılır. 5 yıldız ortalaması 10 puan getirir.", 10],
        ["Yorum örneği sayısı", "+0,6", "Her yorum örneği 0,6 puan ekler, en fazla 3 yorum sayılır. Böylece çok yorumlu kurs tek başına öne geçmez.", 1.8],
        ["Web sitesi", "+1", "Kayıtlı bir web sitesi 1 puan ekler, çünkü program ve ücret bilgisine ulaşmayı kolaylaştırır.", 1],
        ["Çalışma saatleri", "+0,8", "Haftalık saatleri kayıtlı kurs 0,8 puan alır, çünkü ziyaret planlamak mümkün olur.", 0.8],
        ["Program etiketi", "+0,2", "Kursun her program etiketi 0,2 puan ekler. IELTS ve çocuk grubu gibi etiketler aramayı daraltır.", 1]
      ];
      var wmax = 10;
      var weights = w.map(function (x) { return '<li class="abw"><div class="abwh"><h3>' + x[0] + '</h3><span class="abwv tip" tabindex="0" data-tip="' + esc(x[2]) + '">' + x[1] + '</span></div><div class="abbar"><i style="width:' + Math.round(x[3] / wmax * 100) + '%"></i></div><p>' + esc(x[2]) + "</p></li>"; }).join("");
      var limits = [
        ["Fiyat bilgisi yok", "Kurs ücretleri yerine, seviyeye ve döneme göre değiştiği için kursun kendisine sorulmalıdır."],
        ["Puan bir örnektir", "Gösterilen puan, sayfadaki yorum örneklerinin ortalamasıdır ve Google'daki genel puanla aynı olmayabilir."],
        ["Yerinde denetim yok", "Rehber kursları ziyaret etmez ve sınıf, öğretmen veya sertifika kalitesini doğrulamaz."],
        ["Bilgi değişebilir", "Saatler, telefonlar ve adresler Ekim 2026 tarihli veridir. Kayıttan önce kursla doğrulayın."]
      ].map(function (x) { return '<li class="ablim"><h3>' + x[0] + "</h3><p>" + esc(x[1]) + "</p></li>"; }).join("");
      var progs = tagOrder.map(function (t) { return "<li><a " + href(pTag(t)) + ">" + esc(TAGS[t]) + " <small>" + fmt(tagCount[t] || 0) + "</small></a></li>"; }).join("");
      /* statistics */
      var N = items.length || 1, P = function (n) { return Math.round(n / N * 100); };
      var nWeA = 0, nRvC = 0, nTg = 0, nMulti = 0, sumR = 0, nR = 0, star = [0, 0, 0, 0, 0, 0], cats = {};
      items.forEach(function (it) { if (it.we) nWeA++; if (it.nr) nRvC++; if (it.t.length) nTg++; if (it.t.length > 1) nMulti++; cats[it.c] = (cats[it.c] || 0) + 1; (it.rv || []).forEach(function (r) { sumR += r.r; nR++; star[r.r] = (star[r.r] || 0) + 1; }); });
      var avgR = nR ? sumR / nR : 0;
      var DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"], dayN = DAYS.map(function (d, i) { return items.filter(function (it) { return it.h && it.h[i] && it.h[i].length; }).length; });
      var Y0 = 2016, Y1 = 2026, REF = new Date(2026, 9, 15), yrs = []; for (var yy = Y0; yy <= Y1; yy++) yrs.push(yy);
      var byY = {}; yrs.forEach(function (y) { byY[y] = 0; });
      items.forEach(function (it) { (it.rv || []).forEach(function (r) { var m = String(r.d).toLowerCase().match(/(bir|\d+)\s*(gün|hafta|ay|yıl)/); if (!m) return; var dd = (m[1] === "bir" ? 1 : +m[1]) * ({ "gün": 1, "hafta": 7, "ay": 30, "yıl": 365 })[m[2]]; var y = new Date(REF.getTime() - dd * 864e5).getFullYear(); byY[y < Y0 ? Y0 : y]++; }); });
      var catTop = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; }).slice(0, 6);
      var top3 = ilList.slice(0, 3).reduce(function (a, I) { return a + I.items.length; }, 0), top10 = ilList.slice(0, 10).reduce(function (a, I) { return a + I.items.length; }, 0);
      var il1 = ilList.filter(function (I) { return I.items.length <= 5; }).length;
      var bk = [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10], [10, 12], [12, 99]], bkN = bk.map(function (b) { return items.filter(function (it) { return it.rec >= b[0] && it.rec < b[1]; }).length; });
      var kf = function (v) { return v >= 1000 ? (v / 1000).toFixed(1).replace(".", ",") + "b" : String(v); };
      var hbars = function (rows, max, fv) { return '<div class="axb">' + rows.map(function (r) { return '<div class="axr" title="' + esc(r[2] || "") + '"><span>' + r[0] + '</span><i><em style="width:' + Math.max(1.5, r[1] / (max || 1) * 100).toFixed(1) + '%"></em></i><b>' + (fv ? fv(r) : fmt(r[1])) + "</b></div>"; }).join("") + "</div>"; };
      var cols = function (rows) { var mx = Math.max.apply(null, rows.map(function (r) { return r[1]; })) || 1; return '<div class="axc">' + rows.map(function (r, i) { return '<div title="' + esc(r[2] || (r[0] + " " + fmt(r[1]))) + '"><b>' + kf(r[1]) + '</b><i style="height:' + Math.max(2, r[1] / mx * 100).toFixed(1) + '%' + (r[3] ? ";opacity:" + r[3] : "") + '"></i><span>' + r[0] + "</span></div>"; }).join("") + "</div>"; };
      var acard = function (title, lead, body, wide) { return '<article class="axk' + (wide === "f" ? " w f" : wide ? " w" : "") + '"><h3>' + title + '</h3><p class="axl">' + lead + "</p>" + body + "</article>"; };
      var axq = [["Telefon", nP], ["Web sitesi", nW], ["Çalışma saati", nH], ["Harita konumu", nG], ["Yorum örneği", nRvC], ["Program etiketi", nTg]].map(function (x) { return '<div title="' + fmt(x[1]) + " / " + fmt(N) + ' kurs"><b>%' + P(x[1]) + "</b><span>" + x[0] + ' kayıtlı</span><i><em style="width:' + P(x[1]) + '%"></em></i></div>'; }).join("");
      var progRows = tagOrder.map(function (t) { var s = tagStats(t); return "<tr><td><a " + href(pTag(t)) + ">" + esc(TAGS[t]) + "</a></td><td>" + fmt(s.n) + "</td><td>" + s.k + "</td><td>%" + s.we + "</td><td>" + (s.sc ? dec(s.sc) : "Yok") + "</td></tr>"; }).join("");
      var AXCSS = '<style>.axg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.axk{background:#fff;border:1px solid var(--line);border-radius:var(--r);padding:22px;box-shadow:var(--sh);min-width:0}.axk.w{grid-column:span 2}.axk.f{grid-column:1/-1}.axk h3{margin:0 0 6px;font-size:17px}.axl{margin:0 0 14px;color:var(--muted);font-size:14.5px}' +
        '.axb{display:grid;gap:7px}.axr{display:grid;grid-template-columns:minmax(0,9.5em) 1fr auto;gap:10px;align-items:center;font-size:13.5px}.axr span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.axr span a{color:inherit}.axr i{height:10px;border-radius:99px;background:var(--line2);overflow:hidden}.axr em{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--acc),var(--amb))}.axr b{font-variant-numeric:tabular-nums;min-width:3.4em;text-align:right}' +
        '.axc{display:flex;align-items:flex-end;gap:6px;height:180px;padding-top:6px}.axc>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:0}.axc i{width:100%;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,var(--amb),var(--acc));min-height:3px}.axc b{font-size:11.5px;margin-bottom:4px;font-variant-numeric:tabular-nums}.axc span{font-size:11.5px;color:var(--muted);margin-top:6px;white-space:nowrap}' +
        '.axq{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.axq div{background:var(--bg);border-radius:14px;padding:12px 14px}.axq b{display:block;font-family:var(--fh);font-size:26px;line-height:1.1}.axq span{font-size:12.5px;color:var(--muted);font-weight:600}.axq i{display:block;height:6px;border-radius:99px;background:var(--line2);margin-top:8px;overflow:hidden}.axq i em{display:block;height:100%;background:#16A34A}' +
        '.axtw{overflow-x:auto}.axt{width:100%;border-collapse:collapse;font-size:14px}.axt th,.axt td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:right;white-space:nowrap}.axt th:first-child,.axt td:first-child{text-align:left}.axt th{font-size:12px;color:var(--muted);font-weight:700}.axnote{margin:12px 0 0;font-size:12.5px;color:var(--muted)}.abstats{grid-template-columns:repeat(5,1fr)}' +
        '@media (max-width:1020px){.axg{grid-template-columns:1fr 1fr}}@media (max-width:680px){.axg{grid-template-columns:1fr}.axk.w,.axk.f{grid-column:auto}.axq{grid-template-columns:1fr 1fr}.axr{grid-template-columns:minmax(0,7em) 1fr auto}}</style>';
      stats += [
        ["%" + P(nW), "web sitesi olan", fmt(nW) + " kursun web sitesi kayıtlıdır. Web sitesi olan kurslar önerilen sıralamada 1 puan ek alır."],
        ["%" + P(nH), "saati kayıtlı", fmt(nH) + " kursun haftalık çalışma saati kayıtlıdır, kartların şu an açık bilgisi bu saatlerden hesaplanır."],
        ["%" + P(nWeA), "hafta sonu açık", fmt(nWeA) + " kurs cumartesi veya pazar en az 1 gün açıktır."],
        [dec(avgR), "ortalama örnek puan", fmt(nR) + " yorum örneğinin yıldız ortalamasıdır, 1 yıldızlı yorumlar dahil."],
        ["%" + (nR ? Math.round(star[5] / nR * 100) : 0), "5 yıldızlı yorum", fmt(star[5]) + " yorum örneği 5 yıldız, " + fmt(star[1]) + " yorum örneği 1 yıldızdır."]
      ].map(function (x) { return '<div class="abst tip" tabindex="0" data-tip="' + esc(x[2]) + '"><b>' + x[0] + "</b><span>" + x[1] + "</span></div>"; }).join("");
      var abx = '<section id="sayilar">' + AXCSS + '<div class="wrap"><div class="shead"><div><span class="eyebrow">Sayılarla rehber</span><h2>' + fmt(items.length) + " kursun veri profili</h2><p>Bu bölümdeki her sayı, rehberde listelenen kurs kayıtlarından sayfa açılırken hesaplanır. Bir çubuğun ya da sütunun üzerine gelince tam sayı görünür.</p></div></div><div class=\"axg\">" +
        acard("Veri doluluğu", "Veri doluluğu, " + fmt(items.length) + " kursun kaçında ilgili alanın kayıtlı olduğunu gösterir.", '<div class="axq">' + axq + "</div>", true) +
        acard("Yıldız dağılımı", fmt(nR) + " yorum örneğinin ortalaması " + dec(avgR) + " yıldızdır.", hbars([5, 4, 3, 2, 1].map(function (k) { return ["★".repeat(k), star[k] || 0, k + " yıldız"]; }), Math.max.apply(null, star), function (r) { return "%" + (nR ? Math.round(r[1] / nR * 100) : 0); })) +
        acard("İllere göre yoğunluk", "İlk 3 il kursların yüzde " + P(top3) + "'ini, ilk 10 il yüzde " + P(top10) + "'ini barındırır. " + il1 + " ilde 5 veya daha az kurs vardır.", hbars(ilList.slice(0, 10).map(function (I) { return ["<a " + href(pIl(I)) + ">" + esc(I.name) + "</a>", I.items.length, I.name + ", " + Object.keys(I.ic).length + " ilçe"]; }), ilList[0].items.length), true) +
        acard("Kategoriler", "Kategori, kursun Google profilinde seçtiği işletme türüdür.", hbars(catTop.map(function (c) { return [esc(c), cats[c], c]; }), cats[catTop[0]])) +
        acard("Haftanın günleri", "Haftanın her günü açık olan kurs sayısı, " + fmt(nH) + " saati kayıtlı kurstan hesaplanır. Pazar günü " + fmt(dayN[6]) + " kurs açıktır.", cols(DAYS.map(function (d, i) { return [d, dayN[i], d + " günü açık " + fmt(dayN[i]) + " kurs", i > 4 ? .75 : 0]; }))) +
        acard("Yıllara göre yorum örneği", "Yıl, Google yorumundaki göreli tarih etiketinden Ekim 2026'ya göre hesaplanır ve yaklaşıktır.", cols(yrs.map(function (y, i) { return [(i ? "'" : "≤") + String(y).slice(2), byY[y], y + " yılında " + fmt(byY[y]) + " yorum örneği"]; }))) +
        acard("Öneri skoru dağılımı", "Öneri skoru, sıralama yöntemindeki 5 sinyalin toplamıdır ve teorik olarak en fazla 15,4 olabilir.", cols(bk.map(function (b, i) { return [b[1] > 50 ? b[0] + "+" : b[0] + "–" + b[1], bkN[i], fmt(bkN[i]) + " kursun skoru " + b[0] + (b[1] > 50 ? " ve üzeri" : " ile " + b[1] + " arası")]; }))) +
        acard("Programların karşılaştırması", fmt(nMulti) + " kurs en az 2 program etiketi taşır. Tablo her programın kurs sayısını, il kapsamını, hafta sonu açık oranını ve örnek puanını gösterir.", '<div class="axtw"><table class="axt"><thead><tr><th>Program</th><th>Kurs</th><th>İl</th><th>Hafta sonu</th><th>Puan</th></tr></thead><tbody>' + progRows + "</tbody></table></div>", "f") +
        "</div></div></section>";
      var html = '<header class="phead abhead"><div class="wrap">' + crumbs([["Ana sayfa", "/"], ["Hakkımızda", null]]) +
        "<h1>Hakkımızda</h1><p>" + BRAND + ", Türkiye'deki " + fmt(items.length) + " İngilizce kursunu " + ilList.length + " il ve " + fmt(nIlce) + " ilçede il, ilçe, program ve çalışma saatine göre karşılaştıran bir kurs rehberidir. Rehber üyelik istemez, kurs arayan kişiden ücret almaz.</p>" +
        '<div class="abstats">' + stats + "</div></div></header>" +
        '<section><div class="wrap abtwo"><div><span class="eyebrow">Neden var</span><h2>Bir kurs seçmek için 20 sekme açmaya gerek yok</h2></div><div class="abprose"><p>İngilizce kursu aramak çoğu zaman haritada onlarca profili tek tek açmak, saatleri not etmek ve yorumları karşılaştırmak demektir. ' + BRAND + " bu dağınık bilgiyi tek bir listede toplar.</p><p>Her il ve ilçe sayfası o bölgedeki kursları aynı düzende gösterir. Bugünkü çalışma saati, şu an açık olup olmadığı, program etiketleri, yorum örnekleri, telefon ve web sitesi aynı kartta yer alır. Karşılaştırma aracı en fazla 3 kursu yan yana koyar.</p></div></div></section>" + abx +
        '<section class="absoft" id="veri"><div class="wrap"><div class="shead"><div><span class="eyebrow">Veri kaynağı</span><h2>Veriler nereden geliyor</h2><p>Kurs bilgileri Google Haritalar\'daki herkese açık işletme profillerinden <time datetime=\"2026-10\">Ekim 2026</time> itibarıyla derlendi. ' + fmt(raw) + " kayıttan sürücü kursu, cami, üniversite bölümü ve yalnızca başka bir dil öğreten okullar çıkarıldı. Aynı ad ve adresle iki kez görünen kurslar tek kayıtta birleştirildi.</p></div></div><dl class=\"absrcg\">" + src + "</dl></div></section>" +
        '<section id="yontem"><div class="wrap"><div class="shead"><div><span class="eyebrow">Sıralama yöntemi</span><h2>Kurslar hangi sırayla listelenir</h2><p>Önerilen sıralama yalnızca aşağıdaki 5 veri sinyalinin toplamına dayanır. Puanları eşit olan kurslar alfabetik sıraya göre dizilir. Liste sayfalarında puana veya ada göre sıralamayı kendiniz de seçebilirsiniz.</p></div></div><ol class="abwg">' + weights + "</ol></div></section>" +
        '<section class="absoft"><div class="wrap abtwo"><div><span class="eyebrow">Program etiketleri</span><h2>' + tagOrder.length + ' program, kurs adından ve yorumlardan</h2><p style="color:var(--muted)">Bir kurs, adında veya öğrenci yorumlarında programla ilgili bir ifade geçtiğinde o programın etiketini alır. Örneğin yorumda "IELTS sınavına hazırlandım" geçen bir kurs IELTS etiketini alır.</p></div><ul class="abprog">' + progs + "</ul></div></section>" +
        '<section><div class="wrap"><div class="shead"><div><span class="eyebrow">Sınırlar</span><h2>Rehberin göstermediği bilgiler</h2></div></div><ul class="ablimg">' + limits + "</ul></div></section>" +
        '<section style="padding-top:0"><div class="wrap"><div class="abcta"><div><h2>Kursunuzun bilgisi yanlış mı?</h2><p>Kurs bilgileri Google İşletme Profili\'nden geldiği için en hızlı düzeltme profilinizi güncellemektir, değişiklik bir sonraki veri güncellemesinde rehbere yansır.'  + (CONTACT ? " Acil bir düzeltme için bize yazabilirsiniz." : "") + '</p></div><div class="abctab">' + (CONTACT ? '<a class="btn" href="mailto:' + CONTACT + '?subject=Kurs%20bilgisi%20d%C3%BCzeltme">' + CONTACT + '</a>' : "") + '<a class="btn ghost" ' + href("/ingilizce-kursu/") + ">Kursları keşfet</a></div></div></div></section>";
      return { title: "Hakkımızda | " + BRAND + " nasıl çalışır", desc: BRAND + " " + fmt(items.length) + " İngilizce kursunu " + ilList.length + " ilde karşılaştırır. Verilerin kaynağını, sıralama yöntemini ve rehberin sınırlarını okuyun.", html: html, schema: [] };
    }
    function offlinePage() {
      return { title: "Çevrimdışısınız | " + BRAND, desc: "", noindex: true, schema: [], html: '<header class="phead"><div class="wrap"><h1>İnternet bağlantısı yok</h1><p>Bu sayfa henüz cihazınıza kaydedilmedi. Daha önce açtığınız il, ilçe ve kurs sayfaları bağlantı olmadan da açılır.</p><p style="margin-top:18px"><a class="btn" ' + href("/") + '>Ana sayfaya dön</a> <button class="btn ghost" onclick="location.reload()">Tekrar dene</button></p></div></header>' };
    }

    function routes() {
      var r = ["/", "/ingilizce-kursu/", "/program/", "/ara/", "/hakkimizda/"];
      ilList.forEach(function (I) { r.push(pIl(I)); Object.keys(I.ic).forEach(function (k) { r.push(pIc(I, I.ic[k])); }); });
      tagOrder.forEach(function (t) { r.push(pTag(t)); });
      items.forEach(function (it) { r.push(pIt(it)); });
      return r;
    }
    /* ---------- structured data: 1 connected @graph per page ---------- */
    var SITE = "https://ingilizcekurslari.courses", MOD = "2026-11-15";
    function catLow(c) { return String(c).split(" ").map(function (w) { return /^(İngilizce|Cambridge|IELTS|TOEFL)$/.test(w) ? w : w.toLocaleLowerCase("tr"); }).join(" "); }
    function U(p) { return SITE + p; }
    function ldGraph(path, ctx, out) {
      var url = U(path), nodes = [];
      var ORG = { "@type": "Organization", "@id": SITE + "/#organization", name: BRAND, url: SITE + "/", logo: { "@type": "ImageObject", "@id": SITE + "/#logo", url: SITE + "/assets/icons/icon-512.png", contentUrl: SITE + "/assets/icons/icon-512.png", width: 512, height: 512, caption: BRAND }, image: { "@id": SITE + "/#logo" } };
      var WS = { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: BRAND, alternateName: "ingilizcekurslari.courses", description: "Türkiye'deki İngilizce kurslarını il, ilçe ve programa göre karşılaştıran rehber.", inLanguage: "tr-TR", publisher: { "@id": ORG["@id"] }, potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: SITE + "/ara/?q={search_term_string}" }, "query-input": "required name=search_term_string" } };
      nodes.push(ORG, WS);
      var cr = [["Ana sayfa", "/"]];
      if (ctx.k === "all") cr.push(["İngilizce kursları", "/ingilizce-kursu/"]);
      if (ctx.k === "il" || ctx.k === "ic" || ctx.k === "kurs") { cr.push(["İngilizce kursları", "/ingilizce-kursu/"], [ctx.I.name, pIl(ctx.I)]); }
      if (ctx.k === "ic" || ctx.k === "kurs") cr.push([ctx.C.name, pIc(ctx.I, ctx.C)]);
      if (ctx.k === "kurs") cr.push([ctx.it.n, pIt(ctx.it)]);
      if (ctx.k === "tagidx" || ctx.k === "tag") cr.push(["Programlar", "/program/"]);
      if (ctx.k === "tag") cr.push([PROG[ctx.t].h.charAt(0).toLocaleUpperCase("tr") + PROG[ctx.t].h.slice(1), pTag(ctx.t)]);
      if (ctx.k === "ara") cr.push(["Kurs ara", "/ara/"]);
      if (ctx.k === "about") cr.push(["Hakkımızda", "/hakkimizda/"]);
      var BC = { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: cr.map(function (c, i) { return { "@type": "ListItem", position: i + 1, name: c[0], item: U(c[1]) }; }) };
      var typ = { home: "WebPage", all: "CollectionPage", il: "CollectionPage", ic: "CollectionPage", tag: "CollectionPage", tagidx: "CollectionPage", kurs: "ItemPage", ara: "SearchResultsPage", about: "AboutPage" }[ctx.k] || "WebPage";
      var WP = { "@type": typ, "@id": url + "#webpage", url: url, name: out.title, description: out.desc || undefined, inLanguage: "tr-TR", isPartOf: { "@id": WS["@id"] }, breadcrumb: { "@id": BC["@id"] }, dateModified: MOD };
      if (ctx.k === "home") { WP.about = { "@id": ORG["@id"] }; delete WP.breadcrumb; }
      if (ctx.k === "about") { WP.about = { "@id": ORG["@id"] }; WP.mainEntity = { "@id": ORG["@id"] }; ORG.description = "Türkiye'deki İngilizce kurslarını il, ilçe, program ve çalışma saatine göre karşılaştıran kurs rehberi."; if (CONTACT) ORG.email = CONTACT; if (CONTACT) ORG.contactPoint = { "@type": "ContactPoint", contactType: "customer support", email: CONTACT, availableLanguage: ["tr"] }; ORG.areaServed = { "@type": "Country", name: "Türkiye" }; ORG.knowsAbout = ["İngilizce kursu", "dil okulu"].concat(tagOrder.map(function (t) { return TAGS[t]; })); }
      nodes.push(WP);
      if (ctx.k !== "home") nodes.push(BC);
      function list(id, name, entries, total) {
        return { "@type": "ItemList", "@id": url + "#" + id, name: name, numberOfItems: total || entries.length, itemListOrder: "https://schema.org/ItemListOrderAscending", itemListElement: entries.map(function (e, i) { return { "@type": "ListItem", position: i + 1, url: U(e[1]), name: e[0] }; }) };
      }
      function place(I, C) {
        var p = { "@type": "AdministrativeArea", "@id": U(C ? pIc(I, C) : pIl(I)) + "#place", name: C ? C.name : I.name, containedInPlace: C ? { "@type": "AdministrativeArea", "@id": U(pIl(I)) + "#place", name: I.name, containedInPlace: { "@type": "Country", name: "Türkiye", identifier: "TR" } } : { "@type": "Country", name: "Türkiye", identifier: "TR" } };
        var c = llc((C || I).items); if (c) p.geo = { "@type": "GeoCoordinates", latitude: c[0], longitude: c[1] };
        return p;
      }
      var courseList = function (arr, n) { return arr.slice().sort(byRec).slice(0, n).map(function (it) { return [it.n, pIt(it)]; }); };
      if (ctx.k === "home") { var L = list("sehirler", "Şehre göre İngilizce kursları", ilList.slice(0, 20).map(function (I) { return [I.name + " İngilizce kursları", pIl(I)]; }), ilList.length); WP.mainEntity = { "@id": L["@id"] }; nodes.push(L); }
      if (ctx.k === "all") { var L2 = list("iller", "Türkiye'de il il İngilizce kursları", ilAlpha.map(function (I) { return [I.name + " İngilizce kursları", pIl(I)]; })); WP.mainEntity = { "@id": L2["@id"] }; nodes.push(L2); }
      if (ctx.k === "il") { var P = place(ctx.I), L3 = list("kurslar", ctx.I.name + " İngilizce kursları", courseList(ctx.I.items, 60), ctx.I.items.length); WP.about = { "@id": P["@id"] }; WP.mainEntity = { "@id": L3["@id"] }; nodes.push(P, L3); }
      if (ctx.k === "ic") { var P2 = place(ctx.I, ctx.C), L4 = list("kurslar", ctx.C.name + " İngilizce kursları", courseList(ctx.C.items, 100), ctx.C.items.length); WP.about = { "@id": P2["@id"] }; WP.mainEntity = { "@id": L4["@id"] }; nodes.push(P2, L4); }
      if (ctx.k === "tagidx") { var L5 = list("programlar", "İngilizce kurs programları", tagOrder.map(function (t) { return [PROG[t].h, pTag(t)]; })); WP.mainEntity = { "@id": L5["@id"] }; nodes.push(L5); }
      if (ctx.k === "tag") { var tl = items.filter(function (it) { return it.t.indexOf(ctx.t) > -1; }), DT = { "@type": "DefinedTerm", "@id": url + "#program", name: PROG[ctx.t].h, description: progDef(ctx.t), inDefinedTermSet: U("/program/") }, L6 = list("kurslar", PROG[ctx.t].h, courseList(tl, 60), tl.length); WP.about = { "@id": DT["@id"] }; WP.mainEntity = { "@id": L6["@id"] }; nodes.push(DT, L6); }
      if (ctx.k === "kurs") {
        var it = ctx.it, pc = (it.a || "").match(/\b(\d{5})\b/), B = { "@type": ["EducationalOrganization", "LocalBusiness"], "@id": url + "#kurs", name: it.n, alternateName: shortName(it.n) !== it.n ? shortName(it.n) : undefined, url: it.w || url, mainEntityOfPage: { "@id": WP["@id"] }, description: it.n + ", " + it.ic + " " + it.il + " konumunda " + catLow(it.c) + " olarak kayıtlı bir İngilizce kursudur.", address: { "@type": "PostalAddress", streetAddress: (it.a || "").replace(/,?\s*\d{5}\s+[^,]*\/[^,]*$/, "").replace(/,?\s*[^,\/]+\/[^,\/]+$/, "").trim() || undefined, addressLocality: it.ic, addressRegion: it.il, postalCode: pc ? pc[1] : undefined, addressCountry: "TR" }, areaServed: place(ctx.I, ctx.C), hasMap: "https://www.google.com/maps?ftid=" + it.k, knowsLanguage: ["en", "tr"], knowsAbout: ["İngilizce"].concat(it.t.map(function (t) { return TAGS[t]; })) };
        if (it.ph) B.telephone = it.ph;
        if (it.w) B.sameAs = [it.w];
        if (it.la != null) B.geo = { "@type": "GeoCoordinates", latitude: it.la, longitude: it.lo };
        if (it.h) { var en = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], spec = []; it.h.forEach(function (d, i) { (d || []).forEach(function (s) { spec.push({ "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/" + en[i], opens: hm(s[0]), closes: s[1] >= 1440 ? "23:59" : hm(s[1]) }); }); }); if (spec.length) B.openingHoursSpecification = spec; }
        WP.mainEntity = { "@id": B["@id"] }; WP.about = { "@id": B["@id"] }; nodes.push(B);
      }
      (out.schema || []).forEach(function (s) {
        if (s && s["@type"] === "FAQPage") { var F = { "@type": "FAQPage", "@id": url + "#faq", isPartOf: { "@id": WP["@id"] }, inLanguage: "tr-TR", mainEntity: s.mainEntity }; if (ctx.k === "kurs") F.about = { "@id": url + "#kurs" }; nodes.push(F); WP.hasPart = { "@id": F["@id"] }; }
      });
      return [{ "@context": "https://schema.org", "@graph": JSON.parse(JSON.stringify(nodes)) }];
    }

    function render(path) {
      CUR = path;
      var seg = path.split("/").filter(Boolean), out = null, ctx = { k: "404" };
      if (!seg.length) { out = home(); ctx = { k: "home" }; }
      else if (seg[0] === "ingilizce-kursu") {
        if (seg.length === 1) { out = allIl(); ctx = { k: "all" }; }
        else if (il[seg[1]]) { var I = il[seg[1]]; if (seg.length === 2) { out = ilPage(I); ctx = { k: "il", I: I }; } else if (I.ic[seg[2]]) { out = icPage(I, I.ic[seg[2]]); ctx = { k: "ic", I: I, C: I.ic[seg[2]] }; } }
      } else if (seg[0] === "kurs" && byKey[seg[1] + "/" + seg[2]]) { var it0 = byKey[seg[1] + "/" + seg[2]]; out = itemPage(it0); ctx = { k: "kurs", it: it0, I: il[it0.ils], C: il[it0.ils].ic[it0.ics] }; }
      else if (seg[0] === "program") { if (seg.length === 1) { out = tagIndex(); ctx = { k: "tagidx" }; } else if (TAGS[seg[1]]) { out = tagPage(seg[1]); ctx = { k: "tag", t: seg[1] }; } }
      else if (seg[0] === "ara") { out = searchPage(); ctx = { k: "ara" }; }
      else if (seg[0] === "hakkimizda" && seg.length === 1) { out = aboutPage(); ctx = { k: "about" }; }
      else if (seg[0] === "cevrimdisi" && seg.length === 1) { out = offlinePage(); ctx = { k: "404" }; }
      if (!out) out = { title: "Sayfa bulunamadı | " + BRAND, desc: "", html: '<header class="phead"><div class="wrap"><h1>Sayfa bulunamadı</h1><p>Aradığınız sayfa taşınmış olabilir. <a ' + href("/ingilizce-kursu/") + ">Tüm illere göz atın.</a></p></div></header>", schema: [], noindex: true };
      CUR = path;
      if (ctx.k !== "404") out.ld = ldGraph(path, ctx, out);
      out.header = header(); out.footer = footer();
      return out;
    }
    return { render: render, routes: routes, card: card, listing: listing, il: il, search: search, items: items, href: href, mapPoints: mapPoints, shortName: shortName };
  }

  var api = { Site: Site, norm: norm, DAYS: DAYS };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.IKSite = api;
})(this);
