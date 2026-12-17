// The Gilded Razor — demo booking logic (front-end only, nothing is sent anywhere)
(function () {
  "use strict";

  // Mobile nav
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
  }

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Open-now status based on the hours in the footer
  var statusEl = document.getElementById("openStatus");
  if (statusEl) {
    var now = new Date();
    var day = now.getDay(); // 0 Sun … 6 Sat
    var hour = now.getHours() + now.getMinutes() / 60;
    var open, close;
    if (day === 0) { open = 10; close = 16; }
    else if (day === 6) { open = 9; close = 18; }
    else { open = 9; close = 20; }
    statusEl.textContent = (hour >= open && hour < close)
      ? "● We're open now — walk in or book below."
      : "○ We're closed right now — book ahead for tomorrow.";
  }

  // Booking form
  var form = document.getElementById("bookingForm");
  var errorBox = document.getElementById("formError");
  var confirmation = document.getElementById("confirmation");
  var dateInput = document.getElementById("date");

  // Earliest bookable date = today
  var today = new Date();
  var iso = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
  dateInput.min = iso;

  // "Book this" links pre-select the service
  document.querySelectorAll("[data-book-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      var wanted = link.getAttribute("data-book-service");
      var select = document.getElementById("service");
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].text.indexOf(wanted) === 0) {
          select.selectedIndex = i;
          break;
        }
      }
    });
  });

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
    errorBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.hidden = true;

    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var email = document.getElementById("email").value.trim();
    var service = document.getElementById("service").value;
    var barber = document.getElementById("barber").value;
    var date = dateInput.value;
    var time = document.getElementById("time").value;
    var notes = document.getElementById("notes").value.trim();

    if (!name) return showError("Please tell us your name so we know who the chair is for.");
    if (phone.replace(/\D/g, "").length < 7) return showError("Please add a valid phone number for your reminder text.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError("That email doesn't look quite right — check it or leave it blank.");
    if (!service) return showError("Please choose a service.");
    if (!date) return showError("Please pick a date.");
    if (date < iso) return showError("That date is in the past — pick today or later.");
    if (!time) return showError("Please pick a time slot.");

    var prettyDate = new Date(date + "T00:00:00").toLocaleDateString(undefined, {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
    var ref = "GR-" + Math.random().toString(36).slice(2, 7).toUpperCase();

    document.getElementById("confirmationText").textContent =
      "Thanks, " + name.split(" ")[0] + " — your chair is reserved. " +
      "Show this reference when you arrive: " + ref + ".";

    var rows = [
      ["Service", service],
      ["Barber", barber],
      ["Date", prettyDate],
      ["Time", time],
      ["Phone", phone]
    ];
    if (email) rows.push(["Email", email]);
    if (notes) rows.push(["Notes", notes]);

    document.getElementById("confirmationDetails").innerHTML = rows.map(function (r) {
      var div = document.createElement("div");
      var dt = document.createElement("dt"); dt.textContent = r[0];
      var dd = document.createElement("dd"); dd.textContent = r[1];
      div.appendChild(dt); div.appendChild(dd);
      return div.outerHTML;
    }).join("");

    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
    confirmation.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.getElementById("bookAgain").addEventListener("click", function () {
    form.reset();
    confirmation.hidden = true;
    form.hidden = false;
    document.getElementById("name").focus();
  });
})();
