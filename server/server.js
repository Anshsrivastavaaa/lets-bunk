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

app.get('/calculation', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'calculation.html'));
});

app.get('/results', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'results.html'));
});

app.get('/guide/75-percent-attendance-rule', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'guide', '75-percent-attendance-rule.html'));
});

app.get('/guide/how-many-classes-can-i-miss', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'guide', 'how-many-classes-can-i-miss.html'));
});

app.get('/guide/attendance-percentage-formula', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'guide', 'attendance-percentage-formula.html'));
});

app.get('/guide/what-happens-if-attendance-is-below-75', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'guide', 'what-happens-if-attendance-is-below-75.html'));
});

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

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`\n  LET'S BUNK v1.0.0`);
    console.log(`  Running on http://localhost:${PORT}`);
    console.log(`  POST /calculate  |  GET /health\n`);
  });
}

module.exports = app;
