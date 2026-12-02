const cases = {
  adcb: {
    kicker: "FINTECH / BANKING",
    title: "ADCB Merchant App",
    summary: "A bank-grade SoftPOS merchant app, delivered first as a rebranded launch and then owned end to end through new requirements and production fixes.",
    role: "Shipped the rebranded SoftPOS with Sale by QR, analytics charts, and CyberSource, and launched with zero reported app bugs. Later took end-to-end ownership of the app, integrating anti-tamper, anti-rooting, and hook detection with RASP runtime protection and clearing every critical security gap before release. Enrolled the POS and handled post-go-live bank requests.",
    focus: ["RASP runtime protection", "Anti-tamper, anti-rooting, and hook detection", "CyberSource payment integration", "Sale by QR and analytics charts", "Security remediation and release validation", "Post-go-live support for the bank"]
  },
  yalla: {
    kicker: "FINTECH / MERCHANT PLATFORM",
    title: "Yalla Merchant (YVPOS)",
    summary: "A merchant app for everyday business workflows, built on the shared SoftPOS platform and taken from first release through production.",
    role: "Drove pen-test certification, cleared all pre-production security findings, launched to production, and provided live support. Added 16 KB page-size support for Play compliance. Defined and enforced the architecture pattern for navigation, state management, data layer, and reusable components, which is now the team standard.",
    focus: ["Pen-test certification", "MVI and Clean Architecture", "Navigation, state, and data-layer patterns", "Reusable components", "16 KB page-size support", "Production support"]
  },
  sdk: {
    kicker: "FINTECH / DEVELOPER EXPERIENCE",
    title: "PayButton SDK Family",
    summary: "A family of Android payment SDKs tailored to different clients while keeping payment capabilities reusable and maintainable.",
    role: "Contributed to the Paysky SDK (tokenization, theming, dependency modernization), the Moamalat SDK (dark mode and tokenization), and the GimPay branded SDK. Unblocked client integrations across the different branded implementations.",
    focus: ["Tokenization and secure payment flows", "Theming and dark mode", "Dependency modernization", "Branded SDK variants", "Integration troubleshooting", "Developer-facing components"]
  },
  gim: {
    kicker: "FINTECH / WHITE-LABEL",
    title: "GIM / VodaPay SoftPOS",
    summary: "A rebranded SoftPOS built on the shared merchant platform, with Universal QR and a VodaPay demo.",
    role: "Delivered the rebranded SoftPOS with Universal QR and a full VodaPay demo module in 10 days, using the multi-flavor setup of the merchant platform.",
    focus: ["Universal QR", "Multi-flavor / white-label setup", "Rapid delivery under a tight deadline", "Demo module for VodaPay"]
  },
  health: {
    kicker: "HEALTHCARE / CONNECTED DEVICES",
    title: "Keshmam and Apollo",
    summary: "Android healthcare apps connecting medical devices, mobile experiences, and backend services.",
    role: "Built Keshmam, an IoT/BLE app that consolidates multi-device health readings into one dashboard for patients and clinicians, and Apollo, with Dexcom G7 continuous glucose monitoring, permissions, and report export built to medical-data usability standards.",
    focus: ["Bluetooth Low Energy (BLE)", "Medical device and API integration", "Dexcom G7 CGM integration", "Permissions and device compatibility", "Multi-device health dashboard", "Report export and usability"]
  }
};
const dialog = document.getElementById("case-dialog");
if (dialog) {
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
}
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
