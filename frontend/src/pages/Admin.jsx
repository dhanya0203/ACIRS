import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  HiOutlineServer, 
  HiOutlineUserGroup, 
  HiOutlineAdjustments,
  HiOutlineTerminal,
  HiOutlineStatusOnline
} from 'react-icons/hi';
import toast from 'react-hot-toast';

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [sysLogs, setSysLogs] = useState([]);
  const [config, setConfig] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, usersRes, logsRes, configRes] = await Promise.all([
          axios.get('/api/admin/stats'),
          axios.get('/api/admin/users'),
          axios.get('/api/admin/system-logs'),
          axios.get('/api/admin/config')
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data);
        setSysLogs(logsRes.data);
        setConfig(configRes.data);
      } catch (error) {
        toast.error('Failed to load admin data');
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">System Administration</h1>
        <p className="text-gray-400 mt-1">Manage system configurations and monitor platform health</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <HiOutlineStatusOnline className="text-green-500" />
              System Resources
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-2 font-bold uppercase">
                  <span>CPU Usage</span>
                  <span>{stats?.cpuUsage?.toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stats?.cpuUsage || 0}%` }}
                    className="h-full bg-acris-primary"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-2 font-bold uppercase">
                  <span>Memory Usage</span>
                  <span>{stats?.memoryUsage?.toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stats?.memoryUsage || 0}%` }}
                    className="h-full bg-purple-500"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-2 font-bold uppercase">
                  <span>Uptime</span>
                  <span>{(stats?.uptime / 3600).toFixed(1)} hrs</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    className="h-full bg-green-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <HiOutlineUserGroup />
              User Management
            </h3>
            <div className="space-y-4">
              {users.map(user => (
                <div key={user.id} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center font-bold text-white uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20 font-bold uppercase">
                      {user.role}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <HiOutlineAdjustments />
              Quick Config
            </h3>
            <div className="space-y-4">
              {[
                { label: 'AI Engine', enabled: config?.aiEnabled },
                { label: 'Real-time Feed', enabled: config?.realTimeMonitoring },
                { label: 'Auto Response', enabled: config?.autoResponse }
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{item.label}</span>
                  <div className={`w-12 h-6 rounded-full relative transition-colors ${item.enabled ? 'bg-acris-primary' : 'bg-gray-700'}`}>
                    <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${item.enabled ? 'right-1' : 'left-1'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <HiOutlineTerminal />
              System Events
            </h3>
            <div className="space-y-4 font-mono">
              {sysLogs.map((log, i) => (
                <div key={i} className="text-[10px] border-b border-gray-800 pb-2 last:border-0">
                  <span className="text-gray-500 block mb-1">{new Date(log.timestamp).toLocaleTimeString()}</span>
                  <span className={log.level === 'WARNING' ? 'text-yellow-500' : 'text-acris-primary'}>[{log.level}]</span> {log.message}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Admin;
