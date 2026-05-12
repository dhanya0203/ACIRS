import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlineSearch, 
  HiOutlineFilter, 
  HiOutlinePlay, 
  HiOutlineUpload,
  HiOutlineRefresh
} from 'react-icons/hi';
import toast from 'react-hot-toast';

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);

  const fetchLogs = async () => {
    try {
      const response = await axios.get('/api/logs', {
        params: { severity: severityFilter }
      });
      setLogs(response.data.logs);
    } catch (error) {
      toast.error('Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [severityFilter]);

  const simulateLogs = async () => {
    setIsSimulating(true);
    try {
      const response = await axios.post('/api/logs/simulate', { count: 10 });
      toast.success(`${response.data.count} logs simulated`);
      fetchLogs();
    } catch (error) {
      toast.error('Simulation failed');
    } finally {
      setIsSimulating(false);
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'CRITICAL': return 'status-critical';
      case 'ERROR': return 'status-high';
      case 'WARNING': return 'status-medium';
      case 'INFO': return 'status-low';
      default: return 'bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs';
    }
  };

  const filteredLogs = logs.filter(log => 
    log.message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.source?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Activity Logs</h1>
          <p className="text-gray-400 mt-1">Monitor all system events in real-time</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={simulateLogs}
            disabled={isSimulating}
            className="btn-primary flex items-center gap-2"
          >
            <HiOutlinePlay className={`w-5 h-5 ${isSimulating ? 'animate-spin' : ''}`} />
            Simulate Attack
          </button>
          <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-all border border-gray-700 flex items-center gap-2">
            <HiOutlineUpload className="w-5 h-5" />
            Upload CSV
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative col-span-2">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search by message, source, or action..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-acris-card border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-acris-primary transition-colors shadow-xl"
          />
        </div>
        <div className="relative">
          <HiOutlineFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <select 
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="w-full bg-acris-card border border-gray-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-acris-primary appearance-none transition-colors shadow-xl"
          >
            <option value="">All Severities</option>
            <option value="INFO">Info</option>
            <option value="WARNING">Warning</option>
            <option value="ERROR">Error</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-800/50 text-gray-400 text-xs uppercase font-bold tracking-widest border-b border-gray-800">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Source</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              <AnimatePresence>
                {filteredLogs.map((log) => (
                  <motion.tr 
                    key={log.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-gray-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-mono text-blue-400">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={getSeverityClass(log.severity)}>
                        {log.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-300">{log.source}</td>
                    <td className="px-6 py-4 text-sm font-medium text-white">{log.action}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 truncate max-w-xs">{log.message}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
              {filteredLogs.length === 0 && !loading && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500 italic">
                    No logs found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Logs;
