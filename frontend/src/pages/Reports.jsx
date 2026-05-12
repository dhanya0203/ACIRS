import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  HiOutlineDocumentDownload, 
  HiOutlineDocumentText, 
  HiOutlinePresentationChartLine,
  HiOutlineClipboardList,
  HiOutlinePrinter
} from 'react-icons/hi';
import toast from 'react-hot-toast';

const Reports = () => {
  const [generating, setGenerating] = useState(false);
  const [report, setReport] = useState(null);

  const generateReport = async (type) => {
    setGenerating(true);
    setReport(null);
    try {
      const endpoint = type === 'incident' ? '/api/reports/incident' : '/api/reports/executive';
      const data = type === 'incident' ? { incident: {}, threats: [], timeline: [] } : { incidents: [], timeRange: 'Last 30 Days' };
      
      const response = await axios.post(endpoint, data);
      setReport({ type, data: response.data });
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} report generated`);
    } catch (error) {
      toast.error('Failed to generate report');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Security Reporting</h1>
        <p className="text-gray-400 mt-1">Generate compliance and investigation reports</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <button 
          onClick={() => generateReport('executive')}
          className="card hover:border-acris-primary transition-all group text-left"
        >
          <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform">
            <HiOutlinePresentationChartLine className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">Executive Summary</h3>
          <p className="text-sm text-gray-400">High-level security posture overview for stakeholders.</p>
        </button>

        <button 
          onClick={() => generateReport('incident')}
          className="card hover:border-acris-primary transition-all group text-left"
        >
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform">
            <HiOutlineDocumentText className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">Incident Report</h3>
          <p className="text-sm text-gray-400">Detailed forensic analysis for specific detections.</p>
        </button>

        <button className="card hover:border-acris-primary transition-all group text-left opacity-50 cursor-not-allowed">
          <div className="p-3 bg-green-500/10 text-green-500 rounded-lg w-fit mb-4">
            <HiOutlineClipboardList className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">Compliance Audit</h3>
          <p className="text-sm text-gray-400">Automated reports for SOC2, HIPAA, and GDPR.</p>
        </button>

        <div className="card bg-acris-primary/10 border-acris-primary/30 flex flex-col justify-center items-center text-center p-8">
          <h3 className="text-white font-bold mb-2">Custom Report?</h3>
          <p className="text-xs text-gray-400 mb-4">Tailor reports to your specific organizational needs.</p>
          <button className="btn-primary w-full text-xs">Configure Wizard</button>
        </div>
      </div>

      {generating && (
        <div className="card py-20 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-acris-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400">Compiling data and generating visualizations...</p>
        </div>
      )}

      {report && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card !p-0 overflow-hidden"
        >
          <div className="p-6 bg-gray-800/50 border-b border-gray-700 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-bold text-white">{report.type === 'executive' ? 'Executive Security Summary' : 'Detailed Incident Analysis'}</h2>
              <p className="text-sm text-gray-400">Report ID: {report.data.id || 'N/A'}</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition-colors">
                <HiOutlinePrinter className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-acris-primary text-white rounded hover:bg-blue-600 transition-colors font-bold text-sm">
                <HiOutlineDocumentDownload className="w-5 h-5" />
                Download PDF
              </button>
            </div>
          </div>
          
          <div className="p-8 space-y-8 max-w-4xl mx-auto">
            <section>
              <h3 className="text-lg font-bold text-acris-primary mb-3 border-b border-gray-800 pb-2">1. Overview</h3>
              <p className="text-gray-300 leading-relaxed">
                {report.data.summary || 'This report provides a comprehensive overview of the security landscape within the monitored environment. No critical anomalies detected in the provided timeframe.'}
              </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-acris-primary mb-3 border-b border-gray-800 pb-2">2. Findings</h3>
                <ul className="space-y-3">
                  {(report.data.findings || []).map((f, i) => (
                    <li key={i} className="text-sm text-gray-400 border-l-2 border-acris-primary pl-4 py-1">
                      <span className="text-white font-medium block">{f.finding}</span>
                      {f.evidence}
                    </li>
                  ))}
                  {(!report.data.findings || report.data.findings.length === 0) && (
                    <li className="text-sm text-gray-500 italic">No significant findings recorded for this period.</li>
                  )}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-acris-primary mb-3 border-b border-gray-800 pb-2">3. Recommendations</h3>
                <ul className="space-y-3">
                  {(report.data.recommendations || []).map((r, i) => (
                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                      <span className="text-acris-success mt-1">✓</span>
                      {r}
                    </li>
                  ))}
                  {(!report.data.recommendations || report.data.recommendations.length === 0) && (
                    <li className="text-sm text-gray-500 italic">Continue current security monitoring protocols.</li>
                  )}
                </ul>
              </div>
            </section>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Reports;
