// Serverless function — pousse les leads du quiz dans Airtable (table Leads)
// PAT + Base ID lus depuis les variables d'env Vercel (jamais dans le client)
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

  const PAT = process.env.AIRTABLE_PAT;
  const BASE = process.env.AIRTABLE_BASE;
  const TABLE = 'Leads';
  if (!PAT || !BASE) return res.status(500).json({ error: 'config' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const { action, recordId, fields } = body || {};

  const base = `https://api.airtable.com/v0/${BASE}/${encodeURIComponent(TABLE)}`;
  const headers = { Authorization: `Bearer ${PAT}`, 'Content-Type': 'application/json' };

  try {
    if (action === 'create') {
      const r = await fetch(base, {
        method: 'POST', headers,
        body: JSON.stringify({ fields, typecast: true }),
      });
      const data = await r.json();
      if (!r.ok) return res.status(r.status).json({ error: data });
      return res.status(200).json({ id: data.id });
    }
    if (action === 'update' && recordId) {
      const r = await fetch(`${base}/${recordId}`, {
        method: 'PATCH', headers,
        body: JSON.stringify({ fields, typecast: true }),
      });
      const data = await r.json();
      if (!r.ok) return res.status(r.status).json({ error: data });
      return res.status(200).json({ id: data.id });
    }
    return res.status(400).json({ error: 'bad action' });
  } catch (e) {
    return res.status(500).json({ error: String(e) });
  }
}
