import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';
import { TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error('Audio play blocked:', e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error('Audio play blocked:', e));
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => nextTrack();

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = (parseFloat(e.target.value) / 100) * duration;
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      setProgress(parseFloat(e.target.value));
    }
  };

  return (
    <div className="w-full flex items-center gap-12">
      <audio ref={audioRef} src={currentTrack.url} muted={isMuted} />
      
      {/* Play/Pause/Skip Controls */}
      <div className="flex items-center gap-6">
        <button onClick={prevTrack} className="text-gray-400 hover:text-neon-cyan transition-all hover:scale-110 active:scale-95">
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full border-2 border-neon-cyan text-neon-cyan flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:scale-105 active:scale-95 transition-all"
        >
          {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
        </button>

        <button onClick={nextTrack} className="text-gray-400 hover:text-neon-cyan transition-all hover:scale-110 active:scale-95">
          <SkipForward size={24} />
        </button>
      </div>

      {/* Progress Section */}
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex items-baseline gap-3">
            <span className="text-sm font-bold neon-text-cyan font-display">{currentTrack.title}</span>
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">{currentTrack.artist}</span>
          </div>
          <span className="text-[10px] text-gray-500 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
        <div className="relative group">
          <input
            type="range"
            min="0"
            max="100"
            value={progress || 0}
            onChange={handleProgressChange}
            className="w-full h-1.5 bg-gray-800 rounded-full appearance-none cursor-pointer accent-neon-cyan"
            style={{
              background: `linear-gradient(to right, #00f3ff ${progress}%, #1f2937 ${progress}%)`
            }}
          />
        </div>
      </div>

      {/* Volume & Details */}
      <div className="flex items-center gap-8 min-w-[200px]">
        <div className="flex-1 flex flex-col gap-1 items-end">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-mono">AUDIO LINK</p>
          <div className="flex gap-0.5 h-3 items-end">
            {[isPlaying ? 12 : 2, 8, 14, 6, 10].map((h, i) => (
              <motion.div
                key={i}
                animate={isPlaying ? { height: ['20%', '100%', '40%'] } : { height: '20%' }}
                transition={{ repeat: Infinity, duration: 0.6 + i * 0.1, repeatType: 'mirror' }}
                className="w-1 bg-neon-cyan"
              />
            ))}
          </div>
        </div>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;
