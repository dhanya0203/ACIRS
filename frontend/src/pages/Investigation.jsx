import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  HiOutlineChatAlt, 
  HiOutlinePaperClip, 
  HiOutlineSave,
  HiOutlineTerminal,
  HiOutlineChip
} from 'react-icons/hi';
import toast from 'react-hot-toast';

const Investigation = () => {
  const location = useLocation();
  const [threat, setThreat] = useState(location.state?.threat || null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [notes, setNotes] = useState('');

  const runAiAnalysis = async () => {
    if (!threat) return;
    setAnalyzing(true);
    try {
      const response = await axios.post('/api/ai/detect', { logs: [threat] });
      setAiAnalysis(response.data);
      toast.success('AI Analysis complete');
    } catch (error) {
      toast.error('AI Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  useEffect(() => {
    if (threat && !aiAnalysis) {
      runAiAnalysis();
    }
  }, [threat]);

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Forensic Investigation</h1>
          <p className="text-gray-400 mt-1">Deep analysis of security incidents using AI</p>
        </div>
        {threat && (
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-gray-800 rounded-lg text-sm text-gray-400 border border-gray-700">
              ID: {threat.id.toString().slice(-8)}
            </span>
          </div>
        )}
      </header>

      {!threat ? (
        <div className="card text-center py-20">
          <HiOutlineTerminal className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-400">No active investigation</h3>
          <p className="text-gray-500 mt-2">Select a threat from the Threats page to begin forensics.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <section className="card">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <HiOutlineChip className="text-acris-primary" />
                AI Incident Insight
              </h3>
              {analyzing ? (
                <div className="flex flex-col items-center py-10 space-y-4">
                  <div className="w-12 h-12 border-4 border-acris-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-gray-400 animate-pulse">Analyzing attack patterns...</p>
                </div>
              ) : aiAnalysis ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                    <p className="text-white leading-relaxed">
                      AI has identified this as a <span className="text-acris-primary font-bold">potential {threat.type}</span>. 
                      Confidence score: <span className="text-green-500 font-bold">{(aiAnalysis.anomalies[0]?.confidence * 100).toFixed(1)}%</span>.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-gray-500 uppercase">MITRE Mapping</h4>
                      {aiAnalysis.mitreMapping.map((m, i) => (
                        <div key={i} className="text-xs p-2 bg-gray-800/50 rounded border border-gray-700">
                          <span className="text-blue-400 font-bold">{m.tactic}</span>: {m.technique} ({m.id})
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-gray-500 uppercase">Detected IOCs</h4>
                      <div className="flex flex-wrap gap-2">
                        {aiAnalysis.iocs.ip_addresses.map((ip, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 bg-red-500/10 text-red-400 rounded border border-red-500/20">
                            IP: {ip}
                          </span>
                        ))}
                        {aiAnalysis.iocs.domains.map((d, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 bg-purple-500/10 text-purple-400 rounded border border-purple-500/20">
                            DNS: {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </section>

            <section className="card">
              <h3 className="text-lg font-bold text-white mb-4">Investigation Timeline</h3>
              <div className="relative pl-6 space-y-8 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-800">
                <div className="relative">
                  <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-acris-primary border-4 border-gray-900 shadow-lg shadow-blue-500/20" />
                  <p className="text-xs text-gray-500 font-mono">{new Date(threat.timestamp).toLocaleString()}</p>
                  <p className="text-white font-medium">Initial Detection</p>
                  <p className="text-sm text-gray-400">{threat.description}</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[30px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-gray-900" />
                  <p className="text-xs text-gray-500 font-mono">{new Date().toLocaleString()}</p>
                  <p className="text-white font-medium">AI Analysis Triggered</p>
                  <p className="text-sm text-gray-400">Automated patterns check across MITRE ATT&CK framework</p>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <HiOutlineChatAlt />
                Case Notes
              </h3>
              <textarea 
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-acris-primary min-h-[200px]"
                placeholder="Enter investigation notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <button className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
                <HiOutlineSave className="w-5 h-5" />
                Save Findings
              </button>
            </div>

            <div className="card">
              <h3 className="text-lg font-bold text-white mb-4">Evidence Attachments</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-xl border border-gray-700">
                  <div className="flex items-center gap-3">
                    <HiOutlinePaperClip className="text-gray-500" />
                    <span className="text-sm text-gray-300">pcap_dump_2201.zip</span>
                  </div>
                  <span className="text-xs text-gray-500">2.4 MB</span>
                </div>
                <button className="w-full py-3 border-2 border-dashed border-gray-700 rounded-xl text-gray-500 text-sm hover:border-acris-primary hover:text-acris-primary transition-colors">
                  + Add Artifact
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Investigation;
