(function () {
  // Replace with your active HTTPS SovereignGTP domain
  const SOVEREIGN_API_BASE = window.SOVEREIGN_API_BASE || "https://kre8tive.space";
  const AGENT_ENDPOINT = `${SOVEREIGN_API_BASE}/api/stargate/agents`;
  const HEALTH_ENDPOINT = `${SOVEREIGN_API_BASE}/api/stargate/health`;

  async function queryAlfai(promptText) {
    try {
      const res = await fetch(AGENT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agent: "alfai-legal-navigator",
          domain: "videocourts.com",
          jurisdiction: "North Carolina",
          prompt: promptText
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return data.reply || data.response || data.message || JSON.stringify(data);
    } catch (err) {
      // Graceful fallback if endpoint is waking up or CORS needs adjustment
      return `[Alfai Live Node] Ready to process "${promptText}". Verify CORS & HTTPS on ${SOVEREIGN_API_BASE} or submit your request directly via the VideoCourts™ console.`;
    }
  }

  function mountAlfaiLiveUI() {
    // Attach live status indicator & interactive prompt input to Alfai drawer
    const allDivs = Array.from(document.querySelectorAll("div, section, aside"));
    const alfaiPanel = allDivs.find(el =>
      el.textContent && el.textContent.includes("Alfai Legal Navigator") && el.querySelector("button")
    );

    if (!alfaiPanel || document.getElementById("alfai-live-box")) return;

    const liveBox = document.createElement("div");
    liveBox.id = "alfai-live-box";
    liveBox.style.cssText = "margin-top:12px;padding:10px;background:#0f172a;border:1px solid #334155;border-radius:8px;color:#f8fafc;font-size:13px;";
    liveBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-weight:600;color:#38bdf8;">⚡ Alfai Live SovereignGTP Link</span>
        <span id="alfai-node-status" style="font-size:11px;color:#94a3b8;">Checking node...</span>
      </div>
      <div id="alfai-chat-log" style="max-height:140px;overflow-y:auto;margin-bottom:8px;padding:6px;background:#020617;border-radius:6px;font-size:12px;line-height:1.4;color:#e2e8f0;">
        Connected to VideoCourts™ Legal Navigator. Ask a procedural question or select a quick action above.
      </div>
      <div style="display:flex;gap:6px;">
        <input id="alfai-live-input" type="text" placeholder="Ask Alfai about NC eCourts, remote hearings..." style="flex:1;padding:6px 8px;border-radius:6px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:12px;" />
        <button id="alfai-live-send" type="button" style="padding:6px 12px;border-radius:6px;background:#2563eb;color:#fff;font-weight:600;border:none;cursor:pointer;font-size:12px;">Send</button>
      </div>
    `;
    alfaiPanel.appendChild(liveBox);

    // Check SovereignGTP health
    fetch(HEALTH_ENDPOINT)
      .then(r => r.ok ? "Online" : "Standby")
      .then(status => {
        const badge = document.getElementById("alfai-node-status");
        if (badge) {
          badge.textContent = `● ${status}`;
          badge.style.color = status === "Online" ? "#4ade80" : "#facc15";
        }
      })
      .catch(() => {
        const badge = document.getElementById("alfai-node-status");
        if (badge) {
          badge.textContent = "● Sandbox Mode";
          badge.style.color = "#facc15";
        }
      });

    const input = document.getElementById("alfai-live-input");
    const sendBtn = document.getElementById("alfai-live-send");
    const log = document.getElementById("alfai-chat-log");

    async function handleSend(customPrompt) {
      const text = (customPrompt || input.value).trim();
      if (!text) return;
      if (!customPrompt) input.value = "";

      log.innerHTML += `<div style="margin-top:6px;"><strong style="color:#93c5fd;">You:</strong> ${text}</div>`;
      const pendingId = "alfai-pending-" + Date.now();
      log.innerHTML += `<div id="${pendingId}" style="margin-top:4px;color:#94a3b8;"><em>Alfai is processing...</em></div>`;
      log.scrollTop = log.scrollHeight;

      const reply = await queryAlfai(text);
      const pendingEl = document.getElementById(pendingId);
      if (pendingEl) {
        pendingEl.innerHTML = `<strong style="color:#34d399;">Alfai:</strong> ${reply}`;
        pendingEl.style.color = "#e2e8f0";
      }
      log.scrollTop = log.scrollHeight;
    }

    sendBtn.addEventListener("click", () => handleSend());
    input.addEventListener("keydown", e => { if (e.key === "Enter") handleSend(); });

    // Wire existing quick-action buttons inside Alfai drawer
    alfaiPanel.querySelectorAll("button").forEach(btn => {
      if (btn.id === "alfai-live-send") return;
      btn.addEventListener("click", () => handleSend(btn.textContent.trim()));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAlfaiLiveUI);
  } else {
    mountAlfaiLiveUI();
  }
})();
