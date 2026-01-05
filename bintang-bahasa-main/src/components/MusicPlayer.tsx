import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (volume > 0) {
        setVolume(0);
        audioRef.current.volume = 0;
      } else {
        setVolume(0.5);
        audioRef.current.volume = 0.5;
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2 }}
      className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full border border-cosmic-purple/30 bg-background/80 px-3 py-2 backdrop-blur-md"
    >
      <audio ref={audioRef} src="/audio/Star_Rail.mp3" loop />
      
      <button
        onClick={togglePlay}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-cosmic-purple/20 text-cosmic-cyan transition-all hover:bg-cosmic-purple/40 hover:scale-110"
        title={isPlaying ? 'Pause musik' : 'Putar musik'}
      >
        {isPlaying ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <Music className="h-4 w-4" />
          </motion.div>
        ) : (
          <Music className="h-4 w-4" />
        )}
      </button>

      <button
        onClick={toggleMute}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-cosmic-purple/20 text-foreground transition-all hover:bg-cosmic-purple/40 hover:scale-110"
        title={volume > 0 ? 'Bisukan' : 'Aktifkan suara'}
      >
        {volume > 0 ? (
          <Volume2 className="h-4 w-4" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
      </button>

      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        value={volume}
        onChange={(e) => {
          const newVolume = parseFloat(e.target.value);
          setVolume(newVolume);
          if (audioRef.current) {
            audioRef.current.volume = newVolume;
          }
        }}
        className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-cosmic-purple/30 accent-cosmic-cyan"
      />

      {isPlaying && (
        <div className="flex items-center gap-0.5">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-0.5 rounded-full bg-cosmic-cyan"
              animate={{
                height: [4, 12, 4],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};
