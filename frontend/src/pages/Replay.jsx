import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HiOutlinePlay, 
  HiOutlinePause, 
  HiOutlineChevronLeft, 
  HiOutlineChevronRight,
  HiOutlineCubeTransparent
} from 'react-icons/hi';
import toast from 'react-hot-toast';

const Replay = () => {
  const [events, setEvents] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get('/api/logs');
        const logs = response.data.logs;
        if (logs.length > 0) {
          const replayRes = await axios.post('/api/replay/generate', { events: logs.slice(0, 10) });
          setEvents(replayRes.data.timeline);
        }
      } catch (error) {
        toast.error('Failed to load replay data');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= events.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, events]);

  const currentEvent = events[currentStep];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Attack Replay</h1>
          <p className="text-gray-400 mt-1">Visualize attack propagation across the network</p>
        </div>
        <div className="flex bg-acris-card border border-gray-800 rounded-xl p-1 gap-1">
          <button 
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            className="p-2 hover:bg-gray-800 rounded-lg text-white"
          >
            <HiOutlineChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 bg-acris-primary text-white rounded-lg shadow-lg shadow-blue-500/20"
          >
            {isPlaying ? <HiOutlinePause className="w-6 h-6" /> : <HiOutlinePlay className="w-6 h-6" />}
          </button>
          <button 
            onClick={() => setCurrentStep(Math.min(events.length - 1, currentStep + 1))}
            className="p-2 hover:bg-gray-800 rounded-lg text-white"
          >
            <HiOutlineChevronRight className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        <div className="lg:col-span-3 card relative overflow-hidden bg-black/40 border-gray-800/50 flex flex-col items-center justify-center">
          <div className="absolute inset-0 opacity-20 pointer-events-none" />
          
          {/* Visual Canvas Area */}
          <div className="relative w-full h-full flex items-center justify-center">
            <HiOutlineCubeTransparent className="w-64 h-64 text-acris-primary opacity-5 animate-pulse" />
            
            <AnimatePresence mode="wait">
              {currentEvent && (
                <motion.div 
                  key={currentStep}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.2, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-acris-primary/20 blur-3xl rounded-full" />
                    <div className="bg-acris-card border border-acris-primary/50 p-6 rounded-2xl shadow-2xl relative z-10 w-80 text-center">
                      <div className="text-xs font-bold text-acris-primary uppercase mb-2">Event Step {currentStep + 1}</div>
                      <div className="text-lg font-bold text-white mb-1">{currentEvent.action}</div>
                      <div className="text-sm text-gray-400 font-mono mb-4">{currentEvent.source}</div>
                      <div className="flex justify-center gap-4">
                        <div className="text-center">
                          <div className="text-[10px] text-gray-500 uppercase">Severity</div>
                          <div className="text-sm text-red-500 font-bold">{currentEvent.details.severity}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-[10px] text-gray-500 uppercase">Target IP</div>
                          <div className="text-sm text-white font-mono">{currentEvent.details.destination_ip || 'Internal'}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Simulated Grid/Network Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* Timeline Progress Bar */}
          <div className="absolute bottom-6 left-6 right-6 flex gap-1">
            {events.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= currentStep ? 'bg-acris-primary shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-gray-800'}`}
                style={{ opacity: i === currentStep ? 1 : 0.5 }}
              />
            ))}
          </div>
        </div>

        <div className="card space-y-6 overflow-y-auto">
          <h3 className="text-lg font-bold text-white border-b border-gray-800 pb-4">Event Flow</h3>
          <div className="space-y-4">
            {events.map((event, i) => (
              <div 
                key={i} 
                onClick={() => setCurrentStep(i)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  i === currentStep 
                    ? 'bg-acris-primary/10 border-acris-primary text-white shadow-lg shadow-blue-500/5' 
                    : 'bg-gray-800/30 border-gray-800 text-gray-400 hover:border-gray-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono opacity-50">{new Date(event.timestamp).toLocaleTimeString()}</span>
                  {i === currentStep && <div className="w-2 h-2 rounded-full bg-acris-primary animate-pulse" />}
                </div>
                <div className="text-xs font-bold truncate">{event.action}</div>
                <div className="text-[10px] opacity-60 truncate">{event.source}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Replay;
