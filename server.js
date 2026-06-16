const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8000;

// Serve static files from the project root (index.html, script.js, style.css)
app.use(express.static(path.resolve(__dirname)));

app.get('/api/entries', async (req, res) => {
  try {
    const title = req.query.title || '';
    const remoteUrl = `https://api.publicapis.org/entries?title=${encodeURIComponent(title)}`;

    // Prefer global fetch (Node 18+). Fallback to node-fetch if not available.
    let fetchFn = global.fetch;
    if (!fetchFn) {
      fetchFn = (...args) => import('node-fetch').then((m) => m.default(...args));
    }

    const r = await fetchFn(remoteUrl);
    const data = await r.json();

    // Allow any origin for convenience in development.
    res.set('Access-Control-Allow-Origin', '*');
    res.json(data);
  } catch (err) {
    console.error('Proxy error:', err);
    res.status(500).json({ error: 'Proxy error' });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server started at http://127.0.0.1:${PORT}`);
});
