// -------- service‑box SPA loader --------
function loadPage(page) {
  fetch(page)
    .then((res) => {
      if (!res.ok) throw new Error("Page not found");
      return res.text();
    })
    .then((html) => {
      const wrap = document.createElement("div");
      wrap.innerHTML = html;
      const incoming = wrap.querySelector(".content-body");
      const current = document.querySelector(".content-body");
      if (incoming) current.replaceWith(incoming);
      window.scrollTo(0, 0);
      history.pushState({}, "", page);
      attachContactForm(); // re-wire form in new fragment
    })
    .catch(() => showNotFound());
}

// -------- fallback if fragment missing --------
function showNotFound() {
  const body = document.createElement("div");
  body.className = "content-body";
  body.innerHTML = `
    <main id="content">
      <h2>Content Not Found</h2>
      <p>The requested page doesn’t exist.</p>
    </main>`;
  document.querySelector(".content-body").replaceWith(body);
}

// -------- re‑attach contact‑form listener --------
function attachContactForm() {
  const old = document.getElementById("contactForm");
  if (!old) return;
  const form = old.cloneNode(true);
  old.replaceWith(form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    form.reset();
  });
}

// -------- hamburger toggle --------
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const toggle = document.querySelector(".menu-toggle");
  if (!navbar || !toggle) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navbar.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (
      navbar.classList.contains("active") &&
      !navbar.contains(e.target) &&
      e.target !== toggle
    ) {
      navbar.classList.remove("active");
    }
  });

  attachContactForm(); // wire form on first load
});

// ✅ expose globally so inline onclick works
window.loadPage = loadPage;

// -------- frontend.html tab switching --------
function showTabContent(tabId) {
  // Remove active class from all tabs
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => tab.classList.remove('active'));

  // Add active class to clicked tab
  event.currentTarget.classList.add('active');

  // Hide all tab contents
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(content => content.classList.remove('active'));

  // Show selected tab content
  document.getElementById(tabId).classList.add('active');
}

// Expose globally so inline onclick works
window.showTabContent = showTabContent;

function showSubTab(tabId) {
  const contents = document.querySelectorAll('.sub-tab-content');
  const buttons = document.querySelectorAll('.sub-tab-btn');

  contents.forEach(c => c.classList.remove('active'));
  buttons.forEach(b => b.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  document.querySelector(`.sub-tab-btn[onclick="showSubTab('${tabId}')"]`).classList.add('active');
}

