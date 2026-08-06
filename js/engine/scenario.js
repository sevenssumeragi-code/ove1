/* ============================================================
   scenario.js  ─ シナリオの登録と参照
   ============================================================ */
var SCN = (function () {
  'use strict';

  var scenes = {};
  var order = [];

  function add(id, def) {
    def.id = id;
    def.lines = def.lines || [];
    /* ラベル索引を事前計算 */
    def.labels = {};
    for (var i = 0; i < def.lines.length; i++) {
      var L = def.lines[i];
      if (L && L.label) def.labels[L.label] = i;
    }
    scenes[id] = def;
    order.push(id);
    return def;
  }

  function get(id) { return scenes[id] || null; }
  function has(id) { return !!scenes[id]; }
  function each(fn) { order.forEach(function (id) { fn(id, scenes[id]); }); }
  function count() { return order.length; }
  function ids() { return order.slice(); }

  return { add: add, get: get, has: has, each: each, count: count, ids: ids };
})();
