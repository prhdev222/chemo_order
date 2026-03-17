// api/sheets.js (Vercel serverless function)
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  const url = process.env.VITE_SHEETS_URL;
  if (!url) {
    return res
      .status(500)
      .send(
        "Missing env VITE_SHEETS_URL. Set it in Vercel Project → Settings → Environment Variables, then Redeploy."
      );
  }

  try {
    const response = await fetch(url, { redirect: "follow" });
    const csv = await response.text();

    if (!response.ok) {
      return res
        .status(502)
        .send(`Upstream fetch failed (${response.status}): ${csv}`);
    }

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    return res.status(200).send(csv);
  } catch (err) {
    return res.status(500).send(`Fetch error: ${err?.message || String(err)}`);
  }
}
