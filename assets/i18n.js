/* Abels IT Solutions — full-site FR/EN translation.
   Dictionary (assets/i18n-en.js) loads only when English is chosen,
   so French visitors and PageSpeed scores are unaffected. */
(function () {
  var btn = document.getElementById("langBtn");
  if (!btn) return;
  var en = false, loading = false;
  var origText = new WeakMap(), origAttr = new WeakMap(), origHref = new WeakMap();
  var ATTRS = ["placeholder", "title", "alt", "aria-label"];
  var origTitle = document.title;
  var metas = Array.prototype.slice.call(
    document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]'));
  metas.forEach(function (m) { origAttr.set(m, { content: m.getAttribute("content") }); });

  function tr(s) {
    var d = window.ABELS_I18N_EN || {};
    return Object.prototype.hasOwnProperty.call(d, s) ? d[s] : s;
  }
  function apply() {
    document.documentElement.lang = en ? "en" : "fr";
    btn.textContent = en ? "FR" : "EN";
    document.title = en ? tr(origTitle.trim()) : origTitle;
    metas.forEach(function (m) {
      var o = origAttr.get(m).content;
      if (o) m.setAttribute("content", en ? tr(o.trim()) : o);
    });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      if (!origText.has(node)) origText.set(node, node.nodeValue);
      var orig = origText.get(node), key = orig.trim();
      if (!en) { node.nodeValue = orig; return; }
      var t = tr(key);
      if (t !== key) node.nodeValue = orig.replace(key, t);
    });
    document.querySelectorAll("[placeholder],[title],[alt],[aria-label]").forEach(function (el) {
      if (!origAttr.has(el)) {
        var store = {};
        ATTRS.forEach(function (a) { if (el.hasAttribute(a)) store[a] = el.getAttribute(a); });
        origAttr.set(el, store);
      }
      var store2 = origAttr.get(el);
      ATTRS.forEach(function (a) {
        if (store2[a] != null) el.setAttribute(a, en ? tr(store2[a].trim()) : store2[a]);
      });
    });
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      if (!origHref.has(a)) origHref.set(a, a.getAttribute("href"));
      var orig = origHref.get(a);
      if (!en) { a.setAttribute("href", orig); return; }
      a.setAttribute("href", orig.split("?")[0] +
        "?text=" + encodeURIComponent("Hello Abels IT Solutions, I am writing from your website and I would like to know more."));
    });
    try { localStorage.setItem("abels-lang", en ? "en" : "fr"); } catch (e) {}
  }
  function ensureDict(cb) {
    if (window.ABELS_I18N_EN) return cb();
    if (loading) return;
    loading = true;
    var s = document.createElement("script");
    s.src = "/assets/i18n-en.js?v=20270102e";
    s.onload = function () { loading = false; cb(); };
    s.onerror = function () { loading = false; };
    document.head.appendChild(s);
  }
  btn.addEventListener("click", function () {
    en = !en;
    if (en) ensureDict(apply); else apply();
  });
  var saved = null;
  try { saved = localStorage.getItem("abels-lang"); } catch (e) {}
  if (saved === "en") { en = true; ensureDict(apply); }
})();
