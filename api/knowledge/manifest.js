const manifest = require("../../knowledge-manifest.json");

/** Manifesto assinado da biblioteca ampliada opcional. */
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "public, max-age=300");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.status(405).json({ error: "Método não permitido." });
    return;
  }
  res.status(200).json(manifest);
};
