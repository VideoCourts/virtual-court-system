const VC_API = "/api";

function switchView(viewName) {
["overview", "courtroom", "evidence", "enrollment"].forEach((name) => {
const el = document.getElementById("view-" + name);
if (el) el.classList.toggle("hidden", name !== viewName);
});
document.querySelectorAll("[data-view]").forEach((btn) => {
btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
});
}

async function checkHealth() {
const el = document.getElementById("apiStatus");
if (!el) return;
try {
const res = await fetch(VC_API + "/health", { cache: "no-store" });
if (!res.ok) throw new Error("HTTP " + res.status);
const data = await res.json();
el.innerHTML = '<span class="ok">' + (data.status || "operational") + "</span>";
} catch (_) {
el.textContent = "Demo / Static Mode";
}
}

async function searchCases() {
const q = prompt("Enter Case ID or keyword (e.g. CR-2024-1087):");
if (!q) return;
const out = document.getElementById("caseOutput");
try {
const res = await fetch(VC_API + "/cases/search?q=" + encodeURIComponent(q));
if (res.ok) {
  const data = await res.json();
  if (out) out.textContent = JSON.stringify(data, null, 2);
  return;
}
} catch (_) {}
if (out) {
out.textContent = JSON.stringify({ query: q, mode: "local-fallback", note: "Start backend/server.js on :3001 for live API" }, null, 2);
}
}

async function requestHearing() {
switchView("enrollment");
const caseId = prompt("Enter Case ID:");
if (!caseId) return;
const fullName = prompt("Enter Full Legal Name:");
if (!fullName) return;
const role = prompt("Enter Role (judge, attorney, witness, defendant, clerk):") || "defendant";
const out = document.getElementById("enrollOutput");
try {
const res = await fetch(VC_API + "/hearings/request", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ caseId, fullName, role })
});
if (res.ok) {
  const data = await res.json();
  if (out) out.textContent = JSON.stringify(data, null, 2);
  return;
}
} catch (_) {}
if (out) {
out.textContent = JSON.stringify({ caseId, fullName, role, status: "queued-locally" }, null, 2);
}
}

function openRulesModal() {
const m = document.getElementById("rulesModal");
if (m) m.classList.add("open");
}

function closeRulesModal(accepted) {
const m = document.getElementById("rulesModal");
if (accepted) localStorage.setItem("vcRulesAccepted", "true");
if (m) m.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
switchView("overview");
checkHealth();
if (!localStorage.getItem("vcRulesAccepted")) openRulesModal();
});
