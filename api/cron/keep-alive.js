// Keep-alive Supabase harian 08.00 WIB lewat Vercel Cron.
// Hanya status dan waktu, tanpa data pengguna, tanpa nilai kunci di kode.
export default async function handler(req, res) {
  const url = (process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
  const key = process.env.VITE_SUPABASE_ANON_KEY || '';
  const time = new Date().toISOString();
  if (!url || !key) return res.status(200).json({ ok: false, configured: false, time });
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  try {
    const health = await fetch(`${url}/auth/v1/health`, { headers });
    const table = process.env.KEEPALIVE_TABLE || 'quizzes';
    const rest = await fetch(`${url}/rest/v1/${table}?select=id&limit=1`, { headers });
    return res.status(200).json({ ok: health.ok || rest.ok, auth: health.status, db: rest.status, time });
  } catch {
    return res.status(502).json({ ok: false, time });
  }
}
