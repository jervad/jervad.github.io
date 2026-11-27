// Photo viewer shared by the photo pages (Virksund, Haven, Julekrybber).
// Click a photo on the page to open it. In the viewer the photo fills the screen.
// Zoom: click/tap the photo, the + button, the mouse wheel / trackpad pinch,
// or pinch with two fingers on a phone. Drag to move around while zoomed.
// Arrows, the arrow keys, or a swipe (when not zoomed) go to the next photo.
(function () {
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.gallery button, .album button'));
  var viewer = document.querySelector('.viewer');
  if (!viewer || !thumbs.length) return;

  var big = viewer.querySelector('img');
  var count = viewer.querySelector('.viewer-count');
  var zoomBtn = viewer.querySelector('.viewer-zoom');
  var prevBtn = viewer.querySelector('.viewer-prev');
  var nextBtn = viewer.querySelector('.viewer-next');
  var current = 0;

  var MAX = 4, STEP = 2.5;
  var scale = 1, tx = 0, ty = 0;   // zoom and pan of the photo
  var fitW = 0, fitH = 0;          // size of the photo when it fills the screen

  // with a single photo there is nothing to step through
  if (thumbs.length < 2) {
    prevBtn.hidden = true;
    nextBtn.hidden = true;
    count.hidden = true;
  }

  // ---------- size: make the photo fill the free space on screen ----------
  function fit() {
    if (!big.naturalWidth) return;
    var phone = innerWidth <= 600;
    var availW = innerWidth - (phone ? 16 : 160);    // room for the side arrows
    var availH = innerHeight - (phone ? 150 : 130);  // room for buttons and counter
    var r = Math.min(availW / big.naturalWidth, availH / big.naturalHeight);
    fitW = Math.round(big.naturalWidth * r);
    fitH = Math.round(big.naturalHeight * r);
    big.style.width = fitW + 'px';
    big.style.height = fitH + 'px';
    apply();
  }

  // ---------- zoom and pan ----------
  function clamp() {
    var maxX = Math.max(0, (fitW * scale - innerWidth) / 2);
    var maxY = Math.max(0, (fitH * scale - innerHeight) / 2);
    tx = Math.max(-maxX, Math.min(maxX, tx));
    ty = Math.max(-maxY, Math.min(maxY, ty));
  }

  function apply() {
    clamp();
    big.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) scale(' + scale + ')';
    var zoomed = scale > 1.01;
    viewer.classList.toggle('is-zoomed', zoomed);
    zoomBtn.textContent = zoomed ? '−' : '+';
    zoomBtn.setAttribute('aria-label', zoomed ? 'Zoom ud' : 'Zoom ind');
  }

  // zoom to `s`, keeping the screen point (x, y) where it is
  function zoomTo(s, x, y) {
    s = Math.max(1, Math.min(MAX, s));
    var cx = (x === undefined ? innerWidth / 2 : x) - innerWidth / 2;
    var cy = (y === undefined ? innerHeight / 2 : y) - innerHeight / 2;
    tx = cx - (cx - tx) * s / scale;
    ty = cy - (cy - ty) * s / scale;
    scale = s;
    if (scale === 1) { tx = 0; ty = 0; }
    apply();
  }

  function resetZoom() { scale = 1; tx = 0; ty = 0; apply(); }

  function toggleZoom(x, y) {
    if (scale > 1.01) resetZoom();
    else zoomTo(STEP, x, y);
  }

  // ---------- showing photos ----------
  function show(i) {
    current = (i + thumbs.length) % thumbs.length;
    var img = thumbs[current].querySelector('img');
    resetZoom();
    big.style.width = big.style.height = '';
    big.alt = img.alt;
    big.src = img.src;
    if (big.complete) fit();
    count.textContent = (current + 1) + ' / ' + thumbs.length;
  }
  big.addEventListener('load', fit);
  window.addEventListener('resize', function () { if (viewer.open) fit(); });

  thumbs.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      viewer.showModal();
      show(i);
    });
  });

  viewer.querySelector('.viewer-close').addEventListener('click', function () { viewer.close(); });
  prevBtn.addEventListener('click', function () { show(current - 1); });
  nextBtn.addEventListener('click', function () { show(current + 1); });
  zoomBtn.addEventListener('click', function () { toggleZoom(); });

  // click on the dark area around the photo closes it
  viewer.addEventListener('click', function (e) {
    if (e.target === viewer) viewer.close();
  });

  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === '+' || e.key === '=') zoomTo(scale * 1.5);
    if (e.key === '-') zoomTo(scale / 1.5);
  });

  // mouse wheel, and trackpad pinch (which arrives as a wheel event with ctrlKey)
  big.addEventListener('wheel', function (e) {
    e.preventDefault();
    zoomTo(scale * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)), e.clientX, e.clientY);
  }, { passive: false });

  // ---------- pointer: tap to zoom, drag to pan, pinch, swipe ----------
  var pointers = {};
  var start = null;     // where a one-finger/mouse gesture began
  var pinch = null;     // distance and scale when a pinch began
  var moved = false;

  function dist() {
    var p = Object.keys(pointers).map(function (k) { return pointers[k]; });
    return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
  }
  function mid() {
    var p = Object.keys(pointers).map(function (k) { return pointers[k]; });
    return { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 };
  }

  big.addEventListener('pointerdown', function (e) {
    big.setPointerCapture(e.pointerId);
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var n = Object.keys(pointers).length;
    if (n === 1) {
      start = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      moved = false;
    } else if (n === 2) {
      pinch = { d: dist(), s: scale };
      moved = true;
    }
  });

  big.addEventListener('pointermove', function (e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var n = Object.keys(pointers).length;
    if (n === 2 && pinch) {
      var m = mid();
      zoomTo(pinch.s * dist() / pinch.d, m.x, m.y);
    } else if (n === 1 && start) {
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (scale > 1.01) {
        tx = start.tx + dx;
        ty = start.ty + dy;
        apply();
      }
    }
  });

  function end(e) {
    if (!pointers[e.pointerId]) return;
    var n = Object.keys(pointers).length;
    delete pointers[e.pointerId];
    if (n === 2) {
      pinch = null;
      start = null;   // don't let the remaining finger count as a tap or swipe
      return;
    }
    if (!start || e.type === 'pointercancel') { start = null; return; }
    var dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!moved) {
      toggleZoom(e.clientX, e.clientY);
    } else if (scale <= 1.01 && thumbs.length > 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      show(current + (dx < 0 ? 1 : -1));   // swipe to the next/previous photo
    }
    start = null;
  }
  big.addEventListener('pointerup', end);
  big.addEventListener('pointercancel', end);

  // return focus to the photo you came from
  viewer.addEventListener('close', function () {
    resetZoom();
    thumbs[current].focus();
  });
})();
