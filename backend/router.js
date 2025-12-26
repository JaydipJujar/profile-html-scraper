const scrapeLinkedIn = require("./scrapers/linkedin.scraper");
const scrapeInstagram = require("./scrapers/instagram.scraper");

module.exports = (req, res) => {
  console.log("🔵 Request received in backend");

  const { url, html } = req.body;

  console.log("➡️ URL:", url);
  console.log("➡️ HTML length:", html ? html.length : "NO HTML");

  if (!url || !html) {
    console.log("❌ Missing url or html");
    return res.status(400).json({ error: "Missing url or html" });
  }

  try {
    if (url.includes("linkedin.com/in/")) {
      console.log("✅ Platform detected: LinkedIn");
      const data = scrapeLinkedIn(html);
      console.log("📦 Extracted data:", data);
      return res.json({ platform: "linkedin", data });
    }

    if (url.includes("instagram.com/")) {
      console.log("✅ Platform detected: Instagram");
      const data = scrapeInstagram(html);
      console.log("📦 Extracted data:", data);
      return res.json({ platform: "instagram", data });
    }

    console.log("❌ Unsupported URL");
    return res.status(400).json({ error: "Unsupported URL" });
  } catch (err) {
    console.error("🔥 Scraper error:", err);
    return res.status(500).json({ error: "Scraping failed" });
  }
};
