/* ==========================================================
   about.js: rhythm-game-style skill map on the About page.
   Without JavaScript, every checkpoint stays visible as plain text.
   With it, each title becomes a "note" button that opens its
   checkpoint, and a progress bar tracks how many have been explored.
   ========================================================== */
(function () {
  "use strict";

  var map = document.querySelector("[data-skill-map]");
  if (!map) return;

  var checkpoints = Array.prototype.slice.call(map.querySelectorAll("[data-checkpoint]"));
  var hud = map.querySelector("[data-hud]");
  var bar = map.querySelector("[data-progress]");
  var fill = map.querySelector("[data-progress-fill]");
  var status = map.querySelector("[data-status]");
  var complete = map.querySelector("[data-complete]");
  var replay = map.querySelector("[data-replay]");
  var total = checkpoints.length;
  var buttons = [];
  var cleared = [];

  // ---------- Build a note button for each checkpoint ----------
  checkpoints.forEach(function (checkpoint, i) {
    var title = checkpoint.querySelector("[data-title]");
    var panel = checkpoint.querySelector("[data-panel]");
    var key = String(i + 1);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "note-button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-keyshortcuts", key);

    // Move the title's content (note badge + name) into the button
    while (title.firstChild) {
      button.appendChild(title.firstChild);
    }

    var tag = document.createElement("span");
    tag.className = "cleared-tag";
    tag.textContent = "Cleared";
    button.appendChild(tag);

    title.appendChild(button);
    panel.hidden = true;

    button.addEventListener("click", function () {
      toggle(i);
    });

    buttons.push(button);
    cleared.push(false);
  });

  // ---------- Open or close a checkpoint ----------
  function toggle(i) {
    var button = buttons[i];
    var panel = document.getElementById(button.getAttribute("aria-controls"));
    var isOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;

    if (!isOpen && !cleared[i]) {
      cleared[i] = true;
      checkpoints[i].classList.add("is-cleared");
      hit(checkpoints[i]);
      update();
    }
  }

  // ---------- Restart the "hit" animation on a note ----------
  function hit(checkpoint) {
    checkpoint.classList.remove("is-hit");
    void checkpoint.offsetWidth; // forces the browser to restart the animation
    checkpoint.classList.add("is-hit");
  }

  // ---------- Update progress bar, status text and completion ----------
  function update() {
    var count = cleared.filter(Boolean).length;
    var done = count === total;
    var next = cleared.indexOf(false);

    fill.style.width = Math.round((count / total) * 100) + "%";
    bar.setAttribute("aria-valuenow", String(count));
    bar.setAttribute("aria-valuetext", count + " of " + total + " checkpoints explored");

    status.textContent = done
      ? "Track clear! All " + total + " checkpoints explored."
      : count + " of " + total + " checkpoints explored";

    complete.hidden = !done;
    map.classList.toggle("is-complete", done);

    checkpoints.forEach(function (checkpoint, j) {
      checkpoint.classList.toggle("is-next", j === next);
    });
  }

  // ---------- Keys 1-3 while focus is inside the map ----------
  map.addEventListener("keydown", function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    var n = parseInt(event.key, 10);
    if (n >= 1 && n <= total) {
      event.preventDefault();
      buttons[n - 1].focus();
      toggle(n - 1);
    }
  });

  // ---------- Replay: close everything and start again ----------
  replay.addEventListener("click", function () {
    buttons.forEach(function (button, i) {
      button.setAttribute("aria-expanded", "false");
      document.getElementById(button.getAttribute("aria-controls")).hidden = true;
      checkpoints[i].classList.remove("is-cleared", "is-hit");
      cleared[i] = false;
    });
    update();
    buttons[0].focus();
  });

  // ---------- Start ----------
  hud.hidden = false;
  map.classList.add("is-ready");
  update();
})();