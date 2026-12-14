(function () {
  function injectUniversalInfraAndBoard() {
    const headings = Array.from(document.querySelectorAll("h1, h2, h3"));

    // 1. Universal Judicial Infrastructure Standard block inside Pilot Programs
    const pilotHeader = headings.find(h => h.textContent && h.textContent.includes("Pilot Program Details"));
    if (pilotHeader && !document.getElementById("vc-gap-fill-box")) {
      const infraBox = document.createElement("div");
      infraBox.id = "vc-gap-fill-box";
      infraBox.style.cssText = "margin:16px 0 24px;padding:18px;background:#0f172a;border:1px solid #c8a84b;border-radius:12px;color:#f8fafc;";
      infraBox.innerHTML = `
        <div style="font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#c8a84b;font-weight:700;">Universal Judicial PaaS Infrastructure · All Jurisdictions</div>
        <h3 style="margin:6px 0 10px;font-size:18px;color:#fff;">The Standardized Infrastructure Layer for Every Court System — Near &amp; Far</h3>
        <p style="font-size:13px;color:#cbd5e1;margin-bottom:12px;">Whether a jurisdiction runs on Tyler Odyssey, Journal Technologies eCourt, federal CM/ECF, or custom municipal dockets, VideoCourts™ plugs in as the universal compliance, biometric identity, and chain-of-custody backbone.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;font-size:13px;line-height:1.5;color:#cbd5e1;">
          <div style="padding:12px;background:#1e293b;border-radius:8px;border:1px solid #334155;">
            <strong style="color:#38bdf8;display:block;margin-bottom:4px;">1. Universal Identity &amp; Access Layer</strong>
            Replaces unsecured meeting links and manual waiting rooms with NIST 800-63-3 biometric verification and automated docket routing across all 50 states, territories, and international tribunals.
          </div>
          <div style="padding:12px;background:#1e293b;border-radius:8px;border:1px solid #334155;">
            <strong style="color:#38bdf8;display:block;margin-bottom:4px;">2. Standardized Evidence &amp; Record Custody</strong>
            Upgrades legacy video deployments (Webex, Zoom, CourtCall) with WORM exhibit storage, privileged attorney breakout rooms, and SHA-256 cryptographic receipts at $0 cost to the court.
          </div>
        </div>
      `;
      pilotHeader.insertAdjacentElement("afterend", infraBox);
    }

    // 2. Open Advisory & Executive Seats inside Executive Leadership
    const execHeader = headings.find(h => h.textContent && h.textContent.includes("Executive Leadership"));
    if (execHeader && !document.getElementById("vc-advisory-seats")) {
      const seatsBox = document.createElement("div");
      seatsBox.id = "vc-advisory-seats";
      seatsBox.style.cssText = "margin:16px 0 24px;padding:18px;background:#0f2060;border:1px solid #c8a84b;border-radius:12px;color:#fff;";
      seatsBox.innerHTML = `
        <div style="font-size:11px;letter-spacing:0.15em;text-transform:uppercase;color:#c8a84b;font-weight:700;">Global Executive &amp; Advisory Board</div>
        <h3 style="margin:6px 0 8px;font-size:18px;">Open Leadership Seats (Equity / Commission)</h3>
        <p style="font-size:13px;color:#e2e8f0;margin-bottom:12px;">Powered by Kre8tive's 24/7 AI capture and operations stack, we are recruiting seasoned human leaders to scale VideoCourts™ across jurisdictions:</p>
        <ul style="font-size:13px;line-height:1.6;padding-left:18px;margin-bottom:14px;color:#f8fafc;">
          <li><strong>Chief Judicial &amp; Policy Advisor:</strong> Former Judge, Court Administrator, or Appellate Attorney guiding nationwide bench adoption and court rule alignment.</li>
          <li><strong>VP of Public Sector &amp; GovCon Capture:</strong> Enterprise government capture executive leading federal, state, and international procurement and prime-vendor OEM partnerships.</li>
          <li><strong>VP of Enterprise Legal &amp; ADR Partnerships:</strong> B2B legal tech leader scaling court systems, bar associations, and arbitration networks globally.</li>
        </ul>
        <a href="mailto:justice@https://videocourts.com" style="display:inline-block;padding:9px 16px;background:#c8a84b;color:#0f2060;font-weight:700;border-radius:8px;text-decoration:none;font-size:13px;">Inquire About an Executive / Advisory Seat →</a>
      `;
      execHeader.insertAdjacentElement("afterend", seatsBox);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectUniversalInfraAndBoard);
  } else {
    injectUniversalInfraAndBoard();
  }
})();
