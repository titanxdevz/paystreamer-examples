const BASE_URL = "https://paystreamer.me/api/v1";
const API_KEY = process.env.PAYSTREAMER_API_KEY || "";

async function getProfile(username) {
  const res = await fetch(`${BASE_URL}/profile?username=${encodeURIComponent(username)}`, {
    headers: API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {},
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const username = process.argv[2] || "demo";
console.log(await getProfile(username));
