(function () {
  "use strict";

  // Encoded as char codes — no plaintext address in HTML or obvious strings.
  var local = [99, 111, 110, 116, 97, 99, 116];
  var domain = [112, 111, 108, 121, 103, 111, 110, 97, 108, 101, 46, 99, 111, 109];

  function buildAddress() {
    return String.fromCharCode.apply(null, local) + "\u0040" + String.fromCharCode.apply(null, domain);
  }

  function bindContactButton(id) {
    var button = document.getElementById(id);
    if (!button) return;

    button.addEventListener("click", function () {
      window.location.href = "mai" + "lto:" + buildAddress();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindContactButton("contact-email");
    bindContactButton("privacy-contact");
    bindContactButton("terms-contact");
  });
})();
