const path = require('path');
const express = require('express');
const compression = require('compression');

const app = express();
const publicDir = path.join(__dirname, 'public');
const pages = ['ministries', 'events', 'sermons', 'testimonies', 'gallery', 'donate', 'contact'];

app.disable('x-powered-by');
app.use(compression());
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  next();
});

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true, site: 'Jesus International Ministries' }));

// Clean URLs: /sermons -> sermons.html
app.get('/', (req, res) => res.sendFile(path.join(publicDir, 'index.html')));
pages.forEach((p) => app.get('/' + p, (req, res) => res.sendFile(path.join(publicDir, p + '.html'))));

// Static assets (html, css, js, images)
app.use(express.static(publicDir, { maxAge: '1h' }));

// 404
app.use((req, res) => res.status(404).sendFile(path.join(publicDir, 'index.html')));

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => console.log(`Jesus International Ministries on http://localhost:${port}`));
}

module.exports = app;
