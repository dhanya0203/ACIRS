import express from 'express';

const router = express.Router();

// System stats
router.get('/stats', async (req, res) => {
  res.json({
    totalLogs: 15420 + Math.floor(Math.random() * 100),
    totalThreats: 342,
    activeIncidents: 12,
    resolvedIncidents: 89,
    systemHealth: 'HEALTHY',
    uptime: process.uptime(),
    cpuUsage: Math.random() * 50,
    memoryUsage: Math.random() * 60
  });
});

// User management
router.get('/users', async (req, res) => {
  res.json([
    { id: 1, name: 'Admin User', email: 'admin@acris.com', role: 'admin', status: 'active' },
    { id: 2, name: 'Security Analyst', email: 'analyst@acris.com', role: 'analyst', status: 'active' }
  ]);
});

// System logs
router.get('/system-logs', async (req, res) => {
  res.json([
    { timestamp: new Date().toISOString(), level: 'INFO', message: 'System started' },
    { timestamp: new Date().toISOString(), level: 'WARNING', message: 'High memory usage detected' },
    { timestamp: new Date().toISOString(), level: 'INFO', message: 'New user logged in: admin' }
  ]);
});

// Configuration
router.get('/config', async (req, res) => {
  res.json({
    aiEnabled: true,
    realTimeMonitoring: true,
    autoResponse: false,
    logRetentionDays: 90,
    alertThresholds: {
      critical: 1,
      high: 5,
      medium: 10,
      low: 20
    }
  });
});

export default router;
