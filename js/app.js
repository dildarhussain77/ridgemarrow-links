/* Ridgemarrow link page - logic. Data js/config.js se aata hai. */
(function () {
  "use strict";

  var S = window.SITE;
  var ICONS = window.ICONS;
  var CH = S.channels;
  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------- helpers ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text; // textContent => XSS safe
    return e;
  }

  // Sirf https links allow (javascript:, data: waghera block)
  function safeUrl(u) {
    try {
      var x = new URL(u);
      return x.protocol === "https:" ? x.href : null;
    } catch (e) { return null; }
  }

  function icon(name, cls) {
    var span = el("span", "ic " + cls);
    // ICONS hamare apne constants hain, user input nahi
    span.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
    return span;
  }

  function waUrl(text) {
    var n = String(CH.whatsapp.number).replace(/\D/g, "");
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(text);
  }

  function openExternal(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("on");
    setTimeout(function () { t.classList.remove("on"); }, 2200);
  }

  /* ---------- hero ---------- */
  $("#tagline").textContent = S.brand.tagline;
  $("#year").textContent = S.brand.year + " " + S.brand.name;

  /* ---------- contact links ---------- */
  function liveChannel(key) {
    var c = CH[key];
    return c && c.enabled;
  }

  function buildTile(key, label, delay) {
    var c = CH[key];
    var url = c.enabled ? safeUrl(c.url) : null;
    var tile = url ? el("a", "tile") : el("div", "tile off");
    if (url) {
      tile.href = url;
      tile.target = "_blank";
      tile.rel = "noopener noreferrer";
    } else {
      tile.setAttribute("aria-disabled", "true");
    }
    tile.style.setProperty("--d", delay + "s");
    tile.appendChild(icon(key, key));
    var tx = el("span", "txt");
    tx.appendChild(el("b", null, label));
    tx.appendChild(el("small", null, url ? c.sub : "Coming soon"));
    tile.appendChild(tx);
    return tile;
  }

  function buildLinks() {
    var box = $("#links");

    if (liveChannel("email")) {
      var m = el("a", "btn");
      m.href = "mailto:" + CH.email.address + "?subject=" + encodeURIComponent(CH.email.subject);
      m.style.setProperty("--d", ".25s");
      m.appendChild(icon("email", "email"));
      var mt = el("span", "txt");
      mt.appendChild(el("b", null, "Send an Email"));
      mt.appendChild(el("small", null, CH.email.address));
      m.appendChild(mt);
      var arr = el("span", "arr");
      arr.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS.arrow + "</svg>";
      m.appendChild(arr);
      box.appendChild(m);
    }

    var grid = el("div", "tiles");
    grid.appendChild(buildTile("website", "Website", 0.35));
    grid.appendChild(buildTile("facebook", "Facebook", 0.43));
    grid.appendChild(buildTile("linkedin", "LinkedIn", 0.51));
    grid.appendChild(buildTile("instagram", "Instagram", 0.59));
    box.appendChild(grid);
  }
  buildLinks();

  /* ---------- sticky bar ---------- */
  var barWa = $("#barwa");
  if (liveChannel("whatsapp")) {
    barWa.href = waUrl(CH.whatsapp.message);
  } else {
    barWa.hidden = true;
  }
  $("#barq").addEventListener("click", function (e) {
    e.preventDefault();
    this.blur();
    showTab($("#tab-services"));
    $("#start").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  /* release focus/pressed state after a tap so neither button stays "selected" while scrolling */
  barWa.addEventListener("click", function () {
    var a = this;
    setTimeout(function () { a.blur(); }, 0);
  });

  /* ---------- tabs ---------- */
  var tabs = Array.from(document.querySelectorAll(".tab"));
  function showTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("on", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { showTab(t); });
    t.addEventListener("keydown", function (e) {
      var k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!k) return;
      var n = tabs[(i + k + tabs.length) % tabs.length];
      showTab(n); n.focus();
    });
  });

  /* ---------- live projects ---------- */
  (S.projects || []).forEach(function (p, i) {
    var url = safeUrl(p.url);
    if (!url) return;
    var a = el("a", "btn proj");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.style.setProperty("--d", (i * 0.06) + "s");
    a.appendChild(icon("app", "website"));
    var tx = el("span", "txt");
    tx.appendChild(el("b", null, p.name));
    var sm = el("small", null, " " + new URL(url).hostname + " · " + p.text);
    sm.insertBefore(el("span", "live"), sm.firstChild);
    tx.appendChild(sm);
    a.appendChild(tx);
    if (p.tag) a.appendChild(el("span", "tag2", p.tag));
    var arr = el("span", "arr");
    arr.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS.arrow + "</svg>";
    a.appendChild(arr);
    $("#projects").appendChild(a);
  });

  /* ---------- stats / services / steps / chips ---------- */
  S.stats.forEach(function (s) {
    var d = el("div", "stat");
    var b = el("b", null, s.text != null ? s.text : "0");
    if (s.value != null) { b.dataset.to = s.value; b.dataset.suf = s.suffix || ""; }
    d.appendChild(b);
    d.appendChild(el("span", null, s.label));
    $("#stats").appendChild(d);
  });

  S.services.forEach(function (s) {
    var d = el("div", "s");
    d.appendChild(el("i", null, s.icon));
    d.appendChild(el("b", null, s.title));
    d.appendChild(el("p", null, s.text));
    $("#services").appendChild(d);
  });

  S.steps.forEach(function (s, i) {
    var d = el("div", "step");
    d.dataset.n = i + 1;
    d.appendChild(el("b", null, s.title));
    d.appendChild(el("p", null, s.text));
    $("#steps").appendChild(d);
  });

  var chosen = new Set();
  S.projectTypes.forEach(function (name) {
    var c = el("button", "chip", name);
    c.type = "button";
    c.setAttribute("aria-pressed", "false");
    c.addEventListener("click", function () {
      var on = c.classList.toggle("on");
      c.setAttribute("aria-pressed", String(on));
      if (on) chosen.add(name); else chosen["delete"](name);
    });
    $("#chips").appendChild(c);
  });

  /* ---------- start-project -> WhatsApp ---------- */
  var sendBtn = $("#send");
  if (!liveChannel("whatsapp")) sendBtn.hidden = true;
  sendBtn.addEventListener("click", function () {
    var name = $("#nm").value.trim().slice(0, 60) || "there";
    var what = Array.from(chosen).join(", ") || "a project";
    var note = $("#msg").value.trim().slice(0, 300);
    var text = "Hi Ridgemarrow, I'm " + name + ". I need: " + what + "." + (note ? " Details: " + note : "");
    openExternal(waUrl(text));
  });

  /* ---------- save contact / share ---------- */
  $("#vcf").addEventListener("click", function () {
    var lines = ["BEGIN:VCARD", "VERSION:3.0", "FN:" + S.brand.name, "ORG:" + S.brand.name];
    if (liveChannel("whatsapp")) lines.push("TEL;TYPE=CELL:+" + String(CH.whatsapp.number).replace(/\D/g, ""));
    if (liveChannel("email")) lines.push("EMAIL:" + CH.email.address);
    var site = liveChannel("website") && safeUrl(CH.website.url);
    if (site) lines.push("URL:" + site);
    lines.push("END:VCARD");
    var blob = new Blob([lines.join("\r\n")], { type: "text/vcard" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = S.brand.name + ".vcf";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast("Contact saved ✓");
  });

  $("#share").addEventListener("click", function () {
    if (navigator.share) {
      navigator.share({ title: S.brand.name, url: location.href }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(location.href).then(function () { toast("Link copied ✓"); });
    }
  });

  /* ---------- typing effect ---------- */
  (function typing() {
    var target = $("#typed");
    var words = S.typing, w = 0, ch = 0, del = false;
    function tick() {
      var t = words[w];
      target.textContent = t.slice(0, ch);
      if (!del && ch === t.length) { del = true; return setTimeout(tick, 1500); }
      if (del && ch === 0) { del = false; w = (w + 1) % words.length; }
      ch += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 70);
    }
    tick();
  })();

  /* ---------- reveal on scroll + counters ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });

  document.querySelectorAll("[data-to]").forEach(function (b) {
    var to = +b.dataset.to, v = 0;
    var timer = setInterval(function () {
      v += Math.ceil(to / 40);
      if (v >= to) { v = to; clearInterval(timer); }
      b.textContent = v + b.dataset.suf;
    }, 35);
  });

  /* ---------- animated network background ---------- */
  (function network() {
    var cv = $("#bg"), ctx = cv.getContext("2d");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var P = [], W, H;
    function resize() {
      W = cv.width = innerWidth; H = cv.height = innerHeight;
      P = Array.from({ length: Math.min(70, (W / 14) | 0) }, function () {
        return { x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 };
      });
    }
    addEventListener("resize", resize);
    resize();
    function frame() {
      ctx.clearRect(0, 0, W, H);
      P.forEach(function (p, i) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.fillStyle = "rgba(34,211,238,.7)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill();
        for (var j = i + 1; j < P.length; j++) {
          var q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.strokeStyle = "rgba(59,130,246," + 0.25 * (1 - d / 120) + ")";
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      });
      if (!reduce && !document.hidden) requestAnimationFrame(frame);
      else if (!reduce) setTimeout(frame, 500);
    }
    frame();
  })();
})();
