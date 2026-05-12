import express from 'express';
import multer from 'multer';
import csv from 'csv-parser';
import { Readable } from 'stream';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Store logs in memory
let logs = [];

// Upload logs
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const results = [];
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    
    const buffer = req.file.buffer;
    const readable = Readable.from(buffer.toString());
    
    readable
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => {
        logs.push(...results);
        res.json({ message: 'Logs uploaded successfully', count: results.length });
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all logs
router.get('/', (req, res) => {
  const { page = 1, limit = 50, source, severity } = req.query;
  let filtered = [...logs];
  
  if (source) filtered = filtered.filter(l => l.source === source);
  if (severity) filtered = filtered.filter(l => l.severity === severity);
  
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);
  
  res.json({
    logs: paginated,
    total: filtered.length,
    page: parseInt(page),
    totalPages: Math.ceil(filtered.length / limit)
  });
});

// Simulate real-time logs
router.post('/simulate', (req, res) => {
  const { count = 10 } = req.body;
  const simulatedLogs = [];
  
  const sources = ['Windows Event Log', 'Linux Syslog', 'Firewall', 'IDS/IPS', 'Endpoint Security'];
  const actions = ['Failed Login', 'Privilege Escalation', 'File Access', 'Network Connection', 'Process Creation'];
  
  for (let i = 0; i < count; i++) {
    simulatedLogs.push({
      id: Date.now() + i + Math.random(),
      timestamp: new Date().toISOString(),
      source: sources[Math.floor(Math.random() * sources.length)],
      severity: ['INFO', 'WARNING', 'ERROR', 'CRITICAL'][Math.floor(Math.random() * 4)],
      action: actions[Math.floor(Math.random() * actions.length)],
      message: `Simulated event ${i + 1}`,
      source_ip: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      destination_ip: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      username: `user${Math.floor(Math.random() * 100)}`,
      process_name: ['powershell.exe', 'cmd.exe', 'explorer.exe', 'svchost.exe'][Math.floor(Math.random() * 4)]
    });
  }
  
  logs.unshift(...simulatedLogs);
  res.json({ message: 'Logs simulated', count: simulatedLogs.length, logs: simulatedLogs });
});

export default router;
