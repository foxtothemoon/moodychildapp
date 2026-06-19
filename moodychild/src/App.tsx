import React, { useState, useEffect, useRef } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import RegisterScreen from './components/RegisterScreen';
import MoodyScreen from './components/MoodyScreen';
import HistoryScreen from './components/HistoryScreen';
import ProfileScreen from './components/ProfileScreen';
import { UserSettings, UserLog, MOODS, AVATARS, TRANSLATIONS } from './types';
import { getMockLogs, calculateStreak } from './utils';
import { Heart, Calendar, User, Smile, ArrowRight, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [language, setLanguage] = useState<'EN' | 'FR'>('EN');
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'register' | 'moody' | 'history' | 'profile'>('welcome');
  const [currentUser, setCurrentUser] = useState<UserSettings | null>(null);
  const [logs, setLogs] = useState<UserLog[]>([]);
  
  // Custom mock push notification state
  const [pushAlert, setPushAlert] = useState<{ show: boolean; text: string } | null>(null);
  
  // Confetti helper state for interactive sticker clicks on desktop side margins
  const [bounces, setBounces] = useState<Record<string, boolean>>({});

  // Touch tracking for swipe gestures
  const touchStartX = useRef<number | null>(null);

  // Initialize state from LocalStorage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('moodychild_user');
      const storedLogs = localStorage.getItem('moodychild_logs');
      const storedLang = localStorage.getItem('moodychild_lang');

      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
        setCurrentScreen('moody'); // skip onboarding if already registered
      }
      
      if (storedLogs) {
        setLogs(JSON.parse(storedLogs));
      } else {
        // Hydrate with cool historical mock data so it looks pre-filled and fun
        const initialMock = getMockLogs();
        setLogs(initialMock);
        localStorage.setItem('moodychild_logs', JSON.stringify(initialMock));
      }

      if (storedLang === 'EN' || storedLang === 'FR') {
        setLanguage(storedLang);
      }
    } catch (e) {
      console.warn("Storage reading failed, initializing empty", e);
    }
  }, []);

  // Save changes to localstorage when logs or credentials change
  const saveLogsToStorage = (updatedLogs: UserLog[]) => {
    setLogs(updatedLogs);
    localStorage.setItem('moodychild_logs', JSON.stringify(updatedLogs));
  };

  const handleRegisterSuccess = (name: string, email: string) => {
    const newUser: UserSettings = {
      name: name || 'viber',
      email: email || 'vibe@moodychild.club',
      language: language,
      notificationTime: '21:00',
      avatarId: 'frog' // default cute template avatar
    };
    
    setCurrentUser(newUser);
    localStorage.setItem('moodychild_user', JSON.stringify(newUser));
    setCurrentScreen('moody');

    const congratsMsg = language === 'EN'
      ? `Welcome to the club, @${newUser.name}! 🚀 Your Y2K vibe passport is ready!`
      : `Bienvenue au club, @${newUser.name} ! 🚀 Ton passeport d'humeur Y2K est prêt !`;
    triggerPushNotification(congratsMsg);
  };

  const handleUpdateUser = (updated: UserSettings) => {
    setCurrentUser(updated);
    localStorage.setItem('moodychild_user', JSON.stringify(updated));
  };

  const handleLanguageChange = (lang: 'EN' | 'FR') => {
    setLanguage(lang);
    localStorage.setItem('moodychild_lang', lang);
  };

  const handleAddLog = (moodId: string, note: string) => {
    const matchedMood = MOODS.find(m => m.id === moodId);
    if (!matchedMood) return;

    const todayStr = new Date().toISOString().split('T')[0];
    
    const newLog: UserLog = {
      id: `log-${Date.now()}`,
      date: todayStr,
      dateTime: new Date().toISOString(),
      moodId,
      note,
      emoji: matchedMood.emoji
    };

    const updated = [newLog, ...logs];
    saveLogsToStorage(updated);
    
    // Auto shift to history page to view the calendar immediately
    setCurrentScreen('history');
  };

  const handleDeleteLog = (id: string) => {
    const filtered = logs.filter(l => l.id !== id);
    saveLogsToStorage(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem('moodychild_user');
    setCurrentUser(null);
    setCurrentScreen('welcome');
  };

  const triggerPushNotification = (text: string) => {
    setPushAlert({ show: true, text });
    
    // Automatically hide after 4.5 seconds
    setTimeout(() => {
      setPushAlert(prev => {
        if (prev?.text === text) return null;
        return prev;
      });
    }, 4500);
  };

  // Swipe Gestures Tracking
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!currentUser) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!currentUser || touchStartX.current === null) return;
    
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    const tabsOrder: ('moody' | 'history' | 'profile')[] = ['moody', 'history', 'profile'];
    const currentIndex = tabsOrder.indexOf(currentScreen as any);
    
    if (currentIndex === -1) return;

    if (diff > 75) {
      const nextIndex = Math.max(0, currentIndex - 1);
      setCurrentScreen(tabsOrder[nextIndex]);
    } else if (diff < -75) {
      const nextIndex = Math.min(tabsOrder.length - 1, currentIndex + 1);
      setCurrentScreen(tabsOrder[nextIndex]);
    }
  };

  // Helper to trigger sticker flip animations on side margins
  const triggerStickerBounce = (emojiId: string) => {
    setBounces(prev => ({ ...prev, [emojiId]: true }));
    setTimeout(() => {
      setBounces(prev => ({ ...prev, [emojiId]: false }));
    }, 1000);
  };

  const renderActiveScreen = () => {
    if (!currentUser) {
      if (currentScreen === 'welcome') {
        return (
          <WelcomeScreen
            language={language}
            onNext={() => setCurrentScreen('register')}
            onGoToLogin={() => setCurrentScreen('register')}
          />
        );
      }
      return (
        <RegisterScreen
          language={language}
          onRegisterSuccess={handleRegisterSuccess}
        />
      );
    }

    switch (currentScreen) {
      case 'moody':
        return (
          <MoodyScreen
            language={language}
            onAddLog={handleAddLog}
          />
        );
      case 'history':
        return (
          <HistoryScreen
            language={language}
            logs={logs}
            onDeleteLog={handleDeleteLog}
            onGoToLog={() => setCurrentScreen('moody')}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            language={language}
            currentUser={currentUser}
            onLanguageChange={handleLanguageChange}
            onUpdateUser={handleUpdateUser}
            logs={logs}
            onLogout={handleLogout}
            onTriggerMockPush={triggerPushNotification}
          />
        );
      default:
        return (
          <MoodyScreen
            language={language}
            onAddLog={handleAddLog}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF2] flex flex-col items-center justify-center p-0 sm:p-6 overflow-hidden font-sans relative antialiased leading-relaxed">
      
      {/* RETRO PHOTOCOPY BACKGROUND EFFECT FOR WEB PREVIEW */}
      <div 
        className="absolute inset-0 z-0 opacity-15 pointer-events-none hidden sm:block"
        style={{
          backgroundImage: `
            radial-gradient(#10B981 1.8px, transparent 1.8px), 
            radial-gradient(#FF007F 1.8px, #FFFBF2 1.8px)
          `,
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px'
        }}
      ></div>

      {/* Floating retro graphic stickers on web screen margins */}
      <div className="absolute left-10 top-1/4 hidden xl:flex flex-col gap-8 z-10">
        <motion.div
          animate={bounces['emoji1'] ? { rotate: [0, 360], scale: [1, 1.4, 1] } : { y: [0, -10, 0] }}
          transition={bounces['emoji1'] ? { type: "tween", duration: 0.6 } : { type: "tween", repeat: Infinity, duration: 4, ease: "easeInOut" }}
          onClick={() => triggerStickerBounce('emoji1')}
          className="w-16 h-16 bg-white border-2.5 border-black rounded-none flex items-center justify-center text-4xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] cursor-pointer select-none rotate-[-12deg]"
        >
          🥰
        </motion.div>
        
        <motion.div
          animate={bounces['emoji2'] ? { rotate: [0, -360], scale: [1, 1.4, 1] } : { y: [0, 8, 0] }}
          transition={bounces['emoji2'] ? { type: "tween", duration: 0.6 } : { type: "tween", repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
          onClick={() => triggerStickerBounce('emoji2')}
          className="w-16 h-16 bg-[#FFF01F] border-2.5 border-black rounded-none flex items-center justify-center text-4xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] cursor-pointer select-none rotate-[15deg]"
        >
          💥
        </motion.div>

        <motion.div
          animate={bounces['emoji3'] ? { rotate: [0, 360], scale: [1, 1.4, 1] } : { y: [0, -12, 0] }}
          transition={bounces['emoji3'] ? { type: "tween", duration: 0.6 } : { type: "tween", repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          onClick={() => triggerStickerBounce('emoji3')}
          className="w-16 h-16 bg-blue-600 border-2.5 border-black rounded-none flex items-center justify-center text-4xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] cursor-pointer select-none rotate-[-5deg]"
        >
          ⚡
        </motion.div>
      </div>

      <div className="absolute right-10 bottom-1/4 hidden xl:flex flex-col gap-8 z-10">
        <motion.div
          animate={bounces['emoji4'] ? { rotate: [0, 360], scale: [1, 1.4, 1] } : { y: [0, 10, 0] }}
          transition={bounces['emoji4'] ? { type: "tween", duration: 0.6 } : { type: "tween", repeat: Infinity, duration: 4.2, ease: "easeInOut", delay: 0.2 }}
          onClick={() => triggerStickerBounce('emoji4')}
          className="w-16 h-16 bg-rose-500 border-2.5 border-black rounded-none flex items-center justify-center text-4xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] cursor-pointer select-none rotate-[8deg]"
        >
          🧸
        </motion.div>

        <motion.div
          animate={bounces['emoji5'] ? { rotate: [0, -360], scale: [1, 1.4, 1] } : { y: [0, -8, 0] }}
          transition={bounces['emoji5'] ? { type: "tween", duration: 0.6 } : { type: "tween", repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.7 }}
          onClick={() => triggerStickerBounce('emoji5')}
          className="w-16 h-16 bg-lime-400 border-2.5 border-black rounded-none flex items-center justify-center text-4xl shadow-[5px_5px_0_0_rgba(0,0,0,1)] cursor-pointer select-none rotate-[-15deg]"
        >
          🍧
        </motion.div>
      </div>

      {/* SOLID CHUNKY SMARTPHONE CONTAINER FRAME */}
      <div className="w-full max-w-md sm:h-[800px] h-screen bg-white rounded-none sm:rounded-none border-none sm:border-8 sm:border-black shadow-none sm:shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] relative z-10 flex flex-col justify-between overflow-hidden">
        
        {/* RETRO TOP STATUS BAR (Image 3 design concept) */}
        <div className="bg-[#FCFBF8] border-b-2.5 border-black py-2.5 px-6 flex justify-between items-center text-[10px] font-black text-black select-none flex-shrink-0 z-20 uppercase tracking-widest">
          <div className="flex items-center gap-1">
            <span className="font-display">moodychild ⚡</span>
          </div>
          
          <div className="w-20 h-4 bg-black border border-black hidden sm:block"></div>
          
          <div className="flex items-center gap-2">
            <span>12:45 UTC</span>
            <span>📶</span>
            <span>🔋 OK</span>
          </div>
        </div>

        {/* LOGO HEADER ROW (Only when logged in) */}
        {currentUser && (
          <div className="bg-white px-5 py-3 border-b-3 border-black flex items-center justify-between z-20 flex-shrink-0 select-none">
            
            {/* Logo Stamp Button */}
            <button 
              onClick={() => setCurrentScreen('moody')}
              className="flex items-center gap-1 bg-[#FFF01F] border-2 border-black px-2.5 py-1 shadow-[2px_2px_0px_#000] rotate-[-1deg]"
            >
              <span className="text-xl">🧸</span>
              <span className="text-sm font-black text-black tracking-tight font-display uppercase">
                moodychild
              </span>
            </button>

            {/* Quick stats and toggle shortcuts */}
            <div className="flex items-center gap-2">
              {/* Daily Streak Indicator Sticker stamp */}
              <motion.div 
                whileHover={{ scale: 1.1 }}
                onClick={() => setCurrentScreen('history')}
                className="bg-rose-500 text-white border-2 border-black rounded-none px-3 py-1 text-xs font-black flex items-center gap-1 shadow-[2px_2px_0_rgba(0,0,0,1)] cursor-pointer rotate-1"
              >
                <span>🔥</span>
                <span>{calculateStreak(logs)}D</span>
              </motion.div>

              {/* Mini Avatar Stamp cutout */}
              <button
                onClick={() => setCurrentScreen('profile')}
                className="w-8 h-8 rounded-none border-2 border-black flex items-center justify-center text-lg cursor-pointer hover:rotate-12 transition-transform shadow-[2px_2px_0_rgba(0,0,0,1)]"
                style={{
                  backgroundColor: AVATARS.find(a => a.id === currentUser.avatarId)?.bg || '#FFF01F'
                }}
              >
                {AVATARS.find(a => a.id === currentUser.avatarId)?.emoji || '🐱'}
              </button>
            </div>

          </div>
        )}

        {/* PUSH NOTIFICATION COLLAGE ALERTS */}
        <AnimatePresence>
          {pushAlert?.show && (
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              className="absolute top-12 left-3 right-3 bg-white border-3 border-black rounded-none p-3.5 z-50 shadow-[5px_5px_0_0_rgba(0,0,0,1)] select-none rotate-[-1deg]"
            >
              <div className="flex items-center gap-2 mb-1.5 pb-1 border-b border-black/10">
                <span className="text-xl">🗣️</span>
                <div className="flex-1 min-w-0">
                  <h5 className="text-[10px] font-black text-black uppercase tracking-wide">moodychild • ALERT</h5>
                </div>
                <button 
                  onClick={() => setPushAlert(null)}
                  className="text-black hover:text-rose-500 font-extrabold text-xs px-1.5 border border-black shadow-[1px_1px_0_#000]"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs font-bold text-gray-800 leading-snug">
                {pushAlert.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ACTIVE SCREEN WORKSPACE CONTAINER with Swiping and Motion fade tags */}
        <div 
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 min-h-0 bg-[#FFFBF2] transition-all relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {renderActiveScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM TAB BAR NAVIGATION (Sharper edges, retro stickers) */}
        {currentUser && (
          <div className="bg-[#FCFBF8] border-t-3 border-black py-4 px-3 flex justify-around items-center z-20 flex-shrink-0 select-none">
            
            {/* Moody logging Tab */}
            <button
              onClick={() => setCurrentScreen('moody')}
              className={`flex flex-col items-center gap-1 relative cursor-pointer ${
                currentScreen === 'moody' ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-none border-2 transition-all ${
                currentScreen === 'moody' ? 'bg-rose-500 text-white border-black scale-105 shadow-[3px_3px_0_rgba(0,0,0,1)]' : 'bg-transparent border-transparent'
              }`}>
                <Smile className="w-5.5 h-5.5 stroke-[2.5]" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest mt-0.5">
                {language === 'EN' ? 'Moody' : 'Humeur'}
              </span>
            </button>

            {/* History Tab */}
            <button
              onClick={() => setCurrentScreen('history')}
              className={`flex flex-col items-center gap-1 relative cursor-pointer ${
                currentScreen === 'history' ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-none border-2 transition-all ${
                currentScreen === 'history' ? 'bg-amber-400 text-black border-black scale-105 shadow-[3px_3px_0_rgba(0,0,0,1)]' : 'bg-transparent border-transparent'
              }`}>
                <Calendar className="w-5.5 h-5.5 stroke-[2.5]" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest mt-0.5">
                {language === 'EN' ? 'Vibes' : 'Histoire'}
              </span>
            </button>

            {/* Profile Tab */}
            <button
              onClick={() => setCurrentScreen('profile')}
              className={`flex flex-col items-center gap-1 relative cursor-pointer ${
                currentScreen === 'profile' ? 'text-black' : 'text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-none border-2 transition-all ${
                currentScreen === 'profile' ? 'bg-blue-600 text-white border-black scale-105 shadow-[3px_3px_0_rgba(0,0,0,1)]' : 'bg-transparent border-transparent'
              }`}>
                <User className="w-5.5 h-5.5 stroke-[2.5]" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest mt-0.5">
                {language === 'EN' ? 'Space' : 'Espace'}
              </span>
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
