// Omrizu website: optional enhancements only. Everything works without this file.
// No network requests, no storage, no identifiers: it reads the platform locally to highlight a download,
// adds copy buttons for checksums, and fades sections in as they scroll into view.
"use strict";

document.documentElement.classList.add("js");

// Highlight the download card for this system (local check; nothing is sent anywhere).
(() => {
  const platform = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  let os = null;
  if (ua.includes("android")) os = "android";
  else if (platform.includes("win") || ua.includes("windows")) os = "windows";
  else if (platform.includes("mac") || ua.includes("mac os")) os = "mac";
  else if ((platform.includes("linux") || ua.includes("linux")) && !ua.includes("android")) os = "linux";
  if (os) document.querySelector(`.dl-card[data-os="${os}"]`)?.classList.add("is-detected");
})();

// Copy buttons for checksums (shown only when the clipboard API is available).
if (navigator.clipboard?.writeText) {
  for (const button of document.querySelectorAll("button.copy")) {
    button.hidden = false;
    const label = button.textContent;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = button.dataset.done;
        setTimeout(() => { button.textContent = label; }, 1600);
      } catch {
        // Clipboard refused: the checksum stays selectable as text.
      }
    });
  }
}

// Reveal on scroll.
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  items.forEach(item => observer.observe(item));
} else {
  items.forEach(item => item.classList.add("is-in"));
}
