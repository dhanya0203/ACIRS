import express from 'express';

const router = express.Router();

let threats = [];

// Get all threats
router.get('/', (req, res) => {
  res.json(threats);
});

// Create threat detection
router.post('/detect', async (req, res) => {
  const { logs } = req.body;
  
  const detectedThreats = [];
  
  if (logs && Array.isArray(logs)) {
    logs.forEach(log => {
      const threatLevel = analyzeLog(log);
      if (threatLevel !== 'SAFE') {
        detectedThreats.push({
          id: Date.now() + Math.random(),
          timestamp: new Date().toISOString(),
          source: log.source,
          type: classifyThreat(log),
          severity: threatLevel,
          description: log.message,
          source_ip: log.source_ip,
          destination_ip: log.destination_ip,
          mitre_tactic: mapTactic(log),
          status: 'OPEN'
        });
      }
    });
  }
  
  threats.push(...detectedThreats);
  res.json(detectedThreats);
});

// Update threat status
router.put('/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const threat = threats.find(t => t.id == id);
  if (threat) {
    threat.status = status;
    threat.resolved_at = status === 'RESOLVED' ? new Date().toISOString() : null;
  }
  
  res.json(threat);
});

function analyzeLog(log) {
  const message = (log.message || '').toLowerCase();
  if (message.includes('malware') || message.includes('ransomware')) return 'CRITICAL';
  if (message.includes('failed login') && (log.count > 10 || Math.random() > 0.9)) return 'HIGH';
  if (message.includes('unauthorized')) return 'MEDIUM';
  if (message.includes('suspicious')) return 'LOW';
  return 'SAFE';
}

function classifyThreat(log) {
  const message = (log.message || '').toLowerCase();
  if (message.includes('malware')) return 'Malware Detection';
  if (message.includes('login')) return 'Brute Force Attack';
  if (message.includes('privilege')) return 'Privilege Escalation';
  if (message.includes('exfil')) return 'Data Exfiltration';
  return 'Suspicious Activity';
}

function mapTactic(log) {
  const message = (log.message || '').toLowerCase();
  if (message.includes('login')) return 'Initial Access';
  if (message.includes('privilege')) return 'Privilege Escalation';
  if (message.includes('network')) return 'Lateral Movement';
  return 'Discovery';
}

export default router;
