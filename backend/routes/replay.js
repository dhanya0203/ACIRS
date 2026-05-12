import express from 'express';

const router = express.Router();

// Generate replay data
router.post('/generate', async (req, res) => {
  const { events } = req.body;
  
  if (!events || !Array.isArray(events)) {
    return res.status(400).json({ error: 'Events array is required' });
  }

  const replayData = {
    timeline: generateTimeline(events),
    animation: generateAnimationSteps(events),
    nodes: generateNodeMap(events),
    edges: generateConnections(events),
    summary: generateReplaySummary(events)
  };
  
  res.json(replayData);
});

function generateTimeline(events) {
  return [...events].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .map((event, index) => ({
      step: index + 1,
      timestamp: event.timestamp,
      action: event.action || event.message,
      source: event.source,
      details: event
    }));
}

function generateAnimationSteps(events) {
  const steps = [];
  const positions = [
    { x: 100, y: 200 }, { x: 300, y: 100 }, { x: 500, y: 250 },
    { x: 700, y: 150 }, { x: 900, y: 300 }, { x: 1100, y: 200 }
  ];
  
  events.forEach((event, index) => {
    steps.push({
      step: index + 1,
      position: positions[index % positions.length],
      event: event,
      duration: 2000
    });
  });
  
  return steps;
}

function generateNodeMap(events) {
  const nodes = new Set();
  events.forEach(event => {
    if (event.source_ip) nodes.add(event.source_ip);
    if (event.destination_ip) nodes.add(event.destination_ip);
    if (event.hostname) nodes.add(event.hostname);
  });
  
  const nodeList = Array.from(nodes).map(node => ({
    id: node,
    label: node,
    type: node.includes('.') ? 'ip' : 'host'
  }));

  if (nodeList.length === 0) {
    nodeList.push({ id: 'internet', label: 'Internet', type: 'cloud' });
    nodeList.push({ id: 'internal', label: 'Internal Network', type: 'network' });
  }

  return nodeList;
}

function generateConnections(events) {
  const connections = [];
  events.forEach(event => {
    if (event.source_ip && event.destination_ip) {
      connections.push({
        from: event.source_ip,
        to: event.destination_ip,
        type: 'network',
        timestamp: event.timestamp
      });
    }
  });
  return connections;
}

function generateReplaySummary(events) {
  return {
    totalEvents: events.length,
    duration: events.length > 1 
      ? new Date(events[events.length - 1].timestamp) - new Date(events[0].timestamp)
      : 0,
    attackType: determineAttackType(events),
    severity: calculateSeverity(events)
  };
}

function determineAttackType(events) {
  const types = events.map(e => (e.type || '').toLowerCase());
  if (types.includes('malware')) return 'Malware Infection';
  if (types.includes('brute_force')) return 'Brute Force Attack';
  if (types.includes('phishing')) return 'Phishing Attack';
  if (types.includes('privilege_escalation')) return 'Privilege Escalation';
  return 'Multi-stage Attack';
}

function calculateSeverity(events) {
  let score = 0;
  events.forEach(event => {
    if (event.severity === 'CRITICAL') score += 4;
    else if (event.severity === 'HIGH') score += 3;
    else if (event.severity === 'MEDIUM') score += 2;
    else if (event.severity === 'LOW') score += 1;
  });
  
  if (score > 20) return 'CRITICAL';
  if (score > 10) return 'HIGH';
  if (score > 5) return 'MEDIUM';
  return 'LOW';
}

export default router;
