const auditLog = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const entry = {
      timestamp: new Date().toISOString(),
      requestId: req.requestId,
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      userId: req.user?.id || 'unknown',
      ip: req.ip,
      durationMs: Date.now() - start
    };
    console.log(`[AUDIT] ${JSON.stringify(entry)}`);
  });

  next();
};

module.exports = { auditLog };
