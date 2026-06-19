import React, { useState } from 'react';
import { UserSettings, TRANSLATIONS, AVATARS, UserLog } from '../types';
import { calculateStreak, calculateBestStreak } from '../utils';
import { Globe, Bell, Sparkles, Smile, Star, HelpCircle, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfileScreenProps {
  language: 'EN' | 'FR';
  onLanguageChange: (lang: 'EN' | 'FR') => void;
  currentUser: UserSettings;
  onUpdateUser: (updatedUser: UserSettings) => void;
  logs: UserLog[];
  onLogout: () => void;
  onTriggerMockPush: (text: string) => void;
}

export default function ProfileScreen({
  language,
  onLanguageChange,
  currentUser,
  onUpdateUser,
  logs,
  onLogout,
  onTriggerMockPush
}: ProfileScreenProps) {
  const t = TRANSLATIONS[language].profile;

  const currentStreak = calculateStreak(logs);
  const bestStreak = calculateBestStreak(logs);
  const totalStickers = logs.length;

  const [notifTime, setNotifTime] = useState(currentUser.notificationTime || '20:00');
  const [showToast, setShowToast] = useState(false);

  const handleAvatarChange = (avatarId: string) => {
    onUpdateUser({
      ...currentUser,
      avatarId
    });
  };

  const handleSaveNotif = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...currentUser,
      notificationTime: notifTime
    });
    
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const triggerInstantNudge = () => {
    const pushMessage = language === 'EN' 
      ? `Hey bestie, how's the vibe today? Don't forget to stick your daily mood! 🧸💖`
      : `Coucou l'ami·e ! C'est comment aujourd'hui ? Oublie pas de coller ton humeur ! 🧸💖`;
    onTriggerMockPush(pushMessage);
  };

  const currentAvatar = AVATARS.find(a => a.id === currentUser.avatarId) || AVATARS[0];

  return (
    <div className="flex flex-col h-full bg-[#FCFBF4] retro-halftone overflow-y-auto p-5 select-none relative">
      
      {/* Plastic shine overlay */}
      <div className="absolute inset-0 retro-plastic-overlay z-10"></div>

      {/* Toast Alert Badge */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-2 left-4 right-4 bg-lime-400 border-2.5 border-black rounded-none py-2 px-4 text-center text-xs font-black shadow-[3px_3px_0_0_#000] z-30 uppercase tracking-tight"
          >
            🎉 {t.notifSaved} {notifTime}!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        
        {/* HEADER SECTION WITH AVATAR */}
        <div className="flex flex-col items-center mt-1 mb-5">
          
          {/* Animated Avatar Stamp */}
          <div className="relative mb-3.5">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 6 }}
              whileTap={{ scale: 0.93 }}
              className="w-24 h-24 rounded-none border-3.5 border-black flex items-center justify-center text-5xl shadow-[6px_6px_0_0_#000] rotate-[-2deg]"
              style={{ backgroundColor: currentAvatar.bg }}
            >
              <div className="absolute inset-0 bg-[#FFF01F] retro-halftone opacity-10"></div>
              <span className="relative z-10">{currentAvatar.emoji}</span>
            </motion.div>
            <span className="absolute -bottom-1 -right-2 text-2xl animate-bounce">⚡</span>
          </div>

          <h3 className="text-2xl font-black text-black tracking-tight uppercase font-display bg-[#FFF01F] border-2 border-black px-3.5 py-0.5 shadow-[2.5px_2.5px_0_0_#000]">
            @{currentUser.name || 'moodychild'}
          </h3>
          <p className="text-[10px] font-black text-gray-500 uppercase mt-1">
            {currentUser.email}
          </p>

          {/* Dynamic Quote styled like sticker note */}
          <div className="bg-rose-500 border-2.5 border-black rounded-none py-2 px-4 mt-3 text-center max-w-xs rotate-[1.5deg] shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <p className="text-xs font-black text-white uppercase tracking-tight">
              " {t.quote} "
            </p>
          </div>
        </div>

        {/* AVATAR SELECT SHEET */}
        <div className="mb-5 bg-white border-2.5 border-black rounded-none p-4 shadow-[4px_4px_0_0_#000000]">
          <h4 className="text-[10px] font-black text-[#1D4ED8] uppercase tracking-wider mb-2.5 border-b border-gray-100 pb-1">
            PICK YOUR STICKER PERSONA ✨
          </h4>
          <div className="flex justify-between items-center gap-1.5">
            {AVATARS.map((avatar) => {
              const isSelected = avatar.id === currentUser.avatarId;
              return (
                <motion.button
                  key={avatar.id}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAvatarChange(avatar.id)}
                  className={`w-10 h-10 rounded-none flex items-center justify-center text-xl border-2 transition-all cursor-pointer ${
                    isSelected 
                      ? 'border-black ring-3 ring-black scale-110 shadow-none' 
                      : 'border-black hover:bg-black/5 shadow-[2px_2px_0_0_#000]'
                  }`}
                  style={{ backgroundColor: avatar.bg }}
                >
                  {avatar.emoji}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* STATS BENTO GRID */}
        <div className="mb-5">
          <h4 className="text-[10px] font-black text-black uppercase tracking-widest mb-2 bg-[#FFF01F] border border-black inline-block px-2.5 py-0.5">
            {t.stats}
          </h4>
          <div className="grid grid-cols-3 gap-2">
            
            {/* Total Stickers */}
            <div className="bg-[#FCEDF2] border-2.5 border-black rounded-none p-2.5 flex flex-col items-center justify-center text-center shadow-[3px_3px_0_0_#000]">
              <span className="text-2xl font-black text-rose-600 font-display">{totalStickers}</span>
              <span className="text-[8px] font-black text-black uppercase leading-tight mt-1">
                {t.totalLogs}
              </span>
            </div>

            {/* Current Streak */}
            <div className="bg-[#FFF4DD] border-2.5 border-black rounded-none p-2.5 flex flex-col items-center justify-center text-center shadow-[3px_3px_0_0_#000] rotate-[-1deg]">
              <span className="text-2xl font-black text-amber-500 font-display">{currentStreak}</span>
              <span className="text-[8px] font-black text-black uppercase leading-tight mt-1">
                {t.currentStreak}
              </span>
            </div>

            {/* Best Streak */}
            <div className="bg-lime-400 border-2.5 border-black rounded-none p-2.5 flex flex-col items-center justify-center text-center shadow-[3px_3px_0_0_#000] rotate-[1.5deg]">
              <span className="text-2xl font-black text-black font-display">{bestStreak}</span>
              <span className="text-[8px] font-black text-black uppercase leading-tight mt-1">
                {t.bestStreak}
              </span>
            </div>
          </div>
        </div>

        {/* LANGUAGE & NOTIFICATION SETTINGS */}
        <div className="bg-white border-2.5 border-black rounded-none p-4 shadow-[4px_4px_0_0_#000] mb-5">
          <div className="flex items-center gap-1.5 mb-3.5 border-b border-gray-100 pb-1.5">
            <Globe className="w-4 h-4 text-blue-600 stroke-[3]" />
            <h4 className="text-xs font-black text-black uppercase tracking-wide font-display">
              {t.settings}
            </h4>
          </div>

          {/* Language Selection */}
          <div className="flex items-center justify-between py-1.5 mb-3">
            <span className="text-xs font-black text-black uppercase tracking-wider">{t.language}</span>
            <div className="flex border-2 border-black rounded-none overflow-hidden shadow-[2px_2px_0_0_#000]">
              <button
                onClick={() => onLanguageChange('EN')}
                className={`text-xs font-black px-3.5 py-1.5 cursor-pointer uppercase tracking-wider transition-colors ${
                  language === 'EN' ? 'bg-[#1D4ED8] text-white' : 'bg-white text-black'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('FR')}
                className={`text-xs font-black px-3.5 py-1.5 cursor-pointer uppercase tracking-wider transition-colors ${
                  language === 'FR' ? 'bg-[#1D4ED8] text-white' : 'bg-white text-black'
                }`}
              >
                FR
              </button>
            </div>
          </div>

          {/* Notification Form settings */}
          <form onSubmit={handleSaveNotif} className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-1">
                <Bell className="w-4 h-4 text-rose-500 stroke-[3]" />
                {t.notification}
              </span>
              <input
                type="time"
                value={notifTime}
                onChange={(e) => setNotifTime(e.target.value)}
                className="text-xs font-black bg-gray-50 border-2 border-black rounded-none px-2 py-1 focus:outline-none focus:bg-amber-50 text-center shadow-[1.5px_1.5px_0_0_#000]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 mt-1">
              <button
                type="submit"
                className="w-full bg-amber-400 text-black font-black text-[10px] py-2 border-2 border-black shadow-[2px_2px_0_rgba(0,0,0,1)] hover:brightness-105 cursor-pointer text-center uppercase tracking-wider"
              >
                save time ⏰
              </button>

              <button
                type="button"
                onClick={triggerInstantNudge}
                className="w-full bg-lime-400 text-black font-black text-[10px] py-2 border-2 border-black shadow-[2px_2px_0_rgba(0,0,0,1)] hover:brightness-105 cursor-pointer text-center uppercase tracking-wider"
              >
                test push 🔔
              </button>
            </div>
          </form>
        </div>

        {/* DISCONNECT */}
        <div className="mb-4">
          <button
            onClick={onLogout}
            className="w-full bg-white text-rose-600 font-black text-xs py-3 px-4 rounded-none border-2.5 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] flex items-center justify-center gap-2 cursor-pointer hover:bg-rose-50 transition-all uppercase tracking-wider"
          >
            <LogOut className="w-4 h-4 stroke-[3]" />
            {t.logout}
          </button>
        </div>

      </div>

    </div>
  );
}
