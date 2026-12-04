(function () {
  var page = document.body.dataset.page;
  var markupPage = page === "markup" || page === "markup-privacy";
  var studioPage = page === "home" || markupPage;

  function link(href, label, current) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (current) a.setAttribute("aria-current", "page");
    return a;
  }

  var header = document.createElement("header");
  header.className = "nav";

  var bar = document.createElement("div");
  bar.className = "nav-in";

  var brand = link("/", "South Nadus", false);
  brand.className = "brand";

  var nav = document.createElement("nav");
  nav.className = "nav-links";
  nav.setAttribute("aria-label", "Pages");
  nav.append(link("/research/", "Research", page === "research"));
  nav.append(link("/markup/", "MarkUp", page === "markup"));
  nav.append(link(studioPage ? "/markup/privacy/" : "/privacy/", "Privacy policy", page === "privacy" || page === "markup-privacy"));
  if (page === "markup") {
    nav.append(link("#how", "How it works", false));
    nav.append(link("#limit", "Limit", false));
    nav.append(link("#questions", "Questions", false));
  }

  var spacer = document.createElement("span");
  spacer.className = "sp";

  var theme = document.createElement("button");
  theme.type = "button";
  theme.id = "theme";
  theme.setAttribute("aria-label", "Switch colour theme");

  bar.append(brand, nav, spacer, theme);
  header.append(bar);

  var footer = document.createElement("footer");
  footer.className = "wrap";
  var address = studioPage ? "nadusinvestments@gmail.com" : "samueljoseph2014@gmail.com";
  var company = document.createElement("span");
  company.textContent = "South Nadus Holdings Pty Ltd. ABN 77 701 844 046.";
  var contact = document.createElement("span");
  contact.textContent = studioPage ? "Issues, feedback, and improvements" : "Contact for this program";
  footer.append(company, contact, link("mailto:" + address, address, false));

  document.body.prepend(header);
  document.body.append(footer);

  var root = document.documentElement;
  function paint() {
    theme.textContent = root.dataset.theme === "dark" ? "Light" : "Dark";
  }
  theme.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("sn-theme", next); } catch (e) {}
    paint();
  });
  paint();
})();
