(function () {
  var page = document.body.dataset.page;

  function link(href, label, current) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (current) a.setAttribute("aria-current", "page");
    return a;
  }

  var header = document.createElement("header");
  header.className = "site-header";

  var headerBar = document.createElement("div");
  headerBar.className = "bar";

  var brand = link("/", "South Nadus", false);
  brand.className = "brand";

  var markupPage = page === "markup" || page === "markup-privacy";
  var nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Pages");
  nav.append(link("/", "Research", page === "research"));
  nav.append(link("/markup/", "MarkUp", page === "markup"));
  nav.append(link(markupPage ? "/markup/privacy/" : "/privacy/", "Privacy policy", page === "privacy" || page === "markup-privacy"));

  headerBar.append(brand, nav);
  header.append(headerBar);

  var footer = document.createElement("footer");
  footer.className = "site-footer";

  var footerBar = document.createElement("div");
  footerBar.className = "bar";

  var company = document.createElement("p");
  company.textContent = "South Nadus Holdings Pty Ltd. ABN 77 701 844 046.";

  var contact = document.createElement("p");
  var address = markupPage ? "nadusinvestments@gmail.com" : "samueljoseph2014@gmail.com";
  contact.append(markupPage ? "Issues, feedback, and improvements: " : "Contact for this program: ");
  contact.append(link("mailto:" + address, address, false));

  footerBar.append(company, contact);
  footer.append(footerBar);

  document.body.prepend(header);
  document.body.append(footer);
})();
