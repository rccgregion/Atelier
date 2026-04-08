import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Pause, SkipForward, SkipBack, Volume2, 
  Music, Upload, X, ChevronUp, ChevronDown, ListMusic, 
  Activity, AudioLines, Share2, Headphones, Radio
} from 'lucide-react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  uri?: string; 
  isLocal?: boolean;
  isSpotify?: boolean;
}

const CURATED_PLAYLIST: Track[] = [
  { id: '1', title: 'Cascade Breathe', artist: 'Future Garage // Atelier Nova', url: 'Preloaded_songs/cascade-breathe-future-garage-412839.mp3' },
  { id: '2', title: 'Deep Abstract', artist: 'Snowcap Ambient // Archive', url: 'Preloaded_songs/deep-abstract-ambient_snowcap-401656.mp3' },
  { id: '3', title: 'Industrial Lo-fi', artist: 'Nova Beats // Studio', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
];

const Visualizer: React.FC<{ isPlaying: boolean; color?: string }> = ({ isPlaying, color = "bg-nova-accent" }) => (
  <div className="flex items-end gap-[2px] h-4">
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        animate={isPlaying ? { height: [4, 16, 8, 14, 6, 12] } : { height: 4 }}
        transition={{
          repeat: Infinity,
          duration: 0.5 + Math.random(),
          ease: "easeInOut",
          delay: i * 0.1
        }}
        className={`w-[3px] rounded-full ${color}`}
      />
    ))}
  </div>
);

const MusicConsole: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [playlist, setPlaylist] = useState<Track[]>(CURATED_PLAYLIST);
  const [isMinimized, setIsMinimized] = useState(true);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentTrack = playlist[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play().catch(() => setIsPlaying(false));
      else audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlay = () => setIsPlaying(prev => !prev);
  const handleNext = () => setCurrentTrackIndex(prev => (prev + 1) % playlist.length);
  const handlePrev = () => setCurrentTrackIndex(prev => (prev - 1 + playlist.length) % playlist.length);

  const handleTimeUpdate = () => {
    if (audioRef.current && audioRef.current.duration) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100 || 0);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
    setProgress(newProgress);
  };

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[120]">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <AnimatePresence>
        {!isMinimized && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="mb-4 bg-white/80 backdrop-blur-[40px] border border-nova-border p-6 rounded-[2.5rem] shadow-3xl w-[280px] md:w-[380px]"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-nova-black rounded-xl flex items-center justify-center text-nova-accent">
                  <Headphones size={20} />
                </div>
                <div>
                  <h3 className="text-[9px] font-bold uppercase tracking-[0.4em] text-nova-black">Atelier Radio</h3>
                </div>
              </div>
              <button onClick={() => setIsMinimized(true)} className="p-2 hover:bg-nova-bg rounded-full text-nova-gray">
                <ChevronDown size={20} />
              </button>
            </div>

            <div className="mb-6">
              <div className="flex flex-col">
                <span className="text-base font-serif italic text-nova-black truncate">{currentTrack.title}</span>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-nova-accent mt-1">{currentTrack.artist}</span>
              </div>

              <div className="relative mt-6">
                <div className="h-1 w-full bg-nova-bg rounded-full overflow-hidden">
                  <div className="h-full bg-nova-black" style={{ width: `${progress}%` }} />
                </div>
                <input 
                  type="range" min="0" max="100" value={progress}
                  onChange={handleProgressChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex items-center justify-center gap-8">
              <button onClick={handlePrev} className="text-nova-gray hover:text-nova-black"><SkipBack size={24} fill="currentColor" /></button>
              <button onClick={togglePlay} className="w-14 h-14 flex items-center justify-center bg-nova-black text-nova-accent rounded-full shadow-xl">
                {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
              </button>
              <button onClick={handleNext} className="text-nova-gray hover:text-nova-black"><SkipForward size={24} fill="currentColor" /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsMinimized(!isMinimized)}
        className="group relative w-14 h-14 md:w-16 md:h-16 bg-nova-black text-white rounded-full shadow-3xl flex items-center justify-center hover:scale-110 transition-all border border-white/10"
      >
        <motion.div 
          animate={isPlaying ? { scale: [1, 1.25, 1], opacity: [0.1, 0.4, 0.1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 rounded-full bg-nova-accent"
        />
        {isPlaying ? <Visualizer isPlaying={isPlaying} /> : <Radio size={24} className="text-white/40" />}
      </motion.button>
    </div>
  );
};

export default MusicConsole;