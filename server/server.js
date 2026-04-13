const express = require('express');
const cors = require('cors');
const path = require('path');

const calculateRouter = require('./routes/calculate');
const healthRouter = require('./routes/health');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)`
    );
  });
  next();
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/health', healthRouter);
app.use('/calculate', calculateRouter);

// SPA fallback — serve index.html for non-API, non-file routes
app.use((req, res, next) => {
  if (req.path.startsWith('/api') || req.path.includes('.')) {
    return res.status(404).json({ status: 'error', message: 'Route not found.' });
  }
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ status: 'error', message: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`\n  AttendancePro v1.0.0`);
  console.log(`  Running on http://localhost:${PORT}`);
  console.log(`  POST /calculate  |  GET /health\n`);
});

module.exports = app;
