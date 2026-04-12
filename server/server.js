const express = require('express');
const cors = require('cors');
const path = require('path');

const calculateRouter = require('./routes/calculate');
const healthRouter = require('./routes/health');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Request logging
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

// ─── Static Files (serve Stitch frontend) ──────────────────────────────────────
app.use('/frontend', express.static(path.join(__dirname, '..', 'stitch_college_attendance_calculator')));

// ─── API Routes ────────────────────────────────────────────────────────────────
app.use('/health', healthRouter);
app.use('/calculate', calculateRouter);

// ─── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found.' });
});

// ─── Error Handler ─────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ status: 'error', message: 'Internal server error.' });
});

// ─── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  ╔══════════════════════════════════════════╗`);
  console.log(`  ║   AttendancePro API Server v1.0.0        ║`);
  console.log(`  ╠══════════════════════════════════════════╣`);
  console.log(`  ║  🚀  Running on http://localhost:${PORT}    ║`);
  console.log(`  ║  📊  POST /calculate                    ║`);
  console.log(`  ║  💚  GET  /health                       ║`);
  console.log(`  ╚══════════════════════════════════════════╝\n`);
});

module.exports = app;
