import { MoodType, UserLog, MOODS } from './types';

// Calculate current streak
export function calculateStreak(logs: UserLog[]): number {
  if (logs.length === 0) return 0;
  
  // Get unique dates sorted descending
  const dates = Array.from(new Set(logs.map(l => l.date))).sort((a, b) => b.localeCompare(a));
  
  const todayStr = new Date().toISOString().split('T')[0];
  const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  // If the last log is not from today or yesterday, streak is broken
  if (dates[0] !== todayStr && dates[0] !== yesterdayStr) {
    return 0;
  }
  
  let streak = 1;
  for (let i = 0; i < dates.length - 1; i++) {
    const current = new Date(dates[i]);
    const next = new Date(dates[i + 1]);
    const diffTime = Math.abs(current.getTime() - next.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      streak++;
    } else if (diffDays > 1) {
      break;
    }
  }
  
  return streak;
}

// Calculate best streak
export function calculateBestStreak(logs: UserLog[]): number {
  if (logs.length === 0) return 0;
  
  const dates = Array.from(new Set(logs.map(l => l.date))).sort((a, b) => a.localeCompare(b));
  let best = 1;
  let currentStreak = 1;
  
  for (let i = 0; i < dates.length - 1; i++) {
    const current = new Date(dates[i]);
    const next = new Date(dates[i + 1]);
    const diffTime = Math.abs(next.getTime() - current.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      currentStreak++;
    } else if (diffDays > 1) {
      best = Math.max(best, currentStreak);
      currentStreak = 1;
    }
  }
  
  return Math.max(best, currentStreak);
}

