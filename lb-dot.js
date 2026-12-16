/* Keeps every "Lọb" / "LỌB" spelled with the dotted ọ in the page text, but hides the under-dot visually.
   The ọ is stored as o + combining dot below (U+0323); the dot sits in its own zero-size span, so copy, search
   and screen readers still get the ọ while the eye sees a plain-looking brand word. Meta tags and the tab title are untouched. */
(function () {
  var FULL = /\b([Ll])(ọ|Ọ)([bB])\b/g;               // Lọb, LỌB, lọb (precomposed ọ)
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, TITLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1 };
  function dotSpan() {
    var s = document.createElement('span');
    s.className = 'lb-dot'; s.style.fontSize = '0'; s.textContent = '\u0323';
    return s;
  }
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) { if (SKIP[p.nodeName.toUpperCase()]) return NodeFilter.FILTER_REJECT; }
      FULL.lastIndex = 0; return FULL.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    } }), nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(function (t) {
      var txt = t.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      FULL.lastIndex = 0;
      while ((m = FULL.exec(txt))) {
        if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        var word = document.createElement('span');   // one inline box per word, so flex parents still see a single item
        word.className = 'lb-word'; word.style.whiteSpace = 'nowrap';
        word.appendChild(document.createTextNode(m[1] + (m[2] === '\u1ECC' ? 'O' : 'o')));
        word.appendChild(dotSpan());
        word.appendChild(document.createTextNode(m[3]));
        frag.appendChild(word);
        last = m.index + m[0].length;
      }
      if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });
  }
  function run() {
    walk(document.body);
    new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (a) {
      if (a.nodeType === 1) walk(a); else if (a.nodeType === 3 && a.parentNode && a.parentNode.nodeType === 1) walk(a.parentNode);
    }); }); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
