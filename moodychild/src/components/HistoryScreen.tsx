import React, { useState } from 'react';
import { UserLog, TRANSLATIONS, MOODS } from '../types';
import { getWeeklyInsight } from '../utils';
import { BrainCircuit, Trash2, CalendarDays, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import MoodSticker from './MoodSticker';

interface HistoryScreenProps {
  language: 'EN' | 'FR';
  logs: UserLog[];
  onDeleteLog: (id: string) => void;
  onGoToLog: () => void;
}

export default function HistoryScreen({ language, logs, onDeleteLog, onGoToLog }: HistoryScreenProps) {
  const t = TRANSLATIONS[language].history;
  const [viewMode, setViewMode] = useState<'7d' | 'month'>('7d');
  const [currentMonthDate, setCurrentMonthDate] = useState(new Date());

  // Generate last 7 days array to display as the calendar stickers
  const getLast7Days = () => {
    const days = [];
    const today = new Date();
    
    // Sort logs by date ascending to map easily
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      // Find log for this specific date
      const dayLog = logs.find(log => log.date === dateStr);
      
      // Day of week short
      const options: Intl.DateTimeFormatOptions = { weekday: 'short' };
      const weekdayName = d.toLocaleDateString(language === 'EN' ? 'en-US' : 'fr-FR', options);
      
      days.push({
        dateStr,
        dayNum: d.getDate(),
        weekday: weekdayName,
        log: dayLog
      });
    }
    return days;
  };

  const getMonthDays = () => {
    const year = currentMonthDate.getFullYear();
    const month = currentMonthDate.getMonth();
    
    const totalDays = new Date(year, month + 1, 0).getDate();
    const startWeekday = new Date(year, month, 1).getDay();
    
    const days = [];
    for (let i = 0; i < startWeekday; i++) {
      days.push({
        isEmpty: true,
        dateKey: `empty-${i}`,
        dayNum: null,
        log: null
      });
    }
    
    for (let d = 1; d <= totalDays; d++) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateKey = `${year}-${mm}-${dd}`;
      const dayLog = logs.find(log => log.date === dateKey);
      
      days.push({
        isEmpty: false,
        dateKey,
        dayNum: d,
        log: dayLog
      });
    }
    return days;
  };

  const currentMonthName = currentMonthDate.toLocaleDateString(language === 'EN' ? 'en-US' : 'fr-FR', {
    month: 'long',
    year: 'numeric'
  });

  const handlePrevMonth = () => {
    setCurrentMonthDate(prev => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() - 1);
      return next;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(prev => {
      const next = new Date(prev);
      next.setMonth(prev.getMonth() + 1);
      return next;
    });
  };

  const calendarDays = getLast7Days();
  const weeklyInsight = getWeeklyInsight(logs, language);

  const totalStickersCount = logs.length;

  return (
    <div className="flex flex-col h-full bg-[#FFFBF2] retro-halftone overflow-y-auto p-5 select-none relative">
      
      {/* Plastic cassette shine texture */}
      <div className="absolute inset-0 retro-plastic-overlay z-10"></div>

      <div className="relative z-20">
        
        {/* Screen Header Poster Banner */}
        <div className="mb-4 text-left">
          <div className="bg-rose-500 border-2.5 border-black px-4 py-1.5 shadow-[4px_4px_0_0_#000] rotate-[-1.2deg] inline-block mb-1.5">
            <h2 className="text-2xl font-black text-white tracking-widest uppercase font-display leading-none">
              {t.title}
            </h2>
          </div>
          <p className="text-[10px] font-black text-black uppercase tracking-wider block bg-white border border-black inline-block px-1.5 py-0.5 ml-1">
            " {t.subtitle} "
          </p>
        </div>

        {/* 1. WEEKLY / MONTHLY EMOJI CALENDAR (Retro Journal Card Look) */}
        <div className="bg-blue-600 border-2.5 border-black rounded-none p-4 shadow-[5px_5px_0_0_#000000] mb-5 rotate-[0.5deg]">
          
          {/* Header & Tabs row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-1.5 bg-black text-white border-2 border-black inline-flex px-3 py-1 font-black shadow-[2px_2px_0px_rgba(255,255,255,0.2)] text-xs uppercase rotate-[-0.5deg]">
              <CalendarDays className="w-3.5 h-3.5 text-[#FFF01F]" />
              <span>{viewMode === '7d' ? (language === 'EN' ? 'Weekly Stickers' : 'Stickers Hebdos') : (language === 'EN' ? 'Monthly Stickers' : 'Stickers Mensuels')}</span>
            </div>

            {/* Toggle Modes with very distinct, high-contrast, beautiful clashing active/inactive states */}
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                id="toggle-7d-btn"
                onClick={() => setViewMode('7d')}
                className={`flex-1 sm:flex-initial px-3.5 py-1 text-xs font-black uppercase tracking-wider cursor-pointer active:translate-y-0.5 transition-all ${
                  viewMode === '7d'
                    ? 'bg-[#FFF01F] text-black border-2 border-black shadow-[2px_2px_0_0_#000]'
                    : 'bg-white text-gray-400 hover:text-black hover:bg-gray-50 border-2 border-dashed border-gray-300'
                }`}
              >
                7D
              </button>
              <button
                id="toggle-month-btn"
                onClick={() => setViewMode('month')}
                className={`flex-1 sm:flex-initial px-3.5 py-1 text-xs font-black uppercase tracking-wider cursor-pointer active:translate-y-0.5 transition-all ${
                  viewMode === 'month'
                    ? 'bg-rose-500 text-white border-2 border-black shadow-[2px_2px_0_0_#000]'
                    : 'bg-white text-gray-400 hover:text-black hover:bg-gray-50 border-2 border-dashed border-gray-300'
                }`}
              >
                {language === 'EN' ? 'Month' : 'Mois'}
              </button>
            </div>
          </div>

          {viewMode === '7d' ? (
            /* 7 columns for latest week - Grid layout */
            <div className="grid grid-cols-7 gap-1 bg-[#FCFBFA] border-2.5 border-black rounded-none p-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
              {calendarDays.map((day) => {
                const hasLog = !!day.log;
                const moodData = hasLog ? MOODS.find(m => m.id === day.log?.moodId) : null;
                
                return (
                  <div 
                    key={day.dateStr} 
                    className={`flex flex-col items-center py-2.5 rounded-none border-2 ${
                      hasLog ? 'border-black bg-amber-50 shadow-[1px_1px_0px_rgba(0,0,0,1)]' : 'border-dashed border-gray-400 bg-gray-50/20'
                    }`}
                  >
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-tight">
                      {day.weekday}
                    </span>

                    <span className="text-xs font-black text-black leading-none my-1">
                      {day.dayNum}
                    </span>

                    {hasLog && day.log ? (
                      <motion.div 
                        whileHover={{ scale: 1.3, rotate: 10 }}
                        className="inline-block select-none cursor-pointer"
                        title={moodData ? (language === 'EN' ? moodData.labelEn : moodData.labelFr) : ''}
                      >
                        <MoodSticker moodId={day.log.moodId} size="xs" />
                      </motion.div>
                    ) : (
                      <button
                        onClick={onGoToLog}
                        className="text-xs text-gray-400 font-black hover:text-[#FFF01F] cursor-pointer transition-colors"
                      >
                        ◌
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Monthly View Grid */
            <div className="flex flex-col gap-2.5">
              {/* month navigation controls */}
              <div className="flex items-center justify-between bg-white border-2 border-black p-1.5 shadow-[2.5px_2.5px_0_0_#000]">
                <button 
                  onClick={handlePrevMonth}
                  className="w-7 h-7 flex items-center justify-center border-2 border-black bg-[#FFF01F] font-black text-xs hover:bg-yellow-400 cursor-pointer active:translate-y-0.5 select-none text-black"
                >
                  ◀
                </button>
                <span className="text-xs font-black uppercase text-black tracking-tight select-none">
                  {currentMonthName}
                </span>
                <button 
                  onClick={handleNextMonth}
                  className="w-7 h-7 flex items-center justify-center border-2 border-black bg-[#FFF01F] font-black text-xs hover:bg-yellow-400 cursor-pointer active:translate-y-0.5 select-none text-black"
                >
                  ▶
                </button>
              </div>

              {/* Day header initials */}
              <div className="grid grid-cols-7 gap-1 text-center font-black text-[10px] text-white uppercase tracking-wider">
                {language === 'EN' 
                  ? ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, idx) => <span key={idx}>{w}</span>)
                  : ['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((w, idx) => <span key={idx}>{w}</span>)
                }
              </div>

              {/* Day cells grid */}
              <div className="grid grid-cols-7 gap-1 bg-[#FCFBFA] border-2.5 border-black rounded-none p-2 shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                {getMonthDays().map((day, idx) => {
                  if (day.isEmpty) {
                    return (
                      <div 
                        key={`empty-${idx}`} 
                        className="aspect-square bg-blue-700/10 border border-transparent rounded-none"
                      />
                    );
                  }

                  const isToday = day.dateKey === new Date().toISOString().split('T')[0];
                  const hasLog = !!day.log;
                  const moodData = hasLog ? MOODS.find(m => m.id === day.log?.moodId) : null;

                  return (
                    <div 
                      key={day.dateKey} 
                      className={`aspect-square flex flex-col items-center justify-center rounded-none border relative ${
                        isToday 
                          ? 'border-[#FFF01F] ring-2 ring-[#FFF01F]/80 ring-offset-1 bg-yellow-50/20' 
                          : hasLog ? 'border-black' : 'border-gray-200'
                      } ${
                        hasLog ? 'bg-amber-50 shadow-[1px_1px_0px_rgba(0,0,0,1)]' : 'bg-gray-50/10'
                      }`}
                    >
                      {/* Day count label top left */}
                      <span className={`text-[8px] font-black leading-none absolute top-0.5 left-1 ${
                        isToday ? 'text-rose-500 font-extrabold' : 'text-gray-400'
                      }`}>
                        {day.dayNum}
                      </span>

                      {hasLog && day.log ? (
                        <motion.div 
                          whileHover={{ scale: 1.3, rotate: 10 }}
                          className="w-6 h-6 flex items-center justify-center select-none cursor-pointer mt-1"
                          title={moodData ? (language === 'EN' ? moodData.labelEn : moodData.labelFr) : ''}
                        >
                          <MoodSticker moodId={day.log.moodId} size="xs" />
                        </motion.div>
                      ) : (
                        <button
                          onClick={onGoToLog}
                          className="w-full h-full flex items-center justify-center text-[9px] text-gray-400 hover:text-[#FFF01F] font-black cursor-pointer pt-2"
                        >
                          ◌
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 2. INSIGHT CARD (Postcard Slogan style) */}
        <div className="bg-lime-400 border-2.5 border-black rounded-none p-4 shadow-[5px_5px_0_0_#1D4ED8] mb-5 relative overflow-hidden rotate-[-1deg]">
          
          <div className="flex items-center gap-1.5 mb-2 bg-black text-white inline-flex px-3 py-1 font-black text-xs uppercase rotate-[1deg]">
            <BrainCircuit className="w-4.5 h-4.5 text-[#FFF01F]" />
            <span>{t.insights}</span>
          </div>

          <p className="text-xs font-black text-black leading-relaxed">
            {weeklyInsight}
          </p>
        </div>

        {/* 3. LOG LIST (TIMELINE) */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-xs font-black text-black uppercase tracking-wider bg-[#FFF01F] border border-black px-2 py-0.5 shadow-[2.5px_2.5px_0px_#000]">
              timeline ({totalStickersCount})
            </h4>
            
            <button
              onClick={onGoToLog}
              className="flex items-center gap-1 bg-white border-2 border-black text-xs font-black px-3 py-1 shadow-[3px_3px_0px_rgba(0,0,0,1)] text-rose-600 cursor-pointer hover:bg-gray-50 active:translate-y-0.5 uppercase tracking-tight transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5 stroke-[3]" />
              <span>add log</span>
            </button>
          </div>

          {logs.length === 0 ? (
            <div className="bg-white border-2.5 border-dashed border-gray-400 rounded-none p-6 text-center text-gray-500 font-extrabold text-xs uppercase tracking-wide">
              ❌ {t.emptyTimeline}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {[...logs].sort((a, b) => b.dateTime.localeCompare(a.dateTime)).map((log) => {
                const moodInfo = MOODS.find(m => m.id === log.moodId);
                const formattedDate = new Date(log.dateTime).toLocaleDateString(language === 'EN' ? 'en-US' : 'fr-FR', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={log.id}
                    className="bg-[#FCFBF8] border-2.5 border-black rounded-none p-3.5 shadow-[4px_4px_0_0_#000] flex items-start gap-3.5 relative hover:shadow-[5px_5px_0_0_#000] transition-all"
                  >
                    
                    {/* Retro Stamp Style Log Frame */}
                    <div 
                      className="w-12 h-12 rounded-none flex items-center justify-center border-2 border-black shadow-[3px_3px_0_0_rgba(0,0,0,1)] flex-shrink-0 overflow-hidden"
                      style={{ backgroundColor: moodInfo?.color || '#FF007F' }}
                    >
                      <MoodSticker moodId={log.moodId} size="sm" />
                    </div>

                    {/* Timeline Info block */}
                    <div className="flex-1 min-w-0 pr-6">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-black text-black uppercase tracking-tight">
                          {language === 'EN' ? moodInfo?.labelEn : moodInfo?.labelFr}
                        </span>
                        <span className="text-[9px] font-black text-gray-500 uppercase">
                          • {formattedDate}
                        </span>
                      </div>

                      <p className="text-xs font-bold text-gray-600 mt-1 line-clamp-2">
                        {log.note || (language === 'EN' ? 'No note recorded ☁️' : 'Pas de note enregistrée ☁️')}
                      </p>
                    </div>

                    {/* Delete stamp action */}
                    <button
                      onClick={() => onDeleteLog(log.id)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-rose-600 cursor-pointer p-1 rounded-none border border-transparent hover:border-black hover:bg-rose-100 transition-all"
                    >
                      <Trash2 className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
