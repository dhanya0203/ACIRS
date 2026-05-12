import { analyzeThreats, classifyAttackType, extractIOCs } from './mlService.js';

// Mock AI Service - Replace with actual ML models
export async function analyzeLogsWithAI(logs) {
  // Simulate AI analysis
  const suspiciousEvents = logs.filter(log => 
    log.message?.toLowerCase().includes('failed') ||
    log.message?.toLowerCase().includes('unauthorized') ||
    log.message?.toLowerCase().includes('malware')
  );
  
  return {
    threatLevel: suspiciousEvents.length > 10 ? 'CRITICAL' : suspiciousEvents.length > 5 ? 'HIGH' : 'MEDIUM',
    suspiciousCount: suspiciousEvents.length,
    anomalies: suspiciousEvents.map(event => ({
      timestamp: event.timestamp,
      source: event.source,
      description: event.message,
      confidence: Math.random() * 0.5 + 0.5
    })),
    mitreMapping: mapToMITRE(suspiciousEvents),
    iocs: await extractIOCs(logs)
  };
}

export async function generateAttackStory(events) {
  const timeline = events.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  
  const story = {
    title: "Security Incident Analysis",
    summary: `A ${events.length}-event security incident was detected involving multiple suspicious activities.`,
    timeline: timeline.map(event => ({
      time: event.timestamp,
      action: event.action || event.message,
      severity: event.severity || 'MEDIUM'
    })),
    narrative: generateNarrative(timeline),
    recommendations: [
      "Review affected systems for persistence mechanisms",
      "Reset compromised credentials",
      "Update firewall rules to block malicious IPs",
      "Run full antivirus scan on affected endpoints"
    ]
  };
  
  return story;
}

export async function predictThreats(historicalData) {
  return {
    predictions: [
      { threat: "Ransomware Attack", probability: 0.23, timeframe: "Next 7 days" },
      { threat: "Phishing Campaign", probability: 0.45, timeframe: "Next 24 hours" },
      { threat: "Insider Threat", probability: 0.12, timeframe: "Next 30 days" }
    ],
    highRiskSystems: ["Web Server", "Database Server", "Domain Controller"],
    recommendedActions: [
      "Enable additional logging on critical systems",
      "Review privileged access",
      "Update threat intelligence feeds"
    ]
  };
}

function mapToMITRE(events) {
  return events.map(event => ({
    tactic: getMITRETactic(event),
    technique: getMITRETechnique(event),
    id: getMITREID(event)
  }));
}

function getMITRETactic(event) {
  const message = event.message?.toLowerCase() || '';
  if (message.includes('login') || message.includes('auth')) return 'Initial Access';
  if (message.includes('admin') || message.includes('privilege')) return 'Privilege Escalation';
  if (message.includes('network') || message.includes('connection')) return 'Lateral Movement';
  if (message.includes('file') && message.includes('transfer')) return 'Exfiltration';
  return 'Discovery';
}

function getMITRETechnique(event) {
  const message = event.message?.toLowerCase() || '';
  if (message.includes('brute')) return 'Brute Force';
  if (message.includes('phish')) return 'Phishing';
  if (message.includes('exploit')) return 'Exploit Public-Facing Application';
  return 'T1078'; // Valid Accounts
}

function getMITREID(event) {
  const message = event.message?.toLowerCase() || '';
  if (message.includes('brute')) return 'T1110';
  if (message.includes('phish')) return 'T1566';
  if (message.includes('exploit')) return 'T1190';
  return 'T1078';
}

function generateNarrative(timeline) {
  if (timeline.length === 0) return "No significant events detected.";
  
  const firstEvent = timeline[0];
  const lastEvent = timeline[timeline.length - 1];
  
  return `The attack began at ${firstEvent.timestamp} with ${firstEvent.action}. ` +
         `Over the next ${timeline.length} events, the attacker performed various malicious activities. ` +
         `The incident concluded at ${lastEvent.timestamp}.`;
}

export async function processGraphicScenario(text) {
  const scenario = text.toLowerCase();
  let mood = 'info';
  let visualType = 'animation';
  let visualPrompt = `Futuristic cyber security interface, high fidelity, 8k, cinematic lighting, ${text}`;

  // Analyze prompt for specific actions
  const analysis = {
    action: 'MONITORING',
    target: 'NETWORK',
    status: 'ACTIVE'
  };

  if (scenario.includes('attack') || scenario.includes('ddos') || scenario.includes('malware') || scenario.includes('breach')) {
    mood = 'danger';
    analysis.action = 'INTRUSION_DETECTED';
    analysis.status = 'CRITICAL';
    visualPrompt = `Cyber attack in progress, digital red alert, glowing data streams, dark futuristic hacking scene, animated glitches, ${text}`;
  } else if (scenario.includes('scan') || scenario.includes('find') || scenario.includes('detect')) {
    mood = 'discovery';
    analysis.action = 'SCANNING_ENVIRONMENT';
    analysis.status = 'SEARCHING';
    visualPrompt = `Searching for threats, holographic digital scanner, blue glowing network nodes, futuristic forensic analysis, orbital camera motion, ${text}`;
  } else if (scenario.includes('protect') || scenario.includes('shield') || scenario.includes('secure') || scenario.includes('firewall')) {
    mood = 'success';
    analysis.action = 'PROTOCOL_SECURED';
    analysis.status = 'IMPERMEABLE';
    visualPrompt = `Digital shield activation, secure golden holographic lock, impenetrable firewall, futuristic cybersecurity protection, energy waves, ${text}`;
  } else if (scenario.includes('brute') || scenario.includes('login') || scenario.includes('auth')) {
    mood = 'warning';
    analysis.action = 'AUTH_CHALLENGE';
    analysis.status = 'SUSPICIOUS';
    visualPrompt = `Brute force login attempt, digital locks breaking, matrix code background, orange glowing alerts, ${text}`;
  }

  return {
    mood,
    analysis,
    visualPrompt: visualPrompt.replace(/\s+/g, '+'),
    caption: `AI Graphic Intel // Ref: ${text.substring(0, 40)}...`
  };
}
