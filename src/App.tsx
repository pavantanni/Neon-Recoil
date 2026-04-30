import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Activity, Music as MusicIcon } from 'lucide-react';

export default function App() {
  return (
    <div id="app-root" className="h-screen w-screen bg-bg-dark flex items-center justify-center p-6 overflow-hidden">
      <div className="scanline" />
      
      <div className="w-full max-w-[1280px] h-full max-h-[850px] flex flex-col gap-6 relative z-10">
        
        {/* Header Section */}
        <header className="flex justify-between items-center glass p-4 rounded-xl neon-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-neon-cyan to-neon-pink flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.4)]">
              <Activity className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-widest neon-text-cyan font-display">NEON RECOIL</h1>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">Neural Interface v2.0 // Active</p>
            </div>
          </div>
          <div className="flex gap-8 px-6">
            <div className="text-right">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Protocol</p>
              <p className="text-xl font-bold neon-text-pink font-display">STABLE</p>
            </div>
            <div className="hidden md:block text-right border-l border-white/10 pl-8">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Latency</p>
              <p className="text-xl font-bold text-gray-300 font-display">04MS</p>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex gap-6 overflow-hidden min-h-0">
          
          {/* Aside Playlist/System Metadata */}
          <aside className="w-80 glass rounded-xl flex flex-col p-6 neon-border overflow-y-auto">
            <div className="flex items-center gap-2 mb-6">
              <MusicIcon size={14} className="text-neon-cyan" />
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">Neural Feed</h2>
            </div>
            
            <div className="flex-1 flex flex-col gap-4">
              {/* This space will show System Status details since MusicPlayer handles the active track controls */}
              <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                <p className="text-[10px] text-neon-cyan uppercase mb-3 tracking-widest">Environment Data</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">RES_X</span>
                    <span className="text-white font-mono">1280px</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">RES_Y</span>
                    <span className="text-white font-mono">850px</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500">SYNC</span>
                    <span className="text-neon-cyan font-mono">92%</span>
                  </div>
                </div>
                <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '92%' }}
                    className="h-full bg-neon-cyan shadow-[0_0_8px_#00f3ff]"
                  />
                </div>
              </div>

              <div className="p-4 glass rounded-lg border border-neon-pink/20">
                <p className="text-[10px] text-neon-pink uppercase mb-3 tracking-widest">Haptic Status</p>
                <div className="flex items-end gap-1 h-8">
                  {[40, 70, 45, 90, 65, 30, 80, 55].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse', delay: i * 0.1 }}
                      className="flex-1 bg-neon-pink opacity-60"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/5">
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.25em] mb-2 text-center italic">
                WASD to navigate // Space to start
              </p>
            </div>
          </aside>

          {/* Game Area */}
          <section className="flex-1 glass rounded-xl neon-border flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00f3ff 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-10"
            >
              <SnakeGame />
            </motion.div>
          </section>

        </main>

        {/* Music Player Footer */}
        <footer className="h-28 glass rounded-xl neon-border p-6 flex items-center shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <MusicPlayer />
        </footer>

      </div>
    </div>
  );
}

