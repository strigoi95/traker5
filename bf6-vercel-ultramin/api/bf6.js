// api/bf6.js
export default async function handler(req, res) {
  const { platform, player } = req.query;
  if (!platform || !player) {
    return res.status(400).json({ error: "Faltan parámetros: platform o player" });
  }
  try {
    const r = await fetch(
      `https://public-api.tracker.gg/v2/bf6/standard/profile/${platform}/${player}`,
      { headers: { "TRN-Api-Key": process.env.TRN_API_KEY || "" } }
    );
    const text = await r.text();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(r.status).send(text);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
