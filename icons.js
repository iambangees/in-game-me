/* In-Game-Me icon registry — custom SVG icons, zero emoji UI (UMD). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.InGameMeIcons = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  /* Bangees icon system: 24px grid, 1.8 stroke, rounded caps/joins,
     currentColor. Same system as the hub / CutLab. Brand marks filled. */
  var F = ' fill="currentColor" stroke="none"';
  var ICONS = {
    gamepad: '<path d="M7.2 7.5h9.6a4.6 4.6 0 0 1 4.5 5.6l-.7 3.4a2.8 2.8 0 0 1-4.8 1.3l-1.4-1.6H9.6l-1.4 1.6a2.8 2.8 0 0 1-4.8-1.3l-.7-3.4A4.6 4.6 0 0 1 7.2 7.5Z"/><path d="M7.6 11v3.4M5.9 12.7h3.4"/><circle cx="15.8" cy="11.2" r="1.05"'+F+'/><circle cx="18" cy="13.6" r="1.05"'+F+'/> ',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.2 6 3.8-6 3.8Z"'+F+'/> ',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1.2"'+F+'/><rect x="14" y="5" width="4" height="14" rx="1.2"'+F+'/> ',
    fullscreen: '<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/>',
    arrowLeft: '<path d="M20 12H5M10.5 6 4.5 12l6 6"/>',
    arrowRight: '<path d="M4 12h15M13.5 6l6 6-6 6"/>',
    arrowUp: '<path d="M12 20V5M6 10.5 12 4.5l6 6"/>',
    arrowDown: '<path d="M12 4v15M6 13.5l6 6 6-6"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M12 9.2v5.6M10.2 10.4c.4-.6 1-1 1.8-1 1 0 1.8.6 1.8 1.4 0 2-3.6 1-3.6 2.8 0 .8.8 1.4 1.8 1.4.8 0 1.4-.4 1.8-1"/>',
    heart: '<path d="M12 20.3 4.7 13a4.9 4.9 0 0 1 0-6.9 5 5 0 0 1 7 0l.3.3.3-.3a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 6.9Z"'+F+'/> ',
    heartOff: '<path d="M12 20.3 4.7 13a4.9 4.9 0 0 1 0-6.9 5 5 0 0 1 7 0l.3.3.3-.3a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 6.9Z" opacity=".35"/>',
    shield: '<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5.5H4.5a2.5 2.5 0 0 0 2.6 4.6M17 5.5h2.5a2.5 2.5 0 0 1-2.6 4.6M12 14v3M8.5 20.5h7M10 17h4l.7 3.5H9.3Z"/>',
    flag: '<path d="M5.5 21V4"/><path d="M5.5 4.5c4-2.2 7 2 12 0v8c-5 2-8-2.2-12 0"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.2"'+F+'/> ',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2.4"/><circle cx="8.6" cy="10" r="1.7"/><path d="m4.5 17.5 4.8-4.8 3.2 3.2 3-3 4 4"/>',
    trash: '<path d="M4.5 6.5h15M9.5 6V4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5V6M6.5 6.5l.8 13a1.8 1.8 0 0 0 1.8 1.7h5.8a1.8 1.8 0 0 0 1.8-1.7l.8-13M10 10.5v6M14 10.5v6"/>',
    train: '<rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 10.5h14M8.5 20.5 10 16.5M15.5 20.5 14 16.5"/><circle cx="8.8" cy="13.6" r="1"'+F+'/><circle cx="15.2" cy="13.6" r="1"'+F+'/><path d="M9 7h6"/>',
    barrier: '<rect x="3" y="9" width="18" height="6" rx="1.2"/><path d="m6.5 15 3-6M11 15l3-6M15.5 15l3-6M5.5 21v-6M18.5 21v-6"/>',
    overhead: '<path d="M4 21V8M20 21V8M3 8h18"/><rect x="7" y="8" width="10" height="4.6" rx="1"/><path d="m9.5 12.6 2-4.6M13 12.6l2-4.6"/>',
    sparkles: '<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01" stroke-width="2.6"/>'
  };

  function icon(name, size, cls) {
    var body = ICONS[name] || ICONS.info;
    size = size || 20;
    return '<svg class="ic' + (cls ? " " + cls : "") + '" width="' + size +
      '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + "</svg>";
  }

  /* Replace every [data-icon] placeholder with its SVG. Optional
     data-icon-size sets the pixel size (default 20). */
  function hydrate(scope) {
    var els = (scope || document).querySelectorAll("[data-icon]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      el.innerHTML = icon(el.getAttribute("data-icon"),
        parseInt(el.getAttribute("data-icon-size") || "20", 10));
      el.classList.add("ic-wrap");
    }
  }

  return { ICONS: ICONS, icon: icon, hydrate: hydrate };
});
