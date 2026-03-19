const express = require('express');
const crypto = require('crypto');
const dotenv = require('dotenv');
dotenv.config();

const patientRoutes = require('./routes/patientRoutes');

const app = express();

// Security headers (HIPAA: protect against common web vulnerabilities)
app.use((req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.removeHeader('X-Powered-By');
  next();
});

// Assign a unique request ID for audit traceability
app.use((req, res, next) => {
  req.requestId = crypto.randomUUID();
  res.setHeader('X-Request-Id', req.requestId);
  next();
});

// Limit request body size to prevent abuse
app.use(express.json({ limit: '100kb' }));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Healthcare API is running' });
});

app.use('/api/patients', patientRoutes);

// 404 handler — generic message, no path reflection
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler — never leak stack traces or PHI
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${new Date().toISOString()} | ReqID: ${req.requestId} | ${err.message}`);
  res.status(err.status || 500).json({ error: 'Internal server error' });
});

module.exports = app;