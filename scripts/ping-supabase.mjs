/**
 * Ping keep-alive Supabase Fun Quiz, dijalankan GitHub Actions harian.
 * Hanya membaca status dan waktu, tidak mencetak data pengguna.
 * URL dan anon key dibaca dari secret GitHub, tidak ditulis di kode.
 */
const url = (process.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
const key = process.env.VITE_SUPABASE_ANON_KEY || '';

if (!url || !key) {
  console.log('Secret VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY belum terpasang, ping dilewati.');
  process.exit(0);
}

const headers = { apikey: key, Authorization: `Bearer ${key}` };
const health = await fetch(`${url}/auth/v1/health`, { headers });
console.log(`Auth health status: ${health.status}`);
const rest = await fetch(`${url}/rest/v1/quizzes?select=id&limit=1`, { headers });
console.log(`Database REST status: ${rest.status}`);
console.log(`Ping selesai: ${new Date().toISOString()}`);
if (!health.ok && !rest.ok) process.exit(1);
