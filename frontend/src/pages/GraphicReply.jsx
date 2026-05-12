import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineLightningBolt, HiOutlineShieldCheck, HiOutlineExclamationCircle, HiOutlineCube } from 'react-icons/hi';
import toast from 'react-hot-toast';

const CanvasAnimation = ({ mood, action }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 2,
        speedY: (Math.random() - 0.5) * 2,
        color: mood === 'danger' ? '#ef4444' : mood === 'discovery' ? '#3b82f6' : mood === 'success' ? '#10b981' : '#f59e0b'
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.speedX * (mood === 'danger' ? 3 : 1);
        p.y += p.speedY * (mood === 'danger' ? 3 : 1);

        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (mood === 'discovery') {
          particles.forEach(p2 => {
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 50) {
              ctx.strokeStyle = p.color;
              ctx.globalAlpha = 0.1;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });
        }
      });

      if (mood === 'danger' && Math.random() > 0.9) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.1)';
        ctx.fillRect(0, Math.random() * canvas.height, canvas.width, 20);
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [mood]);

  return <canvas ref={canvasRef} width={800} height={450} className="absolute inset-0 w-full h-full pointer-events-none z-20" />;
};

const GraphicReply = () => {
  const [scenario, setScenario] = useState('');
  const [loading, setLoading] = useState(false);
  const [visualData, setVisualData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!scenario.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post('/api/ai/graphic-reply', { scenario });
      // Ensure analysis exists in the response
      const data = response.data;
      if (!data.analysis) {
        data.analysis = { action: 'PROCESSING', status: 'ACTIVE' };
      }
      setVisualData(data);
      setScenario('');
    } catch (error) {
      toast.error('AI failed to visualize scenario');
    } finally {
      setLoading(false);
    }
  };

  const getMoodColors = (mood) => {
    switch (mood) {
      case 'danger': return 'from-red-900/40 via-black to-black';
      case 'discovery': return 'from-blue-900/40 via-black to-black';
      case 'success': return 'from-green-900/40 via-black to-black';
      case 'warning': return 'from-orange-900/40 via-black to-black';
      default: return 'from-gray-900/40 via-black to-black';
    }
  };

  const getMoodIcon = (mood) => {
    switch (mood) {
      case 'danger': return <HiOutlineLightningBolt className="w-8 h-8 text-red-500" />;
      case 'discovery': return <HiOutlineSparkles className="w-8 h-8 text-blue-500" />;
      case 'success': return <HiOutlineShieldCheck className="w-8 h-8 text-green-500" />;
      case 'warning': return <HiOutlineExclamationCircle className="w-8 h-8 text-orange-500" />;
      default: return <HiOutlineSparkles className="w-8 h-8 text-acris-primary" />;
    }
  };

  return (
    <div className={`h-[calc(100vh-120px)] flex flex-col transition-all duration-1000 overflow-hidden relative rounded-3xl border border-gray-800 bg-gradient-to-b ${visualData ? getMoodColors(visualData.mood) : 'from-gray-900 to-black'}`}>
      
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-5">
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="flex-1 relative flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          {!visualData && !loading && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center z-10"
            >
              <div className="w-24 h-24 bg-acris-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-acris-primary/30">
                <HiOutlineCube className="w-12 h-12 text-acris-primary animate-spin-slow" />
              </div>
              <h2 className="text-4xl font-black text-white mb-2 tracking-tighter">GRAPHIC INTELLIGENCE</h2>
              <p className="text-gray-500 max-w-sm mx-auto uppercase text-[10px] tracking-[0.4em]">Autonomous Visual Generation Engine</p>
            </motion.div>
          )}

          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center z-10"
            >
              <div className="w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-full bg-acris-primary shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                />
              </div>
              <p className="mt-4 text-[10px] text-acris-primary font-mono tracking-widest uppercase">Analyzing Neural Patterns...</p>
            </motion.div>
          )}

          {visualData && !loading && (
            <motion.div 
              key={visualData.visualPrompt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full relative flex items-center justify-center"
            >
              <div className="relative group max-w-5xl w-full aspect-video rounded-2xl overflow-hidden border border-white/5 bg-black">
                <img 
                  src={`https://image.pollinations.ai/prompt/${visualData.visualPrompt},cinematic+animation,dynamic+motion,high+resolution?width=1280&height=720&nologo=true&seed=${Date.now()}`} 
                  alt="AI Render"
                  className="w-full h-full object-cover opacity-60"
                />
                <CanvasAnimation mood={visualData.mood} action={visualData.analysis?.action} />

                <div className="absolute top-6 left-6 flex flex-col gap-2 z-30">
                  <div className="bg-black/80 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-lg flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full animate-pulse ${visualData.mood === 'danger' ? 'bg-red-500' : 'bg-green-500'}`} />
                    <span className="text-[11px] font-mono font-bold text-white tracking-widest">{visualData.analysis?.action || 'PROCESSING'}</span>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/5 px-4 py-1.5 rounded-lg flex items-center gap-3">
                    <span className="text-[10px] font-mono text-gray-400">STATUS: {visualData.analysis?.status || 'ACTIVE'}</span>
                  </div>
                </div>

                <div className="absolute bottom-6 right-6 flex flex-col items-end gap-2 z-30">
                  <div className="text-[10px] font-mono text-acris-primary mb-2 opacity-50">HEURISTIC ANALYSIS // STAGE_0{visualData.mood === 'danger' ? '4' : '1'}</div>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ height: [10, Math.random() * 30 + 10, 10] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        className={`w-1 rounded-full ${visualData.mood === 'danger' ? 'bg-red-500' : 'bg-blue-500'}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black to-transparent z-30">
                  <div className="flex items-end justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl">
                        {getMoodIcon(visualData.mood)}
                      </div>
                      <div>
                        <h3 className="text-3xl font-black text-white tracking-tighter leading-none mb-1">INTELLIGENCE REPORT</h3>
                        <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">{visualData.caption}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-gray-600 mb-1 tracking-widest">ENCRYPTION_LAYER: AES-256</div>
                      <div className="text-[10px] font-mono text-gray-600 tracking-widest">TIMESTAMP: {new Date().toLocaleTimeString()}</div>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border-[20px] border-black/20 pointer-events-none" />
                <div className="absolute inset-4 border border-white/5 rounded-xl pointer-events-none" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-10 relative z-40 bg-black/50 backdrop-blur-md border-t border-gray-800">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-acris-primary/20 to-purple-500/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <input 
            type="text"
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            disabled={loading}
            placeholder="EXECUTE SCENARIO COMMAND (e.g. 'Ransomware deployment analysis')..."
            className="relative w-full bg-black/80 border border-gray-700 rounded-2xl py-6 px-10 text-white placeholder-gray-600 focus:outline-none focus:border-acris-primary transition-all font-mono text-sm tracking-widest"
          />
          <button 
            type="submit"
            disabled={loading || !scenario.trim()}
            className="absolute right-4 top-4 bottom-4 bg-acris-primary text-white px-8 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'ANALYZING...' : 'INITIALIZE'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default GraphicReply;
