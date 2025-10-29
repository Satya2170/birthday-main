import React, { useEffect, useRef } from 'react';

const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Try to play music automatically on mount
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked by browser until user interacts
      });
    }
  }, []);

  return (
    <audio ref={audioRef} src="music/happy-birthday.mp3" loop />
  );
};

export default BackgroundMusic;