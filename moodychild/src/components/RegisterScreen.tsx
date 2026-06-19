import React, { useState } from 'react';
import { TRANSLATIONS } from '../types';
import { Mail, Lock, User, Chrome, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterScreenProps {
  language: 'EN' | 'FR';
  onRegisterSuccess: (name: string, email: string) => void;
}

export default function RegisterScreen({ language, onRegisterSuccess }: RegisterScreenProps) {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const t = TRANSLATIONS[language].register;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError(language === 'EN' ? 'please fill in all fields! 🥺' : 'remplis tous les champs stp ! 🥺');
      return;
    }
    if (!isLogin && !name) {
      setError(language === 'EN' ? 'we need your aesthetic name! ✨' : 'on a besoin de ton nom stylé ! ✨');
      return;
    }

    setError('');
    onRegisterSuccess(isLogin ? (name || email.split('@')[0]) : name, email);
  };

  const handleGoogleSSO = () => {
    const mockNames = ['cyberCherub', 'sunsetSip', 'bubblyPuppy', 'lavenderSky', 'matchaChild'];
    const selectedName = mockNames[Math.floor(Math.random() * mockNames.length)];
    onRegisterSuccess(selectedName, `${selectedName}@gmail.com`);
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 overflow-y-auto bg-amber-400 retro-halftone select-none relative">
      
      {/* Plastic cassette cover texture/shine */}
      <div className="absolute inset-0 retro-plastic-overlay z-10"></div>

      <div className="flex flex-col mt-2 relative z-20">
        
        {/* Floating sticker icons */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-4xl animate-pulse">🧸</span>
          <span className="bg-black text-white text-[10px] font-black px-2.5 py-1 uppercase tracking-widest rotate-3 select-none">
            {isLogin ? 'LOG IN' : 'SIGN UP'}
          </span>
          <span className="text-4xl animate-bounce">⚡</span>
        </div>

        {/* Paper Poster container card */}
        <div className="bg-[#FCFBF8] border-3 border-black p-5 shadow-[6px_6px_0px_#000000] rotate-[-1deg] mb-6">
          <h2 className="text-3xl font-black text-black tracking-tighter uppercase font-display mb-1">
            {isLogin ? TRANSLATIONS[language].welcome.logIn + '! 💫' : t.title}
          </h2>
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-tight leading-tight">
            {t.subtitle}
          </p>
        </div>

        {/* Form elements with offset black shadows */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          {error && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-rose-100 text-rose-700 text-xs font-black p-3 border-2 border-black rounded-none text-center shadow-[3px_3px_0_0_#000]"
            >
              {error}
            </motion.div>
          )}

          {/* Name Input */}
          {!isLogin && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-black text-black uppercase tracking-wider ml-1">{t.name}</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. cherryBomb 🍒"
                  className="w-full bg-white border-2.5 border-black rounded-none py-3 pl-11 pr-4 text-xs font-bold focus:outline-none focus:bg-amber-50 transition-all placeholder:text-gray-400 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
                />
              </div>
            </div>
          )}

          {/* Email Input */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-black text-black uppercase tracking-wider ml-1">{t.email}</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@vibe.club"
                className="w-full bg-white border-2.5 border-black rounded-none py-3 pl-11 pr-4 text-xs font-bold focus:outline-none focus:bg-amber-50 transition-all placeholder:text-gray-400 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-black text-black uppercase tracking-wider ml-1">{t.password}</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border-2.5 border-black rounded-none py-3 pl-11 pr-4 text-xs font-bold focus:outline-none focus:bg-amber-50 transition-all placeholder:text-gray-400 shadow-[3px_3px_0px_rgba(0,0,0,1)]"
              />
            </div>
          </div>

          {/* Submit Action Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-blue-600 text-white font-black text-sm py-3.5 rounded-none border-2.5 border-black shadow-[4px_4px_0_0_#000] flex items-center justify-center gap-2 mt-2 transition-all cursor-pointer uppercase tracking-tight font-display"
          >
            {isLogin ? t.loginCta : t.cta}
            <Sparkles className="w-4 h-4" />
          </motion.button>
        </form>

        {/* Alternate Google SSO layout (collage stamp icon) */}
        <div className="flex flex-col items-center gap-3 mt-4">
          <div className="h-px w-full bg-black/20 relative my-1">
            <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 px-3 text-[10px] font-black text-black uppercase">
              OR SPEEDY
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleSSO}
            type="button"
            className="w-full bg-white text-black font-black text-xs py-3 px-4 rounded-none border-2.5 border-black shadow-[3px_3px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 cursor-pointer transition-all hover:bg-gray-50 uppercase font-display"
          >
            <Chrome className="w-4 h-4 text-rose-600 stroke-[3]" />
            {t.sso}
          </motion.button>
        </div>
      </div>

      {/* Switch State Button */}
      <div className="text-center mt-5 mb-2 relative z-20">
        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setError('');
          }}
          className="text-xs font-black text-black bg-white border-2 border-black px-4 py-2 rounded-none shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:bg-gray-50 active:translate-y-0.5 uppercase tracking-wide cursor-pointer"
        >
          {isLogin ? t.orRegister : t.orLogin}
        </button>
      </div>

    </div>
  );
}
