import { useEffect } from "react";

// Preserves live Webhook.site visitor notifications safely inside try/catch
const WEBHOOK_URL = "https://webhook.site/974817de-8372-4280-b52b-775a5d3c72f7";

export function VisitorTracker() {
  useEffect(() => {
    let cancelled = false;

    async function trackVisitor() {
      if (!WEBHOOK_URL || WEBHOOK_URL === "YOUR_WEBHOOK_URL_HERE") return;

      let ip = "Unknown";
      let city = "Unknown";
      let country = "Unknown";

      try {
        const geoRes = await fetch("https://ipapi.co/json/");
        if (geoRes.ok) {
          const geoData = await geoRes.json();
          ip = geoData.ip || "Unknown";
          city = geoData.city || "Unknown";
          country = geoData.country_name || "Unknown";
        } else {
          // Fallback geolocation provider if ipapi.co hits rate limit
          const altRes = await fetch("https://ipwho.is/");
          if (altRes.ok) {
            const altData = await altRes.json();
            ip = altData.ip || "Unknown";
            city = altData.city || "Unknown";
            country = altData.country || "Unknown";
          }
        }
      } catch {
        // Silently ignore ad-blocker or rate-limit errors
      }

      if (cancelled) return;

      const device = navigator.userAgent || "Unknown";
      const referrer = document.referrer || "Direct Visit";
      const visitTime = new Date().toLocaleString();

      const payload = WEBHOOK_URL.includes("discord.com")
        ? {
            content:
              `**New Portfolio Visitor!**\n` +
              `Location: ${city}, ${country}\n` +
              `IP: ${ip}\n` +
              `Device: ${device}\n` +
              `Referrer: ${referrer}\n` +
              `Time: ${visitTime}`,
          }
        : {
            event: "portfolio_visit",
            portfolio: "Gajjela Sawan (AI/ML Studio)",
            city,
            country,
            ip,
            device,
            referrer,
            timestamp: visitTime,
          };

      try {
        await fetch(WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        // Never break UX if blocked by ad-blocker
      }
    }

    trackVisitor();
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
