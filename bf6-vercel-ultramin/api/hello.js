// api/hello.js
export default function handler(req, res) {
  res.status(200).json({ ok: true, msg: "Vercel Functions están vivas ✅" });
}
