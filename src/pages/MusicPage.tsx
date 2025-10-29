import React, { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Heart, Volume2 } from 'lucide-react';
import NextButton from '../components/NextButton';

interface MusicPageProps {
  onNext?: () => void;
}

const playlist = [
  {
    id: 1,
    title: "Happy Birthday Song",
    artist: "Classic Birthday Tune",
    mood: "Celebratory",
    color: "from-pink-400 to-rose-500",
    description: "The timeless birthday classic that never gets old!",
    audioUrl: "https://www2.cs.uic.edu/~i101/SoundFiles/HappyBirthdaySong.mp3"
  },
  {
    id: 2,
    title: "Celebration",
    artist: "Kool & The Gang",
    mood: "Joyful",
    color: "from-yellow-400 to-orange-500",
    description: "Let's celebrate your special day with this upbeat anthem!",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 3,
    title: "Good as Hell",
    artist: "Lizzo",
    mood: "Empowering",
    color: "from-purple-400 to-indigo-500",
    description: "Because you're amazing and deserve to feel it!",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 4,
    title: "Can't Stop the Feeling",
    artist: "Justin Timberlake",
    mood: "Uplifting",
    color: "from-blue-400 to-cyan-500",
    description: "Pure happiness in musical form - just like you!",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 5,
    title: "Dancing Queen",
    artist: "ABBA",
    mood: "Fun",
    color: "from-green-400 to-emerald-500",
    description: "You're the dancing queen of our hearts!",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 6,
    title: "Best Day of My Life",
    artist: "American Authors",
    mood: "Optimistic",
    color: "from-indigo-400 to-purple-500",
    description: "Today is YOUR best day - celebrate it!",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  }
];

const MusicPage: React.FC<MusicPageProps> = ({ onNext }) => {
  const [currentSong, setCurrentSong] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSongClick = (id: number) => {
    if (currentSong === id) {
      audioRef.current?.pause();
      setCurrentSong(null);
    } else {
      setCurrentSong(id);
    }
  };

  useEffect(() => {
    if (currentSong !== null) {
      audioRef.current?.load();
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
      audioRef.current && (audioRef.current.currentTime = 0);
    }
  }, [currentSong]);

  //const currentAudioUrl = playlist.find(song => song.id === currentSong)?.audioUrl || "";

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Music className="w-16 h-16 text-pink-500 mx-auto mb-6 animate-bounce" />
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Birthday Playlist
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            A special collection of songs to make your birthday even more magical! 🎵
          </p>
        </div>

        <div className="space-y-6">
          {playlist.map((song) => (
            <div
              key={song.id}
              className={`bg-gradient-to-r ${song.color} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer`}
              onClick={() => handleSongClick(song.id)}
            >
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 backdrop-blur-lg rounded-full p-3">
                    {currentSong === song.id ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{song.title}</h3>
                    <p className="text-white/80">{song.artist}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-white/20 backdrop-blur-lg rounded-full px-3 py-1 mb-2">
                    <span className="text-sm font-medium">{song.mood}</span>
                  </div>
                  <Heart className="w-5 h-5 ml-auto animate-pulse" />
                </div>
              </div>
              <p className="text-white/90 mt-4 text-lg">{song.description}</p>
              {currentSong === song.id && (
                <div className="mt-4 bg-white/10 backdrop-blur-lg rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/80 text-sm">Now Playing</span>
                    <Volume2 className="w-4 h-4 text-white/80" />
                  </div>
                  <audio
                    ref={audioRef}
                    controls
                    autoPlay
                    src={song.audioUrl}
                    className="w-full mt-2"
                    onEnded={() => setCurrentSong(null)}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white/30 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-white/50">
            <Music className="w-12 h-12 text-purple-500 mx-auto mb-4 animate-spin" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Music & Memories
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Music has a way of capturing moments and emotions like nothing else can. 
              These songs are chosen specially for you because they represent the joy, 
              energy, and beautiful spirit you bring to everyone around you. Dance, 
              sing, and celebrate - today is all about you! 🎶
            </p>
          </div>
          <NextButton onClick={() => onNext?.()} text="Back to Home" disabled={!onNext} />
        </div>
      </div>
    </div>
  );
};

export default MusicPage;