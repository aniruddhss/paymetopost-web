"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Play, Heart, MessageCircle, Bookmark, Share2, Plus, Music } from "lucide-react";

const videos = [
  {
    id: 1,
    username: "@sarah.creates",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&q=80",
    desc: "Literally obsessed with this new find! 😍 #musthave #lifestyle",
    likes: "124K",
    comments: "1,204",
    saves: "45K",
    poster: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=400&q=80",
    src: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-1232-large.mp4",
  },
  {
    id: 2,
    username: "@pet.antics",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
    desc: "He really thought he could catch it 😂🐈 #catsoftiktok",
    likes: "892K",
    comments: "4,500",
    saves: "112K",
    poster: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80",
    src: "https://assets.mixkit.co/videos/preview/mixkit-cat-looking-up-and-playing-with-a-toy-106-large.mp4",
  },
  {
    id: 3,
    username: "@urban.nomad",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    desc: "City skates and sunset dates 🌆🛹",
    likes: "56K",
    comments: "320",
    saves: "5K",
    poster: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&q=80",
    src: "https://assets.mixkit.co/videos/preview/mixkit-woman-walking-in-the-city-with-a-skate-41662-large.mp4",
  },
  {
    id: 4,
    username: "@lucy.vibes",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80",
    desc: "Weekend mood activated ✨ bubblegum skies",
    likes: "210K",
    comments: "890",
    saves: "15K",
    poster: "https://images.unsplash.com/photo-1516483638261-f40af5ffce71?w=400&q=80",
    src: "https://assets.mixkit.co/videos/preview/mixkit-a-girl-blowing-a-bubble-gum-at-an-amusement-park-1226-large.mp4",
  },
  {
    id: 5,
    username: "@neon.nights",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&q=80",
    desc: "Late night aesthetic hits different 🌃",
    likes: "43K",
    comments: "150",
    saves: "2.1K",
    poster: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80",
    src: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-1232-large.mp4",
  }
];

function VideoCard({ video }: { video: typeof videos[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      className="relative flex-shrink-0 w-[280px] h-[520px] md:w-[320px] md:h-[580px] rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition-all duration-300 hover:scale-[1.02] group bg-[#111] border-[4px] border-[#222]"
      style={{ transformStyle: "preserve-3d" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Poster Image */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
        style={{ backgroundImage: `url(${video.poster})` }}
      />
      
      {/* Video Element */}
      <video
        ref={videoRef}
        src={video.src}
        loop
        muted
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Play Icon Overlay (Visible when not playing) */}
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
        <div className="w-16 h-16 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <Play className="w-8 h-8 text-white/90 ml-1 fill-white/90" />
        </div>
      </div>

      {/* Overlay gradient for UI text legibility */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none z-10" />

      {/* TIKTOK / REELS UI OVERLAY */}
      {/* Right side interaction buttons */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-20">
        {/* Profile Pic with Plus */}
        <div className="relative mb-2">
           <div className="w-[42px] h-[42px] rounded-full border-2 border-white overflow-hidden bg-gray-800">
              <img src={video.avatar} alt={video.username} className="w-full h-full object-cover" />
           </div>
           <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-[#ff4f7d] rounded-full flex items-center justify-center border-[1.5px] border-[#111]">
              <Plus className="w-3 h-3 text-white" strokeWidth={3} />
           </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-1 group/btn cursor-pointer">
          <Heart className="w-8 h-8 text-white group-hover/btn:text-[#ff4f7d] group-hover/btn:fill-[#ff4f7d] transition-colors drop-shadow-lg" />
          <span className="text-white text-[11px] font-semibold drop-shadow-md">{video.likes}</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <MessageCircle className="w-8 h-8 text-white hover:text-gray-300 transition-colors drop-shadow-lg fill-white/10" />
          <span className="text-white text-[11px] font-semibold drop-shadow-md">{video.comments}</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <Bookmark className="w-8 h-8 text-white hover:text-gray-300 transition-colors drop-shadow-lg fill-white/10" />
          <span className="text-white text-[11px] font-semibold drop-shadow-md">{video.saves}</span>
        </div>
        <div className="flex flex-col items-center gap-1 cursor-pointer">
          <Share2 className="w-8 h-8 text-white hover:text-gray-300 transition-colors drop-shadow-lg" />
          <span className="text-white text-[11px] font-semibold drop-shadow-md">Share</span>
        </div>
      </div>

      {/* Bottom info section */}
      <div className="absolute bottom-4 left-4 right-16 pr-2 z-20">
        <h4 className="text-white font-bold text-[15px] drop-shadow-lg mb-1.5">{video.username}</h4>
        <p className="text-white/95 text-[13px] drop-shadow-md line-clamp-2 leading-[1.3] mb-3">
          {video.desc}
        </p>
        
        {/* Scrolling audio track */}
        <div className="flex items-center gap-2">
          <Music className="w-3.5 h-3.5 text-white drop-shadow-md shrink-0" />
          <div className="flex-1 overflow-hidden" style={{ maskImage: 'linear-gradient(to right, black 80%, transparent 100%)' }}>
             <motion.div 
               animate={{ x: [0, -100] }} 
               transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
               className="whitespace-nowrap flex text-white/90 text-[12px] font-medium drop-shadow-md"
             >
               Original Audio - {video.username.replace('@', '')} • Original Audio - {video.username.replace('@', '')}
             </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SocialProof() {
  // Duplicate array several times for continuous marquee
  const marqueeVideos = [...videos, ...videos, ...videos, ...videos];

  return (
    <section className="relative bg-[#07050f] py-32 overflow-hidden flex flex-col items-center border-y border-white/5">
      {/* Ambient background glows */}
      <div className="absolute inset-0 bg-[url('/bg-noise.png')] opacity-5 mix-blend-overlay" />
      <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-[600px] h-[400px] bg-[#7B3FE4] blur-[150px] rounded-full opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 right-[20%] -translate-y-1/2 w-[500px] h-[500px] bg-[#ff4f7d] blur-[150px] rounded-full opacity-20 pointer-events-none" />

      <div className="relative z-20 w-full mb-12 text-center px-4">
        <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold text-white tracking-tight leading-tight drop-shadow-2xl" style={{ fontFamily: "var(--font-display)" }}>
          Made by Creators.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffb076] via-[#ff4f7d] to-[#c579ff]">
            Loved by Millions.
          </span>
        </h2>
      </div>

      {/* Massive 3D Container Wrapper */}
      <div 
        className="relative w-full overflow-visible py-16 flex items-center justify-center pointer-events-auto"
        style={{ perspective: "1500px" }}
      >
        <div 
          className="flex w-fit items-center gap-8"
          style={{ 
            transformStyle: "preserve-3d", 
            // VERY noticeable 3D Angle:
            transform: "rotateX(15deg) rotateY(-15deg) rotateZ(4deg)",
          }}
        >
          <motion.div
            className="flex gap-8"
            animate={{ x: [0, -3000] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {marqueeVideos.map((vid, idx) => (
              <VideoCard key={idx} video={vid} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
