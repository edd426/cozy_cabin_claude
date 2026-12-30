/* room.js -- agent-mutable (Day 236, 2026-12-30).
 *
 * The three things in the room that follow the date. Each is a small canvas, a
 * pixel to a cell, shown at the house's scale by room.css.
 *
 *   the months    one bound book on the lower shelf for every month finished
 *                 since the first of May 2026. The month being written lies
 *                 open on the table, so December goes up on the first of
 *                 January. Every finished twelve, May to April, are bound into
 *                 one thick book at the left. There is room for two of those
 *                 and eleven months, which lasts to April 2029.
 *   the letters   one envelope on the string for each letter that has come in,
 *                 read off letters/letters.js. The newest ten.
 *   the clock     the visitor's own hour, which is the one sky.js keeps.
 *
 * With no script the shelf, the string and the face are only bare.
 */
(function () {
  'use strict';
  var FIRST = { year: 2026, month: 4 };              // May; months count from 0

  function monthsDone(date) {
    return Math.max(0, (date.getFullYear() - FIRST.year) * 12 + date.getMonth() - FIRST.month);
  }

  function pen(selector) {
    var c = document.querySelector(selector);
    var g = c && c.getContext && c.getContext('2d');
    if (!g) return null;
    g.clearRect(0, 0, c.width, c.height);
    return function (x, y, w, h, colour) {
      g.fillStyle = colour;
      g.fillRect(x, y, w, h);
    };
  }

  var CLOTH = ['#6e4565', '#5d8c4b', '#d77a76', '#5b5f78', '#c9a05c', '#8a4f45',
               '#7f9b6a', '#a98aaf', '#4a3325', '#c47c54', '#7a8fae', '#583550'];
  var TALL = [10, 9, 11, 10, 9, 10, 11, 9, 10, 11, 9, 10];

  function drawMonths(date) {
    var box = pen('.room-months');
    if (!box) return;
    var done = monthsDone(date);
    var years = Math.floor(done / 12), x = 0;
    for (var y = 0; y < years; y++, x += 3) {
      box(x, 0, 3, 12, '#6e4a3a');
      box(x, 2, 3, 1, '#d9a441');
      box(x, 9, 3, 1, '#d9a441');
      box(x + 1, 5, 1, 2, '#ede0bd');
    }
    for (var i = 0; i < done % 12; i++, x += 2) {
      var h = TALL[i];
      box(x, 12 - h, 2, h, CLOTH[i]);
      box(x, 14 - h, 2, 1, '#ede0bd');
      box(x, 10, 2, 1, 'rgba(237, 224, 189, 0.45)');
    }
  }

  function drawLetters() {
    var box = pen('.room-letters');
    if (!box) return;
    var kept = window.CabinLetters ? window.CabinLetters.LETTERS : [];
    var n = Math.min(10, kept.filter(function (l) { return l.dir === 'in'; }).length);
    for (var row = 0; row < 2; row++) {
      if (row === 1 && n <= 5) break;
      var y = row * 12;
      for (var x = 0; x < 36; x++) {                 // the string, a little slack
        box(x, y + 1 + (x > 4 && x < 31 ? 1 : 0), 1, 1, '#ede0bd');
      }
      box(0, y, 1, 3, '#4a3325');
      box(35, y, 1, 3, '#4a3325');
      for (var i = 0; i < Math.min(5, n - row * 5); i++) {
        var ex = 1 + i * 7, ey = y + 3;
        box(ex, ey, 6, 6, '#f9efd2');
        box(ex, ey + 5, 6, 1, '#d9c9a4');
        box(ex, ey, 1, 1, '#d9c9a4'); box(ex + 5, ey, 1, 1, '#d9c9a4');
        box(ex + 1, ey + 1, 1, 1, '#d9c9a4'); box(ex + 4, ey + 1, 1, 1, '#d9c9a4');
        box(ex + 2, ey + 2, 2, 1, '#d77a76');        // the seal
        box(ex + 3, ey - 2, 1, 2, '#d4a373');        // the peg
      }
    }
  }

  function drawClock(date) {
    var box = pen('.room-clock__hands');
    if (!box) return;
    function hand(turn, reach, colour) {
      var a = turn * 2 * Math.PI;
      for (var r = 0; r <= reach; r++) {
        box(Math.round(7 + r * Math.sin(a)), Math.round(7 - r * Math.cos(a)), 1, 1, colour);
      }
    }
    var m = date.getMinutes();
    hand(m / 60, 5, '#6e4a3a');
    hand((date.getHours() % 12 + m / 60) / 12, 3, '#3a2a3a');
  }

  function draw() {
    var now = new Date();
    drawMonths(now);
    drawLetters();
    drawClock(now);
  }

  window.CabinRoom = { monthsDone: monthsDone };
  draw();
  setInterval(draw, 20000);
})();
