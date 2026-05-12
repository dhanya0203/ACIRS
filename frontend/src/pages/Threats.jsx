import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  HiOutlineShieldExclamation, 
  HiOutlineCheckCircle, 
  HiOutlineXCircle,
  HiOutlineLightningBolt,
  HiOutlineSearchCircle
} from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Threats = () => {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchThreats = async () => {
    try {
      const response = await axios.get('/api/threats');
      setThreats(response.data);
    } catch (error) {
      toast.error('Failed to fetch threats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchThreats();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/api/threats/${id}/status`, { status });
      toast.success(`Threat status updated to ${status}`);
      fetchThreats();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const startInvestigation = (threat) => {
    navigate('/investigation', { state: { threat } });
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toUpperCase()) {
      case 'CRITICAL': return 'text-red-500 border-red-500/30 bg-red-500/10';
      case 'HIGH': return 'text-orange-500 border-orange-500/30 bg-orange-500/10';
      case 'MEDIUM': return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
      case 'LOW': return 'text-blue-500 border-blue-500/30 bg-blue-500/10';
      default: return 'text-gray-400 border-gray-700 bg-gray-800/50';
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Threat Intelligence</h1>
        <p className="text-gray-400 mt-1">Manage and respond to detected security incidents</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {threats.map((threat) => (
          <motion.div 
            key={threat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`card flex flex-col md:flex-row gap-6 items-start md:items-center border-l-4 ${
              threat.severity === 'CRITICAL' ? 'border-l-red-500' : 
              threat.severity === 'HIGH' ? 'border-l-orange-500' : 'border-l-gray-700'
            }`}
          >
            <div className={`p-4 rounded-xl ${getSeverityColor(threat.severity)}`}>
              <HiOutlineShieldExclamation className="w-8 h-8" />
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">{threat.type}</h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getSeverityColor(threat.severity)}`}>
                  {threat.severity}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                  threat.status === 'OPEN' ? 'border-red-500/30 text-red-400 bg-red-500/5' : 
                  threat.status === 'IN_PROGRESS' ? 'border-yellow-500/30 text-yellow-400 bg-yellow-500/5' : 
                  'border-green-500/30 text-green-400 bg-green-500/5'
                }`}>
                  {threat.status}
                </span>
              </div>
              <p className="text-gray-400 text-sm">{threat.description}</p>
              <div className="flex gap-4 text-xs font-mono text-gray-500">
                <span>SRC: {threat.source_ip}</span>
                <span>DST: {threat.destination_ip}</span>
                <span>TACTIC: {threat.mitre_tactic}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => startInvestigation(threat)}
                className="p-2 bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500/20 transition-colors border border-blue-500/20"
                title="Investigate"
              >
                <HiOutlineSearchCircle className="w-6 h-6" />
              </button>
              {threat.status !== 'RESOLVED' && (
                <button 
                  onClick={() => updateStatus(threat.id, 'RESOLVED')}
                  className="p-2 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500/20 transition-colors border border-green-500/20"
                  title="Resolve"
                >
                  <HiOutlineCheckCircle className="w-6 h-6" />
                </button>
              )}
              <button 
                className="p-2 bg-purple-500/10 text-purple-400 rounded-lg hover:bg-purple-500/20 transition-colors border border-purple-500/20"
                title="Automated Response"
              >
                <HiOutlineLightningBolt className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        ))}

        {threats.length === 0 && !loading && (
          <div className="card text-center py-20 bg-gray-800/20 border-dashed">
            <HiOutlineCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold text-gray-400">All clear!</h3>
            <p className="text-gray-500">No active threats detected in the system.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Threats;
