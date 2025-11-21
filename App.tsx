import React, { useRef, useState } from 'react';
import Background from './components/Background';
import Hero from './components/Hero';
import Section from './components/Section';
import LoveLetter from './components/LoveLetter';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Play, Music } from 'lucide-react';

// --- YOUR EDITABLE CONTENT HERE ---
// You can replace these strings with your own words easily!
const CONTENT = {
  beautySection: {
    title: "Beauty Beyond the Moon",
    prose: "Sometimes, I just stare at the moon and think how beautiful it is. How pretty that silver light is, how it fills up the sky. How it is so soothing, so lovely. Its a symbol of beauty, a symbol of love. Many poets use moon to decribe beauty, what can be more beautiful than the moon afterall?",
    comparison: "And then I look at you, your beautiful pictures. And hey, the moon is suddenly not the symbol of beauty anymore. That silver light which felt like it could fill up the whole sky, now falls pale in comparison to your radiance. How can someone, who has seen you smile, even think of anything else but you?"
  },
  kindnessSection: {
    title: "Gentler Than the Spring Breeze",
    prose: "The spring breeze is gentle, its soft and rfreshing. It caresses your skin, it soothes your soul. The flowers bloom under its touch, the world feels more alive. The spring is indeed the symbol of refreshment, right?",
    comparison: "This what I used to think, then I met you. A single smile from you can do more than the spring breeze ever could. Your kindness, your warmth, your love, they refresh me like nothing ever could. Its like you are the spring breeze itself, bringing my life to bloom in ways I never thought possible."
  },
  loveLetter: {
    greeting: "My Dearest,",
    body: "Five months, my love, five months of fun, pure bliss and love. A gentle. time, filled with love, laughter and endless joy. Every second had its own charm, from the cheese maze chases to watching reset on rave. \n Spending time with you has a special magic to it, its like I want the time to stop, I want the world to fade away, leaving just the two of us. Just the two of us, laughing, loving, living our life happily together. \n You are my sunshine, my moonlight, my radiance, my everthing. Your smiles light up my world, your courages give me energy to work more. The way you comfort me fills me with peace, the way you 'meow' brightens my day. \n  Sometimes I just ponder upon thoughts, how can someone be so beautiful? How can someone outshine the moon just by smiling, how can someone look softer then a flower and yet as strong as a mountain? How can someone be as gentle as soothing air and as caring as the Sun to the Earth? \n And then we have your kind heart and beautful mind. How sweet and caring you are is just unrealistic, how loving you are is dream-like. How you think and act amazes me, I admire you. Most people dont see it, but I do. I see that caring and kind girl a hardworking brave girl a girl who cares so deeply and is so well mannered. A girl is so soft yet so strong, a girl who deserves the world. A girl who lights up her surrondings and brightens up lives. My sweet girl, My Dzakia Faraz Khumaira. \n I love you more than words can express, more than actions can show. I love you more than the stars love the night sky, more than the flowers love the spring breeze. I love you more than anything in this world, my love, my life, my everything. \n Happy 5th monthversary, my sweet lover. \n",
    closing: "Yours, always and forever,"
  }
};

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleStart = () => {
    setStarted(true);
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.error("Audio play failed", e));
    }
  };

  return (
    <div className="min-h-screen w-full text-slate-200 selection:bg-pink-500/30 font-sans overflow-hidden">
      <Background />
      
      {/* Audio Player - Add song.mp3 to your public folder */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/song.mp3" type="audio/mpeg" />
        {/* Fallback if you use wav */}
        <source src="/song.wav" type="audio/wav" /> 
      </audio>

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0f172a] px-4 text-center"
          >
            <Background />
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-12 space-y-4"
            >
              <h1 className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-pink-200 to-indigo-200">
                For My Love
              </h1>
              <p className="text-indigo-300/60 tracking-[0.3em] text-sm uppercase">
                A 5 Month Anniversary Gift
              </p>
            </motion.div>

            <motion.button
              onClick={handleStart}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-xl font-light tracking-widest uppercase text-white flex items-center gap-4 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(244,114,182,0.3)]"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>Open</span>
              <div className="absolute -inset-0.5 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 scale-105 transition-all duration-700"></div>
            </motion.button>
            
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="mt-8 text-white/20 text-xs flex items-center gap-2"
            >
              <Music className="w-3 h-3" /> Sound On
            </motion.p>
          </motion.div>
        ) : (
          <motion.main 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="relative z-10"
          >
            <Hero />
            
            <Section 
              title={CONTENT.beautySection.title}
              prose={CONTENT.beautySection.prose}
              comparison={CONTENT.beautySection.comparison}
              icon="moon"
            />

            <Section 
              title={CONTENT.kindnessSection.title}
              prose={CONTENT.kindnessSection.prose}
              comparison={CONTENT.kindnessSection.comparison}
              icon="flower"
            />

            <LoveLetter content={CONTENT.loveLetter} />
            
            <footer className="py-20 text-center text-white/20 flex flex-col items-center justify-center gap-4">
              <div className="flex gap-2">
                <Heart className="w-4 h-4 text-pink-500/50 fill-pink-500/50 animate-pulse" />
                <Heart className="w-4 h-4 text-purple-500/50 fill-purple-500/50 animate-pulse delay-100" />
                <Heart className="w-4 h-4 text-indigo-500/50 fill-indigo-500/50 animate-pulse delay-200" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em]">Made with all my love</p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;