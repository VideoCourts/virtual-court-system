(function () {
  function setupDemoEnhancements() {
    // 1. Add Indigent Fee Waiver (Zero-Charge Hold) toggle inside Request Virtual Court Appearance
    const headings = Array.from(document.querySelectorAll("h1, h2, h3"));
    const reqHeader = headings.find(h => h.textContent && h.textContent.includes("Request Virtual Court Appearance"));
    if (reqHeader && !document.getElementById("vc-waiver-toggle-box")) {
      const section = reqHeader.closest("div, section") || reqHeader.parentElement;
      const submitBtn = Array.from(section.querySelectorAll("button")).find(b => b.textContent && b.textContent.includes("Submit Request"));
      if (submitBtn) {
        const waiverBox = document.createElement("label");
        waiverBox.id = "vc-waiver-toggle-box";
        waiverBox.style.cssText = "display:flex;align-items:flex-start;gap:10px;margin:12px 0;padding:10px 12px;background:#0f172a;border:1px solid #38bdf8;border-radius:8px;color:#f8fafc;font-size:12px;cursor:pointer;";
        waiverBox.innerHTML = `
          <input id="vc-indigent-check" type="checkbox" style="margin-top:3px;accent-color:#38bdf8;" />
          <span><strong>Apply Indigent Fee Waiver (Zero-Charge Hold)</strong><br><span style="color:#94a3b8;">Bypasses upfront $1.99 fee and routes directly to Clerk queue as Waiver-Pending.</span></span>
        `;
        submitBtn.insertAdjacentElement("beforebegin", waiverBox);

        const chk = document.getElementById("vc-indigent-check");
        chk.addEventListener("change", () => {
          submitBtn.textContent = chk.checked
            ? "Submit Request ($0.00 · Waiver-Pending Hold)"
            : "Submit Request ($1.99)";
        });
      }
    }

    // 2. Auto-open Live Virtual Courtroom if ?room= is in the URL
    const roomParam = new URLSearchParams(window.location.search).get("room");
    if (roomParam) {
      setTimeout(() => {
        const docketInput = document.getElementById("vc-docket-input");
        const launchBtn = document.getElementById("vc-launch-stream");
        if (docketInput && launchBtn) {
          docketInput.value = roomParam;
          docketInput.scrollIntoView({ behavior: "smooth", block: "center" });
          launchBtn.click();
        }
      }, 600);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupDemoEnhancements);
  } else {
    setupDemoEnhancements();
  }
})();
