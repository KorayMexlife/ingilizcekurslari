/* ingilizcekurslari.com client behaviours, shared by static pages and the spa preview */
(function (root) {
  function nowTR() { var d = new Date(Date.now() + 3 * 3600e3); return { day: (d.getUTCDay() + 6) % 7, min: d.getUTCHours() * 60 + d.getUTCMinutes() }; }
  function hm(m) { m = m % 1440; return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function parseH(el) { var s = el.getAttribute("data-h"); if (s == null) { var c = el.closest("[data-h]"); s = c ? c.getAttribute("data-h") : ""; } try { return s ? JSON.parse(s) : null; } catch (e) { return null; } }
  function isOpen(h) {
    if (!h) return null; var n = nowTR(), t = h[n.day], y = h[(n.day + 6) % 7];
    if (t == null && y == null) return null;
    var open = (t || []).some(function (s) { return n.min >= s[0] && n.min < s[1]; }) || (y || []).some(function (s) { return s[1] > 1440 && n.min + 1440 < s[1]; });
    return open;
  }
  function todayTxt(h) {
    if (!h) return null; var d = h[nowTR().day];
    if (d == null) return null; if (!d.length) return "Bugün kapalı";
    return "Bugün " + d.map(function (s) { return s[0] === 0 && s[1] === 1440 ? "24 saat" : hm(s[0]) + " ile " + hm(s[1]); }).join(", ");
  }
  function hours(root) {
    if (!root.__hoursTimer && typeof setInterval !== "undefined") { root.__hoursTimer = setInterval(function () { hours(root); }, 60000); }
    root.querySelectorAll("[data-oh]").forEach(function (el) {
      if (el.__lf) return;
      var o = isOpen(parseH(el));
      el.className = "open " + (o === null ? "u" : o ? "y" : "n");
      el.textContent = o === null ? "Saat bilgisi yok" : o ? "Şimdi açık" : "Şimdi kapalı";
    });
    root.querySelectorAll("[data-today]").forEach(function (el) { if (el.closest(".facts") && el.closest("main") && el.closest("main").querySelector(".facts [data-oh]").__lf) return; var t = todayTxt(parseH(el)); if (t) el.textContent = t; });
    root.querySelectorAll("[data-hrs] tr").forEach(function (tr) { if (+tr.getAttribute("data-day") === nowTR().day) tr.className = "today"; });
  }
  /* filters, search and panel state live in history.state, the address never changes */
  var ASV = typeof document !== "undefined" && document.currentScript && document.currentScript.src.split("?")[1];
  function hs() { try { var s = history.state; return s && typeof s === "object" ? s : {}; } catch (e) { return {}; } }
  function hset(p, push) { if (root.IK_SPA) return; try { history[push ? "pushState" : "replaceState"](Object.assign({}, hs(), p), ""); } catch (e) {} }
  function listing(L, preset, mem) {
    var cards = Array.prototype.slice.call(L.querySelectorAll(".cards > .card"));
    var box = L.querySelector(".cards"), per = +L.getAttribute("data-page") || 24, shown = per;
    var st = { q: "", ic: "", sort: "rec", tags: {}, tog: {} }, live = false;
    function apply(reset) {
      if (reset) shown = per;
      var q = IKSiteNorm(st.q), tags = Object.keys(st.tags);
      var vis = cards.filter(function (c) {
        if (q && c.getAttribute("data-n").indexOf(q) < 0) return false;
        if (st.ic && c.getAttribute("data-ic") !== st.ic) return false;
        var ct = " " + c.getAttribute("data-t") + " ";
        if (tags.some(function (t) { return ct.indexOf(" " + t + " ") < 0; })) return false;
        if (st.tog.w && c.getAttribute("data-w") !== "1") return false;
        if (st.tog.we && c.getAttribute("data-we") !== "1") return false;
        if (st.tog.open && isOpen(parseH(c)) !== true) return false;
        return true;
      });
      var key = st.sort;
      vis.sort(function (a, b) {
        if (key === "az") return a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent, "tr");
        if (key === "sc") return (+b.getAttribute("data-sc") - +a.getAttribute("data-sc")) || (+b.getAttribute("data-nr") - +a.getAttribute("data-nr"));
        return +b.getAttribute("data-rec") - +a.getAttribute("data-rec");
      });
      cards.forEach(function (c) { c.classList.add("hidden"); });
      vis.forEach(function (c, i) { box.appendChild(c); if (i < shown) c.classList.remove("hidden"); });
      L.querySelector("[data-count]").textContent = vis.length.toLocaleString("tr-TR") + " kurs listeleniyor";
      L.querySelector("[data-empty]").classList.toggle("hidden", vis.length > 0);
      L.querySelector("[data-more]").classList.toggle("hidden", vis.length <= shown);
      if (live && mem) { var o = {}; o[mem] = { st: st, shown: shown }; hset(o); }
    }
    L.querySelectorAll("[data-f]").forEach(function (el) { el.addEventListener("input", function () { st[el.getAttribute("data-f")] = el.value; apply(true); }); });
    L.querySelectorAll("[data-tag]").forEach(function (b) { b.addEventListener("click", function () { var t = b.getAttribute("data-tag"); if (st.tags[t]) delete st.tags[t]; else st.tags[t] = 1; b.classList.toggle("on"); apply(true); }); });
    L.querySelectorAll("[data-tog]").forEach(function (b) { b.addEventListener("click", function () { var t = b.getAttribute("data-tog"); st.tog[t] = !st.tog[t]; b.classList.toggle("on"); apply(true); }); });
    L.querySelector("[data-more]").addEventListener("click", function () { shown += per; apply(false); });
    L.querySelectorAll("[data-tag],[data-tog]").forEach(function (b) { b.type = "button"; b.setAttribute("aria-pressed", "false"); b.addEventListener("click", function () { b.setAttribute("aria-pressed", b.classList.contains("on") ? "true" : "false"); }); });
    var old = mem && !root.IK_SPA && hs()[mem];
    if (old && old.st) {
      st = old.st;
      L.querySelectorAll("[data-f]").forEach(function (el) { el.value = st[el.getAttribute("data-f")] || (el.getAttribute("data-f") === "sort" ? "rec" : ""); });
      L.querySelectorAll("[data-tag]").forEach(function (b) { b.classList.toggle("on", !!st.tags[b.getAttribute("data-tag")]); });
      L.querySelectorAll("[data-tog]").forEach(function (b) { b.classList.toggle("on", !!st.tog[b.getAttribute("data-tog")]); });
    } else if (preset) {
      var P = new URLSearchParams(preset);
      (P.get("program") || "").split(",").filter(Boolean).forEach(function (t) { var b = L.querySelector('[data-tag="' + t + '"]'); if (b) { st.tags[t] = 1; b.classList.add("on"); } });
      var fm = { acik: "open", "hafta-sonu": "we", web: "w" };
      (P.get("filtre") || "").split(",").filter(Boolean).forEach(function (f) { var k = fm[f]; var b = k && L.querySelector('[data-tog="' + k + '"]'); if (b) { st.tog[k] = true; b.classList.add("on"); } });
      var so = { puan: "sc", az: "az" }[P.get("sirala")]; if (so) { st.sort = so; L.querySelector('[data-f="sort"]').value = so; }
      var ic = P.get("ilce"), sel = L.querySelector('[data-f="ic"]'); if (ic && sel) { st.ic = ic; sel.value = ic; }
    }
    L.querySelectorAll("[data-tag],[data-tog]").forEach(function (b) { b.setAttribute("aria-pressed", b.classList.contains("on") ? "true" : "false"); });
    if (old && old.shown) { shown = old.shown; apply(false); } else apply(true);
    live = true;
  }

  /* ---------- in-page results panel, opened by search boxes and filter links ---------- */
  var siteP = null;
  function loadSite() {
    if (siteP) return siteP;
    var js = root.IKSite ? Promise.resolve() : new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "/assets/render.js" + (ASV ? "?" + ASV : ""); s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    var data = fetch("/data/search.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    siteP = Promise.all([js, data]).then(function (x) { return root.IKSite.Site(x[1], "static"); });
    siteP.catch(function () { siteP = null; });
    return siteP;
  }
  var NORES = "Sonuç bulunamadı. Daha kısa bir arama deneyin, örneğin yalnızca ilçe adı.";
  function fillSearch(site, q, box, key) {
    var r = site.search(q);
    box.innerHTML = r.list.length ? site.listing(r.list) : "";
    if (r.list.length) { hours(box); listing(box.querySelector(".listing"), r.open ? "filtre=acik" : "", key); }
    return r.list.length;
  }
  var panel = null, panelBack = null, panelN = 0;
  function panelEl() {
    if (panel) return panel;
    var d = document.createElement("dialog"); d.className = "ikp"; d.setAttribute("aria-labelledby", "ikp-t");
    d.innerHTML = '<div class="ikp-h"><div class="ikp-top"><h2 id="ikp-t"></h2><button type="button" class="ikp-x" aria-label="Sonuçları kapat">✕</button></div>' +
      '<form class="sbox" role="search"><input name="q" type="text" enterkeyhint="search" autocomplete="off" placeholder="İl, ilçe, kurs adı veya program yazın" aria-label="Kurs ara"><button class="btn" type="submit">Ara</button></form>' +
      '<p class="ikp-m" role="status"></p></div><div class="ikp-b"></div>';
    document.body.appendChild(d);
    d.addEventListener("cancel", function (e) { e.preventDefault(); panelClose(); });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest(".ikp-x")) panelClose(); });
    d.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); var q = d.querySelector("input").value.trim(); if (q) { hset({ ik: { q: q }, ikf: null }); panelShow({ q: q }); } });
    return (panel = d);
  }
  function panelOpen(spec) { panelBack = document.activeElement; hset({ ik: spec, ikf: null }, true); panelShow(spec); }
  function panelHide() {
    panelN++;
    if (!panel || !panel.open) return;
    panel.close(); document.documentElement.classList.remove("ikp-open");
    if (panelBack && panelBack.isConnected) panelBack.focus({ preventScroll: true });
  }
  function panelClose() { var had = hs().ik; panelHide(); if (had) history.back(); }
  function panelShow(spec) {
    var d = panelEl(), h = d.querySelector("h2"), m = d.querySelector(".ikp-m"), b = d.querySelector(".ikp-b"), n = ++panelN;
    h.textContent = spec.q ? "“" + spec.q + "” için kurslar" : "İngilizce kursları";
    d.querySelector("input").value = spec.q || ""; m.textContent = "Kurslar yükleniyor"; b.innerHTML = "";
    if (!d.open) { d.showModal(); document.documentElement.classList.add("ikp-open"); }
    d.scrollTop = 0;
    if (!spec.q) d.querySelector(".ikp-x").focus();
    loadSite().then(function (site) {
      if (n !== panelN) return;
      if (spec.q) { m.textContent = fillSearch(site, spec.q, b, "ikf") ? "" : NORES; return; }
      var I = site.il[spec.il], C = I && spec.ic && I.ic[spec.ic]; if (!I) { location.href = spec.u; return; }
      var name = C ? C.name + ", " + I.name : I.name;
      h.textContent = name + " İngilizce kursları"; m.innerHTML = "<a></a>"; m.firstChild.href = spec.u; m.firstChild.textContent = (C ? C.name : I.name) + " sayfasını aç →";
      var ics = Object.keys(I.ic).map(function (k) { return I.ic[k]; }).sort(function (x, y) { return y.items.length - x.items.length; });
      b.innerHTML = C ? site.listing(C.items) : site.listing(I.items, { ilce: ics });
      hours(b); listing(b.querySelector(".listing"), spec.p, "ikf");
    }).catch(function (e) { console.error(e); if (n === panelN) m.textContent = "Kurslar yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin."; });
  }
  function panelInit(onAra) {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest("a[data-q],a[data-preset]"); if (!a) return;
      var q = a.getAttribute("data-q");
      if (q) { e.preventDefault(); if (onAra) onAra(q); else panelOpen({ q: q }); return; }
      var u = a.getAttribute("href"), s = u.split("/").filter(Boolean);
      if (s[0] !== "ingilizce-kursu" || !s[1]) return;
      e.preventDefault(); panelOpen({ il: s[1], ic: s[2] || "", p: a.getAttribute("data-preset"), u: u });
    });
    root.addEventListener("popstate", function () { var k = hs().ik; if (k) panelShow(k); else panelHide(); });
    if (hs().ik) panelShow(hs().ik);
  }
  /* links shared before with ?q= or ?filtre= still open filtered, then the address is cleaned */
  function cleanUrl() {
    var P = new URLSearchParams(location.search), hit = false;
    ["q", "program", "filtre", "sirala", "ilce"].forEach(function (k) { if (P.has(k)) { hit = true; P.delete(k); } });
    if (hit) try { var s = P.toString(); history.replaceState(history.state, "", location.pathname + (s ? "?" + s : "") + location.hash); } catch (e) {}
  }
  var TRM = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "Ç": "c", "Ğ": "g", "İ": "i", "I": "i", "Ö": "o", "Ş": "s", "Ü": "u" };
  var IKSiteNorm = function (s) { return String(s || "").replace(/[çğıöşüÇĞİIÖŞÜ]/g, function (c) { return TRM[c]; }).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); };

  function mk(meta, u, preset) { return meta.mode === "spa" ? 'href="' + u + '"' + (preset ? ' data-preset="' + preset + '"' : "") : 'href="' + u + '"' + (preset ? ' data-preset="' + preset + '"' : ""); }
  function escH(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function fmtN(n) { return Number(n).toLocaleString("tr-TR"); }

  function faqTabs(root) {
    root.querySelectorAll("[data-ftabs]").forEach(function (w) {
      var btns = w.querySelectorAll("[data-fq]");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b ? "true" : "false"); });
          w.querySelectorAll("[data-fp]").forEach(function (p) { p.hidden = p.getAttribute("data-fp") !== b.getAttribute("data-fq"); });
        });
      });
    });
  }

  function featured(root) {
    var F = root.querySelector("[data-feat]"); if (!F) return;
    var meta = JSON.parse(F.getAttribute("data-fmeta")), grid = F.querySelector("[data-fgrid]");
    var cards = Array.prototype.slice.call(grid.children), st = { t: "", c: "" };
    var all = F.querySelector("[data-fall]"), emp = F.querySelector("[data-fempty]");
    function setLink(a, u, preset) { a.setAttribute("href", u); if (preset) a.setAttribute("data-preset", preset); else a.removeAttribute("data-preset"); }
    function apply() {
      var vis = cards.filter(function (c) { return (!st.t || (" " + c.getAttribute("data-t") + " ").indexOf(" " + st.t + " ") > -1) && (!st.c || c.getAttribute("data-il") === st.c); });
      if (!st.t && !st.c) vis = cards.filter(function (c) { return c.hasAttribute("data-top"); }).sort(function (a, b) { return a.getAttribute("data-top") - b.getAttribute("data-top"); });
      else vis.sort(function (a, b) { return b.getAttribute("data-rec") - a.getAttribute("data-rec"); });
      cards.forEach(function (c) { c.classList.add("hidden"); });
      vis.slice(0, 8).forEach(function (c) { grid.appendChild(c); c.classList.remove("hidden"); });
      emp.classList.toggle("hidden", vis.length > 0);
      var txt = "Tüm kursları görün →";
      if (st.c && st.t) { setLink(all, meta.ilU[st.c], "program=" + st.t); txt = meta.ilName[st.c] + " için tümünü görün →"; }
      else if (st.c) { setLink(all, meta.ilU[st.c]); txt = meta.ilName[st.c] + " kurslarının tümü →"; }
      else if (st.t) { setLink(all, meta.tagU[st.t]); txt = "Bu programdaki tüm kurslar →"; }
      else setLink(all, meta.all);
      all.textContent = txt;
      if (st.c) setLink(emp.querySelector("a"), meta.ilU[st.c], st.t ? "program=" + st.t : "");
    }
    F.querySelectorAll("[data-ft]").forEach(function (b) { b.addEventListener("click", function () { F.querySelectorAll("[data-ft]").forEach(function (x) { x.classList.toggle("on", x === b); }); st.t = b.getAttribute("data-ft"); apply(); }); });
    F.querySelector("[data-fc]").addEventListener("change", function (e) { st.c = e.target.value; apply(); });
    apply();
  }

  /* ---------- compare tray ---------- */
  var CMP = [];
  try { CMP = JSON.parse(localStorage.getItem("ikCompare") || "[]") || []; } catch (e) { CMP = []; }
  function cmpSave() { try { localStorage.setItem("ikCompare", JSON.stringify(CMP)); } catch (e) {} }
  function cmpHas(u) { return CMP.some(function (o) { return o.u === u; }); }
  function cmpBtn(o) {
    var we = o.we != null ? o.we : (o.h && ((o.h[5] && o.h[5].length) || (o.h[6] && o.h[6].length)) ? 1 : 0);
    var d = { u: o.u, n: o.n, ic: o.icn || o.ic, c: o.c, sc: o.sc, nr: o.nr, t: o.t || [], h: o.h || 0, w: o.w ? 1 : 0, we: we ? 1 : 0 };
    return '<button class="pcmp' + (cmpHas(o.u) ? " on" : "") + '" data-cmp="' + escH(JSON.stringify(d)) + '">' + (cmpHas(o.u) ? "✓ Karşılaştırmada" : "+ Karşılaştır") + "</button>";
  }
  function cmpTray() {
    var t = document.querySelector(".cmptray");
    if (!t) { t = document.createElement("button"); t.className = "cmptray"; t.addEventListener("click", cmpModal); document.body.appendChild(t); }
    t.innerHTML = '<span class="ci2">⇄</span> Kursları karşılaştır <b>' + CMP.length + "</b>";
    t.classList.toggle("on", CMP.length > 0);
  }
  function cmpModal() {
    var m = document.querySelector(".cmpmodal"); if (m) m.remove();
    m = document.createElement("div"); m.className = "cmpmodal"; m.setAttribute("role", "dialog");
    var meta = { mode: root.IK_SPA ? "spa" : "static" };
    var best = Math.max.apply(null, CMP.map(function (o) { return o.nr ? o.sc : 0; }));
    var rows = [
      ["Konum", function (o) { return escH(o.ic || ""); }],
      ["Kategori", function (o) { return escH(o.c || ""); }],
      ["Örnek puan", function (o) { return o.nr ? '<span class="' + (o.sc === best ? "best" : "") + '">★ ' + String(o.sc).replace(".", ",") + "</span> <small>" + o.nr + " yorum örneği</small>" : "Yorum örneği yok"; }],
      ["Durum", function (o) { return openBadge(o.h || null); }],
      ["Bugün", function (o) { return todayTxt(o.h || null) || "Saat bilgisi yok"; }],
      ["Hafta sonu", function (o) { return o.we ? "Açık" : (o.h ? "Kapalı" : "Bilgi yok"); }],
      ["Programlar", function (o) { return o.t && o.t.length ? o.t.map(function (t) { return '<span class="tag acc">' + escH(t) + "</span>"; }).join(" ") : "Etiket yok"; }],
      ["Web sitesi", function (o) { return o.w ? "Var" : "Yok"; }]
    ];
    m.innerHTML = '<div class="cmpbox"><div class="cmphead"><div><span class="eyebrow">Karşılaştırma</span><h3>' + CMP.length + ' İngilizce kursu yan yana</h3></div><div class="row"><button class="cmpclear">Temizle</button><button class="cmpx" aria-label="Kapat">✕</button></div></div>' +
      (CMP.length ? '<div class="cmpscroll"><table class="cmpt"><thead><tr><th></th>' + CMP.map(function (o, i) { return "<th><b>" + escH(o.n) + '</b><button class="cmprm" data-rm="' + i + '">Çıkar</button></th>'; }).join("") + "</tr></thead><tbody>" +
        rows.map(function (r) { return "<tr><td>" + r[0] + "</td>" + CMP.map(function (o) { return "<td>" + r[1](o) + "</td>"; }).join("") + "</tr>"; }).join("") +
        "<tr><td></td>" + CMP.map(function (o) { return '<td><a class="btn" ' + mk(meta, o.u) + ">Kursu incele →</a></td>"; }).join("") + "</tr></tbody></table></div>" : '<p class="cmpempty">Haritadaki kurs kartlarından en fazla 3 kurs ekleyin.</p>') + "</div>";
    document.body.appendChild(m);
    var close = function () { m.remove(); document.removeEventListener("keydown", esc); };
    var esc = function (e) { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    document.addEventListener("keydown", esc);
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.closest(".cmpx")) return close();
      if (e.target.closest(".cmpclear")) { CMP = []; cmpSave(); cmpTray(); syncBtns(); return close(); }
      var rm = e.target.closest("[data-rm]"); if (rm) { CMP.splice(+rm.getAttribute("data-rm"), 1); cmpSave(); cmpTray(); syncBtns(); return CMP.length ? cmpModal() : close(); }
      if (e.target.closest("a")) close();
    });
  }
  function syncBtns() { document.querySelectorAll("[data-cmp]").forEach(function (b) { try { var d = JSON.parse(b.getAttribute("data-cmp")); var on = cmpHas(d.u); b.classList.toggle("on", on); b.textContent = on ? "✓ Karşılaştırmada" : "+ Karşılaştır"; } catch (e) {} }); }
  if (typeof document !== "undefined" && !root.__ikCmp) {
    root.__ikCmp = 1;
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-cmp]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var d = JSON.parse(b.getAttribute("data-cmp"));
      if (cmpHas(d.u)) CMP = CMP.filter(function (o) { return o.u !== d.u; });
      else { if (CMP.length >= 3) CMP.shift(); CMP.push(d); }
      cmpSave(); cmpTray(); syncBtns();
      if (CMP.length >= 2 && cmpHas(d.u)) { var t = document.querySelector(".cmptray"); if (t) { t.classList.remove("pulse"); void t.offsetWidth; t.classList.add("pulse"); } }
    }, true);
  }

  /* ---------- Leaflet maps ---------- */
  var ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/";
  function satLayer(opts) {
    var cache = root.IK_TILES;
    var Sat = L.GridLayer.extend({
      createTile: function (c, done) {
        var key = c.z + "/" + c.x + "/" + c.y;
        if (!cache) { var img = document.createElement("img"); img.alt = ""; img.onload = function () { done(null, img); }; img.onerror = function () { done(null, img); }; img.src = ESRI + c.z + "/" + c.y + "/" + c.x; return img; }
        var cv = document.createElement("canvas"); cv.width = cv.height = 256; var g = cv.getContext("2d");
        for (var dz = 0; dz <= 7; dz++) {
          var z = c.z - dz; if (z < 0) break;
          var s = 1 << dz, ax = Math.floor(c.x / s), ay = Math.floor(c.y / s), k = z + "/" + ax + "/" + ay;
          if (cache[k]) {
            (function (s, ax, ay, k) { var im = new Image(); im.onload = function () { var sz = 256 / s; g.imageSmoothingQuality = "high"; g.drawImage(im, (c.x - ax * s) * sz, (c.y - ay * s) * sz, sz, sz, 0, 0, 256, 256); done(null, cv); }; im.src = "data:image/jpeg;base64," + cache[k]; })(s, ax, ay, k);
            return cv;
          }
        }
        g.fillStyle = "#0A152B"; g.fillRect(0, 0, 256, 256); setTimeout(function () { done(null, cv); }); return cv;
      }
    });
    return new Sat(L.extend({ maxZoom: 18, attribution: "Uydu görüntüsü © Esri, Maxar, Earthstar Geographics" }, opts || {}));
  }
  function starsH(sc) { return '<span class="stars5">★★★★★<i style="width:' + Math.round(sc / 5 * 100) + '%">★★★★★</i></span>'; }
  function openBadge(h) { var o = isOpen(h || null); return '<span class="open ' + (o === null ? "u" : o ? "y" : "n") + '">' + (o === null ? "Saat bilgisi yok" : o ? "Şimdi açık" : "Şimdi kapalı") + "</span>"; }
  function popCard(meta, p, compact) {
    if (compact) return '<div class="pcard compact"><div class="ctop"><span class="tag">' + escH(p.ic) + "</span>" + openBadge(p.h) + "</div><h4>" + escH(p.n) + "</h4>" +
      (p.nr ? '<div class="sbar">' + starsH(p.sc) + "<b>" + String(p.sc).replace(".", ",") + "</b><small>" + p.nr + " yorum örneği</small></div>" : "") +
      '<div class="row"><a class="btn" ' + mk(meta, p.u) + ">Kursu incele →</a>" + cmpBtn(p) + "</div></div>";
    return '<div class="pcard"><div class="ctop"><span class="tag">' + escH(p.c) + "</span>" + openBadge(p.h) + "</div><h4>" + escH(p.n) + '</h4><div class="mi">📍 <span>' + escH(p.ic) + "</span>" + (todayTxt(p.h || null) ? " · " + todayTxt(p.h) : "") + "</div>" +
      (p.nr ? '<div class="sbar">' + starsH(p.sc) + "<b>" + String(p.sc).replace(".", ",") + "</b><small>" + p.nr + " yorum örneği</small></div>" : '<div class="sbar"><small>Yorum örneği yok</small></div>') +
      (p.t && p.t.length ? '<div class="row">' + p.t.map(function (t) { return '<span class="tag acc">' + escH(t) + "</span>"; }).join("") + "</div>" : "") +
      '<div class="row"><a class="btn" ' + mk(meta, p.u) + ">Kursu incele →</a>" + cmpBtn(p) + "</div>" + (p.iu ? '<a class="pmore" ' + mk(meta, p.iu) + ">" + escH(p.icn || p.ic) + " ilçesindeki tüm kurslar →</a>" : "") + "</div>";
  }

  function heroMap(root2, ctx) {
    var el = root2.querySelector("[data-hmap]"); if (!el || typeof L === "undefined") return;
    var data = JSON.parse(root2.querySelector("[data-hdata]").textContent), meta = { mode: ctx.spa ? "spa" : "static" };
    var map = L.map(el, { zoomControl: false, scrollWheelZoom: false, doubleClickZoom: true, keyboard: false, minZoom: 10, maxZoom: 14, attributionControl: true, zoomSnap: .5, maxBounds: [[40.6, 28.0], [41.5, 30.0]] });
    satLayer().addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    map.attributionControl.setPrefix(false);
    var h = el.clientHeight, w = el.clientWidth; map.setView([41.03, 29.0], 11, { animate: false }); map.panBy([0, h / 2 - (h - 290)], { animate: false });
    var sp = map.createPane("shade"); sp.style.zIndex = 350; sp.style.pointerEvents = "none";
    var sh = L.DomUtil.create("div", "hshade2", sp);
    function placeShade() { var s0 = map.getSize(); L.DomUtil.setPosition(sp, map.containerPointToLayerPoint([0, 0])); sh.style.width = s0.x + "px"; sh.style.height = s0.y + "px"; }
    map.on("move zoom resize viewreset", placeShade); placeShade();
    var first = null, best = 1e9;
    data.forEach(function (p) {
      var pt = map.latLngToContainerPoint([p.la, p.lo]);
      if (pt.y < h - 430 || pt.y > h - 110 || pt.x < 40 || pt.x > w - 40) return;
      var ini = p.n.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü0-9 ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (x) { return x[0]; }).join("").toLocaleUpperCase("tr");
      var icon = L.divIcon({ className: "hpin", html: '<span class="hp' + (p.sc >= 4.8 && p.nr >= 3 ? " star" : "") + '">' + escH(ini) + "</span>", iconSize: [38, 38], iconAnchor: [19, 19], popupAnchor: [0, -18] });
      var m = L.marker([p.la, p.lo], { icon: icon, title: p.n, riseOnHover: true }).addTo(map).bindPopup(popCard(meta, p, true), { className: "ppop", maxWidth: 290, minWidth: 250, autoPan: false });
      var score = Math.abs(pt.x - w * 0.74) + Math.abs(pt.y - (h - 140)) * 3;
      if (p.nr >= 3 && score < best) { best = score; first = m; }
    });
    if (first) setTimeout(function () { first.openPopup(); }, 900);
  }

  var LMK = [
    { n: "Galata Kulesi", s: "istanbul", ll: [41.0256, 28.9742], ph: 1, i: "🗼" }, { n: "Ayasofya", s: "istanbul", ll: [41.0086, 28.9802], i: "🕌" }, { n: "Kız Kulesi", s: "istanbul", ll: [41.0211, 29.0041], i: "🗼" }, { n: "15 Temmuz Şehitler Köprüsü", s: "istanbul", ll: [41.0451, 29.0341], i: "🌉" },
    { n: "Anıtkabir", s: "ankara", ll: [39.9251, 32.8369], ph: 1, i: "🏛" }, { n: "Kocatepe Camii", s: "ankara", ll: [39.9168, 32.8603], i: "🕌" }, { n: "Atakule", s: "ankara", ll: [39.8873, 32.8558], i: "🗼" },
    { n: "Konak Saat Kulesi", s: "izmir", ll: [38.4189, 27.1287], ph: 1, i: "🕰" }, { n: "Kordon", s: "izmir", ll: [38.4375, 27.1415], i: "🌊" },
    { n: "Kaleiçi Yat Limanı", s: "antalya", ll: [36.8845, 30.7036], ph: 1, i: "⛵" }, { n: "Hadrian Kapısı", s: "antalya", ll: [36.8856, 30.7083], i: "🏛" },
    { n: "Bursa Ulu Cami", s: "bursa", ll: [40.1840, 29.0619], i: "🕌" }, { n: "Osman Gazi Köprüsü", s: "kocaeli", ll: [40.7537, 29.5161], ph: 1, i: "🌉" }, { n: "İzmit Saat Kulesi", s: "kocaeli", ll: [40.7656, 29.9406], i: "🕰" },
    { n: "Mevlana Müzesi", s: "konya", ll: [37.8708, 32.5048], ph: 1, i: "🕌" }, { n: "Kızkalesi", s: "mersin", ll: [36.4598, 34.1474], ph: 1, i: "🏰" },
    { n: "Ölüdeniz", s: "mugla", ll: [36.5497, 29.1153], ph: 1, i: "🏖" }, { n: "Bodrum Kalesi", s: "mugla", ll: [37.0318, 27.4290], i: "🏰" }, { n: "Taşköprü", s: "adana", ll: [36.9850, 35.3333], ph: 1, i: "🌉" }, { n: "Sabancı Merkez Camii", s: "adana", ll: [36.9996, 35.3381], i: "🕌" }
  ];
  var PHS = ["istanbul", "ankara", "izmir", "antalya", "bursa", "kocaeli", "konya", "mersin", "mugla", "adana"];
  function cityPh(slug) { if (PHS.indexOf(slug) < 0) return ""; if (root.IK_PHOTOS) return root.IK_PHOTOS[slug] ? "data:image/jpeg;base64," + root.IK_PHOTOS[slug] : ""; return "/assets/cities/" + slug + ".jpg"; }

  function explorer(root2, ctx) {
    var X = root2.querySelector("[data-xmap]"); if (!X || typeof L === "undefined") return;
    var sec = X.closest("section"), D = JSON.parse(sec.querySelector("[data-xdata]").textContent), meta = D.meta;
    var panel = sec.querySelector("[data-xpanel]"), crumb = X.querySelector("[data-xcrumb]"), hint = X.querySelector("[data-xhint]"), titleEl = X.querySelector("[data-xtitle]"), strip = X.querySelector("[data-xstrip]"), initialPanel = panel.innerHTML;
    var byS = {}; D.il.forEach(function (s) { byS[s.s] = s; });
    var TR = [[35.75, 25.6], [42.15, 44.85]];
    var map = L.map(X.querySelector("[data-lmap]"), { zoomControl: false, scrollWheelZoom: false, preferCanvas: true, minZoom: 5, maxZoom: 18, zoomSnap: .25, zoomDelta: .5, wheelPxPerZoomLevel: 80, maxBounds: [[33, 22], [45, 48]], maxBoundsViscosity: .8 });
    satLayer().addTo(map); map.attributionControl.setPrefix(false); X._map = map;
    L.control.zoom({ position: "bottomright" }).addTo(map);
    map.fitBounds(TR, { animate: false });
    map.on("focus click", function () { map.scrollWheelZoom.enable(); hint.classList.add("hidden"); });
    map.on("blur", function () { map.scrollWheelZoom.disable(); });
    var _fb = map.flyToBounds.bind(map), _ft = map.flyTo.bind(map);
    function cine() { X.classList.add("flying"); map.once("moveend", function () { setTimeout(function () { X.classList.remove("flying"); }, 60); }); }
    map.flyToBounds = function (b, o) { cine(); return _fb(b, o); }; map.flyTo = function (c, z, o) { cine(); return _ft(c, z, o); };
    var fxPane = map.createPane("fx"); fxPane.style.zIndex = 620; fxPane.style.pointerEvents = "none";
    var flt = { open: false, we: false }, prog = "", sel = null, ic = null, mh = null, geoL = null, ptsL = L.layerGroup().addTo(map), labL = L.layerGroup().addTo(map), fxL = L.layerGroup().addTo(map), pts = [], touring = null, mk2 = {};
    function val(s) { return s ? (prog ? (s.tg[prog] || 0) : s.n) : 0; }
    function maxV() { return Math.max.apply(null, D.il.map(val)) || 1; }
    function col(v, mx) {
      if (!v) return "#0B1426";
      var t = Math.log(v + 1) / Math.log(mx + 1), A = [43, 58, 103], B = [255, 91, 55], C = [255, 181, 71], a, b, u;
      if (t < .55) { a = A; b = B; u = t / .55; } else { a = B; b = C; u = (t - .55) / .45; }
      return "rgb(" + a.map(function (x, i) { return Math.round(x + (b[i] - x) * u); }).join(",") + ")";
    }
    function style(f) {
      var s = byS[f.properties.s], v = val(s), mx = maxV(), z = map.getZoom();
      if (sel) return f.properties.s === sel.s ? { color: "#FFB547", weight: z > 9.5 ? 1.2 : 3, opacity: z > 9.5 ? .45 : 1, fillColor: "#FFB547", fillOpacity: .03 } : { color: "#fff", weight: .5, opacity: .15, fillColor: "#070E1D", fillOpacity: .6 };
      return { color: "#fff", weight: .7, opacity: .35, fillColor: col(v, mx), fillOpacity: v ? .5 : .35 };
    }
    function hasProg(p) { return (!prog || (" " + p[9] + " ").indexOf(" " + prog + " ") > -1) && (!flt.we || p[11]) && (!flt.open || isOpen(p[13] || null) === true); }
    function inScope(p) { return (!sel || p[4] === sel.s) && (!ic || p[6] === ic) && (!mh || p[14] === mh); }
    function radius() { var z = map.getZoom(); return z < 6.5 ? 2.2 : z < 8 ? 3.2 : z < 10 ? 4.5 : z < 13 ? 6 : 8; }
    function pData(p) { var s = byS[p[4]], c = s && s.ic.find(function (c) { return c[0] === p[6]; }); return { n: p[2], u: p[3], icn: p[6], ic: p[6] + (p[14] ? ", " + p[14] : ""), sc: p[7], nr: p[8], t: (p[9] ? p[9].split(" ") : []).slice(0, 3).map(function (t) { return meta.tags[t]; }), c: p[10], h: p[13] || null, iu: c ? c[1] : "", w: p[12], we: p[11] }; }
    function drawPts() {
      ptsL.clearLayers(); mk2 = {}; var r = radius();
      pts.forEach(function (p, i) {
        if (!hasProg(p)) return;
        var inSel = sel && p[4] === sel.s; if (sel && !inSel) return;
        var focus = inScope(p);
        var m = L.circleMarker([p[0], p[1]], { radius: focus && sel ? r + 1 : r, color: "#fff", weight: focus && sel ? 1.4 : .5, opacity: focus ? .9 : .35, fillColor: sel ? (focus ? "#FFB547" : "#5AA8FF") : "#5AA8FF", fillOpacity: focus ? .95 : .35, bubblingMouseEvents: false })
          .bindPopup(function () { return popCard(meta, pData(p)); }, { className: "ppop", maxWidth: 300, minWidth: 260, autoPanPadding: [30, 90] })
          .bindTooltip(function () { var o = isOpen(p[13] || null); return "<b>" + escH(p[2]) + "</b><br><small>" + escH(p[6]) + (p[14] ? ", " + escH(p[14]) : "") + (p[8] ? " · ★ " + String(p[7]).replace(".", ",") : "") + (o === null ? "" : o ? " · <span style='color:#4ADE80'>Şimdi açık</span>" : " · Şimdi kapalı") + "</small><br><small>Tıklayın, kurs kartı açılır</small>"; }, { direction: "top", offset: [0, -6], className: "ptip" })
          .addTo(ptsL);
        mk2[i] = m;
      });
    }
    function bars(rows, max) { return '<div class="bars">' + rows.map(function (r) { return "<a " + r[2] + "><span>" + escH(r[0]) + '</span><span class="b"><i style="width:' + Math.max(4, Math.round(r[1] / max * 100)) + '%"></i></span><em>' + r[1] + "</em></a>"; }).join("") + "</div>"; }
    function national() {
      if (!prog) { panel.innerHTML = initialPanel; wireSel(); return; }
      var rows = D.il.filter(function (s) { return s.tg[prog]; }).sort(function (a, b) { return b.tg[prog] - a.tg[prog]; }).slice(0, 7);
      var tot = D.il.reduce(function (a, s) { return a + (s.tg[prog] || 0); }, 0);
      panel.innerHTML = '<div class="k">TÜRKİYE GENELİ · ' + escH(meta.tags[prog].toLocaleUpperCase("tr")) + '</div><div><div class="xbig">' + fmtN(tot) + '</div><div style="color:#9AA7BD;margin-top:6px">' + escH(meta.tags[prog]) + " kursu, " + D.il.filter(function (s) { return s.tg[prog]; }).length + " ilde</div></div>" +
        bars(rows.map(function (s) { return [s.name, s.tg[prog], mk(meta, s.u, "program=" + prog) + ' data-xsel="' + s.s + '"']; }), rows.length ? rows[0].tg[prog] : 1) +
        '<a class="btn" style="justify-content:center" ' + mk(meta, meta.tagU[prog]) + ">" + escH(meta.tags[prog]) + " kurslarının tümü →</a>";
      wireSel();
    }
    function wireSel() { panel.querySelectorAll("[data-xsel]").forEach(function (a) { a.addEventListener("click", function (e) { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); stopTour(); select(byS[a.getAttribute("data-xsel")]); }); }); }
    function countUp(el) {
      el.querySelectorAll(".xbig").forEach(function (b) {
        var to = parseInt(b.textContent.replace(/\D/g, ""), 10); if (!to) return; var t0 = performance.now();
        (function f(t) { var k = Math.min(1, (t - t0) / 800), e = 1 - Math.pow(1 - k, 3); b.textContent = fmtN(Math.round(to * e)); if (k < 1) requestAnimationFrame(f); })(t0);
      });
    }
    function ilPanel(s) {
      var tg = meta.order.filter(function (t) { return s.tg[t]; }), maxT = tg.length ? Math.max.apply(null, tg.map(function (t) { return s.tg[t]; })) : 1;
      panel.innerHTML = '<div class="k">İL SEÇİLDİ' + (prog ? " · " + escH(meta.tags[prog].toLocaleUpperCase("tr")) : "") + '</div><div><h3>' + escH(s.name) + '</h3><div class="xbig" style="margin-top:6px">' + fmtN(val(s)) + '</div><div style="color:#9AA7BD;margin-top:4px">' + (prog ? escH(meta.tags[prog]) + " kursu, toplam " + s.n + " kurs içinde" : "İngilizce kursu, " + s.ic.length + " ilçede") + "</div></div>" +
        '<div class="xkv"><div><b>' + s.ic.length + "</b><span>ilçe</span></div><div><b>" + s.we + "</b><span>hafta sonu açık</span></div><div><b>" + s.web + "</b><span>web sitesi var</span></div><div><b>" + (s.sc ? s.sc.toFixed(1).replace(".", ",") : "Yok") + "</b><span>ortalama örnek puan</span></div></div>" +
        (tg.length ? '<div><div class="k" style="margin-bottom:6px">PROGRAMLAR</div>' + bars(tg.slice(0, 5).map(function (t) { return [meta.tags[t], s.tg[t], mk(meta, s.u, "program=" + t)]; }), maxT) + "</div>" : "") +
        '<div><div class="k" style="margin-bottom:8px">İLÇEYE YAKINLAŞIN</div><div class="xlinks">' + s.ic.slice(0, 10).map(function (c) { return '<button class="chip" data-xic="' + escH(c[0]) + '">' + escH(c[0]) + " <small>" + c[2] + "</small></button>"; }).join("") + "</div></div>" +
        '<a class="btn" style="justify-content:center" ' + mk(meta, s.u, prog ? "program=" + prog : "") + ">" + escH(s.name) + " İngilizce kursları →</a>";
      panel.querySelectorAll("[data-xic]").forEach(function (b) { b.addEventListener("click", function () { stopTour(); selectIc(b.getAttribute("data-xic")); }); });
      countUp(panel);
    }
    /* hover preview: province stats in the side panel while the pointer is on a province */
    var peekT = null, peekV = null, peekS = null;
    var NAT = (function () { var n = 0, we = 0, web = 0, ss = 0, sn = 0; D.il.forEach(function (s) { n += s.n; we += s.we; web += s.web; if (s.sc) { ss += s.sc * s.n; sn += s.n; } }); return { n: n, we: n ? we / n : 0, web: n ? web / n : 0, sc: sn ? ss / sn : 0 }; })();
    function cmpP(a, b) { var d = Math.round((a - b) * 100); return Math.abs(d) < 2 ? "<em>Türkiye ortalamasında</em>" : '<em class="' + (d > 0 ? "up" : "dn") + '">' + (d > 0 ? "▲ " : "▼ ") + Math.abs(d) + " puan " + (d > 0 ? "üstünde" : "altında") + "</em>"; }
    function cmpS(a, b) { var d = a - b; return Math.abs(d) < .05 ? "<em>Türkiye ortalamasında</em>" : '<em class="' + (d > 0 ? "up" : "dn") + '">' + (d > 0 ? "▲ " : "▼ ") + Math.abs(d).toFixed(1).replace(".", ",") + " yıldız " + (d > 0 ? "üstünde" : "altında") + "</em>"; }
    function peekCss() {
      if (document.getElementById("xpeekcss")) return;
      var st = document.createElement("style"); st.id = "xpeekcss";
      st.textContent = ".xpeek{display:flex;flex-direction:column;gap:16px;animation:xpk .35s cubic-bezier(.2,1,.3,1)}@keyframes xpk{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.xpeek{animation:none}}" +
        ".xpk-h{display:flex;align-items:center;justify-content:space-between;gap:10px}.xpk-rank{font-weight:800;font-size:13px;color:#0B1426;background:linear-gradient(135deg,#FFB547,#FF5B37);border-radius:999px;padding:4px 11px;white-space:nowrap}" +
        ".xpk-share{margin-top:12px}.xpk-share .tr{height:10px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}.xpk-share .tr i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FF5B37,#FFB547);width:0;transition:width .6s cubic-bezier(.2,1,.3,1)}.xpk-share p{margin:6px 0 0;color:#9AA7BD;font-size:13.5px}.xpk-share p b{color:#fff}" +
        ".xpk-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.xpk-c{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:10px 12px;min-width:0}.xpk-c b{display:block;font-size:20px;color:#fff;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xpk-c span{font-size:12px;color:#9AA7BD;font-weight:600}.xpk-c em{display:block;font-style:normal;font-size:11.5px;font-weight:700;margin-top:3px;color:#9AA7BD}.xpk-c em.up{color:#4ADE80}.xpk-c em.dn{color:#F87171}" +
        ".xpk-nb{display:flex;flex-direction:column;gap:6px}.xpk-nb button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:rgba(255,255,255,.04);font-size:13.5px;color:#B9C4D8}.xpk-nb button:hover,.xpk-nb button:focus-visible{background:rgba(255,255,255,.1);color:#fff}.xpk-nb button.me{background:rgba(255,181,71,.16);color:#fff;font-weight:700}.xpk-hint{margin:0;color:#7F8DA6;font-size:13px}";
      document.head.appendChild(st);
    }
    function peek(s) {
      if (!s) return; clearTimeout(peekT); if (peekS === s && panel.querySelector(".xpeek")) return; peekCss(); peekS = s;
      var rank = D.il.slice().sort(function (a, b) { return val(b) - val(a); }), r = rank.indexOf(s), v = val(s), tot = rank.reduce(function (a, x) { return a + val(x); }, 0) || 1, avg = tot / rank.length, mult = v / avg;
      var wePct = s.n ? s.we / s.n : 0, webPct = s.n ? s.web / s.n : 0;
      var topT = meta.order.filter(function (t) { return s.tg[t]; }).sort(function (a, b) { return s.tg[b] - s.tg[a]; }).slice(0, 3);
      var nb = [rank[r - 1], s, rank[r + 1]].filter(Boolean);
      var lead = !v ? "Bu ilde henüz kurs yok" : mult >= 1.5 ? "Türkiye il ortalamasının " + mult.toFixed(1).replace(".", ",") + " katı" : mult <= .67 ? "İl ortalaması olan " + fmtN(Math.round(avg)) + " kursun altında" : "Türkiye il ortalamasına yakın";
      panel.innerHTML = '<div class="xpeek"><div class="xpk-h"><div class="k">İL ÖNİZLEME' + (prog ? " · " + escH(meta.tags[prog].toLocaleUpperCase("tr")) : "") + '</div><span class="xpk-rank" title="Kurs sayısına göre sırası">' + (r + 1) + ". sıra / " + rank.length + "</span></div>" +
        "<div><h3>" + escH(s.name) + '</h3><div class="xbig" data-pk style="margin-top:6px">' + fmtN(peekV == null ? tot : peekV) + '</div><div style="color:#9AA7BD;margin-top:4px">' + (prog ? escH(meta.tags[prog]) + " kursu" : "İngilizce kursu") + ", " + s.ic.length + " ilçede</div>" +
        '<div class="xpk-share"><div class="tr" title="Lider ile kıyas"><i data-pkw></i></div><p>Türkiyedeki kursların <b>%' + (v / tot * 100).toFixed(1).replace(".", ",") + "</b> kadarı burada. " + escH(lead) + ".</p></div></div>" +
        '<div class="xpk-g"><div class="xpk-c"><b>%' + Math.round(wePct * 100) + "</b><span>hafta sonu açık</span>" + cmpP(wePct, NAT.we) + '</div><div class="xpk-c"><b>%' + Math.round(webPct * 100) + "</b><span>web sitesi var</span>" + cmpP(webPct, NAT.web) + '</div>' +
        '<div class="xpk-c"><b>' + (s.sc ? s.sc.toFixed(1).replace(".", ",") : "Yok") + "</b><span>ortalama örnek puan</span>" + (s.sc ? cmpS(s.sc, NAT.sc) : "<em>Yorum örneği yok</em>") + '</div><div class="xpk-c"><b title="' + (s.ic[0] ? escH(s.ic[0][0]) : "") + '">' + (s.ic[0] ? escH(s.ic[0][0]) : "Yok") + "</b><span>en kalabalık ilçe</span><em>" + (s.ic[0] ? s.ic[0][2] + " kurs, %" + Math.round(s.ic[0][2] / (s.n || 1) * 100) + " pay" : "") + "</em></div></div>" +
        (topT.length ? '<div><div class="k" style="margin-bottom:6px">EN GÜÇLÜ PROGRAMLAR</div>' + bars(topT.map(function (t) { return [meta.tags[t], s.tg[t], mk(meta, s.u, "program=" + t)]; }), s.tg[topT[0]]) + "</div>" : "") +
        '<div><div class="k" style="margin-bottom:6px">SIRALAMADAKİ KOMŞULARI</div><div class="xpk-nb">' + nb.map(function (x) { return '<button type="button" class="' + (x === s ? "me" : "") + '" data-xsel="' + x.s + '"><span>' + (rank.indexOf(x) + 1) + ". " + escH(x.name) + "</span><span>" + fmtN(val(x)) + " kurs</span></button>"; }).join("") + "</div></div>" +
        '<p class="xpk-hint">Tıklayın, harita ' + escH(s.name) + " üzerine uçar ve ilçeler açılır.</p></div>";
      var el = panel.querySelector("[data-pk]"), from = peekV == null ? tot : peekV, t0 = performance.now(); peekV = v;
      (function f(t) { if (!el.isConnected) return; var k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3); el.textContent = fmtN(Math.round(from + (v - from) * e)); if (k < 1) requestAnimationFrame(f); })(t0);
      var w = panel.querySelector("[data-pkw]"), top0 = val(rank[0]) || 1; requestAnimationFrame(function () { requestAnimationFrame(function () { w.style.width = Math.max(2, v / top0 * 100) + "%"; }); });
      wireSel();
    }
    function unpeek(delay) { clearTimeout(peekT); peekT = setTimeout(function () { if (sel || !peekS) return; peekS = null; peekV = null; national(); }, delay == null ? 450 : delay); }
    panel.addEventListener("mouseenter", function () { if (peekS) clearTimeout(peekT); });
    panel.addEventListener("mouseleave", function () { if (peekS && !sel) unpeek(250); });
    function scoped() { return pts.map(function (p, i) { return [p, i]; }).filter(function (x) { return inScope(x[0]) && hasProg(x[0]); }); }
    function topOf(list) { return list.slice().sort(function (a, b) { return (b[0][7] * Math.min(b[0][8], 3) + (b[0][12] ? 1 : 0)) - (a[0][7] * Math.min(a[0][8], 3) + (a[0][12] ? 1 : 0)); }); }
    function subPanel(kind) {
      var list = scoped(), groups = {};
      if (kind === "ic") list.forEach(function (x) { var k = x[0][14]; if (k) groups[k] = (groups[k] || 0) + 1; });
      var g = Object.keys(groups).sort(function (a, b) { return groups[b] - groups[a]; });
      var c = sel.ic.find(function (c) { return c[0] === ic; });
      var top = topOf(list).slice(0, 6);
      panel.innerHTML = '<div class="k">' + (kind === "ic" ? "İLÇE · " + escH(sel.name.toLocaleUpperCase("tr")) : "MAHALLE · " + escH(ic.toLocaleUpperCase("tr"))) + '</div><div><h3>' + escH(kind === "ic" ? ic : mh) + '</h3><div class="xbig" style="margin-top:6px">' + list.length + '</div><div style="color:#9AA7BD;margin-top:4px">' + (prog ? escH(meta.tags[prog]) + " kursu" : "İngilizce kursu") + (kind === "ic" && g.length ? ", " + g.length + " mahallede" : "") + "</div></div>" +
        (g.length ? '<div><div class="k" style="margin-bottom:8px">MAHALLEYE YAKINLAŞIN</div><div class="xlinks">' + g.slice(0, 12).map(function (k) { return '<button class="chip" data-xmh="' + escH(k) + '">' + escH(k) + " <small>" + groups[k] + "</small></button>"; }).join("") + "</div></div>" : "") +
        '<div><div class="k" style="margin-bottom:8px">ÖNE ÇIKAN KURSLAR</div><div class="xlist">' + top.map(function (x) { return '<button data-xgo="' + x[1] + '"><span>' + escH(x[0][2]) + "</span><em>" + (x[0][8] ? "★ " + String(x[0][7]).replace(".", ",") : "") + "</em></button>"; }).join("") + "</div></div>" +
        (c ? '<a class="btn" style="justify-content:center" ' + mk(meta, c[1], prog ? "program=" + prog : "") + ">" + escH(ic) + " İngilizce kursları sayfası →</a>" : "");
      panel.querySelectorAll("[data-xmh]").forEach(function (b) { b.addEventListener("click", function () { selectMh(b.getAttribute("data-xmh")); }); });
      panel.querySelectorAll("[data-xgo]").forEach(function (b) { b.addEventListener("click", function () { goCourse(+b.getAttribute("data-xgo")); }); });
      countUp(panel);
    }
    function bboxOf(list, lo, hi, pad) {
      var la = list.map(function (x) { return x[0][0]; }).sort(function (a, b) { return a - b; }), ln = list.map(function (x) { return x[0][1]; }).sort(function (a, b) { return a - b; });
      var q = function (a, f) { return a[Math.min(a.length - 1, Math.max(0, Math.round((a.length - 1) * f)))]; };
      return L.latLngBounds([q(la, lo), q(ln, lo)], [q(la, hi), q(ln, hi)]).pad(pad);
    }
    function setCrumb() {
      if (!sel) { crumb.classList.add("hidden"); return; }
      var parts = ['<button data-cr="tr">Türkiye</button>', '<button data-cr="il">' + escH(sel.name) + "</button>"];
      if (ic) parts.push('<button data-cr="ic">' + escH(ic) + "</button>");
      if (mh) parts.push("<span>" + escH(mh) + "</span>");
      crumb.innerHTML = parts.join("<i>›</i>"); crumb.classList.remove("hidden");
      crumb.querySelector('[data-cr="tr"]').onclick = back;
      crumb.querySelector('[data-cr="il"]').onclick = function () { select(sel); };
      var b = crumb.querySelector('[data-cr="ic"]'); if (b) b.onclick = function () { selectIc(ic); };
    }
    function title(a, b, ph, cap) {
      titleEl.classList.remove("on"); void titleEl.offsetWidth;
      titleEl.innerHTML = (ph ? '<span class="tph"><img src="' + ph + '" alt="' + escH(cap || a) + '"><em>' + escH(cap || "") + "</em></span>" : "") + "<span><small>" + escH(b) + "</small><b>" + escH(a) + "</b></span>"; titleEl.classList.add("on");
    }
    function ripple(list) {
      fxL.clearLayers();
      topOf(list).slice(0, 14).forEach(function (x, i) {
        L.marker([x[0][0], x[0][1]], { pane: "fx", interactive: false, icon: L.divIcon({ className: "rip", html: '<i style="animation-delay:' + (i * 90) + 'ms"></i>', iconSize: [0, 0] }) }).addTo(fxL);
      });
      setTimeout(function () { fxL.clearLayers(); }, 3600);
    }
    function stripFill(list) {
      var top = topOf(list).slice(0, 12);
      if (!top.length) { strip.classList.add("hidden"); return; }
      strip.innerHTML = top.map(function (x) { var p = x[0]; return '<button class="xs" data-xgo="' + x[1] + '"><b>' + escH(p[2]) + "</b><span>" + escH(p[6]) + (p[14] ? ", " + escH(p[14]) : "") + "</span><em>" + (p[8] ? "★ " + String(p[7]).replace(".", ",") + " · " + p[8] + " yorum" : "Yorum örneği yok") + "</em></button>"; }).join("");
      strip.classList.remove("hidden"); strip.scrollLeft = 0;
      strip.querySelectorAll("[data-xgo]").forEach(function (b) {
        var i = +b.getAttribute("data-xgo");
        b.addEventListener("click", function () { goCourse(i); });
        b.addEventListener("mouseenter", function () { var m = mk2[i]; if (m) { m.setStyle({ radius: radius() + 6, fillColor: "#FF5B37" }); m.bringToFront(); m.openTooltip(); } });
        b.addEventListener("mouseleave", function () { var m = mk2[i]; if (m) { m.setStyle({ radius: radius() + 1, fillColor: "#FFB547" }); m.closeTooltip(); } });
      });
    }
    function goCourse(i) {
      stopTour(); var p = pts[i]; map.closePopup();
      map.flyTo([p[0], p[1]], Math.max(map.getZoom(), 16), { duration: 1.6, easeLinearity: .2 });
      map.once("moveend", function () { var m = mk2[i]; if (m) m.openPopup(); else L.popup({ className: "ppop", maxWidth: 300, minWidth: 260 }).setLatLng([p[0], p[1]]).setContent(popCard(meta, pData(p))).openOn(map); });
    }
    function layoutLabels() {
      labL.clearLayers(); if (!sel) return;
      var z = map.getZoom(), boxes = [], i = 0, items = [], view = map.getBounds().pad(.1);
      if (z < 11.5 && !ic) items = sel.ic.map(function (c) { return { k: "ic", name: c[0], n: c[2], ll: [c[3], c[4]] }; });
      else {
        var g = {}; pts.forEach(function (p) { if (p[4] !== sel.s || !p[14] || !hasProg(p)) return; if (ic && p[6] !== ic) return; var k = p[6] + "|" + p[14]; (g[k] = g[k] || { k: "mh", name: p[14], ic: p[6], n: 0, la: 0, lo: 0 }); g[k].n++; g[k].la += p[0]; g[k].lo += p[1]; });
        items = Object.keys(g).map(function (k) { var o = g[k]; o.ll = [o.la / o.n, o.lo / o.n]; return o; }).sort(function (a, b) { return b.n - a.n; });
        if (!ic) items = sel.ic.slice(0, 6).map(function (c) { return { k: "ic", name: c[0], n: c[2], ll: [c[3], c[4]], big: 1 }; }).concat(items);
      }
      items.forEach(function (o) {
        if (!view.contains(o.ll)) return;
        var pt = map.latLngToContainerPoint(o.ll), wdt = (o.name.length + String(o.n).length + 2) * 7.2 + 24, hh = 28;
        var b = [pt.x - wdt / 2, pt.y - hh / 2, pt.x + wdt / 2, pt.y + hh / 2];
        if (boxes.some(function (q) { return b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]; })) return;
        boxes.push(b);
        var m = L.marker(o.ll, { icon: L.divIcon({ className: "icpin", html: '<button class="' + (o.k === "mh" ? "mh" : "") + '" style="animation-delay:' + (i++ * 30) + 'ms">' + escH(o.name) + " <b>" + o.n + "</b></button>", iconSize: null }), zIndexOffset: o.k === "ic" ? 1200 : 1000, keyboard: false }).addTo(labL);
        m.on("click", function () { stopTour(); if (o.k === "ic") selectIc(o.name); else { if (!ic) ic = o.ic; selectMh(o.name); } });
      });
    }
    function land(list, a, b, opts) {
      opts = opts || {};
      map.once("moveend", function () { restyle(); layoutLabels(); ripple(list); title(a, b, opts.ph, opts.cap); stripFill(list); drawLmk(); });
    }
    /* landmarks */
    var lmL = L.layerGroup().addTo(map);
    function distKm(a, b) { var dx = (a[1] - b[1]) * Math.cos(a[0] * Math.PI / 180), dy = a[0] - b[0]; return Math.sqrt(dx * dx + dy * dy) * 111; }
    function drawLmk() {
      lmL.clearLayers(); var z = map.getZoom(); if (z < 8.5) return;
      LMK.forEach(function (l, k) {
        if (sel && l.s !== sel.s && z < 11) return;
        if (!l.ph && z < 12) return;
        var m = L.marker(l.ll, { icon: L.divIcon({ className: "lmkw", html: '<span class="lmk"><i>' + l.i + "</i><b>" + escH(l.n) + "</b></span>", iconSize: null }), zIndexOffset: 3000, riseOnHover: true }).addTo(lmL);
        m.on("click", function () {
          var near = pts.map(function (p, i) { return [p, i, distKm(l.ll, [p[0], p[1]])]; }).filter(function (x) { return x[2] < 2; }).sort(function (a, b) { return a[2] - b[2]; });
          var ph = l.ph ? cityPh(l.s) : "";
          L.popup({ className: "ppop", maxWidth: 300, minWidth: 260, offset: [0, -30] }).setLatLng(l.ll).setContent('<div class="lmpop">' + (ph ? '<img src="' + ph + '" alt="' + escH(l.n) + '">' : '<div class="lmico">' + l.i + "</div>") + '<div class="pcard"><span class="tag">Simge yapı · ' + escH(byS[l.s] ? byS[l.s].name : "") + "</span><h4>" + escH(l.n) + "</h4><div class=\"mi\">2 km içinde " + near.length + " İngilizce kursu" + (near[0] ? ", en yakını " + (near[0][2] < 1 ? Math.round(near[0][2] * 1000) + " m" : near[0][2].toFixed(1).replace(".", ",") + " km") : "") + '</div>' + (near.length ? '<div class="row"><button class="btn" data-lmgo="' + k + '">Yakındaki kursları göster →</button></div>' : "") + "</div></div>").openOn(map);
        });
      });
    }
    map.on("popupopen", function (e) {
      var b = e.popup.getElement().querySelector("[data-lmgo]"); if (!b) return;
      b.addEventListener("click", function () {
        var l = LMK[+b.getAttribute("data-lmgo")]; stopTour(); map.closePopup();
        var near = pts.map(function (p, i) { return [p, i, distKm(l.ll, [p[0], p[1]])]; }).filter(function (x) { return x[2] < 2; }).sort(function (a, b) { return a[2] - b[2]; }).slice(0, 12);
        sel = byS[l.s]; ic = null; mh = null; X.classList.add("zoomed"); hint.classList.add("hidden"); setCrumb(); restyle();
        map.flyToBounds(L.latLngBounds([l.ll].concat(near.slice(0, 8).map(function (x) { return [x[0][0], x[0][1]]; }))).pad(.1), { maxZoom: 16, duration: 1.8, paddingTopLeft: [40, 70], paddingBottomRight: [40, 240] });
        map.once("moveend", function () { layoutLabels(); drawLmk(); ripple(near); title(l.n, near.length + " İngilizce kursu 2 km içinde", l.ph ? cityPh(l.s) : "", l.n); stripFill(near.map(function (x) { return [x[0], x[1]]; })); });
        panel.innerHTML = '<div class="k">' + escH(l.n.toLocaleUpperCase("tr")) + ' YAKININDAKİ KURSLAR</div><div class="xlist">' + near.map(function (x) { return '<button data-xgo="' + x[1] + '"><span>' + escH(x[0][2]) + "<br><small style='color:#9AA7BD'>" + escH(x[0][6]) + (x[0][14] ? ", " + escH(x[0][14]) : "") + "</small></span><em>" + (x[2] < 1 ? Math.round(x[2] * 1000) + " m" : x[2].toFixed(1).replace(".", ",") + " km") + "</em></button>"; }).join("") + "</div>";
        panel.querySelectorAll("[data-xgo]").forEach(function (bb) { bb.addEventListener("click", function () { goCourse(+bb.getAttribute("data-xgo")); }); });
      });
    });
    function restyle() { if (geoL) geoL.setStyle(style); drawPts(); }
    function select(s, fromTour) {
      if (!s || !geoL) return; hint.classList.add("hidden"); sel = s; ic = null; mh = null; X.classList.add("zoomed"); setCrumb(); labL.clearLayers(); map.closePopup();
      restyle();
      var list = scoped();
      var target = list.length >= 4 ? bboxOf(list, .1, .9, .12) : L.latLng(s.c).toBounds(30000);
      map.flyToBounds(target, { padding: [30, 30], maxZoom: 13, duration: fromTour ? 2.6 : 2.0, easeLinearity: .15 });
      var lm0 = LMK.find(function (l) { return l.s === s.s && l.ph; }) || LMK.find(function (l) { return l.s === s.s; });
      land(list, s.name, list.length + " İngilizce kursu · " + s.ic.length + " ilçe", { ph: cityPh(s.s), cap: lm0 ? lm0.n : s.name });
      ilPanel(s);
    }
    function selectIc(name) {
      if (!sel) return; ic = name; mh = null; setCrumb(); map.closePopup(); restyle();
      var list = scoped(); if (!list.length) return;
      map.flyToBounds(list.length >= 3 ? bboxOf(list, .05, .95, .18) : L.latLng(list[0][0][0], list[0][0][1]).toBounds(1500), { paddingTopLeft: [40, 70], paddingBottomRight: [40, 240], maxZoom: 15.5, duration: 1.8, easeLinearity: .15 });
      land(list, name, sel.name + " · " + list.length + " kurs");
      subPanel("ic");
    }
    function selectMh(name) {
      if (!sel) return; mh = name; setCrumb(); map.closePopup(); restyle();
      var list = scoped(); if (!list.length) return;
      map.flyToBounds(list.length >= 2 ? bboxOf(list, 0, 1, .4) : L.latLng(list[0][0][0], list[0][0][1]).toBounds(700), { paddingTopLeft: [50, 70], paddingBottomRight: [50, 240], maxZoom: 16, duration: 1.6, easeLinearity: .15 });
      land(list, name, ic + " · " + list.length + " kurs");
      subPanel("mh");
    }
    function back() { stopTour(); sel = null; ic = null; mh = null; X.classList.remove("zoomed"); setCrumb(); labL.clearLayers(); fxL.clearLayers(); strip.classList.add("hidden"); titleEl.classList.remove("on"); map.closePopup(); restyle(); map.flyToBounds(TR, { duration: 1.8 }); national(); }
    map.on("zoomend", function () { if (geoL) geoL.setStyle(style); drawPts(); drawLmk(); });
    map.on("moveend", function () { if (sel) layoutLabels(); });

    function load(geo, P) {
      pts = P;
      geoL = L.geoJSON(geo, {
        style: style,
        onEachFeature: function (f, l) {
          var s = byS[f.properties.s];
          l.bindTooltip(function () { var v = val(s); return "<b>" + escH(s ? s.name : f.properties.s) + "</b><br>" + v + (prog ? " " + escH(meta.tags[prog]) + " kursu" : " İngilizce kursu") + (s && s.ic[0] ? "<br><small>En çok " + escH(s.ic[0][0]) + ", tıklayın ve yakınlaşın</small>" : ""); }, { sticky: true, className: "ptip", direction: "top", offset: [0, -8] });
          l.on("mouseover", function () { if (!sel || sel.s !== f.properties.s) l.setStyle({ weight: 2, opacity: .9, fillOpacity: sel ? .4 : .7 }); if (!sel && !touring) peek(s); });
          l.on("mouseout", function () { geoL.resetStyle(l); if (!sel) unpeek(); });
          l.on("click", function () { stopTour(); if (s && (!sel || sel.s !== s.s)) select(s); });
        }
      }).addTo(map);
      drawPts(); wireSel(); if (X._buildMini) { X._buildMini(geo); }
    }
    function getData(cb) {
      if (ctx.spa) return cb(root.IK_GEO, ctx.site.mapPoints());
      Promise.all([fetch("/assets/tr-iller.json").then(function (r) { return r.json(); }), fetch("/data/map.json").then(function (r) { return r.json(); })]).then(function (r) { cb(r[0], r[1]); });
    }
    var started = false;
    function start() {
      if (started) return; started = true;
      getData(function (geo, P) {
        load(geo, P);
        map.setView([39.2, 35.2], 4.6, { animate: false });
        setTimeout(function () { map.flyToBounds(TR, { duration: 2.2, easeLinearity: .15 }); }, 150);
      });
    }
    if ("IntersectionObserver" in root) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { start(); io.disconnect(); } }, { rootMargin: "200px" }); io.observe(X); } else start();

    if (root.__ikFocus) root.removeEventListener("ik:focus", root.__ikFocus);
    root.__ikFocus = function (e) {
      var u = e.detail.u; start(); X.scrollIntoView({ behavior: "smooth", block: "center" });
      (function wait(n) {
        if (!pts.length || !geoL) { if (n < 60) setTimeout(function () { wait(n + 1); }, 150); return; }
        var i = pts.findIndex(function (p) { return p[3] === u; }); if (i < 0) return toast("Bu kursun konumu haritada yok");
        var p = pts[i]; stopTour(); sel = byS[p[4]]; ic = p[6]; mh = null; X.classList.add("zoomed"); hint.classList.add("hidden");
        setCrumb(); restyle(); subPanel("ic"); stripFill(scoped());
        setTimeout(function () { goCourse(i); }, 500);
      })(0);
    };
    root.addEventListener("ik:focus", root.__ikFocus);
    var tourBtn = sec.querySelector("[data-xtour]");
    function stopTour() { if (touring) { clearTimeout(touring); touring = null; tourBtn.textContent = "▶ Şehir turunu başlat"; } }
    tourBtn.addEventListener("click", function () {
      if (touring) { stopTour(); return; }
      start(); var order = D.il.slice(0, 6), i = 0; tourBtn.textContent = "■ Turu durdur";
      (function next() {
        if (!geoL) { touring = setTimeout(next, 400); return; }
        var s = order[i % order.length]; select(s, true); i++;
        touring = setTimeout(function () { if (!touring) return; selectIc(s.ic[0][0]); touring = setTimeout(next, 4200); }, 4200);
      })();
      X.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    sec.querySelectorAll("[data-xp]").forEach(function (b) {
      b.addEventListener("click", function () { sec.querySelectorAll("[data-xp]").forEach(function (x) { x.classList.toggle("on", x === b); }); prog = b.getAttribute("data-xp"); restyle(); if (sel) { layoutLabels(); stripFill(scoped()); if (ic) subPanel(mh ? "mh" : "ic"); else ilPanel(sel); } else national(); });
    });
    /* filters */
    sec.querySelectorAll("[data-xf]").forEach(function (b) {
      b.addEventListener("click", function () { var k = b.getAttribute("data-xf"); flt[k] = !flt[k]; b.classList.toggle("on", flt[k]); restyle(); if (sel) { layoutLabels(); stripFill(scoped()); if (ic) subPanel(mh ? "mh" : "ic"); } toast(flt[k] ? (k === "open" ? "Yalnızca şu an açık kurslar gösteriliyor" : "Yalnızca hafta sonu açık kurslar gösteriliyor") : "Filtre kaldırıldı"); });
    });
    var toastEl = X.querySelector("[data-xtoast]"), tt = null;
    function toast(m) { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 2200); }
    /* cooperative wheel */
    var wheelOn = false, wh = X.querySelector("[data-xwheel]"), wt = null;
    map.on("focus click", function () { wheelOn = true; });
    X.querySelector("[data-lmap]").addEventListener("wheel", function (e) {
      if (wheelOn) return;
      if (e.ctrlKey || e.metaKey) { e.preventDefault(); e.stopPropagation(); var ll = map.mouseEventToLatLng(e); map.setZoomAround(ll, map.getZoom() + (e.deltaY < 0 ? .5 : -.5)); return; }
      wh.classList.add("on"); clearTimeout(wt); wt = setTimeout(function () { wh.classList.remove("on"); }, 1300);
    }, { capture: true, passive: false });
    /* Esc goes one level up */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return; var r = X.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (!drop.classList.contains("hidden")) { drop.classList.add("hidden"); return; }
      if (map._popup && map._popup.isOpen && map._popup.isOpen()) { map.closePopup(); return; }
      if (mh) selectIc(ic); else if (ic) select(sel); else if (sel) back(); else if (X.classList.contains("xfull")) full(false);
    });
    /* search */
    var q = sec.querySelector("[data-xq]"), drop = sec.querySelector("[data-xdrop]"), IDX = null, act = -1;
    function buildIdx() {
      IDX = []; var mhs = {};
      D.il.forEach(function (s) { IDX.push({ k: "il", t: s.name, sub: s.n + " kurs", s: s, n: IKSiteNorm(s.name) }); s.ic.forEach(function (c) { IDX.push({ k: "ic", t: c[0], sub: s.name + " · " + c[2] + " kurs", s: s, ic: c[0], n: IKSiteNorm(c[0]) }); }); });
      pts.forEach(function (p, i) { if (p[14]) { var key = p[4] + "|" + p[6] + "|" + p[14]; if (!mhs[key]) { mhs[key] = { k: "mh", t: p[14], s: byS[p[4]], ic: p[6], mh: p[14], c: 0, n: IKSiteNorm(p[14]) }; IDX.push(mhs[key]); } mhs[key].c++; } IDX.push({ k: "k", t: p[2], sub: p[6] + ", " + (byS[p[4]] ? byS[p[4]].name : ""), s: byS[p[4]], i: i, n: IKSiteNorm(p[2] + " " + p[6]) }); });
      Object.keys(mhs).forEach(function (k) { var o = mhs[k]; o.sub = o.ic + ", " + (o.s ? o.s.name : "") + " · " + o.c + " kurs"; });
    }
    var KL = { il: "İl", ic: "İlçe", mh: "Mahalle", k: "Kurs" };
    function render(v) {
      if (!IDX) { if (!pts.length) { drop.innerHTML = '<div class="xd-empty">Harita yükleniyor…</div>'; drop.classList.remove("hidden"); return; } buildIdx(); }
      var n = IKSiteNorm(v); if (!n) { drop.classList.add("hidden"); return; }
      var res = { il: [], ic: [], mh: [], k: [] };
      IDX.forEach(function (o) { var hit = o.n.indexOf(n) === 0 ? 2 : (o.n.indexOf(" " + n) > -1 ? 1 : 0); if (hit) res[o.k].push([hit, o]); });
      var lim = { il: 3, ic: 4, mh: 4, k: 5 }, out = [];
      ["il", "ic", "mh", "k"].forEach(function (k) { res[k].sort(function (a, b) { return b[0] - a[0] || a[1].t.length - b[1].t.length; }); res[k].slice(0, lim[k]).forEach(function (x) { out.push(x[1]); }); });
      cur = out; act = out.length ? 0 : -1;
      drop.innerHTML = out.length ? out.map(function (o, i) { return '<button role="option" data-di="' + i + '" class="' + (i === act ? "on" : "") + '"><em class="b-' + o.k + '">' + KL[o.k] + "</em><span><b>" + escH(o.t) + "</b><small>" + escH(o.sub || "") + "</small></span></button>"; }).join("") : '<div class="xd-empty">Eşleşme yok. İl, ilçe, mahalle veya kurs adının ilk harflerini deneyin.</div>';
      drop.classList.remove("hidden");
      drop.querySelectorAll("[data-di]").forEach(function (b) { b.addEventListener("mousedown", function (e) { e.preventDefault(); pick(cur[+b.getAttribute("data-di")]); }); });
    }
    var cur = [];
    function pick(o) {
      if (!o) return; q.value = ""; q.blur(); drop.classList.add("hidden"); stopTour();
      X.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () {
        if (o.k === "il") return select(o.s);
        sel = o.s; X.classList.add("zoomed"); hint.classList.add("hidden");
        if (o.k === "ic") return selectIc(o.ic);
        if (o.k === "mh") { ic = o.ic; return selectMh(o.mh); }
        ic = pts[o.i][6]; mh = null; setCrumb(); restyle(); subPanel("ic"); stripFill(scoped()); goCourse(o.i);
      }, 350);
    }
    q.addEventListener("input", function () { start(); render(q.value); });
    q.addEventListener("focus", function () { start(); if (q.value) render(q.value); });
    q.addEventListener("blur", function () { setTimeout(function () { drop.classList.add("hidden"); }, 150); });
    q.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!cur.length) return; act = (act + (e.key === "ArrowDown" ? 1 : -1) + cur.length) % cur.length; drop.querySelectorAll("[data-di]").forEach(function (b, i) { b.classList.toggle("on", i === act); }); }
      else if (e.key === "Enter") { e.preventDefault(); pick(cur[act] || cur[0]); }
    });
    /* fullscreen */
    var grid = sec.querySelector(".xgrid"), fbtn = X.querySelector("[data-xfull]");
    function full(on) {
      if (on) { X.classList.add("xfull"); X.appendChild(panel); panel.classList.add("float"); document.documentElement.style.overflow = "hidden"; fbtn.textContent = "✕ Kapat"; try { if (X.requestFullscreen) X.requestFullscreen().catch(function () {}); } catch (e) {} }
      else { X.classList.remove("xfull"); grid.appendChild(panel); panel.classList.remove("float"); document.documentElement.style.overflow = ""; fbtn.textContent = "⛶ Tam ekran"; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} }
      setTimeout(function () { map.invalidateSize(); if (sel) layoutLabels(); }, 250);
    }
    fbtn.addEventListener("click", function () { full(!X.classList.contains("xfull")); });
    document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && X.classList.contains("xfull")) full(false); });
    /* my location */
    var meL = L.layerGroup().addTo(map);
    X.querySelector("[data-xloc]").addEventListener("click", function () {
      start();
      if (!navigator.geolocation) return toast("Tarayıcınız konum paylaşımını desteklemiyor");
      toast("Konumunuz alınıyor…");
      try {
        navigator.geolocation.getCurrentPosition(function (pos) {
          var ll = [pos.coords.latitude, pos.coords.longitude]; stopTour();
          var near = pts.map(function (p, i) { var dx = (p[1] - ll[1]) * Math.cos(ll[0] * Math.PI / 180), dy = p[0] - ll[0]; return [p, i, dx * dx + dy * dy]; }).sort(function (a, b) { return a[2] - b[2]; }).slice(0, 12);
          if (!near.length) return;
          var s = byS[near[0][0][4]]; sel = s; ic = null; mh = null; X.classList.add("zoomed"); hint.classList.add("hidden"); setCrumb(); restyle();
          meL.clearLayers(); L.marker(ll, { icon: L.divIcon({ className: "meicon", html: "<i></i>", iconSize: [0, 0] }), zIndexOffset: 2000 }).bindTooltip("Konumunuz", { className: "ptip" }).addTo(meL);
          map.flyToBounds(L.latLngBounds([ll].concat(near.slice(0, 6).map(function (x) { return [x[0][0], x[0][1]]; }))).pad(.2), { maxZoom: 15, duration: 2 });
          map.once("moveend", function () { layoutLabels(); ripple(near); title("Yakınınızdaki kurslar", s.name + " · en yakın " + near.length + " kurs"); stripFill(near.map(function (x) { return [x[0], x[1]]; })); });
          panel.innerHTML = '<div class="k">SİZE EN YAKIN KURSLAR</div><div class="xlist">' + near.map(function (x) { var km = Math.sqrt(x[2]) * 111; return '<button data-xgo="' + x[1] + '"><span>' + escH(x[0][2]) + "<br><small style='color:#9AA7BD'>" + escH(x[0][6]) + "</small></span><em>" + (km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(1).replace(".", ",") + " km") + "</em></button>"; }).join("") + "</div>";
          panel.querySelectorAll("[data-xgo]").forEach(function (b) { b.addEventListener("click", function () { goCourse(+b.getAttribute("data-xgo")); }); });
        }, function () { toast("Konum izni alınamadı. İl veya ilçe arayarak devam edebilirsiniz"); }, { enableHighAccuracy: false, timeout: 8000 });
      } catch (e) { toast("Konum izni alınamadı. İl veya ilçe arayarak devam edebilirsiniz"); }
    });
    /* minimap */
    var mini = X.querySelector("[data-xmini]"), miniR = null;
    function mx(lng) { return (lng - 25.6) * 9; } function my(lat) { return (42.2 - lat) * 11.7; }
    function buildMini(geo) {
      var paths = geo.features.map(function (f) {
        var polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
        return polys.map(function (pl) { var r = pl[0].filter(function (c, i) { return i % 3 === 0; }); return "M" + r.map(function (c) { return mx(c[0]).toFixed(1) + " " + my(c[1]).toFixed(1); }).join("L") + "Z"; }).join("");
      }).join("");
      mini.innerHTML = '<svg viewBox="-4 -4 186 84"><path d="' + paths + '" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.35)" stroke-width=".4"/><rect data-mr fill="rgba(255,181,71,.25)" stroke="#FFB547" stroke-width="1.2" rx="1"/></svg><span>Türkiye geneli için tıklayın</span>';
      miniR = mini.querySelector("[data-mr]");
      mini.addEventListener("click", function () { back(); });
    }
    function updMini() {
      if (!miniR) return; var b = map.getBounds(), x1 = mx(b.getWest()), x2 = mx(b.getEast()), y1 = my(b.getNorth()), y2 = my(b.getSouth());
      var w = Math.max(3, x2 - x1), h = Math.max(3, y2 - y1), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
      miniR.setAttribute("x", (cx - w / 2).toFixed(1)); miniR.setAttribute("y", (cy - h / 2).toFixed(1)); miniR.setAttribute("width", w.toFixed(1)); miniR.setAttribute("height", h.toFixed(1));
      mini.classList.toggle("hidden", map.getZoom() < 7);
    }
    map.on("move", updMini);
    X._buildMini = buildMini;
  }

  function progFx(root2) {
    var reduce = root.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    root2.querySelectorAll("[data-tilt]").forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", (x * 100) + "%"); c.style.setProperty("--my", (y * 100) + "%");
        if (!reduce) c.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 5).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 6).toFixed(2) + "deg) translateY(-4px)";
      });
      c.addEventListener("mouseleave", function () { c.style.transform = ""; });
    });
    root2.querySelectorAll(".ct").forEach(function (c) {
      c.addEventListener("mousemove", function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--px", (((e.clientX - r.left) / r.width - .5) * -14).toFixed(1) + "px"); c.style.setProperty("--py", (((e.clientY - r.top) / r.height - .5) * -14).toFixed(1) + "px"); });
      c.addEventListener("mouseleave", function () { c.style.setProperty("--px", "0px"); c.style.setProperty("--py", "0px"); });
    });
    var tiles = root2.querySelectorAll(".ct[data-tile]");
    tiles.forEach(function (t) {
      var k = t.getAttribute("data-tile"), img = t.querySelector(".ct-img"); if (!k || !img) return;
      var ks = k.split(","), url = "";
      if (root.IK_TILES) { var hit = ks.find(function (x) { return root.IK_TILES[x]; }); if (hit) url = "data:image/jpeg;base64," + root.IK_TILES[hit]; }
      else { var p = ks[0].split("/"); url = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/" + p[0] + "/" + p[2] + "/" + p[1]; }
      if (url) img.style.backgroundImage = "url(" + url + ")";
    });
    var tabs = root2.querySelector("[data-ctabs]"); if (!tabs) return;
    var names = {}; tabs.querySelectorAll("[data-ct]").forEach(function (b) { names[b.getAttribute("data-ct")] = b.textContent; });
    tabs.querySelectorAll("[data-ct]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-ct"); tabs.querySelectorAll("[data-ct]").forEach(function (x) { x.classList.toggle("on", x === b); });
        tiles.forEach(function (c) {
          var tg = JSON.parse(c.getAttribute("data-tg")), u = JSON.parse(c.getAttribute("data-u")), n = t ? (tg[t] || 0) : +c.getAttribute("data-n");
          c.querySelector("[data-ctn]").textContent = fmtN(n);
          c.querySelector("[data-ctl]").textContent = t ? names[t] + " kursu" : "İngilizce kursu";
          c.classList.toggle("dim", !n);
          c.setAttribute("href", t ? u[t] : c.getAttribute("data-base"));
          if (t) c.setAttribute("data-preset", "program=" + t); else c.removeAttribute("data-preset");
          c.classList.remove("flip"); void c.offsetWidth; c.classList.add("flip");
        });
      });
    });
  }

  function reviewsFx(root2) {
    var sp = root2.querySelector("[data-rvspot]");
    if (sp) {
      var slides = sp.querySelectorAll(".rvs"), dots = sp.querySelectorAll("[data-rvd]"), cur = 0, timer = null, paused = false;
      var show = function (i) { cur = (i + slides.length) % slides.length; slides.forEach(function (s, k) { s.classList.toggle("on", k === cur); }); dots.forEach(function (d, k) { d.classList.toggle("on", k === cur); d.classList.remove("run"); }); void sp.offsetWidth; if (dots[cur] && !paused) dots[cur].classList.add("run"); };
      var loop = function () { clearInterval(timer); timer = setInterval(function () { if (!paused) show(cur + 1); }, 7000); };
      dots.forEach(function (d) { d.addEventListener("click", function () { show(+d.getAttribute("data-rvd")); loop(); }); });
      sp.querySelector("[data-rvp]").addEventListener("click", function () { show(cur - 1); loop(); });
      sp.querySelector("[data-rvn]").addEventListener("click", function () { show(cur + 1); loop(); });
      sp.addEventListener("mouseenter", function () { paused = true; sp.classList.add("paused"); });
      sp.addEventListener("mouseleave", function () { paused = false; sp.classList.remove("paused"); show(cur); });
      sp.addEventListener("mousemove", function (e) { var r = sp.getBoundingClientRect(); sp.style.setProperty("--px", (((e.clientX - r.left) / r.width - .5) * -18).toFixed(1) + "px"); sp.style.setProperty("--py", (((e.clientY - r.top) / r.height - .5) * -12).toFixed(1) + "px"); });
      show(0); loop();
    }
    var W = root2.querySelector("[data-rvwall]"); if (!W) return;
    var grid = W.querySelector("[data-rvgrid]"), cards = Array.prototype.slice.call(grid.children), st = { q: "", il: "", r: "", s: "rel", tp: "", kw: "" }, shown = 12;
    function hl(card, terms) {
      var p = card.querySelector(".rvc-t"), t = p.getAttribute("data-orig");
      var m = t.match(/^(.{20,160}?[.!?])(\s+[\s\S]*)?$/);
      var html = m ? "<strong>" + escH(m[1]) + "</strong>" + escH(m[2] || "") : escH(t);
      if (!terms.length) { p.innerHTML = html; return; }
      var rx = new RegExp("(" + terms.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "gi");
      p.innerHTML = html.replace(/(<[^>]+>)|([^<]+)/g, function (all, tag, txt) { return tag || txt.replace(rx, "<mark>$1</mark>"); });
    }
    function apply(reset) {
      if (reset) shown = 12;
      var q = IKSiteNorm(st.q);
      var vis = cards.filter(function (c) {
        var r = +c.getAttribute("data-rt");
        if (st.il && c.getAttribute("data-il") !== st.il) return false;
        if (st.r === "5" && r !== 5) return false; if (st.r === "4" && r < 4) return false; if (st.r === "neg" && r > 3) return false;
        if (!st.r && r <= 3 && !st.q && !st.kw) return false;
        if (st.tp && (" " + c.getAttribute("data-tp") + " ").indexOf(" " + st.tp + " ") < 0) return false;
        var dq = c.getAttribute("data-q");
        if (q && dq.indexOf(q) < 0) return false;
        if (st.kw && dq.indexOf(IKSiteNorm(st.kw)) < 0) return false;
        return true;
      });
      if (st.s === "new") vis.sort(function (a, b) { return a.getAttribute("data-d") - b.getAttribute("data-d"); });
      else if (st.s === "long") vis.sort(function (a, b) { return b.getAttribute("data-orig") ? 0 : b.querySelector(".rvc-t").getAttribute("data-orig").length - a.querySelector(".rvc-t").getAttribute("data-orig").length; });
      else vis.sort(function (a, b) { return a.getAttribute("data-i") - b.getAttribute("data-i"); });
      var terms = [st.q, st.kw].filter(Boolean);
      cards.forEach(function (c) { c.classList.add("hidden"); });
      vis.forEach(function (c, i) { grid.appendChild(c); if (i < shown) { c.classList.remove("hidden"); c.style.animationDelay = (Math.min(i, 12) * 35) + "ms"; c.classList.remove("in"); void c.offsetWidth; c.classList.add("in"); hl(c, terms); } });
      W.querySelector("[data-rvcount]").textContent = vis.length + " yorum" + (st.tp ? " · " + W.querySelector('.rvtopics [data-rtp="' + st.tp + '"]').firstChild.textContent.trim() : "") + (st.kw ? " · “" + st.kw + "” geçenler" : "") + (st.r === "neg" ? " · eleştirel yorumlar" : "");
      W.querySelector("[data-rvempty]").classList.toggle("hidden", vis.length > 0);
      W.querySelector("[data-rvmore]").classList.toggle("hidden", vis.length <= shown);
    }
    W.querySelector("[data-rvq]").addEventListener("input", function (e) { st.q = e.target.value.trim(); apply(true); });
    W.querySelector("[data-rvil]").addEventListener("change", function (e) { st.il = e.target.value; apply(true); });
    W.querySelector("[data-rvr]").addEventListener("change", function (e) { st.r = e.target.value; apply(true); });
    W.querySelector("[data-rvs]").addEventListener("change", function (e) { st.s = e.target.value; apply(true); });
    W.addEventListener("click", function (e) {
      var t = e.target.closest("[data-rtp]");
      if (t) { st.tp = t.getAttribute("data-rtp"); W.querySelectorAll(".rvtopics [data-rtp]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-rtp") === st.tp); }); apply(true); W.querySelector(".rvtopics").scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
      var k = e.target.closest("[data-rkw]");
      if (k) { var v = k.getAttribute("data-rkw"); st.kw = st.kw === v ? "" : v; W.querySelectorAll("[data-rkw]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-rkw") === st.kw); }); apply(true); return; }
      var fb = e.target.closest("[data-focus]");
      if (fb) { root.dispatchEvent(new CustomEvent("ik:focus", { detail: { u: fb.getAttribute("data-focus") } })); return; }
      var m = e.target.closest(".rvc-more");
      if (m) { var c = m.closest(".rvc"); c.classList.toggle("open"); m.textContent = c.classList.contains("open") ? "Daha az göster" : "Devamını oku"; return; }
      if (e.target.closest("[data-rvmore]")) { shown += 12; apply(false); }
    });
    apply(true);
  }


  /* ---------- progressive web app: service worker, install prompt, update toast ---------- */
  function pwa() {
    if (root.IK_SPA || typeof navigator === "undefined") return;
    var deferred = null;
    function btns() { return document.querySelectorAll("[data-install]"); }
    function toast(msg, label, fn) {
      var t = document.querySelector(".pwa-toast"); if (t) t.remove();
      t = document.createElement("div"); t.className = "pwa-toast"; t.setAttribute("role", "status");
      t.innerHTML = "<span></span>" + (label ? "<button type=\"button\"></button>" : "");
      t.firstChild.textContent = msg; if (label) { t.lastChild.textContent = label; t.lastChild.onclick = function () { t.classList.remove("on"); fn(); }; }
      document.body.appendChild(t); requestAnimationFrame(function () { t.classList.add("on"); });
      setTimeout(function () { t.classList.remove("on"); }, label ? 12000 : 4000);
    }
    root.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault(); deferred = e;
      btns().forEach(function (b) { b.classList.add("on"); });
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-install]"); if (!b || !deferred) return;
      deferred.prompt(); deferred.userChoice.then(function () { deferred = null; btns().forEach(function (x) { x.classList.remove("on"); }); });
    });
    root.addEventListener("appinstalled", function () { btns().forEach(function (x) { x.classList.remove("on"); }); toast("İngilizce Kursları ana ekranınıza eklendi."); });
    if (!("serviceWorker" in navigator)) return;
    var secure = location.protocol === "https:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    if (!secure) return;
    root.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(function (reg) {
        reg.addEventListener("updatefound", function () {
          var nw = reg.installing; if (!nw) return;
          nw.addEventListener("statechange", function () {
            if (nw.state === "installed" && navigator.serviceWorker.controller) toast("Rehberin yeni bir sürümü hazır.", "Yenile", function () { nw.postMessage("skip"); });
          });
        });
      }).catch(function () {});
      var reloaded = false, hadCtl = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener("controllerchange", function () { if (reloaded || !hadCtl) return; reloaded = true; location.reload(); });
    });
  }


  /* course page: highlight the section in view in the sticky bar */
  function tocSpy(el) {
    var toc = el.querySelector(".toc"); if (!toc || toc.__spy) return; toc.__spy = 1;
    var links = [].slice.call(toc.querySelectorAll("a")), bar = document.createElement("i"); bar.className = "tocbar"; toc.appendChild(bar);
    var ids = links.map(function (a) { var h = a.getAttribute("data-anchor") || (a.getAttribute("href") || "").split("#")[1]; return h; });
    function tick() {
      var y = 150, cur = 0;
      ids.forEach(function (id, i) { var s = id && document.getElementById(id); if (s && s.getBoundingClientRect().top - y <= 0) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
      var on = links[cur]; if (on && toc.scrollWidth > toc.clientWidth) { var l = on.offsetLeft - 40; if (Math.abs(toc.scrollLeft - l) > 60) toc.scrollTo({ left: l, behavior: "smooth" }); }
      var first = document.getElementById(ids[0]), last = document.getElementById(ids[ids.length - 1]);
      if (first && last) { var a0 = first.getBoundingClientRect().top + scrollY - y, a1 = last.getBoundingClientRect().bottom + scrollY - innerHeight; bar.style.width = Math.max(0, Math.min(100, (scrollY - a0) / Math.max(1, a1 - a0) * 100)) + "%"; }
      toc.classList.toggle("stuck", toc.getBoundingClientRect().top <= 67);
    }
    var raf = 0; root.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; tick(); }); }, { passive: true });
    root.addEventListener("resize", tick); tick();
  }


  /* course page: review filters (sentiment, stars, date, topic, phrases, search, sort) */
  function rvBox(el) {
    var box = el.querySelector("[data-rvbox]"); if (!box || box.__rv) return; box.__rv = 1;
    var list = box.querySelector("[data-rvlist]"), cards = [].slice.call(list.querySelectorAll("[data-rv]"));
    var st = { s: {}, r: {}, t: {}, p: {}, d: "" }, q = "", sort = "new";
    function lo(x) { return String(x).toLocaleLowerCase("tr"); }
    function escH(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function any(o) { return Object.keys(o).length > 0; }
    function mark(text, terms) {
      var h = escH(text); if (!terms.length) return h;
      var rx = new RegExp("(" + terms.map(function (t) { return escH(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "giu");
      return h.replace(rx, "<mark>$1</mark>");
    }
    function apply() {
      var shown = 0, terms = Object.keys(st.p).concat(q ? [q] : []);
      cards.forEach(function (c) {
        var p = c.querySelector("p[data-orig]"), t = lo(p.getAttribute("data-orig")), d = +c.getAttribute("data-days"), tp = c.getAttribute("data-tp").split(" ");
        var ok = (!any(st.s) || st.s[c.getAttribute("data-s")]) && (!any(st.r) || st.r[c.getAttribute("data-r")]) &&
          (!any(st.t) || tp.some(function (x) { return st.t[x]; })) &&
          (!any(st.p) || Object.keys(st.p).some(function (x) { return t.indexOf(x) >= 0; })) &&
          (!st.d || (st.d === "old" ? d > 365 : d <= +st.d)) && (!q || t.indexOf(q) >= 0);
        c.hidden = !ok; if (ok) shown++;
        p.innerHTML = mark(p.getAttribute("data-orig"), terms);
      });
      cards.slice().sort(function (a, b) {
        var ra = +a.getAttribute("data-r"), rb = +b.getAttribute("data-r");
        if (sort === "hi") return rb - ra || a.getAttribute("data-days") - b.getAttribute("data-days");
        if (sort === "lo") return ra - rb || a.getAttribute("data-days") - b.getAttribute("data-days");
        if (sort === "long") return b.querySelector("p").textContent.length - a.querySelector("p").textContent.length;
        return a.getAttribute("data-days") - b.getAttribute("data-days") || a.getAttribute("data-i") - b.getAttribute("data-i");
      }).forEach(function (c) { list.appendChild(c); });
      box.querySelector("[data-rvcount]").textContent = shown + " / " + cards.length + " yorum gösteriliyor";
      box.querySelector("[data-rvempty]").hidden = shown > 0;
      var active = any(st.s) || any(st.r) || any(st.t) || any(st.p) || st.d || q;
      box.querySelector("[data-rvclear]").hidden = !active;
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".rvchip");
      if (b) {
        var g = b.getAttribute("data-g"), v = b.getAttribute("data-v");
        if (g === "d") { st.d = st.d === v ? "" : v; box.querySelectorAll('.rvchip[data-g="d"]').forEach(function (x) { x.classList.toggle("on", x === b && !!st.d); }); }
        else { if (st[g][v]) delete st[g][v]; else st[g][v] = 1; b.classList.toggle("on", !!st[g][v]); }
        b.setAttribute("aria-pressed", b.classList.contains("on")); apply(); return;
      }
      if (e.target.closest("[data-rvclear]")) {
        st = { s: {}, r: {}, t: {}, p: {}, d: "" }; q = ""; box.querySelector("[data-rvq]").value = "";
        box.querySelectorAll(".rvchip.on").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); }); apply();
      }
    });
    box.querySelector("[data-rvq]").addEventListener("input", function (e) { q = lo(e.target.value.trim()); apply(); });
    box.querySelector("[data-rvsort]").addEventListener("change", function (e) { sort = e.target.value; apply(); });
    box.querySelectorAll(".rvchip").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    apply();
  }


  /* course page: live "now" marker on the hours timeline and a live sentence */
  function hoursNow(el) {
    var tb = el.querySelector("table.hrsv"); if (!tb || tb.__hn) return; tb.__hn = 1;
    var h = null; try { var src = el.querySelector("[data-oh][data-h]"); h = src ? JSON.parse(src.getAttribute("data-h")) : null; } catch (e) {}
    function dur(m) { var hh = Math.floor(m / 60), mm = m % 60; return (hh ? hh + " sa " : "") + (mm ? mm + " dk" : hh ? "" : "1 dk"); }
    function tick() {
      var n = nowTR(), row = tb.querySelector('tr[data-day="' + n.day + '"] .htrack');
      tb.querySelectorAll(".hnowl").forEach(function (x) { x.remove(); });
      if (row) { var lo = +row.getAttribute("data-lo"), hi = +row.getAttribute("data-hi"); if (n.min >= lo && n.min <= hi) { var l = document.createElement("b"); l.className = "hnowl"; l.style.left = ((n.min - lo) / (hi - lo) * 100) + "%"; l.title = "Şu an " + hm(n.min); row.appendChild(l); } }
      var out = el.querySelector("[data-hnow]"); if (!out || !h) return;
      var today = h[n.day] || [], cur = today.filter(function (s) { return n.min >= s[0] && n.min < s[1]; })[0], msg;
      if (cur) msg = "Şu an açık. Bugün " + (cur[1] >= 1440 ? "24:00" : hm(cur[1])) + " saatinde kapanıyor, kapanışa " + dur(cur[1] - n.min) + " var.";
      else {
        var next = null;
        for (var k = 0; k < 8 && !next; k++) { var d = (n.day + k) % 7; (h[d] || []).forEach(function (s) { if (!next && (k > 0 || s[0] > n.min)) next = { k: k, d: d, m: s[0] }; }); }
        msg = next ? "Şu an kapalı. " + (next.k === 0 ? "Bugün " : next.k === 1 ? "Yarın " : DAYS_C[next.d] + " ") + hm(next.m) + " saatinde açılıyor" + (next.k === 0 ? ", açılışa " + dur(next.m - n.min) + " var." : ".") : "Şu an kapalı.";
      }
      out.textContent = msg; out.hidden = false; out.className = "hnow " + (cur ? "on" : "off");
    }
    tick(); setInterval(tick, 60000);
  }
  var DAYS_C = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];


  /* course page: live Durum and Bugün cards, refreshed every 30 seconds */
  function liveFacts(el) {
    var oh = el.querySelector(".facts [data-oh][data-h]"); if (!oh || oh.__lf) return; oh.__lf = 1;
    var h = parseH(oh); if (!h) return;
    var sub = el.querySelector("[data-oh-sub]"), tv = el.querySelector(".facts [data-today]"), tsub = el.querySelector("[data-today-sub]"), bar = el.querySelector("[data-today-bar]"), lbl = el.querySelector("[data-today-lbl]");
    function dur(m) { m = Math.max(1, Math.round(m)); var hh = Math.floor(m / 60), mm = m % 60; return (hh ? hh + " sa" : "") + (hh && mm ? " " : "") + (mm ? mm + " dk" : ""); }
    function endTxt(m) { return m >= 1440 ? "24:00" : hm(m); }
    function spans(d) { return (h[d] || []).slice().sort(function (a, b) { return a[0] - b[0]; }); }
    function nextOpen(n) {
      for (var k = 0; k < 8; k++) { var d = (n.day + k) % 7, sp = spans(d); for (var i = 0; i < sp.length; i++) if (k > 0 || sp[i][0] > n.min) return { k: k, d: d, m: sp[i][0], wait: k * 1440 + sp[i][0] - n.min }; }
      return null;
    }
    function when(x) { return x.k === 0 ? "Bugün" : x.k === 1 ? "Yarın" : DAYS_C[x.d]; }
    function tick() {
      var n = nowTR(), today = spans(n.day), cur = today.filter(function (s) { return n.min >= s[0] && n.min < s[1]; })[0];
      var yest = spans((n.day + 6) % 7).filter(function (s) { return s[1] > 1440 && n.min + 1440 < s[1]; })[0];
      if (!cur && yest) cur = [yest[0] - 1440, yest[1] - 1440];
      var nx = nextOpen(n), st, label, subTxt;
      if (h[n.day] == null && !cur) { st = "u"; label = "Saat bilgisi yok"; subTxt = ""; }
      else if (cur) {
        var left = cur[1] - n.min;
        st = left <= 60 ? "w" : "y"; label = left <= 60 ? "Kapanmak üzere" : "Şimdi açık";
        subTxt = endTxt(cur[1]) + " saatinde kapanır, " + dur(left) + " kaldı";
      } else {
        st = nx && nx.wait <= 60 ? "s" : "n"; label = nx && nx.wait <= 60 ? "Az sonra açılıyor" : "Şimdi kapalı";
        subTxt = nx ? when(nx) + " " + hm(nx.m) + " saatinde açılır" + (nx.wait <= 720 ? ", " + dur(nx.wait) + " sonra" : "") : "Açılış saati bilinmiyor";
      }
      oh.className = "open " + st; oh.textContent = label; if (sub) sub.textContent = subTxt;
      if (lbl) lbl.textContent = "Bugün · " + DAYS_C[n.day];
      if (tv) {
        if (h[n.day] == null) tv.textContent = "Bilgi yok";
        else if (!today.length) tv.textContent = "Bugün kapalı";
        else tv.textContent = today.map(function (s) { return s[0] === 0 && s[1] >= 1440 ? "24 saat açık" : hm(s[0]) + " ile " + endTxt(s[1]); }).join(", ");
        var first = today[0], last = today[today.length - 1], t2 = "";
        if (bar) bar.hidden = !today.length;
        if (today.length) {
          var p = Math.max(0, Math.min(1, (n.min - first[0]) / Math.max(1, Math.min(last[1], 1440) - first[0])));
          if (bar) { bar.firstChild.style.width = (p * 100).toFixed(1) + "%"; bar.className = "fprog " + (cur ? "on" : "off"); bar.title = "Bugünkü çalışma süresinin yüzde " + Math.round(p * 100) + " kadarı geçti"; }
          var tot = today.reduce(function (a, x) { return a + Math.min(x[1], 1440) - x[0]; }, 0), tmr = spans((n.day + 1) % 7);
          var tmrTxt = "yarın " + (tmr.length ? tmr.map(function (x) { return hm(x[0]) + " ile " + endTxt(x[1]); }).join(", ") : "kapalı");
          if (n.min < first[0] || cur) t2 = "Bugün toplam " + dur(tot) + " açık, " + tmrTxt;
          else if (n.min >= Math.min(last[1], 1440)) { var tm = spans((n.day + 1) % 7); t2 = "Bugünkü mesai bitti, yarın " + (tm.length ? tm.map(function (s) { return hm(s[0]) + " ile " + endTxt(s[1]); }).join(", ") : "kapalı"); }
          else t2 = "Ara verildi, " + (nx ? hm(nx.m) + " saatinde yeniden açılır" : "");
        } else if (h[n.day] != null) t2 = nx ? when(nx) + " " + hm(nx.m) + " saatinde açılır" : "";
        if (tsub) tsub.textContent = t2;
      }
    }
    tick(); setInterval(tick, 30000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) tick(); });
  }


  /* course hero: time of day tint, live clock and distance from the visitor */
  function khero(el) {
    var hero = el.querySelector("[data-khero]"); if (!hero || hero.__kh) return; hero.__kh = 1;
    var t = hero.querySelector("[data-khtime]"), place = t ? t.textContent : "";
    function tick() {
      var n = nowTR(), hr = Math.floor(n.min / 60), tod = hr >= 5 && hr < 11 ? "sabah" : hr >= 11 && hr < 17 ? "gun" : hr >= 17 && hr < 20 ? "aksam" : "gece";
      hero.setAttribute("data-tod", tod);
      if (t) t.textContent = place + " · " + hm(n.min) + " · " + ({ sabah: "sabah", gun: "gündüz", aksam: "akşam", gece: "gece" })[tod];
    }
    tick(); setInterval(tick, 30000);
    var b = hero.querySelector("[data-khdist]");
    if (b) b.addEventListener("click", function () {
      if (!navigator.geolocation) { b.lastChild.textContent = "Konum desteklenmiyor"; return; }
      b.lastChild.textContent = "Konum alınıyor…"; b.disabled = true;
      navigator.geolocation.getCurrentPosition(function (pos) {
        var la1 = pos.coords.latitude, lo1 = pos.coords.longitude, la2 = +b.getAttribute("data-la"), lo2 = +b.getAttribute("data-lo"), R = 6371, r = Math.PI / 180;
        var a = Math.sin((la2 - la1) * r / 2) * Math.sin((la2 - la1) * r / 2) + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin((lo2 - lo1) * r / 2) * Math.sin((lo2 - lo1) * r / 2);
        var km = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        b.lastChild.textContent = "Size " + (km < 1 ? Math.round(km * 1000) + " m" : km.toFixed(1).replace(".", ",") + " km") + " uzaklıkta"; b.classList.add("on");
      }, function () { b.lastChild.textContent = "Konum izni verilmedi"; b.disabled = false; }, { maximumAge: 600000, timeout: 10000 });
    });
  }


  /* course hero: interactive mini map (Leaflet) with nearby courses, layer switch and expand */
  function kmap(el) {
    var box = el.querySelector("[data-kmap]"); if (!box || box.__km || typeof L === "undefined") return; box.__km = 1;
    var d; try { d = JSON.parse(box.getAttribute("data-kmap")); } catch (e) { return; }
    var card = box.closest(".khmap"), spa = !!root.IK_SPA || !!root.IK_TILES;
    box.innerHTML = ""; box.classList.add("live");
    var m = L.map(box, { zoomControl: false, attributionControl: true, scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false }).setView([d.la, d.lo], spa ? 13 : 17);
    L.control.zoom({ position: "topright" }).addTo(m);
    var base = { "Uydu": spa ? satLayer() : L.layerGroup([L.tileLayer(ESRI.replace("World_Imagery", "World_Imagery") + "{z}/{y}/{x}", { maxZoom: 19, attribution: "Uydu © Esri, Maxar" }), L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, opacity: .85 })]) };
    if (!spa) base["Sokak"] = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "Harita © Esri" });
    base["Uydu"].addTo(m);
    if (Object.keys(base).length > 1) {
      var sw = document.createElement("div"); sw.className = "kswitch"; var cur = "Uydu";
      Object.keys(base).forEach(function (k) { var b = document.createElement("button"); b.type = "button"; b.textContent = k; if (k === cur) b.className = "on";
        b.onclick = function (e) { e.stopPropagation(); if (k === cur) return; m.removeLayer(base[cur]); base[k].addTo(m); cur = k; sw.querySelectorAll("button").forEach(function (x) { x.className = x.textContent === k ? "on" : ""; }); };
        sw.appendChild(b); });
      L.DomEvent.disableClickPropagation(sw); box.appendChild(sw);
    }
    var hereIcon = L.divIcon({ className: "kpin", html: "<i></i><b></b>", iconSize: [22, 22], iconAnchor: [11, 11] });
    L.marker([d.la, d.lo], { icon: hereIcon, zIndexOffset: 1000, keyboard: false }).addTo(m).bindTooltip(d.n, { direction: "top", offset: [0, -12], className: "ktip", permanent: false });
    var group = [];
    (d.nb || []).forEach(function (p) {
      var c = L.circleMarker([p[0], p[1]], { radius: 7, weight: 2, color: "#fff", fillColor: "#3B82F6", fillOpacity: .95 }).addTo(m);
      c.bindPopup('<div class="kpop"><b>' + p[2].replace(/</g, "&lt;") + "</b><span>" + p[6] + (p[4] ? " · ★ " + String(p[4]).replace(".", ",") : "") + '</span><a href="' + p[3] + '">Kurs sayfası →</a></div>', { closeButton: false, offset: [0, -4] });
      c.bindTooltip(p[2], { direction: "top", offset: [0, -6], className: "ktip" });
      group.push([p[0], p[1]]);
    });
    var lg = document.createElement("div"); lg.className = "klegend"; lg.innerHTML = '<span><i class="me"></i>Bu kurs</span><span><i></i>Yakındaki ' + (d.nb || []).length + " kurs</span>"; box.appendChild(lg);
    var x = card && card.querySelector("[data-kmapx]"), back;
    function setBig(on) {
      card.classList.toggle("big", on); document.documentElement.classList.toggle("kmap-open", on);
      if (on) { back = document.createElement("div"); back.className = "kback"; back.onclick = function () { setBig(false); }; card.parentNode.insertBefore(back, card); m.scrollWheelZoom.enable(); m.dragging.enable(); }
      else { if (back) back.remove(); m.scrollWheelZoom.disable(); if (L.Browser.mobile) m.dragging.disable(); }
      x.setAttribute("aria-label", on ? "Haritayı küçült" : "Haritayı büyüt");
      setTimeout(function () { m.invalidateSize(); if (on && group.length) m.fitBounds(L.latLngBounds(group.concat([[d.la, d.lo]])).pad(.15), { maxZoom: spa ? 14 : 16 }); else m.setView([d.la, d.lo], spa ? 13 : 17); }, 260);
    }
    if (x) x.addEventListener("click", function () { setBig(!card.classList.contains("big")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && card.classList.contains("big")) setBig(false); });
    box.addEventListener("dblclick", function () { if (!card.classList.contains("big")) setBig(true); });
  }

  function nzT(s) { return String(s || "").toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function escA(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function howFx(el) {
    var sec = el.querySelector("[data-hw]"); if (!sec) return;
    var DD = JSON.parse(sec.querySelector("[data-hwdata]").textContent), M = DD.m, Lr = DD.l;
    var steps = [].slice.call(sec.querySelectorAll("[data-hws]")), box = sec.querySelector("[data-hwsteps]"), dots = [].slice.call(sec.querySelectorAll(".hwdots i"));
    var q = sec.querySelector("[data-hwq]"), cntE = sec.querySelector("[data-hwcount]"), res = sec.querySelector("[data-hwres]"), cmpE = sec.querySelector("[data-hwcmp]");
    var tag = "", fl = { we: 0, w: 0 }, pick = [], cur = 0, T = null;
    var hay = Lr.map(function (r) { return nzT(r[0] + " " + r[1] + " " + r[2] + " " + r[5].split(" ").map(function (t) { return M.tags[t] || ""; }).join(" ")); });
    try { pick = JSON.parse(localStorage.getItem("ik-hw-pick") || "[]").filter(function (i) { return Lr[i]; }).slice(0, 3); } catch (e) { pick = []; }
    function save() { try { localStorage.setItem("ik-hw-pick", JSON.stringify(pick)); } catch (e) {} }
    function dec1(v) { return String(v).replace(".", ","); }
    function setStep(n) {
      if (n === cur && steps[n].classList.contains("on")) return; cur = n;
      steps.forEach(function (s, i) { s.classList.toggle("on", i === n); s.classList.toggle("done", i < n); });
      if (box.scrollWidth > box.clientWidth + 4) box.scrollTo({ left: steps[n].offsetLeft - 22, behavior: "smooth" });
    }
    function card(i) {
      var r = Lr[i], on = pick.indexOf(i) > -1, tg = r[5].split(" ").filter(Boolean);
      return '<article class="hwr' + (on ? " pick" : "") + '"><h4 title="' + escA(r[0]) + '">' + escA(r[0]) + '</h4><div class="m">📍 ' + escA(r[1]) + ", " + escA(r[2]) + '</div><div class="m">' + (r[4] ? '<b style="color:#D97706">★ ' + dec1(r[3]) + "</b> · " + r[4] + " yorum örneği" : "Yorum örneği yok") + '</div><div class="b">' + tg.slice(0, 2).map(function (t) { return "<span>" + escA(M.tags[t] || t) + "</span>"; }).join("") + (tg.length > 2 ? "<span>+" + (tg.length - 2) + "</span>" : "") + (r[7] ? "<span>Hafta sonu açık</span>" : "") + '</div><div class="a"><button type="button" data-hwp="' + i + '" class="' + (on ? "on" : "") + '" aria-pressed="' + (on ? "true" : "false") + '">' + (on ? "✓ Listede" : "+ Karşılaştır") + '</button><a href="' + escA(r[6]) + '">İncele →</a></div></article>';
    }
    function run() {
      var t = nzT(q.value.trim()), words = t ? t.split(/\s+/) : [], out = [];
      for (var i = 0; i < Lr.length; i++) {
        var r = Lr[i];
        if (tag && (" " + r[5] + " ").indexOf(" " + tag + " ") < 0) continue;
        if (fl.we && !r[7]) continue; if (fl.w && !r[8]) continue;
        if (words.length && !words.every(function (w) { return hay[i].indexOf(w) > -1; })) continue;
        out.push(i);
      }
      out.sort(function (a, b) { return Lr[b][9] - Lr[a][9]; });
      var any = !!(t || tag || fl.we || fl.w);
      cntE.textContent = any ? (out.length ? out.length.toLocaleString("tr-TR") + " kurs bulundu" + (out.length > 6 ? ", en güçlü 6 tanesi aşağıda" : "") : "Eşleşen kurs yok, daha kısa yazın ya da bir filtreyi kaldırın") : "Önerilen 6 kurs. Yazmaya başlayınca liste anında değişir.";
      res.innerHTML = out.slice(0, 6).map(card).join("");
      setStep(pick.length >= 2 ? 3 : pick.length === 1 ? 2 : any ? 1 : 0);
    }
    function cmp() {
      if (!pick.length) { cmpE.innerHTML = '<p class="hwverd">➕ Karta “+ Karşılaştır” deyin, en fazla 3 kurs burada yan yana gelir. Liste bu tarayıcıda saklanır.</p>'; return; }
      var R = pick.map(function (i) { return Lr[i]; }), wins = R.map(function () { return 0; });
      var rows = [
        ["Örnek puan", function (r) { return r[4] ? r[3] : 0; }, function (r) { return r[4] ? "★ " + dec1(r[3]) : "Yok"; }],
        ["Yorum örneği", function (r) { return r[4]; }, function (r) { return String(r[4]); }],
        ["Program", function (r) { return r[5].split(" ").filter(Boolean).length; }, function (r) { var tg = r[5].split(" ").filter(Boolean); return tg.length ? tg.length + " · " + tg.slice(0, 3).map(function (x) { return M.tags[x] || x; }).join(", ") : "Etiket yok"; }],
        ["Hafta sonu", function (r) { return r[7]; }, function (r) { return r[7] ? "Açık" : "Kapalı"; }],
        ["Web sitesi", function (r) { return r[8]; }, function (r) { return r[8] ? "Var" : "Yok"; }],
        ["Öneri skoru", function (r) { return r[9]; }, function (r) { return dec1(r[9]); }]
      ];
      var body = rows.map(function (row) {
        var v = R.map(row[1]), mx = Math.max.apply(null, v);
        return '<tr><th scope="row">' + row[0] + "</th>" + R.map(function (r, k) { var w = R.length > 1 && v[k] === mx && mx > 0 && v.filter(function (x) { return x === mx; }).length < R.length; if (w) wins[k]++; return '<td class="' + (w ? "win" : "") + '">' + escA(row[2](r)) + "</td>"; }).join("") + "</tr>";
      }).join("");
      var top = wins.indexOf(Math.max.apply(null, wins));
      cmpE.innerHTML = '<div class="hwcmpw"><table class="hwct"><thead><tr><th>Kısa listeniz</th>' + R.map(function (r, k) { return "<th>" + escA(r[0]) + '<br><small style="color:var(--muted);font-weight:600">' + escA(r[1] + ", " + r[2]) + '</small><br><button class="hwx" type="button" data-hwrm="' + pick[k] + '">Çıkar ✕</button></th>'; }).join("") + "</tr></thead><tbody>" + body +
        '<tr><th scope="row">İletişim</th>' + R.map(function (r) { return '<td><a class="btn" style="padding:8px 14px;font-size:13px" href="' + escA(r[6]) + '">Kurs sayfası →</a></td>'; }).join("") + "</tr></tbody></table></div>" +
        (R.length > 1 && wins[top] ? '<p class="hwverd">🏆 <b>' + escA(R[top][0]) + "</b> " + wins[top] + " ölçütte önde. Yorumları okumak, telefon, web sitesi ve harita bağlantısına ulaşmak için kurs sayfasını açın.</p>" : '<p class="hwverd">' + (R.length > 1 ? "Kurslar bu ölçütlerde berabere, yorumları okuyarak karar verin." : "Bir kurs daha ekleyin, önde olan ölçütler 👑 ile işaretlenir.") + "</p>");
    }
    function togglePick(i) {
      var k = pick.indexOf(i);
      if (k > -1) pick.splice(k, 1); else { if (pick.length >= 3) pick.shift(); pick.push(i); }
      save(); run(); cmp();
    }
    q.addEventListener("input", function () { clearTimeout(T); T = setTimeout(run, 120); });
    sec.querySelectorAll("[data-hwsq]").forEach(function (b) { b.addEventListener("click", function () { q.value = b.getAttribute("data-hwsq"); run(); }); });
    sec.querySelectorAll("[data-hwt]").forEach(function (b) { b.addEventListener("click", function () { var t = b.getAttribute("data-hwt"); tag = tag === t ? "" : t; sec.querySelectorAll("[data-hwt]").forEach(function (x) { var on = x.getAttribute("data-hwt") === tag; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); }); run(); }); });
    sec.querySelectorAll("[data-hwf]").forEach(function (b) { b.addEventListener("click", function () { var f = b.getAttribute("data-hwf"); fl[f] = fl[f] ? 0 : 1; b.classList.toggle("on", !!fl[f]); b.setAttribute("aria-pressed", fl[f] ? "true" : "false"); run(); }); });
    res.addEventListener("click", function (e) { var b = e.target.closest("[data-hwp]"); if (b) togglePick(+b.getAttribute("data-hwp")); });
    cmpE.addEventListener("click", function (e) { var b = e.target.closest("[data-hwrm]"); if (b) togglePick(+b.getAttribute("data-hwrm")); });
    function goStep(i) { if (i === 0) { q.focus({ preventScroll: true }); q.scrollIntoView({ behavior: "smooth", block: "center" }); } else if (i === 1) res.scrollIntoView({ behavior: "smooth", block: "nearest" }); else cmpE.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    steps.forEach(function (s, i) { s.addEventListener("click", function () { goStep(i); }); s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goStep(i); } }); });
    function near() { var x = box.scrollLeft, best = 0, d = 1e9; steps.forEach(function (s, i) { var dd = Math.abs(s.offsetLeft - 22 - x); if (dd < d) { d = dd; best = i; } }); return best; }
    box.addEventListener("scroll", function () { var n = near(); dots.forEach(function (d, i) { d.classList.toggle("on", i === n); }); }, { passive: true });
    var pv = sec.querySelector("[data-hwprev]"), nx = sec.querySelector("[data-hwnext]");
    function slide(dir) { var n = Math.max(0, Math.min(steps.length - 1, near() + dir)); box.scrollTo({ left: steps[n].offsetLeft - 22, behavior: "smooth" }); }
    if (pv) pv.addEventListener("click", function () { slide(-1); }); if (nx) nx.addEventListener("click", function () { slide(1); });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") slide(1); if (e.key === "ArrowLeft") slide(-1); });
    run(); cmp();
  }
  function sheadFx(el) {
    if (!el.querySelector(".hero")) return;
    var arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
    el.querySelectorAll(".shead").forEach(function (h, k) {
      var d = h.querySelector(":scope>div"), h2 = d && d.querySelector(":scope>h2"), p = d && d.querySelector(":scope>p");
      if (!h2 || !p || h2.querySelector(".pgtog")) return;
      var id = p.id || (p.id = "shd" + k);
      h2.classList.add("pgh"); p.classList.add("pgdesc");
      var b = document.createElement("button"); b.type = "button"; b.className = "pgtog"; b.innerHTML = arrow; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", id); b.setAttribute("aria-label", "Açıklamayı göster");
      b.addEventListener("click", function () { var o = h.classList.toggle("pgopen"); b.setAttribute("aria-expanded", o ? "true" : "false"); b.setAttribute("aria-label", o ? "Açıklamayı gizle" : "Açıklamayı göster"); });
      h2.appendChild(b);
    });
  }
  function ctSearch(el) {
    var box = el.querySelector("[data-ctsearch]"); if (!box) return;
    var q = box.querySelector("input"), res = box.querySelector("[data-ctres]"), all = JSON.parse(box.getAttribute("data-ctall") || "[]"), sec = box.closest("section") || el, tiles = sec.querySelectorAll(".ct[data-name]");
    q.addEventListener("input", function () {
      var t = nzT(q.value.trim());
      tiles.forEach(function (c) { c.hidden = !!t && nzT(c.getAttribute("data-name")).indexOf(t) < 0; });
      sec.querySelectorAll(".ctgrid ~ .pills, .ct-credit").forEach(function (p) { p.style.display = t ? "none" : ""; });
      if (!t) { res.innerHTML = ""; return; }
      var m = all.filter(function (a) { return nzT(a[0]).indexOf(t) > -1; }).slice(0, 14);
      res.innerHTML = m.length ? m.map(function (a) { return '<a class="chip" href="' + escA(a[1]) + '">' + escA(a[0]) + " İngilizce kursları <small>" + a[2] + "</small></a>"; }).join("") : '<span class="ctnone">Bu adla il bulunamadı, daha kısa yazın.</span>';
    });
  }
  function fqSearch(el) {
    el.querySelectorAll("[data-ftabs]").forEach(function (w) {
      var q = w.querySelector("[data-fqq]"), cnt = w.querySelector("[data-fqc]"); if (!q) return;
      q.addEventListener("input", function () {
        var t = nzT(q.value.trim()), panels = w.querySelectorAll(".fpanel"), n = 0;
        if (!t) { var on = w.querySelector("[data-fq].on"), i = on ? on.getAttribute("data-fq") : "0"; panels.forEach(function (p) { p.hidden = p.getAttribute("data-fp") !== i; p.querySelectorAll("details").forEach(function (d) { d.hidden = false; }); }); w.classList.remove("fqing"); cnt.textContent = ""; return; }
        w.classList.add("fqing");
        panels.forEach(function (p) { var any = false; p.querySelectorAll("details").forEach(function (d) { var ok = t.split(/\s+/).every(function (x) { return nzT(d.textContent).indexOf(x) > -1; }); d.hidden = !ok; if (ok) { any = true; n++; } }); p.hidden = !any; });
        cnt.textContent = n ? n + " soru bulundu" : "Eşleşen soru yok";
      });
    });
  }
  function progTools(el) {
    var bar = el.querySelector("[data-pgbar]"); if (!bar) return;
    var sec = bar.closest(".progsec"), grid = sec.querySelector(".pcgrid"), cards = [].slice.call(grid.querySelectorAll(".pc2[data-pn]")), q = bar.querySelector("[data-pgq]"), cnt = bar.querySelector("[data-pgcount]"), empty = sec.querySelector("[data-pgempty]"), key = "pn", tog = sec.querySelector("[data-pgtog]");
    if (tog) tog.addEventListener("click", function () { var o = tog.closest(".shead").classList.toggle("pgopen"); tog.setAttribute("aria-expanded", o ? "true" : "false"); tog.setAttribute("aria-label", o ? "Açıklamayı gizle" : "Açıklamayı göster"); });
    function nz(s) { return String(s || "").toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, ""); }
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function apply(anim) {
      var first = cards.map(function (c) { return c.hidden ? null : c.getBoundingClientRect(); });
      var term = nz(q.value.trim()), shown = 0;
      cards.slice().sort(function (a, b) { return key === "az" ? a.getAttribute("data-pname").localeCompare(b.getAttribute("data-pname"), "tr") : parseFloat(b.getAttribute("data-" + key)) - parseFloat(a.getAttribute("data-" + key)); })
        .forEach(function (c) { var ok = !term || term.split(/\s+/).every(function (w) { return nz(c.getAttribute("data-pq")).indexOf(w) > -1; }); c.hidden = !ok; if (ok) shown++; grid.appendChild(c); });
      cnt.textContent = term ? shown + " program bulundu" : cards.length + " program";
      if (empty) empty.hidden = shown > 0;
      if (!anim || reduce) return;
      cards.forEach(function (c, i) {
        var a = first[i]; if (c.hidden || !a) return; var b = c.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (!dx && !dy) return;
        c.style.transition = "none"; c.style.transform = "translate(" + dx + "px," + dy + "px)";
        requestAnimationFrame(function () { requestAnimationFrame(function () { c.style.transition = "transform .5s cubic-bezier(.2,1,.3,1)"; c.style.transform = ""; setTimeout(function () { c.style.transition = ""; }, 550); }); });
      });
    }
    bar.querySelectorAll("[data-pgs]").forEach(function (b) { b.addEventListener("click", function () { key = b.getAttribute("data-pgs"); bar.querySelectorAll("[data-pgs]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); apply(true); }); });
    q.addEventListener("input", function () { apply(false); });
  }

  function benFx(el) {
    var card = el.querySelector(".ben.hasp"), first = el.querySelector("[data-bt]"); if (!card || !first) return;
    var src = first.closest(".ben"), T = null, cur = null;
    function clear() { card.querySelectorAll(".benp.on").forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-hidden", "true"); }); }
    function show(t) {
      clearTimeout(T); if (cur === t) return; var p = card.querySelector('[data-benp="' + t + '"]'); if (!p) return;
      clear(); cur = t; card.classList.add("peek"); void p.offsetWidth; p.classList.add("on"); p.setAttribute("aria-hidden", "false");
      src.querySelectorAll("[data-bt]").forEach(function (a) { a.classList.toggle("bt-on", a.getAttribute("data-bt") === t); });
      var b = p.querySelector("[data-bpn]"), to = +b.getAttribute("data-bpn"), t0 = performance.now();
      (function f(now) { var k = Math.min(1, (now - t0) / 550), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(to * e).toLocaleString("tr-TR"); if (k < 1 && cur === t) requestAnimationFrame(f); else b.textContent = to.toLocaleString("tr-TR"); })(t0);
    }
    function hide() { clearTimeout(T); T = setTimeout(function () { cur = null; card.classList.remove("peek"); clear(); src.querySelectorAll(".bt-on").forEach(function (a) { a.classList.remove("bt-on"); }); }, 350); }
    src.querySelectorAll("[data-bt]").forEach(function (a) { var t = a.getAttribute("data-bt"); a.addEventListener("mouseenter", function () { show(t); }); a.addEventListener("focus", function () { show(t); }); a.addEventListener("mouseleave", hide); a.addEventListener("blur", hide); });
    card.addEventListener("mouseenter", function () { if (cur) clearTimeout(T); });
    card.addEventListener("mouseleave", function () { if (cur) hide(); });
  }

  function hydrate(el, ctx) {
    try { kmap(el); } catch (e) { console.error(e); }
    try { khero(el); } catch (e) {}
    try { liveFacts(el); } catch (e) {}
    try { hoursNow(el); } catch (e) {}
    try { rvBox(el); } catch (e) {}
    try { tocSpy(el); } catch (e) {}
    ctx = ctx || {};
    hours(el);
    var preset = ctx.preset != null ? ctx.preset : (typeof location !== "undefined" && !ctx.spa ? location.search.slice(1) : "");
    el.querySelectorAll(".listing").forEach(function (L) { listing(L, preset, "lst"); });
    faqTabs(el); featured(el); try { benFx(el); } catch (e) { console.error(e); } try { progTools(el); } catch (e) { console.error(e); } try { sheadFx(el); } catch (e) { console.error(e); } try { ctSearch(el); } catch (e) { console.error(e); } try { fqSearch(el); } catch (e) { console.error(e); } try { howFx(el); } catch (e) { console.error(e); } explorer(el, ctx); heroMap(el, ctx); progFx(el); reviewsFx(el); if (typeof document !== "undefined") cmpTray();
    var res = el.querySelector("[data-sres]"), run = null;
    el.querySelectorAll("form[data-search]").forEach(function (f) {
      if (!ctx.spa) f.addEventListener("focusin", function () { loadSite().catch(function () {}); }, { once: true });
      f.addEventListener("submit", function (e) {
        e.preventDefault(); var i = f.querySelector("input"), q = i.value.trim();
        if (ctx.goSearch) return ctx.goSearch(q);
        if (!q) return i.focus();
        if (run) run(q, true); else panelOpen({ q: q });
      });
    });
    el.querySelectorAll("form[data-news]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault(); var msg = el.querySelector("[data-newsmsg]");
        msg.textContent = ctx.spa ? "Önizleme sürümünde bülten formu bir listeye bağlı değil." : "Teşekkürler, aboneliğinizi onaylamak için e-postanızı kontrol edin.";
      });
    });
    if (res) {
      var input = el.querySelector("[data-sq]"), cnt = el.querySelector("[data-scount]"), turn = 0;
      run = function (q, fresh) {
        var n = ++turn; input.value = q;
        if (fresh) hset({ araq: q, lst: null });
        if (!q) { res.innerHTML = ""; cnt.textContent = "Aramak için yukarıya bir il, ilçe veya program yazın."; return; }
        cnt.textContent = "Kurslar yükleniyor";
        (ctx.site ? Promise.resolve(ctx.site) : loadSite()).then(function (site) { if (n === turn) cnt.textContent = fillSearch(site, q, res, "lst") ? "" : NORES; })
          .catch(function (e) { console.error(e); if (n === turn) cnt.textContent = "Kurslar yüklenemedi. Bağlantınızı kontrol edip yeniden deneyin."; });
      };
      if (ctx.q != null) run(ctx.q);
      else { var q0 = new URLSearchParams(location.search).get("q"); if (q0) run(q0, true); else run(hs().araq || ""); }
    }
    if (!ctx.spa && !root.IK_SPA && typeof document !== "undefined") { cleanUrl(); panelInit(run && function (q) { run(q, true); }); }
  }
  root.IKClient = { hydrate: hydrate };
  if (!root.IK_SPA && typeof document !== "undefined") document.addEventListener("DOMContentLoaded", function () { hydrate(document.body); pwa(); });
})(this);
