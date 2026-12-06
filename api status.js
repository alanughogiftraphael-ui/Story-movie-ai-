export default function handler(req, res) {
  const KEY = process.env.MAGIC_HOUR_API_KEY;
  res.json({ magicHourConfigured: !!KEY, masked: KEY ? KEY.slice(0,6) + '****' + KEY.slice(-4) : null });
}
