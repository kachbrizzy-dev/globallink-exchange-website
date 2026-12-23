(function () {
  // Enquiry form (Contact page): same behaviour as before, a confirmation on the page.
  var form = document.getElementById("enquiry-form");
  var confirmBox = document.getElementById("enq-confirm");
  var confirmText = document.getElementById("enq-confirm-text");
  if (form && confirmBox && confirmText) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      // Basic spam protection: honeypot field must remain empty.
      if (document.getElementById("enq-website").value !== "") return;
      var name = document.getElementById("enq-name").value.trim();
      var service = document.getElementById("enq-service").value;
      confirmText.textContent = (name ? name + ", thank you" : "Thank you") +
        " — we have received your enquiry about " + service.toLowerCase() +
        " and aim to respond within two business days with a clear recommendation.";
      form.hidden = true;
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ block: "nearest" });
    });
  }

  // Preselect the service on the form when a link such as contact.html?service=Market%20entry is used.
  var select = document.getElementById("enq-service");
  if (select && window.URLSearchParams) {
    var wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted) {
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].text.toLowerCase() === wanted.toLowerCase()) { select.selectedIndex = i; break; }
      }
    }
  }

  // Open the matching legal section for links to #privacy, #terms or #disclaimer,
  // whether the link is on this page or arrives from another page.
  var legalIds = ["privacy", "terms", "disclaimer"];
  function openLegal(id) {
    var d = document.getElementById(id);
    if (d && d.tagName === "DETAILS") d.open = true;
  }
  legalIds.forEach(function (id) {
    document.querySelectorAll('a[href$="#' + id + '"]').forEach(function (link) {
      link.addEventListener("click", function () { openLegal(id); });
    });
  });
  var hash = window.location.hash.replace("#", "");
  if (legalIds.indexOf(hash) !== -1) openLegal(hash);
})();
