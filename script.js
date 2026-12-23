(function () {
  // Contact links open the visitor's own email app. When a page links to
  // contact.html?service=..., put that service in the email's subject line.
  var service = "";
  if (window.URLSearchParams) {
    service = new URLSearchParams(window.location.search).get("service") || "";
  }
  document.querySelectorAll("a.js-mailto").forEach(function (link) {
    var topic = link.getAttribute("data-service") || service;
    if (!topic) return;
    var subject = "Enquiry: " + topic + " (Globallink Exchange website)";
    link.href = "mailto:info@globallinkexchange.com?subject=" + encodeURIComponent(subject);
  });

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
