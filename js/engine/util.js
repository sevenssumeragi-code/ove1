/* ============================================================
   util.js  ─ 小さなヘルパ群
   ============================================================ */
var U = (function () {
  'use strict';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        if (k === 'class') e.className = attrs[k];
        else if (k === 'html') e.innerHTML = attrs[k];
        else if (k === 'text') e.textContent = attrs[k];
        else if (k.indexOf('on') === 0 && typeof attrs[k] === 'function') {
          e.addEventListener(k.slice(2), attrs[k]);
        } else if (attrs[k] !== null && attrs[k] !== undefined) {
          e.setAttribute(k, attrs[k]);
        }
      }
    }
    (kids || []).forEach(function (c) {
      if (c === null || c === undefined) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  function show(node) { if (node) node.classList.remove('hidden'); }
  function hide(node) { if (node) node.classList.add('hidden'); }
  function clear(node) { if (node) while (node.firstChild) node.removeChild(node.firstChild); }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function clone(o) {
    if (o === null || typeof o !== 'object') return o;
    if (Array.isArray(o)) return o.map(clone);
    var r = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = clone(o[k]);
    return r;
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function stamp(ms) {
    var d = new Date(ms);
    return d.getFullYear() + '/' + pad2(d.getMonth() + 1) + '/' + pad2(d.getDate()) +
           ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  /* HTMLエスケープしつつ、簡易装飾記法だけ通す
     [[...]]  → 残響（青く光る）
     {{...}}  → 灯り（橙）                                   */
  function markup(s) {
    var t = String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    t = t.replace(/\[\[([\s\S]*?)\]\]/g, '<em>$1</em>');
    t = t.replace(/\{\{([\s\S]*?)\}\}/g, '<b>$1</b>');
    return t;
  }

  /* markup済みHTMLを、可視文字数で切り出す（タグを壊さない） */
  function sliceHtml(html, n) {
    var out = '', count = 0, i = 0, open = [];
    while (i < html.length && count < n) {
      if (html[i] === '<') {
        var j = html.indexOf('>', i);
        if (j < 0) break;
        var tag = html.slice(i, j + 1);
        out += tag;
        var m = tag.match(/^<\/?([a-zA-Z]+)/);
        if (m) {
          if (tag[1] === '/') open.pop();
          else if (tag.slice(-2) !== '/>') open.push(m[1]);
        }
        i = j + 1;
        continue;
      }
      if (html[i] === '&') {
        var k = html.indexOf(';', i);
        if (k > 0 && k - i < 8) { out += html.slice(i, k + 1); i = k + 1; count++; continue; }
      }
      out += html[i]; i++; count++;
    }
    for (var q = open.length - 1; q >= 0; q--) out += '</' + open[q] + '>';
    return out;
  }

  function visibleLen(html) {
    return html.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/g, ' ').length;
  }

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  return {
    $: $, $$: $$, el: el, show: show, hide: hide, clear: clear,
    clamp: clamp, clone: clone, stamp: stamp,
    markup: markup, sliceHtml: sliceHtml, visibleLen: visibleLen, wait: wait
  };
})();
