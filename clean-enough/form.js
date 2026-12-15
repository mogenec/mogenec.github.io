// Posts signups to the GoHighLevel workflow "Add Contact Clean Enough Kit (freebie test)",
// which creates the contact and tags it "clean enough" and "mo-daily".
const GHL_WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/4QsLYjGwLmkwPq9qWOs2/webhook-trigger/M2zWpqSR2GFh4KhkjmkN";

document.querySelectorAll("form.signup").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const error = form.querySelector(".form-error");
    const button = form.querySelector("button");
    error.classList.remove("show");

    const data = new FormData(form);
    if (data.get("company")) return; // honeypot

    const firstName = (data.get("first_name") || "").trim();
    const email = (data.get("email") || "").trim();
    if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      error.textContent = "Please add your first name and a valid email address.";
      error.classList.add("show");
      return;
    }

    button.disabled = true;
    button.textContent = "Opening your kit…";

    const params = new URLSearchParams(window.location.search);
    try {
      const res = await fetch(GHL_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          email: email,
          source: "Clean Enough landing page",
          tags: "clean-enough",
          utm_source: params.get("utm_source") || "",
          utm_medium: params.get("utm_medium") || "",
          utm_campaign: params.get("utm_campaign") || "",
        }),
      });
      if (!res.ok) throw new Error("Webhook returned " + res.status);
      try { sessionStorage.setItem("ce_first_name", firstName); } catch (_) {}
      window.location.href = "kit.html";
    } catch (err) {
      button.disabled = false;
      button.textContent = "Show me the 14 tricks";
      error.textContent = "Something went wrong sending that. Please check your connection and try again.";
      error.classList.add("show");
    }
  });
});
