/* KAKUU — main */
(function () {
  "use strict";
  var WORKS = window.KAKUU_WORKS || [];
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en";

  /* ---------- 言葉 ---------- */
  var T = {
    en: {
      skip: "Skip to works",
      "nav.works": "Works", "nav.commission": "Commission", "nav.links": "Links",
      "hero.label": "3D Product CG Studio", "hero.place": "Japan",
      "hero.title": "Products,<br>built part by part.",
      "hero.intro": "KAKUU is a 3D product CG studio from Japan. Every component is modeled on its own and assembled the way the real thing would be — for stills, e-commerce shots and assembly films.",
      "hero.ai": "Product CG made with Blender × AI",
      "hero.caption": "Skeleton watch · 265 parts",
      "hero.alt": "HALVENNE skeleton watch with an open-worked dial, rendered on white",
      "press.label": "Featured",
      "press.text": "Featured on BlenderNation — Best of Blender Artists 2026-49",
      "works.label": "Selected works", "works.title": "Works",
      "works.note": "All brands shown are fictional — KAKUU originals.",
      "hero.cta": "Commission a render",
      "how.send.t": "What to send",
      "how.send": "Photos from several angles, the key dimensions, colors and finish (matte, glossy, metal), and your logo or label files. CAD files help if you have them.",
      "how.steps.t": "How it works",
      "how.s1": "You send references.",
      "how.s2": "A preview to check the shape and angles.",
      "how.s3": "Final high-resolution images.",
      "how.note": "Number of images, revisions and delivery time depend on each platform's listing.",
      "commission.label": "Commissions",
      "commission.title": "Your product,<br>rendered.",
      "commission.lead": "Product stills, white-background e-commerce shots and assembly animations. Choose the platform you prefer — or just email.",
      "commission.mail": "Or write to",
      "links.label": "Elsewhere", "links.title": "Links", "links.follow": "Follow", "links.portfolio": "Portfolio", "links.work": "Work with KAKUU",
      "foot.line": "3D Product CG Studio — Japan", "foot.top": "Back to top",
      "detail.close": "Close", "detail.next": "Next work", "detail.film": "Film — with sound", "detail.nosound": "Film — no sound", "film.play": "Play", "film.pause": "Pause", "film.soundOn": "Sound on", "film.soundOff": "Sound off",
      "detail.fig": "Fig.", "card.view": "View",
      count: function (n) { return n + (n === 1 ? " project" : " projects"); },
      on: function (name) { return "View on " + name; },
      openWork: function (t) { return "Open " + t; },
      "svc.fiverr": "Clients outside Japan — fixed packages", "svc.coconala": "Clients in Japan — buy a set service", "svc.crowdworks": "Clients in Japan — custom projects and quotes"
    },
    ja: {
      skip: "作品へ移動",
      "nav.works": "作品", "nav.commission": "ご依頼", "nav.links": "リンク",
      "hero.label": "3D 商品 CG スタジオ", "hero.place": "日本",
      "hero.title": "部品ひとつずつ、<br>本物のように。",
      "hero.intro": "KAKUU は日本の 3D 商品 CG スタジオです。部品をひとつずつ別に作り、本物と同じ順番で組み上げます。商品写真、通販用の白背景、組み立ての動画まで。",
      "hero.ai": "Blender × AI でつくる商品CG",
      "hero.caption": "スケルトン腕時計・265 個の部品",
      "hero.alt": "白背景の HALVENNE スケルトン腕時計。透かしの文字盤",
      "press.label": "掲載",
      "press.text": "BlenderNation「Best of Blender Artists 2026-49」に選出",
      "works.label": "制作実績", "works.title": "作品",
      "works.note": "出てくるブランドはすべて架空の、KAKUU のオリジナルです。",
      "hero.cta": "制作を依頼する",
      "how.send.t": "送っていただく物",
      "how.send": "いくつかの角度から撮った写真、主な寸法、色と表面の仕上げ（つや消し・つやあり・金属）、ロゴやラベルのデータ。CAD のデータがあれば助かります。",
      "how.steps.t": "進み方",
      "how.s1": "資料を送っていただく",
      "how.s2": "形と角度を下見の画像で確認",
      "how.s3": "本番の高解像度の画像をお渡し",
      "how.note": "枚数・修正の回数・納期は、各サービスの出品ページの内容に従います。",
      "commission.label": "ご依頼",
      "commission.title": "その商品を、<br>CG で。",
      "commission.lead": "商品の静止画、通販用の白背景、組み立てアニメーション。使いやすいサービスから、またはメールでどうぞ。",
      "commission.mail": "メールはこちら",
      "links.label": "ほかの場所", "links.title": "リンク", "links.follow": "SNS", "links.portfolio": "ポートフォリオ", "links.work": "ご依頼",
      "foot.line": "3D 商品 CG スタジオ — 日本", "foot.top": "いちばん上へ",
      "detail.close": "閉じる", "detail.next": "次の作品", "detail.film": "動画（音あり）", "detail.nosound": "動画（音なし）", "film.play": "再生", "film.pause": "一時停止", "film.soundOn": "音を出す", "film.soundOff": "音を消す",
      "detail.fig": "図", "card.view": "見る",
      count: function (n) { return n + " 点"; },
      on: function (name) { return name + " で見る"; },
      openWork: function (t) { return t + " を開く"; },
      "svc.fiverr": "海外の方 — 決まったプランから", "svc.coconala": "日本の方 — 出品中のサービスをそのまま購入", "svc.crowdworks": "日本の方 — 内容に合わせたご相談・お見積り"
    }
  };
  function t(k) { var v = T[lang][k]; return v === undefined ? T.en[k] : v; }
  function L(o) { return o ? (o[lang] || o.en || "") : ""; }

  /* ---------- アイコン（自作の線画） ---------- */
  var ICON = {
    instagram: '<rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.2" cy="6.8" r=".5" fill="currentColor"/>',
    tiktok: '<path d="M13.6 3.5v11.2a3.4 3.4 0 1 1-3.4-3.4"/><path d="M13.6 3.5c.5 2.6 2.3 4.3 5 4.6"/>',
    youtube: '<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4"/><path d="M10.3 9.4v5.2l4.4-2.6z" fill="currentColor" stroke="none"/>',
    x: '<path d="M4.2 4h4.3l11.3 16h-4.3z"/><path d="M19.4 4l-6.5 7.3M4.6 20l6.5-7.3"/>',
    threads: '<path d="M16.4 10.6c-.6-2.3-2.2-3.4-4.3-3.4-2.6 0-4.2 1.9-4.2 4.8s1.7 4.8 4.2 4.8c2 0 3.3-1.1 3.3-2.8 0-2.1-2.3-2.9-5-2.3"/><path d="M19.6 8.4C18.6 5 15.9 3 12 3 6.8 3 4 6.7 4 12s2.8 9 8 9c3.5 0 5.8-1.6 6.9-4.2"/>',
    fiverr: '<circle cx="12" cy="12" r="9"/><path d="M9.6 17v-6.6c0-1.5.8-2.4 2.3-2.4M8 11h4.4M14.6 11v6"/><circle cx="14.6" cy="8.2" r=".5" fill="currentColor"/>',
    coconala: '<circle cx="12" cy="12" r="9"/><path d="M15.4 9.3a4 4 0 1 0 0 5.4"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
    crowdworks: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.2 10a2.4 2.4 0 1 0 0 4"/><path d="M12.2 9.8l1.2 4.4 1.3-3.2 1.3 3.2 1.2-4.4"/>',
    blenderartists: '<circle cx="13.6" cy="13.2" r="5.6"/><circle cx="13.6" cy="13.2" r="2.1"/><path d="M8.6 10.2L3.4 6.6h7.4M8.1 13.2H4.2"/>',
    artstation: '<path d="M2.8 16.8l1.9 3.2h11.2l-1.9-3.2z"/><path d="M9.3 4h4.1l8 13.8-2 3.4L9.3 4z"/><path d="M8.6 15.1h6l-3-5.2z"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.6 6.4L12 13l8.4-6.6"/>',
    arrow: '<path d="M6 18L18 6M8.5 6H18v9.5"/>',
    next: '<path d="M4 24h40M34 14l10 10-10 10"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    pause: '<path d="M8 5.5v13M16 5.5v13"/>',
    soundoff: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    soundon: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 7a7 7 0 0 1 0 10"/>'
  };
  function svg(name, cls, vb) {
    return '<svg class="' + (cls || "ico") + '" viewBox="' + (vb || "0 0 24 24") + '" aria-hidden="true" focusable="false">' + ICON[name] + "</svg>";
  }

  var LINKS = {
    instagram: { name: "Instagram", handle: "@kakuu.cg", url: "https://www.instagram.com/kakuu.cg/" },
    tiktok: { name: "TikTok", handle: "@kakuu_cg", url: "https://www.tiktok.com/@kakuu_cg" },
    youtube: { name: "YouTube", handle: "@kakuu_cg", url: "https://www.youtube.com/@kakuu_cg" },
    x: { name: "X", handle: "@kakuu_cg", url: "https://x.com/kakuu_cg" },
    threads: { name: "Threads", handle: "@kakuu.cg", url: "https://www.threads.net/@kakuu.cg" },
    artstation: { name: "ArtStation", handle: "kakuu_cg", url: "https://www.artstation.com/kakuu_cg" },
    blenderartists: { name: "Blender Artists", handle: "kakuu", url: "https://blenderartists.org/u/kakuu" },
    fiverr: { name: "Fiverr", handle: "kakuu_cg", url: "https://www.fiverr.com/kakuu_cg" },
    coconala: { name: "ココナラ", nameEn: "Coconala", handle: "coconala.com", url: "https://coconala.com/services/4531391" },
    crowdworks: { name: "クラウドワークス", nameEn: "CrowdWorks", handle: "crowdworks.jp", url: "https://crowdworks.jp/public/employees/7309670" }
  };
  function linkName(k) { var o = LINKS[k]; return lang === "en" && o.nameEn ? o.nameEn : o.name; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ext(url) { return ' href="' + esc(url) + '" target="_blank" rel="noopener"'; }

  /* ---------- 描画 ---------- */
  function renderSocial() {
    document.getElementById("social").innerHTML = ["instagram", "tiktok", "youtube", "x", "threads"].map(function (k) {
      return '<li><a' + ext(LINKS[k].url) + ' aria-label="' + LINKS[k].name + '" title="' + LINKS[k].name + '">' + svg(k) + "</a></li>";
    }).join("");
  }
  function row(k, sub, url) {
    return '<li><a class="row"' + ext(url || LINKS[k].url) + ">" + svg(k) +
      '<span class="row__main"><span class="row__name"' + (k === "coconala" || k === "crowdworks" ? (lang === "ja" ? ' lang="ja"' : "") : "") + ">" + esc(linkName(k)) + '</span><span class="row__sub">' + esc(sub || LINKS[k].handle) + "</span></span>" +
      '<span class="row__arrow">' + svg("arrow", "") + "</span></a></li>";
  }
  function renderRows() {
    document.getElementById("commission-rows").innerHTML =
      row("fiverr", t("svc.fiverr")) + row("coconala", t("svc.coconala")) + row("crowdworks", t("svc.crowdworks"));
    document.getElementById("rows-follow").innerHTML = ["instagram", "tiktok", "youtube", "x", "threads"].map(function (k) { return row(k); }).join("");
    document.getElementById("rows-portfolio").innerHTML = ["artstation", "blenderartists"].map(function (k) { return row(k); }).join("");
    document.getElementById("rows-work").innerHTML = ["fiverr", "coconala", "crowdworks"].map(function (k) { return row(k); }).join("");
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function renderGrid() {
    document.getElementById("works-count").textContent = T[lang].count(WORKS.length);
    var grid = document.getElementById("grid");
    grid.innerHTML = WORKS.map(function (w, i) {
      return '<li class="card reveal" style="--d:' + ((i % 2) * 140) + 'ms" data-id="' + esc(w.id) + '">' +
        '<button type="button" class="card__btn" aria-label="' + esc(T[lang].openWork(w.title + " — " + L(w.type))) + '">' +
        '<span class="card__media">' +
        '<img src="' + esc(w.card.src) + '" width="' + w.card.w + '" height="' + w.card.h + '" alt="' + esc(L(w.card.alt)) + '" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async">' +
        '<span class="card__hint">' + esc(t("card.view")) + "</span>" +
        "</span>" +
        '<span class="card__cap">' +
        '<span class="card__no">N°' + pad2(i + 1) + "</span>" +
        '<span class="card__title">' + esc(w.title) + "</span>" +
        '<span class="card__year">' + esc((w.date || "").slice(0, 4)) + "</span>" +
        '<span class="card__type">' + esc(L(w.type)) + "</span>" +
        (w.award ? '<span class="card__award">' + esc(lang === "ja" ? "BlenderNation に選出" : "Featured — BlenderNation") + "</span>" : "") +
        "</span></button></li>";
    }).join("");
    grid.querySelectorAll(".card").forEach(function (card) {
      card.querySelector(".card__btn").addEventListener("click", function () { openWork(card.getAttribute("data-id"), true); });
    });
    observeReveal(grid);
  }

  /* ---------- 詳しい画面 ---------- */
  var detail = document.getElementById("detail");
  var dBody = document.getElementById("detail-body");
  var dScroll = document.getElementById("detail-scroll");
  var current = null, lastFocus = null, pushed = false;

  // 詳しい画面の間は、後ろの本文を触れなくする
  function setInert(on) {
    document.querySelectorAll(".skip, .bar, main, .foot").forEach(function (el) {
      if (on) { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); }
      else { el.removeAttribute("inert"); el.removeAttribute("aria-hidden"); }
    });
  }
  function workIndex(id) { for (var i = 0; i < WORKS.length; i++) if (WORKS[i].id === id) return i; return -1; }

  function renderDetail(i) {
    var w = WORKS[i];
    var n = WORKS.length;
    document.getElementById("detail-no").textContent = "N°" + pad2(i + 1) + " / " + pad2(n);
    var links = ["instagram", "tiktok", "youtube", "x", "threads", "blenderartists", "artstation"].filter(function (k) { return w.links && w.links[k]; });
    var facts = (w.facts || []).map(function (f) { return "<div><dt>" + esc(L(f.k)) + "</dt><dd>" + esc(L(f.v)) + "</dd></div>"; }).join("");
    facts = "<div><dt>" + (lang === "ja" ? "公開" : "Released") + "</dt><dd>" + esc(w.date) + "</dd></div>" + facts;

    var imgs = (w.images || []).slice();
    var k = 0;
    var fig = function (im, cls, eager) {
      k++;
      return '<figure class="d-fig' + (cls ? " " + cls : "") + '"><img src="' + esc(im.src) + '" width="' + im.w + '" height="' + im.h + '" alt="' + esc(L(im.alt)) + '" loading="' + (eager ? "eager" : "lazy") + '" decoding="async">' +
        "<figcaption><span>" + pad2(k) + "</span><span>" + esc(L(im.alt)) + "</span></figcaption></figure>";
    };
    // 最初の 1 枚は、スマホでは文字より先に出す（d-cover）
    var cover = imgs.length ? fig(imgs.shift(), "d-cover", true) : "";
    var media = [];
    var films = w.films || [];
    if (films.length) {
      var fh = films.map(function (f) {
        var cap = f.sound === false ? t("detail.nosound") : t("detail.film");
        return '<figure class="d-fig d-filmfig"><div class="d-film"><video muted playsinline preload="metadata" poster="' + esc(f.poster || "") + '" aria-label="' + esc(w.title + " — " + L(f.label) + " (" + cap + ")") + '"><source src="' + esc(f.src) + '" type="video/mp4"></video>' +
          '<button type="button" class="fcover" aria-label="' + esc(t("film.play") + " — " + w.title + " " + L(f.label)) + '">' +
          '<span class="fcover__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z"/></svg></span>' +
          '<span class="fcover__meta" aria-hidden="true"><span class="fcover__t">' + esc(w.title) + '</span><span class="fcover__l">' + esc(L(f.label)) + '</span><span class="fcover__d"></span></span>' +
          '</button></div>' +
          '<div class="fctl">' +
          '<button type="button" class="fbtn" data-act="play" aria-pressed="false">' + svg("play", "") + "<span>" + esc(t("film.play")) + "</span></button>" +
          (f.sound === false ? "" : '<button type="button" class="fbtn" data-act="sound" aria-pressed="false">' + svg("soundoff", "") + "<span>" + esc(t("film.soundOn")) + "</span></button>") +
          "</div>" +
          "<figcaption><span>" + esc(L(f.label)) + "</span><span>" + esc(cap) + "</span></figcaption>" +
          (f.credit ? '<p class="d-credit">' + esc(f.credit) + "</p>" : "") +
          "</figure>";
      }).join("");
      media.push(films.length > 1 ? '<div class="d-pair d-pair--film">' + fh + "</div>" : fh);
    }
    // 縦長の画像は PC では 2 枚ずつ並べる（スマホは 1 列）
    while (imgs.length) {
      var a = imgs.shift();
      if (a.h > a.w && imgs.length && imgs[0].h > imgs[0].w) {
        media.push('<div class="d-pair">' + fig(a) + fig(imgs.shift()) + "</div>");
      } else media.push(fig(a));
    }
    var next = WORKS[(i + 1) % n];

    dBody.innerHTML = cover +
      '<div class="d-info">' +
      '<p class="label d-type">' + esc(L(w.type)) + "</p>" +
      '<h2 class="d-title" id="detail-title">' + esc(w.title) + "</h2>" +
      '<p class="d-headline">' + esc(L(w.headline)) + "</p>" +
      '<p class="d-text">' + esc(L(w.text)) + "</p>" +
      '<dl class="d-facts">' + facts + "</dl>" +
      (w.award ? '<p class="d-award"><a' + ext(w.award.url) + ">" + esc(lang === "ja" ? w.award.ja : w.award.en) + "</a></p>" : "") +
      (links.length ? '<div class="d-links">' + links.map(function (k2) { return '<a class="btn"' + ext(w.links[k2]) + ">" + svg(k2, "") + esc(T[lang].on(LINKS[k2].name)) + "</a>"; }).join("") + "</div>" : "") +
      "</div>" +
      '<div class="d-media">' + media.join("") + "</div>" +
      (n > 1 ? '<div class="d-next"><button type="button" data-next="' + esc(next.id) + '"><span class="label">' + esc(t("detail.next")) + '</span><span class="d-next__t"><span>' + esc(next.title) + "</span>" + svg("next", "", "0 0 48 48") + '</span><span class="label">' + esc(L(next.type)) + "</span></button></div>" : "");

    dBody.querySelectorAll(".d-filmfig").forEach(function (fg) {
      var v = fg.querySelector("video");
      var pb = fg.querySelector('[data-act="play"]'), sb = fg.querySelector('[data-act="sound"]');
      var sync = function () {
        var playing = !v.paused && !v.ended;
        pb.setAttribute("aria-pressed", String(playing));
        pb.innerHTML = svg(playing ? "pause" : "play", "") + "<span>" + esc(t(playing ? "film.pause" : "film.play")) + "</span>";
        if (sb) {
          sb.setAttribute("aria-pressed", String(!v.muted));
          sb.innerHTML = svg(v.muted ? "soundoff" : "soundon", "") + "<span>" + esc(t(v.muted ? "film.soundOn" : "film.soundOff")) + "</span>";
        }
      };
      var cv = fg.querySelector(".fcover"), dur = fg.querySelector(".fcover__d");
      var showDur = function () { if (isFinite(v.duration) && v.duration > 0) { var sec = Math.round(v.duration); dur.textContent = Math.floor(sec / 60) + ":" + ("0" + sec % 60).slice(-2); } };
      v.addEventListener("loadedmetadata", showDur); showDur();
      // カバーを押したら、カバーを消して普通の操作バーを出して再生
      v.addEventListener("play", function () { fg.classList.add("is-started"); v.setAttribute("controls", ""); });
      cv.addEventListener("click", function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); v.focus(); });
      pb.addEventListener("click", function () { if (v.paused || v.ended) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
      if (sb) sb.addEventListener("click", function () { v.muted = !v.muted; if (!v.muted && v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } });
      ["play", "pause", "ended", "volumechange"].forEach(function (ev) { v.addEventListener(ev, sync); });
      // 1 本を再生したら、ほかの動画は止める
      v.addEventListener("play", function () { dBody.querySelectorAll("video").forEach(function (o) { if (o !== v) o.pause(); }); });
    });
    var nb = dBody.querySelector("[data-next]");
    if (nb) nb.addEventListener("click", function () { openWork(nb.getAttribute("data-next"), false, true); });
  }

  function openWork(id, push, replace) {
    var i = workIndex(id); if (i < 0) return;
    if (!current) lastFocus = document.activeElement;
    current = id;
    renderDetail(i);
    detail.hidden = false;
    detail.classList.remove("is-closing");
    if (!reduce) { detail.classList.remove("is-open"); void detail.offsetWidth; detail.classList.add("is-open"); }
    root.classList.add("modal-open");
    dScroll.scrollTop = 0;
    setInert(true);
    var h = "#/work/" + id;
    if (push) { history.pushState({ work: id }, "", h); pushed = true; }
    else if (replace) { history.replaceState({ work: id }, "", h); }
    dScroll.focus({ preventScroll: true });
    document.title = WORKS[i].title + " — KAKUU";
  }
  function closeDetail(fromPop) {
    if (!current) return;
    var done = function () {
      detail.hidden = true; detail.classList.remove("is-closing", "is-open");
      dBody.innerHTML = "";
      root.classList.remove("modal-open");
      setInert(false);
      var card = lastFocus && lastFocus !== document.body && document.contains(lastFocus) ? lastFocus : document.querySelector('.card[data-id="' + current + '"] .card__btn');
      current = null;
      if (card) card.focus({ preventScroll: false });
    };
    document.title = "KAKUU — 3D Product CG Studio, Japan";
    if (!fromPop) {
      if (pushed) { pushed = false; history.back(); return; }
      history.replaceState(null, "", location.pathname + location.search);
    }
    pushed = false;
    dBody.querySelectorAll("video").forEach(function (v) { v.pause(); });
    if (reduce) done(); else { detail.classList.add("is-closing"); setTimeout(done, 380); }
  }
  document.getElementById("detail-close").addEventListener("click", function () { closeDetail(false); });
  window.addEventListener("popstate", function () {
    var m = location.hash.match(/^#\/work\/(.+)$/);
    if (m) openWork(decodeURIComponent(m[1]));
    else closeDetail(true);
  });
  document.addEventListener("keydown", function (e) {
    if (!current) return;
    if (e.key === "Escape") { e.preventDefault(); closeDetail(false); return; }
    if (e.key === "Tab") {
      var f = detail.querySelectorAll('a[href], button, video[controls], [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- 言語 ---------- */
  function applyLang(l, save) {
    lang = l === "ja" ? "ja" : "en";
    root.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.getAttribute("data-i18n-alt")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    renderRows();
    renderGrid();
    if (current) { var y = dScroll.scrollTop; renderDetail(workIndex(current)); dScroll.scrollTop = y; }
    if (save) { try { localStorage.setItem("kakuu-lang", lang); } catch (e) {} }
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang"), true); });
  });

  /* ---------- ふわっと出す ---------- */
  var revealIO = ("IntersectionObserver" in window && !reduce) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); revealIO.unobserve(e.target); } });
  }, { rootMargin: "0px 0px 6% 0px", threshold: 0 }) : null;
  function revealNow() {
    var h = window.innerHeight;
    document.querySelectorAll(".reveal:not(.is-in)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < h && r.bottom > 0) { el.classList.add("is-in"); if (revealIO) revealIO.unobserve(el); }
    });
  }
  function observeReveal(scope) {
    (scope || document).querySelectorAll(".reveal:not(.is-in)").forEach(function (el) {
      if (revealIO) revealIO.observe(el); else el.classList.add("is-in");
    });
  }

  /* ---------- メール（迷惑メール対策で組み立てる） ---------- */
  function setupMail() {
    var a = document.getElementById("mail");
    var addr = ["kakuu", "cg"].join(".") + String.fromCharCode(64) + ["gmail", "com"].join(".");
    a.href = "mailto:" + addr;
    a.textContent = addr;
  }

  /* ---------- ヘッダーの線 ---------- */
  var bar = document.querySelector(".bar");
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    bar.classList.toggle("is-scrolled", y > 8);
    // スマホ：下へスクロールしたら 2 段目（Works/Commission/Links）を隠し、上へ戻したら出す
    if (Math.abs(y - lastY) > 6) { bar.classList.toggle("nav-hidden", y > lastY && y > 120); lastY = y; }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 始める ---------- */
  renderSocial();
  setupMail();
  var saved = null;
  try { saved = localStorage.getItem("kakuu-lang"); } catch (e) {}
  var qm = location.search.match(/[?&]lang=(en|ja)(?![a-z])/);
  if (qm) saved = qm[1];
  applyLang(saved || "en", false);
  observeReveal(document);
  revealNow();  // 最初の画面にある物は、読み込みと同時に出す
  window.addEventListener("load", revealNow);
  setTimeout(revealNow, 1200);  // 見張りが動かない時の保険
  onScroll();
  var m = location.hash.match(/^#\/work\/(.+)$/);
  if (m) openWork(decodeURIComponent(m[1]));
})();
