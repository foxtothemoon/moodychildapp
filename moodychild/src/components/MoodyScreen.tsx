import React, { useState } from 'react';
import { MOODS, TRANSLATIONS, MoodType, UserLog } from '../types';
import { Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import MoodSticker from './MoodSticker';

interface MoodyScreenProps {
  language: 'EN' | 'FR';
  onAddLog: (moodId: string, note: string) => void;
}

export default function MoodyScreen({ language, onAddLog }: MoodyScreenProps) {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [note, setNote] = useState('');
  const [showBurst, setShowBurst] = useState(false);
  const [burstEmojis, setBurstEmojis] = useState<{ id: number; emoji: string; x: number; y: number; rotate: number; scale: number }[]>([]);

  const t = TRANSLATIONS[language].moody;

  // Handles mood selection
  const handleSelectMood = (mood: MoodType) => {
    setSelectedMood(mood);
  };

  // Triggers the funny bouncy emoji burst
  const triggerBurst = (emoji: string) => {
    setShowBurst(true);
    const count = 32; // Number of flying emojis
    const temp: typeof burstEmojis = [];
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 260;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      const rotate = Math.random() * 360;
      const scale = 0.6 + Math.random() * 1.4;
      
      const emojiPool = [emoji, '⚡', '💣', '✨', '💖', '🧸', '🌈', '👾', '🌀', '🍒', '👽', '💧', '🌶️', '😰', '💵', '👻', '📺'];
      const randomEmoji = emojiPool[Math.floor(Math.random() * emojiPool.length)];

      temp.push({
        id: i,
        emoji: randomEmoji,
        x,
        y,
        rotate,
        scale
      });
    }
    setBurstEmojis(temp);

    // Lock in the choice to parent log
    setTimeout(() => {
      onAddLog(selectedMood!.id, note);
      setSelectedMood(null);
      setNote('');
      setShowBurst(false);
    }, 2800);
  };

  const handleConfirm = () => {
    if (!selectedMood) return;
    triggerBurst(selectedMood.emoji);
  };

  return (
    <div className="flex flex-col h-full bg-[#FAECE0] retro-halftone overflow-y-auto p-5 select-none relative">
      
      {/* Plastic cassette look shine overlay */}
      <div className="absolute inset-0 retro-plastic-overlay z-10"></div>

      <div className="flex-1 flex flex-col justify-between relative z-20">
        
        {/* Header Banner - Swing Girls Poster Style */}
        <div className="text-center mt-1 mb-3">
          <div className="bg-blue-600 border-2.5 border-black px-4 py-2 shadow-[4px_4px_0_0_#000] rotate-[-1deg] inline-block mb-2">
            <h2 className="text-2xl font-black text-[#FFF01F] tracking-tighter uppercase font-display leading-none">
              {t.title}
            </h2>
          </div>
          
          <div className="bg-white border-2 border-black inline-block px-3 py-1 rotate-[1deg] shadow-[2px_2px_0px_#000]">
            <p className="text-[11px] font-black text-black">
              {selectedMood 
                ? (language === 'EN' ? `"${selectedMood.descEn}"` : `"${selectedMood.descFr}"`)
                : t.subtitle
              }
            </p>
          </div>
        </div>

        {/* 4x4 Grid of emojis designed as Retro Postcards / Trading Stamps */}
        <div className="grid grid-cols-2 gap-3 my-3">
          {MOODS.map((mood) => {
            const isSelected = selectedMood?.id === mood.id;
            return (
              <motion.button
                key={mood.id}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectMood(mood)}
                className={`p-3 rounded-none border-2.5 border-black flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative ${
                  isSelected 
                    ? 'ring-4 ring-black ring-offset-2 scale-[1.03]' 
                    : ''
                }`}
                style={{
                  backgroundColor: mood.color,
                  color: '#FFFFFF',
                  boxShadow: isSelected ? 'none' : '4px 4px 0px 0px rgba(0,0,0,1)',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {/* Mood Tag Sticker */}
                <div className="w-11 h-11 bg-white rounded-none border-2 border-black flex items-center justify-center shadow-[2px_2px_0_0_#000] rotate-[-3deg] mb-1.5 overflow-hidden">
                  <MoodSticker moodId={mood.id} size="sm" />
                </div>
                
                <span className="text-xs font-black uppercase tracking-wider text-black bg-white px-2.5 py-0.5 border border-black rotate-[2deg] shadow-[1px_1px_0_0_#000]">
                  {language === 'EN' ? mood.labelEn : mood.labelFr}
                </span>

                {isSelected && (
                  <div className="absolute top-1.5 right-1.5 bg-black text-white p-0.5 border border-white">
                    <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Note Area with offset black stamp background */}
        <div className="flex flex-col gap-1.5 my-2">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t.notePlaceholder}
            className="w-full bg-white border-2.5 border-black rounded-none p-3 text-xs font-bold focus:outline-none focus:bg-amber-50/30 transition-all resize-none shadow-[3px_3px_0px_rgba(0,0,0,1)] h-14"
          />
        </div>

        {/* Confirm Button - Massive vintage yellow starburst outline feel */}
        <div className="mt-2 mb-1">
          <motion.button
            whileHover={selectedMood ? { scale: 1.03 } : {}}
            whileTap={selectedMood ? { scale: 0.97 } : {}}
            disabled={!selectedMood}
            onClick={handleConfirm}
            className={`w-full py-3.5 rounded-none font-black text-base border-2.5 border-black text-center flex items-center justify-center gap-2 select-none cursor-pointer uppercase tracking-tight font-display transition-all ${
              selectedMood
                ? 'bg-rose-500 text-white shadow-[4px_4px_0_0_#000]'
                : 'bg-gray-200 text-gray-400 border-gray-300 shadow-none cursor-not-allowed'
            }`}
          >
            {selectedMood ? t.confirm : t.selectPrompt}
            <Sparkles className={`w-4 h-4 text-amber-300 ${selectedMood ? 'animate-bounce' : ''}`} />
          </motion.button>
        </div>

      </div>

      {/* Burst Animation Full-screen Overlay (Y2K Neon Celebration Poster) */}
      <AnimatePresence>
        {showBurst && selectedMood && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1D4ED8] retro-dotted-blue flex flex-col items-center justify-center z-50 p-6 select-none"
          >
            {/* The Main Bouncing sticker */}
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 180, 
                damping: 9, // super organic high impact bounce
                mass: 0.7
              }}
              className="w-44 h-44 bg-[#FCFBF8] rounded-none border-4 border-black flex items-center justify-center shadow-[8px_8px_0_0_rgba(0,0,0,1)] relative z-20 mb-8 rotate-3"
            >
              {/* Halftone backplate print overlay inside Polaroid cut */}
              <div className="absolute inset-0 bg-yellow-400 retro-halftone opacity-20"></div>

              <MoodSticker moodId={selectedMood.id} size="lg" className="animate-bounce z-10" />
              
              <div className="absolute -top-4 -right-4 bg-rose-500 text-white text-xs font-black px-3.5 py-1.5 border-2.5 border-black rotate-12 shadow-[2px_2px_0_0_#000]">
                VIBE SAVED!
              </div>
            </motion.div>

            {/* Exploding Stickers & Stars */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0 flex items-center justify-center z-10 pointer-events-none">
              {burstEmojis.map((sticker) => (
                <motion.div
                  key={sticker.id}
                  initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
                  animate={{ 
                    x: sticker.x, 
                    y: sticker.y, 
                    scale: sticker.scale, 
                    rotate: sticker.rotate,
                    opacity: [1, 1, 0]
                  }}
                  transition={{ duration: 2.2, ease: "easeOut" }}
                  className="text-3xl absolute font-bold drop-shadow-[2px_2px_0px_#000]"
                >
                  {sticker.emoji}
                </motion.div>
              ))}
            </div>

            {/* Congratulatory Text Banner block */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center relative z-20 max-w-sm px-4"
            >
              <div className="bg-yellow-400 border-3 border-black p-4 shadow-[6px_6px_0px_#000] rotate-[-1deg]">
                <h3 className="text-2xl font-black text-black uppercase tracking-tight leading-tight mb-1 font-display">
                  {t.successTitle}
                </h3>
                <p className="text-xs font-black text-gray-700 uppercase tracking-wider">
                  {t.successSubtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
