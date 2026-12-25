// EasyMix Studio on JORJ-DOS: the way back.  Produced by Jack Orville Rose Jr.
// DOS frames most programs; EasyMix needs a page of its own (shared memory), so it carries its own link.
(function () {
  "use strict";
  // the menu bar is made by the program once it has started
  const look = setInterval(() => {
    const bar = document.querySelector(".qwmain .QMenuBar");
    if (!bar) return;
    clearInterval(look);
    const a = document.createElement("a");
    a.className = "libback"; a.href = "../../index.html"; a.textContent = "Back to DOS";
    bar.appendChild(a);
  }, 300);
})();
