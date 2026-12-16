// Contribution count straight from the GitHub profile. The CDN holds it for a minute, so GitHub is asked at most about once a minute.
module.exports = async (req, res) => {
  try {
    const r = await fetch('https://github.com/users/Taksh254/contributions', { signal: AbortSignal.timeout(8000) });
    const n = r.ok && (await r.text()).match(/([\d,]+)\s+contributions?\s+in the last year/);
    if (!n) throw new Error(`GitHub answered ${r.status}, no count found`);
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
    res.status(200).json({ total: Number(n[1].replace(/,/g, '')) });
  } catch (e) {
    console.error(e);
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'GitHub count unavailable' });
  }
};
