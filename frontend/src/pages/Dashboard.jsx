import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  HiOutlineShieldCheck, 
  HiOutlineExclamation, 
  HiOutlineChip, 
  HiOutlineGlobe
} from 'react-icons/hi';
import StatCard from '../components/StatCard';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [threatData, setThreatData] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/admin/stats');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);

    // Mock chart data
    setThreatData([
      { name: '00:00', threats: 4, logs: 400 },
      { name: '04:00', threats: 7, logs: 800 },
      { name: '08:00', threats: 15, logs: 1200 },
      { name: '12:00', threats: 22, logs: 1500 },
      { name: '16:00', threats: 18, logs: 1100 },
      { name: '20:00', threats: 9, logs: 600 },
    ]);

    return () => clearInterval(interval);
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-white tracking-tight">Security Overview</h1>
        <p className="text-gray-400 mt-1">Real-time threat intelligence and system monitoring</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Logs" 
          value={stats?.totalLogs?.toLocaleString() || '0'} 
          icon={HiOutlineGlobe} 
          trend={12}
          color="blue"
        />
        <StatCard 
          title="Active Threats" 
          value={stats?.activeIncidents || '0'} 
          icon={HiOutlineShieldCheck} 
          trend={-5}
          color="red"
        />
        <StatCard 
          title="AI Accuracy" 
          value="98.4%" 
          icon={HiOutlineChip} 
          trend={1.2}
          color="purple"
        />
        <StatCard 
          title="System Health" 
          value={stats?.systemHealth || 'OK'} 
          icon={HiOutlineExclamation} 
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 card h-96"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">Threat Detection Timeline</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <span className="w-3 h-3 rounded-full bg-blue-500" /> Logs
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <span className="w-3 h-3 rounded-full bg-red-500" /> Threats
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={threatData}>
              <defs>
                <linearGradient id="colorLogs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
              <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} />
              <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="logs" stroke="#3b82f6" fillOpacity={1} fill="url(#colorLogs)" />
              <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card"
        >
          <h3 className="text-lg font-bold text-white mb-6">Threat Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Brute Force', value: 400 },
                  { name: 'Malware', value: 300 },
                  { name: 'Phishing', value: 300 },
                  { name: 'Exploit', value: 200 },
                ]}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {COLORS.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {[
              { name: 'Brute Force', color: 'bg-blue-500' },
              { name: 'Malware', color: 'bg-green-500' },
              { name: 'Phishing', color: 'bg-yellow-500' },
              { name: 'Exploit', color: 'bg-red-500' },
            ].map(item => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-gray-400">{item.name}</span>
                </div>
                <span className="text-white font-bold">{Math.floor(Math.random() * 50)}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
