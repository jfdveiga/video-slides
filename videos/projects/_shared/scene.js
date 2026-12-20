(function () {
  'use strict';

  window.startScene = function (fn) {
    var started = false;
    document.addEventListener('click', function () {
      if (started) return;
      started = true;
      fn();
    });
  };

  window.inAt = function (id, ms, cls) {
    setTimeout(function () {
      var el = typeof id === 'string' ? document.getElementById(id) : id;
      if (el) el.classList.add(cls || 'in');
    }, ms);
  };

  window.inAll = function (sel, ms, step) {
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      (function (el, i) {
        setTimeout(function () { el.classList.add('in'); }, ms + i * (step || 90));
      })(els[i], i);
    }
  };

  window.pushAt = function (id, ms) {
    window.inAt(id, ms, 'push');
  };

  window.dupeTracks = function () {
    var tracks = document.querySelectorAll('.track');
    for (var i = 0; i < tracks.length; i++) {
      tracks[i].innerHTML += tracks[i].innerHTML;
    }
  };
})();
