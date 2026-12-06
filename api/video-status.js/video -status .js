export default async function handler(req, res) {
  const KEY = process.env.MAGIC_HOUR_API_KEY;
  const { jobId } = req.query;
  const r = await fetch(`https://api.magichour.ai/v1/ai-video-generator/${jobId}`, {
    headers: { 'Authorization': `Bearer ${KEY}` }
  });
  const data = await r.json();
  const videoUrl = data.downloads?.[0]?.url || null;
  res.json({ status: data.status, videoUrl, raw: data });
}
