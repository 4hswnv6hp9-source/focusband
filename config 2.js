// FocusBand settings. Edit FB_AI after you deploy backend/ (see README), for example:
// window.FB_AI = "https://focusband-api.onrender.com";
window.FB_AI = "";

// Outside claude.ai the page has no built-in AI. If FB_AI is set, this small shim
// lets the same AI features (coach, tutor, essay feedback, word helper) use your server.
if (typeof claude === "undefined" && window.FB_AI) {
  window.claude = { use: function () {
    return Promise.resolve(function (prompt) {
      return fetch(window.FB_AI.replace(/\/$/, "") + "/chat", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ prompt: String(prompt).slice(0, 6000) })
      }).then(function (r) {
        if (r.status === 429) { var e = new Error("rate"); e.code = "rate_limited"; throw e; }
        if (!r.ok) throw new Error("ai");
        return r.json();
      }).then(function (j) { return { text: j.text || "" }; });
    });
  } };
}
