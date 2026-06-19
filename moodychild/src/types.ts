/**
 * Type declarations for moodychild daily mood tracker
 */

export interface MoodType {
  id: string;
  emoji: string;
  labelEn: string;
  labelFr: string;
  color: string; // hex matching palette
  descEn: string;
  descFr: string;
}

export interface UserLog {
  id: string;
  date: string; // YYYY-MM-DD
  dateTime: string; // ISO String
  moodId: string;
  note: string; // optional user log note
  emoji: string;
}

export interface UserSettings {
  name: string;
  email: string;
  language: 'EN' | 'FR';
  notificationTime: string; // e.g. "20:00"
  avatarId: string; // avatar pre-selected key
}

export interface AppState {
  currentUser: UserSettings | null;
  logs: UserLog[];
}

export const MOODS: MoodType[] = [
  {
    id: 'soft',
    emoji: '🧸',
    labelEn: 'Soft',
    labelFr: 'Sensible',
    color: '#7F77DD', // lavender-purple
    descEn: 'feeling a bit tender & emotional',
    descFr: 'un peu tendre & émotif'
  },
  {
    id: 'vibing',
    emoji: '👽',
    labelEn: 'Vibing',
    labelFr: 'Tranquille',
    color: '#5DCAA5', // mint teal
    descEn: 'riding high, just plain chilling',
    descFr: 'sur un p\'tit nuage, détendu'
  },
  {
    id: 'chaos',
    emoji: '👾',
    labelEn: 'Silly/Chaos',
    labelFr: 'Foufou',
    color: '#EF9F27', // warm amber
    descEn: 'unhinged energy, pure mischief',
    descFr: 'énergie débordante, pure malice'
  },
  {
    id: 'melting',
    emoji: '💿',
    labelEn: 'Melting',
    labelFr: 'En fusion',
    color: '#F0997B', // peach coral
    descEn: 'softly evaporating under pressure',
    descFr: 's\'évapore doucement sous la pression'
  },
  {
    id: 'loved',
    emoji: '🍒',
    labelEn: 'Loved',
    labelFr: 'Choyé',
    color: '#D4537E', // rose pink
    descEn: 'feeling blessed, warm, & content',
    descFr: 'aimé, entouré, cœur tout chaud'
  },
  {
    id: 'sleepy',
    emoji: '📼',
    labelEn: 'Sleepy',
    labelFr: 'Somnolent',
    color: '#7F77DD', // lavender-purple
    descEn: 'battery is at 1%, need zZz',
    descFr: 'batterie à 1%, besoin de dodo'
  },
  {
    id: 'hyped',
    emoji: '⚡',
    labelEn: 'Hyped',
    labelFr: 'Au max',
    color: '#EF9F27', // warm amber
    descEn: 'slaying the day, major active energy',
    descFr: 'en train de tout déchirer, trop de peps'
  },
  {
    id: 'dead',
    emoji: '🎱',
    labelEn: 'Dead',
    labelFr: 'K.O.',
    color: '#F0997B', // peach coral
    descEn: 'literally cannot process anything',
    descFr: 'impossible de réfléchir, épuisé'
  },
  {
    id: 'maddd',
    emoji: '💣',
    labelEn: 'Maddd',
    labelFr: 'Remonté',
    color: '#D4537E', // rose pink
    descEn: 'mood is spicy, slight irritation detected',
    descFr: 'humeur piquante, légère tension'
  },
  {
    id: 'blessed',
    emoji: '🌈',
    labelEn: 'Blessed',
    labelFr: 'Apaisé',
    color: '#5DCAA5', // mint teal
    descEn: 'peaceful vibes, all is well',
    descFr: 'ondes de paix, tout va bien'
  },
  {
    id: 'sad',
    emoji: '💧',
    labelEn: 'Sad/Teary',
    labelFr: 'Triste/Bleu',
    color: '#3B82F6', // y2k indigo-blue
    descEn: 'shedding some soft emotional tears',
    descFr: 'un peu triste, un petit chagrin émotif'
  },
  {
    id: 'spicy',
    emoji: '🌶️',
    labelEn: 'Spicy/Feisty',
    labelFr: 'Épicé/Piquant',
    color: '#EF4444', // acid red
    descEn: 'spitting fire sparks, high attitude',
    descFr: 'humeur pimentée, un peu de piquant'
  },
  {
    id: 'anxious',
    emoji: '😰',
    labelEn: 'Anxious',
    labelFr: 'Stressé',
    color: '#F59E0B', // gold mustard
    descEn: 'shivering and chattering with overthink',
    descFr: 'plein de tremblements, cerveau en surchauffe'
  },
  {
    id: 'rich',
    emoji: '💵',
    labelEn: 'Rich/Boujee',
    labelFr: 'Gâté/Fier',
    color: '#10B981', // cash emerald
    descEn: 'feeling extremely glamorous and lucky',
    descFr: 'ambiance dorée, de la chance et des paillettes'
  },
  {
    id: 'lonely',
    emoji: '👻',
    labelEn: 'Lonely',
    labelFr: 'Solitaire',
    color: '#6366F1', // night sky purple
    descEn: 'feeling spacey, solitary & spaced out',
    descFr: 'dans ma petite bulle, un peu solitaire'
  },
  {
    id: 'brainrot',
    emoji: '📺',
    labelEn: 'Brainrot',
    labelFr: 'Vide/Figé',
    color: '#A855F7', // cyber violet
    descEn: 'tv screen static, literally zero battery',
    descFr: 'cerveau déconnecté, écran en mode statique'
  }
];

