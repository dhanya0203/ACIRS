import express from 'express';

const router = express.Router();

// Generate incident report
router.post('/incident', async (req, res) => {
  const { incident, threats, timeline } = req.body;
  
  const report = {
    id: `INC-${Date.now()}`,
    generatedAt: new Date().toISOString(),
    summary: generateIncidentSummary(incident || {}, threats || []),
    findings: generateFindings(threats || []),
    timeline: timeline || [],
    mitreMapping: generateMITREMapping(threats || []),
    recommendations: generateRecommendations(threats || []),
    rawData: { incident, threats }
  };
  
  res.json(report);
});

// Generate executive summary
router.post('/executive', async (req, res) => {
  const { incidents, timeRange } = req.body;
  
  const summary = {
    period: timeRange || 'Last 30 Days',
    totalIncidents: (incidents || []).length,
    severityBreakdown: {
      critical: (incidents || []).filter(i => i.severity === 'CRITICAL').length,
      high: (incidents || []).filter(i => i.severity === 'HIGH').length,
      medium: (incidents || []).filter(i => i.severity === 'MEDIUM').length,
      low: (incidents || []).filter(i => i.severity === 'LOW').length
    },
    topThreats: getTopThreats(incidents || []),
    responseMetrics: calculateResponseMetrics(incidents || []),
    recommendations: getExecutiveRecommendations(incidents || [])
  };
  
  res.json(summary);
});

function generateIncidentSummary(incident, threats) {
  return `A security incident was detected involving ${threats.length} distinct threats. ` +
         `The incident severity is rated as ${incident.severity || 'MEDIUM'}. ` +
         `Immediate investigation is ${incident.severity === 'CRITICAL' ? 'required' : 'recommended'}.`;
}

function generateFindings(threats) {
  return threats.map(threat => ({
    timestamp: threat.timestamp,
    finding: threat.description,
    evidence: `Source IP: ${threat.source_ip}, Destination: ${threat.destination_ip}`,
    confidence: 'HIGH'
  }));
}

function generateMITREMapping(threats) {
  const tactics = {};
  threats.forEach(threat => {
    const tactic = threat.mitre_tactic || 'Unknown';
    tactics[tactic] = (tactics[tactic] || 0) + 1;
  });
  
  return Object.entries(tactics).map(([tactic, count]) => ({
    tactic,
    technique: getTechniqueForTactic(tactic),
    count
  }));
}

function getTechniqueForTactic(tactic) {
  const mapping = {
    'Initial Access': 'T1566 - Phishing',
    'Execution': 'T1059 - Command and Scripting Interpreter',
    'Persistence': 'T1547 - Boot or Logon Autostart Execution',
    'Privilege Escalation': 'T1068 - Exploitation for Privilege Escalation',
    'Defense Evasion': 'T1070 - Indicator Removal',
    'Credential Access': 'T1110 - Brute Force',
    'Discovery': 'T1083 - File and Directory Discovery',
    'Lateral Movement': 'T1021 - Remote Services',
    'Collection': 'T1119 - Automated Collection',
    'Exfiltration': 'T1041 - Exfiltration Over C2 Channel'
  };
  return mapping[tactic] || 'T1078 - Valid Accounts';
}

function generateRecommendations(threats) {
  const recs = new Set();
  threats.forEach(threat => {
    if (threat.type === 'Brute Force Attack') recs.add('Implement account lockout policies and MFA');
    if (threat.type === 'Malware Detection') recs.add('Run full system antivirus scan');
    if (threat.type === 'Privilege Escalation') recs.add('Review and audit privileged accounts');
    recs.add('Monitor for additional suspicious activity');
  });
  
  return Array.from(recs);
}

function getTopThreats(incidents) {
  const threatCount = {};
  incidents.forEach(i => {
    threatCount[i.type] = (threatCount[i.type] || 0) + 1;
  });
  
  return Object.entries(threatCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([type, count]) => ({ type, count }));
}

function calculateResponseMetrics(incidents) {
  const resolved = incidents.filter(i => i.status === 'RESOLVED');
  const avgTime = resolved.length > 0 
    ? resolved.reduce((sum, i) => sum + (new Date(i.resolved_at) - new Date(i.timestamp)), 0) / resolved.length
    : 0;
  
  return {
    resolvedCount: resolved.length,
    averageResponseTime: avgTime,
    openIncidents: incidents.filter(i => i.status === 'OPEN').length
  };
}

function getExecutiveRecommendations(incidents) {
  return [
    'Increase security awareness training for employees',
    'Review and update incident response procedures',
    'Consider additional security tooling for threat detection',
    'Schedule regular security assessments'
  ];
}

export default router;
