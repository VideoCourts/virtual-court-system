(function () {
  const PRIMARY_EMAIL = "iconosys4@gmail.com";
  const CC_EMAILS = "cygel.co@gmail.com,justice@videocourts.com";
  const ENDPOINT = `https://formsubmit.co{PRIMARY_EMAIL}`;

  function collectSectionFields(container) {
    const data = {};
    const inputs = container.querySelectorAll("input, select, textarea");
    inputs.forEach((el, idx) => {
      const label =
        el.getAttribute("placeholder") ||
        el.getAttribute("name") ||
        el.id ||
        `Field_${idx + 1}`;
      if (el.type === "checkbox" || el.type === "radio") {
        if (el.checked) data[label] = el.value || "Checked";
      } else if (el.value && el.value.trim()) {
        data[label] = el.value.trim();
      }
    });
    return data;
  }

  function showToast(msg, isError) {
    let toast = document.getElementById("vc-intake-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "vc-intake-toast";
      toast.style.cssText =
        "position:fixed;bottom:76px;left:50%;transform:translateX(-50%);z-index:99999;padding:12px 18px;border-radius:10px;font-size:13px;font-family:sans-serif;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,0.4);max-width:90vw;text-align:center;";
      document.body.appendChild(toast);
    }
    toast.style.background = isError ? "#991b1b" : "#065f46";
    toast.style.color = "#ffffff";
    toast.style.border = isError ? "1px solid #f87171" : "1px solid #34d399";
    toast.textContent = msg;
    toast.style.display = "block";
    setTimeout(() => {
      toast.style.display = "none";
    }, 6000);
  }

  async function forwardSubmission(actionTitle, fields) {
    const payload = {
      _subject: `VideoCourts™ Lead: ${actionTitle}`,
      _cc: CC_EMAILS,
      _template: "table",
      _captcha: "false",
      Platform: "VideoCourts™ (videocourts.com)",
      Contact_Rep: "Sam White (Sampson) · 336-412-8860",
      Submission_Type: actionTitle,
      ...fields,
    };

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      showToast(
        `✅ ${actionTitle} received! Forwarded to Sam White (Sampson) & VideoCourts™ Intake.`,
        false
      );
    } catch (err) {
      // Fallback to mailto if offline or first-time FormSubmit activation pending
      const bodyLines = Object.entries(payload)
        .filter(([k]) => !k.startsWith("_"))
        .map(([k, v]) => `${k}: ${v}`)
        .join("%0D%0A");
      window.location.href = `mailto:${PRIMARY_EMAIL}?cc=${CC_EMAILS}&subject=${encodeURIComponent(
        "VideoCourts™ Submission: " + actionTitle
      )}&body=${bodyLines}`;
    }
  }

  function bindIntakeButtons() {
    const triggerKeywords = [
      "Submit Pilot Registration",
      "Submit Request",
      "Request Mediation Session",
      "Submit Arbitration Request",
      "Submit JailCourt Request",
      "Submit to EOIR",
      "Request Virtual Appearance",
      "Inquire About Platinum",
      "Inquire About Gold",
    ];

    document.querySelectorAll("button").forEach((btn) => {
      if (btn.dataset.vcIntakeBound) return;
      const label = (btn.textContent || "").trim();
      if (triggerKeywords.some((kw) => label.includes(kw))) {
        btn.dataset.vcIntakeBound = "true";
        btn.addEventListener("click", (e) => {
          const container =
            btn.closest("form, section, div") || document.body;
          const fields = collectSectionFields(container);
          forwardSubmission(label, fields);
        });
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bindIntakeButtons();
      setInterval(bindIntakeButtons, 2000);
    });
  } else {
    bindIntakeButtons();
    setInterval(bindIntakeButtons, 2000);
  }
})();