export const AVATARS = [
  { id: 'cat', emoji: '🐱', bg: '#7F77DD' },
  { id: 'bunny', emoji: '🐰', bg: '#D4537E' },
  { id: 'frog', emoji: '🐸', bg: '#5DCAA5' },
  { id: 'bear', emoji: '🐻', bg: '#EF9F27' },
  { id: 'unicorn', emoji: '🦄', bg: '#F0997B' },
  { id: 'sparkles', emoji: '✨', bg: '#7F77DD' }
];

export const TRANSLATIONS = {
  EN: {
    welcome: {
      tagline: 'log your feels in 1–2 taps. like a sticker Pack came to life! 🌱✨',
      cta: 'get started!',
      alreadyAccount: 'already a child? ',
      logIn: 'log in'
    },
    register: {
      title: 'join the club! 🧸',
      subtitle: 'moodychild makes tracking vibes easy-peasy.',
      name: 'your aesthetic name',
      email: 'best email',
      password: 'secret password',
      sso: 'Or connect via Google SSO',
      cta: 'let me in! 🚀',
      orLogin: 'or switch to Log In',
      orRegister: 'or switch to Sign Up',
      loginCta: 'welcome back! 💫'
    },
    moody: {
      title: 'how are you feeling today?',
      subtitle: 'tap to stick your vibe!',
      notePlaceholder: 'add a tiny note? (optional...) ✍️',
      confirm: 'save my vibe! 💖',
      selectPrompt: 'tap an emoji first!',
      successTitle: 'Mood saved! You\'re doing great 💜',
      successSubtitle: 'come back tomorrow for another sticker!'
    },
    history: {
      title: 'vibe record 📓',
      subtitle: 'your weekly snapshot & timeline',
      calendar: 'calendar',
      streak: 'day streak! 🔥',
      insights: 'weekly check-in ✨',
      noInsights: 'log a few days to unlock insights! 🌸',
      emptyTimeline: 'no logs yet. stick your first vibe on the Moody page!'
    },
    profile: {
      title: 'your space 🏡',
      quote: 'you\'re doing amazing, sweetie! ⭐',
      stats: 'statistics 📊',
      totalLogs: 'total stickers',
      currentStreak: 'current streak',
      bestStreak: 'best streak',
      settings: 'settings ⚙️',
      language: 'language / langue',
      notification: 'daily nudge time',
      notifSaved: 'saved notification nudge for ',
      logout: 'sign out 🚪',
      mockNotif: '🔔 notification nudge scheduled for'
    }
  },
  FR: {
    welcome: {
      tagline: 'enregistre tes humeurs en 1 ou 2 taps. comme un pack d\'autocollants vivant ! 🌱✨',
      cta: 'c\'est parti !',
      alreadyAccount: 'déjà membre ? ',
      logIn: 'se connecter'
    },
    register: {
      title: 'rejoins le club ! 🧸',
      subtitle: 'moodychild rend le suivi d\'humeur super sympa.',
      name: 'ton nom branché',
      email: 'ton meilleur e-mail',
      password: 'mot de passe secret',
      sso: 'Ou via Google SSO',
      cta: 'laisse-moi entrer ! 🚀',
      orLogin: 'ou se connecter',
      orRegister: 'ou s\’inscrire',
      loginCta: 'content de te revoir ! 💫'
    },
    moody: {
      title: 'comment te sens-tu aujourd\'hui ?',
      subtitle: 'tapote pour coller ton humeur !',
      notePlaceholder: 'ajouter un petit mot ? (optionnel...) ✍️',
      confirm: 'valider mon humeur ! 💖',
      selectPrompt: 'choisis un émoji d\'abord !',
      successTitle: 'Humeur sauvegardée ! Tu gères 💜',
      successSubtitle: 'reviens demain pour un autre sticker !'
    },
    history: {
      title: 'historique des vibes 📓',
      subtitle: 'ton aperçu de la semaine & journal',
      calendar: 'calendrier',
      streak: 'jours de suite ! 🔥',
      insights: 'bilan de la semaine ✨',
      noInsights: 'enregistre quelques jours pour débloquer les analyses ! 🌸',
      emptyTimeline: 'aucun log pour l\'instant. colle ta première vibe sur la page Moody !'
    },
    profile: {
      title: 'ton espace 🏡',
      quote: 'tu es formidable, ne change rien ! ⭐',
      stats: 'statistiques 📊',
      totalLogs: 'stickers collés',
      currentStreak: 'série actuelle',
      bestStreak: 'meilleure série',
      settings: 'paramètres ⚙️',
      language: 'langue / language',
      notification: 'rappel quotidien',
      notifSaved: 'rappel programmé pour ',
      logout: 'se déconnecter 🚪',
      mockNotif: '🔔 rappel quotidien programmé pour'
    }
  }
};
