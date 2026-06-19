import React from 'react';
import { TRANSLATIONS } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import MoodSticker from './MoodSticker';

interface WelcomeScreenProps {
  language: 'EN' | 'FR';
  onNext: () => void;
  onGoToLogin: () => void;
}

export default function WelcomeScreen({ language, onNext, onGoToLogin }: WelcomeScreenProps) {
  const t = TRANSLATIONS[language].welcome;

  return (
    <div className="flex flex-col h-full justify-between p-6 overflow-y-auto bg-blue-600 retro-dotted-blue relative select-none">
      
      {/* Plastic shine overlay for nostalgic cassette/poster packaging feel */}
      <div className="absolute inset-0 retro-plastic-overlay z-10"></div>

      {/* Retro Lightning and Stars Stickers (as seen in image 2 & 3) */}
      <div className="absolute top-6 left-6 rotate-[-12deg] bg-amber-400 text-black text-xs font-black px-3 py-1.5 rounded-none border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] z-20">
        Y2K CLUB ⚡
      </div>

      <div className="absolute top-24 right-5 rotate-[15deg] bg-rose-500 text-white text-xs font-black px-3 py-1.5 rounded-none border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] z-20">
        NOSTALGIA ✨
      </div>

      <div className="absolute bottom-44 left-4 rotate-[-8deg] bg-lime-400 text-black text-xs font-black px-3 py-1 rounded-none border-2 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] z-20 uppercase">
        sticker pack! 🧸
      </div>

      {/* Main Collage Graphic Area */}
      <div className="flex flex-col items-center text-center mt-6">
        
        {/* Animated Ripped Poster / Collage Frame */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
          animate={{ scale: 1, opacity: 1, rotate: 1.5 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="relative mb-6 z-20"
        >
          {/* Neon background organic fire blob from Image 1 */}
          <div className="w-52 h-52 bg-gradient-to-tr from-rose-500 via-amber-400 to-lime-400 opacity-95 blur-xs absolute -inset-3 rounded-full animate-blob-morph"></div>
          
          {/* Retro Polaroid/Cutout container with thick white border (mimicking scissors cutout layout) */}
          <div className="w-48 h-48 bg-[#F5F2EB] p-3 border-4 border-black shadow-[8px_8px_0px_#000] flex flex-col items-center justify-center relative overflow-hidden z-10 rotate-[-2deg]">
            
            {/* Retro printed look screen using halftone dots */}
            <div className="absolute inset-0 bg-[#FFF01F] retro-halftone opacity-20"></div>

            <MoodSticker moodId="chaos" size="lg" className="mb-2 animate-bounce z-20" />
            <span className="text-2xl font-black tracking-tighter text-black uppercase font-display bg-white px-2.5 py-0.5 border-2 border-black rotate-3 z-20 shadow-[2px_2px_0px_#000]">
              MOODY
            </span>
            
            {/* Little sticker graphics inside photo frame */}
            <div className="absolute top-2 right-2 text-xl select-none">💥</div>
            <div className="absolute bottom-1 left-2 text-xs font-bold text-gray-500 font-mono tracking-widest z-20">EP-01</div>
          </div>
        </motion.div>

        {/* Poster Slogan / Title Header from Image 2 (Swing Girls / Who's Calling vibe) */}
        <div className="relative z-20 max-w-sm mt-3 px-3">
          
          {/* Title styled with heavy retro paper backing shadow */}
          <div className="relative inline-block rotate-[-1deg] mb-3">
            <h1 className="text-5xl font-black text-[#FFF01F] uppercase tracking-tighter font-display text-stroke-thin relative z-10">
              moodychild
            </h1>
            <h1 className="text-5xl font-black text-black uppercase tracking-tighter font-display absolute top-1 left-1 select-none">
              moodychild
            </h1>
          </div>

          {/* Subtag/Instruction tagline */}
          <div className="bg-white border-3 border-black p-4 shadow-[5px_5px_0_0_#000] rotate-[1.5deg] max-w-xs mx-auto">
            <p className="text-xs font-extrabold text-black tracking-tight uppercase leading-relaxed font-sans">
              " {t.tagline} "
            </p>
          </div>
        </div>
      </div>

      {/* Action Footer Button Group */}
      <div className="flex flex-col items-center gap-4 mb-4 relative z-20">
        
        {/* Neon Orange & Pink Chunky Offset Button */}
        <motion.button
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="w-full bg-rose-500 text-white font-black text-xl py-3.5 px-8 rounded-none border-3 border-black shadow-[6px_6px_0_0_#FFF01F] flex items-center justify-center gap-2.5 cursor-pointer uppercase font-display select-none tracking-tight hover:bg-rose-600 transition-colors"
        >
          {t.cta}
          <ArrowRight className="w-5 h-5 stroke-[3]" />
        </motion.button>

        <div className="bg-white border-2 border-black px-4 py-1.5 shadow-[2px_2px_0px_rgba(0,0,0,1)] rotate-[-1deg]">
          <p className="text-xs font-black text-black">
            {t.alreadyAccount}
            <button 
              onClick={onGoToLogin}
              className="text-rose-600 font-extrabold underline underline-offset-4 cursor-pointer hover:text-rose-700 ml-1"
            >
              {t.logIn}
            </button>
          </p>
        </div>
      </div>

    </div>
  );
}
