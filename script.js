const cases = {
  merchant: {
    kicker: "FINTECH / SOFTPOS",
    title: "SoftPOS Merchant Platform",
    summary: "A multi-client Android merchant platform supporting payment and day-to-day business workflows. The work spans foundational architecture, reusable components, client-specific configurations, and production delivery.",
    role: "Built and shipped core merchant experiences, then helped define and enforce the shared Android architecture for navigation, state management, data access, and reusable UI. Worked across client requirements and supported delivery with Product, Backend, Design, and QA.",
    focus: ["Kotlin and Java Android development", "Multi-flavor / white-label application setup", "MVI and Clean Architecture principles", "Reusable modules and shared components", "Payment, refund, transaction, and merchant workflows", "Release readiness and production support"]
  },
  adcb: {
    kicker: "FINTECH / BANKING",
    title: "ADCB Merchant Application",
    summary: "A bank-focused SoftPOS application combining merchant payment journeys with security and production-readiness requirements.",
    role: "Owned Android delivery for new requirements and production fixes, contributed to the payment experience, and addressed security findings ahead of release. Collaborated with bank stakeholders and internal engineering, product, and QA teams.",
    focus: ["RASP runtime protection", "Anti-tamper, anti-rooting, and hook detection", "CyberSource payment integration", "Sale by QR and analytics features", "Security remediation and release validation", "Production support and issue resolution"]
  },
  sdk: {
    kicker: "FINTECH / DEVELOPER EXPERIENCE",
    title: "PayButton SDK Family",
    summary: "A family of Android payment SDK integrations designed to support different client requirements while keeping payment capabilities reusable and maintainable.",
    role: "Contributed to SDK development and client integrations, including tokenization, theming, dependency modernization, and resolving integration blockers across different branded implementations.",
    focus: ["Payment SDK integration patterns", "Tokenization and secure payment flows", "Theming and client customization", "Dependency modernization", "Integration troubleshooting", "Reusable developer-facing components"]
  },
  health: {
    kicker: "HEALTHCARE / CONNECTED DEVICES",
    title: "Connected Healthcare Applications",
    summary: "Android healthcare applications connecting medical devices, mobile experiences, and backend services to make health information more accessible.",
    role: "Developed healthcare applications integrating medical devices and APIs, including BLE-based device workflows and Dexcom G7 continuous glucose monitoring capabilities. Supported usability, permissions, and report-export flows.",
    focus: ["Bluetooth Low Energy (BLE)", "Medical device and API integration", "Dexcom G7 CGM integration", "Permissions and device compatibility", "Health readings and dashboard experiences", "Report export and usability"]
  }
};
const dialog = document.getElementById("case-dialog");
document.querySelectorAll(".details-button").forEach(button => {
  button.addEventListener("click", () => {
    const item = cases[button.dataset.project];
    document.getElementById("dialog-kicker").textContent = item.kicker;
    document.getElementById("dialog-title").textContent = item.title;
    document.getElementById("dialog-summary").textContent = item.summary;
    document.getElementById("dialog-role").textContent = item.role;
    const list = document.getElementById("dialog-focus");
    list.replaceChildren(...item.focus.map(point => {
      const li = document.createElement("li");
      li.textContent = point;
      return li;
    }));
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