// Generate friendly weekly insights with a positive spin
export function getWeeklyInsight(logs: UserLog[], lang: 'EN' | 'FR'): string {
  if (logs.length < 2) {
    return lang === 'EN'
      ? "Log a couple more days to unlock personalized sticker check-ins! 🌱"
      : "Enregistre encore quelques jours pour débloquer ton bilan personnalisé ! 🌱";
  }

  // Count mood occurrences in latest 7 logs or all logs
  const recentLogs = logs.slice(-7);
  const moodCounts: Record<string, number> = {};
  recentLogs.forEach(log => {
    moodCounts[log.moodId] = (moodCounts[log.moodId] || 0) + 1;
  });

  // Find most frequent mood
  let topMoodId = '';
  let topCount = 0;
  Object.entries(moodCounts).forEach(([mid, count]) => {
    if (count > topCount) {
      topCount = count;
      topMoodId = mid;
    }
  });

  if (lang === 'EN') {
    switch (topMoodId) {
      case 'soft':
        return "You've been in touch with your emotions lately. Soft is beautiful! Let yourself feel it all. 🧸🎀";
      case 'vibing':
      case 'blessed':
        return "Your vibes are peaceful, calm, and grounded. Loving this serene flow for you! Keep chilling. 👽🌈";
      case 'chaos':
      case 'hyped':
        return "Energy is high, chaotic, and sparkling! You're absolutely slaying this week. Keep that glow! ⚡👾";
      case 'melting':
      case 'dead':
      case 'sleepy':
        return "Feeling a bit drained or melting away? Take a deep breath, buy a small treat, and get some cosy rest. You matter! 💿📼🎱";
      case 'loved':
        return "Your heart is overflowing with warm and happy feelings. Keep sharing those lovely vibes with the world! 🍒✨";
      case 'maddd':
        return "Things have been a little spicy or frustrating. It's totally okay to feel annoyed. Scream into a pillow and eat some snacks! 💣🔥";
      case 'sad':
        return "You've been experiencing some blue space or tender tears lately. Crying is super healing! Grab a blanket and some warm tea. 💧🧸";
      case 'spicy':
        return "Your mood has been absolutely fiery, sassy, and spicy! High attitude and speaking your mind. Go conquer the world, firecracker! 🌶️🔥";
      case 'anxious':
        return "You've been hovering in double-thought or cold shivers this week. Slow down, take deep breaths, you are totally safe. 😰🌬️";
      case 'rich':
        return "Aesthetic checks and lucky stars! You're feeling super glamorous, elegant, or secure. Keep glowing, fancy pants! 💵💎";
      case 'lonely':
        return "Felt a bit spacey, quiet, or isolated this week. Remember that your own presence is a cosy cocoon, but you are always loved. 👻💫";
      case 'brainrot':
        return "Cerebral static, zero battery, or silly timeline scrolling! Time to unplug the modem and get out in nature for a bit. Television off! 📺🍀";
      default:
        return "You've been experiencing a rich, colorful mix of feelings this week. Every emotion is valid. Keep being your awesome self! ✨🌈";
    }
  } else {
    // French translation
    switch (topMoodId) {
      case 'soft':
        return "Tu es très connecté·e à tes émotions ces temps-ci. Être sensible, c'est magnifique ! Laisse-toi vivre tout ça. 🧸🎀";
      case 'vibing':
      case 'blessed':
        return "Tes vibes sont calmes, sereines et posées. On adore cette ambiance ultra fluide ! Continue de te détendre. 👽🌈";
      case 'chaos':
      case 'hyped':
        return "Énergie au max, pétillante et dynamique ! Tu déchires tout cette semaine. Reste étincelant·e ! ⚡👾";
      case 'melting':
      case 'dead':
      case 'sleepy':
        return "Tu te sens un peu vidé·e ou à plat ? Respire un bon coup, offre-toi un petit plaisir et repose-toi bien. Tu es important·e ! 💿📼🎱";
      case 'loved':
        return "Ton cœur déborde d'amour et d'ondes positives. Répands cette belle lumière autour de toi ! 🍒✨";
      case 'maddd':
        return "L'ambiance a été un peu électrique ou frustrante. C'est normal de ressentir de la colère. Crie dans un oreiller et prends de bons gâteaux ! 💣🔥";
      case 'sad':
        return "Tu traverses des moments un peu sensibles ou pluvieux. Pleurer fait tellement de bien ! Prends un plaid douillet et un bon thé chaud. 💧🧸";
      case 'spicy':
        return "Ton humeur a été volcanique, piquante et pleine d'attitude ! Tu t'affirmes et ça swingue. Reste pimenté·e ! 🌶️🔥";
      case 'anxious':
        return "Tu as eu des petits tremblements ou le cerveau qui surchauffe ces temps-ci. Respire doucement, prends ton temps, tout va bien se passer. 😰🌬️";
      case 'rich':
        return "Paillettes et ondes de chance ! Tu te sens super fier·e, gâté·e ou glamour. Continue de briller comme un bijou ! 💵💎";
      case 'lonely':
        return "Un peu dans les nuages, solitaire ou déconnecté·e cette semaine. Ta propre présence est un cocon précieux, mais tu es aimé·e. 👻💫";
      case 'brainrot':
        return "Cerevau branché sur pause, écran figé ou pur défilement de memes ! Déconnecte ton modem et va prendre un peu l'air frais. 📺🍀";
      default:
        return "Tu traverses une palette d'émotions très riche cette semaine. Chaque ressenti a sa place. Reste toi-même, tu es génial·e ! ✨🌈";
    }
  }
}

// Mock initial data for cute appearance
export function getMockLogs(): UserLog[] {
  const logs: UserLog[] = [];
  const today = new Date();
  
  // Generate 6 days of previous logs to pre-populate beautifully
  const moods = ['vibing', 'loved', 'chaos', 'soft', 'blessed', 'hyped'];
  
  for (let i = 6; i > 0; i--) {
    const historicalDate = new Date();
    historicalDate.setDate(today.getDate() - i);
    const dateStr = historicalDate.toISOString().split('T')[0];
    const mId = moods[i - 1];
    const matchedMood = MOODS.find(m => m.id === mId) || MOODS[0];
    
    logs.push({
      id: `mock-${i}`,
      date: dateStr,
      dateTime: historicalDate.toISOString(),
      moodId: mId,
      emoji: matchedMood.emoji,
      note: i === 5 ? 'Vibing with sweet music and iced latte! ☕' : i === 3 ? 'Pure chaos today, running late to class but fit looks fire' : 'Cute routine, felt happy!'
    });
  }
  
  return logs;
}
