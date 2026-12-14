(function () {
  function wirePpmLinks() {
    // 1. Add clickable PDF/PPM button inside the "Investment Relations & Sponsorship" section
    const headings = Array.from(document.querySelectorAll("h1, h2, h3"));
    const invHeader = headings.find(h =>
      h.textContent && h.textContent.includes("Investment Relations & Sponsorship")
    );

    if (invHeader && !document.getElementById("vc-ppm-cta-box")) {
      const box = document.createElement("div");
      box.id = "vc-ppm-cta-box";
      box.style.cssText = "margin:16px 0 24px;padding:16px;background:linear-gradient(135deg,#0f2060,#1b3a8c);border:1px solid #c8a84b;border-radius:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;color:#fff;";
      box.innerHTML = `
        <div>
          <div style="font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#c8a84b;font-weight:700;">Kre8tive Technologies / Holdings · Investor Deck</div>
          <div style="font-size:15px;font-weight:700;margin-top:2px;">Business Plan &amp; Private Placement Memorandum (PPM)</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="investor-ppm.html" target="_blank" rel="noopener" style="padding:9px 16px;background:#c8a84b;color:#0f2060;font-weight:700;border-radius:8px;text-decoration:none;font-size:13px;">Open Business Plan &amp; PPM</a>
          <a href="investor-ppm.html?print=1" target="_blank" rel="noopener" style="padding:9px 16px;background:rgba(255,255,255,0.12);color:#fff;border:1px solid #c8a84b;font-weight:600;border-radius:8px;text-decoration:none;font-size:13px;">📄 Save / Print PDF</a>
          <a href="paas-license.html" target="_blank" rel="noopener" style="padding:9px 16px;background:rgba(255,255,255,0.12);color:#fff;border:1px solid #c8a84b;font-weight:600;border-radius:8px;text-decoration:none;font-size:13px;">⚖ PaaS Licensing Agreement</a>
        </div>
      `;
      invHeader.insertAdjacentElement("afterend", box);

      const fastCash = document.createElement("div");
      fastCash.style.cssText = "margin-top:14px;padding-top:14px;border-top:1px solid rgba(200,168,75,0.4);display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;width:100%;";
      fastCash.innerHTML = `
        <div style="background:rgba(0,0,0,0.28);padding:12px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);">
          <strong style="color:#facc15;font-size:13px;">⚡ Founding Firm / Mediator License — $499/yr</strong>
          <p style="font-size:12px;color:#e2e8f0;margin:4px 0 8px;">Unlimited remote appearances, breakout rooms &amp; SHA-256 receipts for 12 months (Locked Founding Rate).</p>
          <a href="mailto:justice@https://videocourts.com" style="color:#38bdf8;font-size:12px;font-weight:700;text-decoration:underline;">Reserve Founding License →</a>
        </div>
        <div style="background:rgba(0,0,0,0.28);padding:12px;border-radius:8px;border:1px solid rgba(255,255,255,0.15);">
          <strong style="color:#facc15;font-size:13px;">🏛️ Founding Regional Sponsor — $5,000/yr</strong>
          <p style="font-size:12px;color:#e2e8f0;margin:4px 0 8px;">Exclusive county/state directory placement for Bail Bond Agencies, Court Reporters &amp; Legal Services.</p>
          <a href="mailto:justice@https://videocourts.com" style="color:#38bdf8;font-size:12px;font-weight:700;text-decoration:underline;">Claim Regional Sponsorship →</a>
        </div>
      `;
      box.appendChild(fastCash);

    }

    // 2. Make "Investment & Sponsorship" in the console drawer jump straight to that section & highlight the PPM card
    document.querySelectorAll("a, button, li, div").forEach(el => {
      if (el.dataset.vcPpmBound) return;
      const txt = (el.textContent || "").trim();
      if (txt === "Investment & Sponsorship") {
        el.dataset.vcPpmBound = "true";
        el.style.cursor = "pointer";
        el.addEventListener("click", () => {
          setTimeout(() => {
            const target = document.getElementById("vc-ppm-cta-box");
            if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 150);
        });
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wirePpmLinks);
  } else {
    wirePpmLinks();
  }
})();
