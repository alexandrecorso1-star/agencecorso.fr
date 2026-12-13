(async () => {
  try {
    const key = "corso-visit-session";
    if (sessionStorage.getItem(key)) return;

    const response = await fetch("/api/visit", { method: "POST", keepalive: true });
    if (response.ok) sessionStorage.setItem(key, "1");
  } catch {
    // The site remains usable when storage or the analytics endpoint is unavailable.
  }
})();
