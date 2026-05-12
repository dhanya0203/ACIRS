// Mock ML Service for Threat Detection and Classification

export async function analyzeThreats(logs) {
  // Simulate heavy computation
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return logs.map(log => {
    const score = Math.random();
    return {
      logId: log.id,
      threatScore: score,
      isThreat: score > 0.8,
      suggestedTactic: score > 0.8 ? 'Initial Access' : 'None'
    };
  });
}

export async function classifyAttackType(event) {
  const types = [
    'Brute Force',
    'SQL Injection',
    'Cross-Site Scripting',
    'DDoS',
    'Malware Infection',
    'Phishing',
    'Privilege Escalation'
  ];
  
  return {
    type: types[Math.floor(Math.random() * types.length)],
    confidence: Math.random() * 0.4 + 0.6
  };
}

export async function extractIOCs(logs) {
  const ipRegex = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g;
  const domainRegex = /[a-zA-Z0-9][a-zA-Z0-9-]{1,63}\.[a-zA-Z]{2,}/g;
  
  const ips = new Set();
  const domains = new Set();
  
  logs.forEach(log => {
    const content = typeof log === 'string' ? log : JSON.stringify(log);
    const foundIPs = content.match(ipRegex) || [];
    const foundDomains = content.match(domainRegex) || [];
    foundIPs.forEach(ip => ips.add(ip));
    foundDomains.forEach(domain => domains.add(domain));
  });
  
  return {
    ip_addresses: Array.from(ips),
    domains: Array.from(domains),
    hashes: ['e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
    file_paths: ['/etc/passwd', 'C:\\Windows\\System32\\cmd.exe']
  };
}
