// api/envcheck.js
export default async function handler(req, res) {
  const key = (process.env.TRN_API_KEY || "").trim();
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.status(200).json({ ok: true, hasKey: !!key, keyLen: key.length });
}
