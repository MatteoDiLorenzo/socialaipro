import type { 
  User, DashboardStats, ChartData, ContentPerformance, 
  AlgorithmInsight, BestTimeSlot, GeneratedContent, VideoAnalysis,
  Competitor, ViralPrediction, SmartNotification, CalendarEvent,
  Trend, Niche, SubscriptionPlan
} from '@/types';

export const mockUser: User = {
  id: '1',
  name: 'Marco Creator',
  email: 'marco@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marco',
  plan: 'pro',
  accounts: [
    {
      id: '1',
      platform: 'tiktok',
      username: '@marcocreator',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TikTok',
      followers: 125000,
      following: 450,
      posts: 342,
      isConnected: true
    },
    {
      id: '2',
      platform: 'instagram',
      username: '@marcocreator',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=IG',
      followers: 89000,
      following: 520,
      posts: 287,
      isConnected: true
    }
  ],
  createdAt: new Date('2023-01-15')
};

export const mockStats: DashboardStats = {
  views: 2450000,
  viewsChange: 23.5,
  likes: 187000,
  likesChange: 18.2,
  comments: 12400,
  commentsChange: 31.4,
  shares: 8900,
  sharesChange: 15.7,
  followers: 214000,
  followersChange: 8.3,
  engagementRate: 8.7,
  engagementChange: 12.1,
  watchTime: 45.2,
  watchTimeChange: 5.8,
  retention: 68.4,
  retentionChange: 3.2
};

export const mockChartData: ChartData[] = [
  { date: '2024-01-01', views: 45000, likes: 3200, comments: 180, shares: 120, followers: 198000, engagement: 7.8 },
  { date: '2024-01-02', views: 52000, likes: 3800, comments: 220, shares: 150, followers: 198500, engagement: 8.1 },
  { date: '2024-01-03', views: 48000, likes: 3500, comments: 195, shares: 135, followers: 199000, engagement: 7.9 },
  { date: '2024-01-04', views: 61000, likes: 4200, comments: 280, shares: 190, followers: 199800, engagement: 8.5 },
  { date: '2024-01-05', views: 58000, likes: 4000, comments: 250, shares: 170, followers: 200500, engagement: 8.3 },
  { date: '2024-01-06', views: 72000, likes: 5100, comments: 340, shares: 230, followers: 201500, engagement: 9.2 },
  { date: '2024-01-07', views: 68000, likes: 4800, comments: 310, shares: 210, followers: 202300, engagement: 8.9 },
  { date: '2024-01-08', views: 55000, likes: 3900, comments: 240, shares: 160, followers: 202900, engagement: 8.4 },
  { date: '2024-01-09', views: 63000, likes: 4500, comments: 290, shares: 200, followers: 203800, engagement: 8.7 },
  { date: '2024-01-10', views: 59000, likes: 4200, comments: 270, shares: 185, followers: 204500, engagement: 8.6 },
  { date: '2024-01-11', views: 75000, likes: 5400, comments: 380, shares: 260, followers: 205800, engagement: 9.5 },
  { date: '2024-01-12', views: 82000, likes: 5900, comments: 420, shares: 290, followers: 207200, engagement: 9.8 },
  { date: '2024-01-13', views: 78000, likes: 5600, comments: 390, shares: 270, followers: 208500, engagement: 9.6 },
  { date: '2024-01-14', views: 85000, likes: 6100, comments: 450, shares: 310, followers: 210000, engagement: 10.1 },
  { date: '2024-01-15', views: 91000, likes: 6600, comments: 490, shares: 340, followers: 211800, engagement: 10.4 },
  { date: '2024-01-16', views: 88000, likes: 6300, comments: 460, shares: 320, followers: 213200, engagement: 10.2 },
  { date: '2024-01-17', views: 95000, likes: 6900, comments: 520, shares: 360, followers: 214000, engagement: 10.6 },
  { date: '2024-01-18', views: 102000, likes: 7500, comments: 580, shares: 400, followers: 215500, engagement: 11.1 },
  { date: '2024-01-19', views: 98000, likes: 7100, comments: 540, shares: 380, followers: 217000, engagement: 10.8 },
  { date: '2024-01-20', views: 105000, likes: 7800, comments: 610, shares: 420, followers: 218500, engagement: 11.3 },
  { date: '2024-01-21', views: 110000, likes: 8200, comments: 650, shares: 450, followers: 220000, engagement: 11.6 },
  { date: '2024-01-22', views: 108000, likes: 8000, comments: 630, shares: 440, followers: 221500, engagement: 11.5 },
  { date: '2024-01-23', views: 115000, likes: 8600, comments: 690, shares: 480, followers: 223000, engagement: 11.9 },
  { date: '2024-01-24', views: 122000, likes: 9200, comments: 750, shares: 520, followers: 224800, engagement: 12.3 },
  { date: '2024-01-25', views: 118000, likes: 8900, comments: 720, shares: 500, followers: 226500, engagement: 12.1 },
  { date: '2024-01-26', views: 125000, likes: 9500, comments: 780, shares: 540, followers: 228000, engagement: 12.5 },
  { date: '2024-01-27', views: 132000, likes: 10100, comments: 840, shares: 580, followers: 229800, engagement: 12.9 },
  { date: '2024-01-28', views: 128000, likes: 9800, comments: 810, shares: 560, followers: 231500, engagement: 12.7 },
  { date: '2024-01-29', views: 135000, likes: 10400, comments: 870, shares: 600, followers: 233000, engagement: 13.0 },
  { date: '2024-01-30', views: 142000, likes: 11000, comments: 930, shares: 640, followers: 234800, engagement: 13.4 }
];

export const mockContent: ContentPerformance[] = [
  {
    id: '1',
    title: 'Come sono passato da 0 a 100k in 3 mesi 🔥',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=300&h=400&fit=crop',
    platform: 'tiktok',
    views: 1250000,
    likes: 89000,
    comments: 5400,
    shares: 12300,
    engagementRate: 12.4,
    watchTime: 52.3,
    retention: 78.5,
    postedAt: new Date('2024-01-28T18:30:00'),
    duration: 45,
    hashtags: ['#growth', '#tiktoktips', '#creator', '#viral']
  },
  {
    id: '2',
    title: 'Il segreto dell\'algoritmo che nessuno ti dice 🤫',
    thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=300&h=400&fit=crop',
    platform: 'tiktok',
    views: 980000,
    likes: 72000,
    comments: 4200,
    shares: 9800,
    engagementRate: 11.8,
    watchTime: 48.7,
    retention: 72.3,
    postedAt: new Date('2024-01-25T19:00:00'),
    duration: 38,
    hashtags: ['#algorithm', '#secret', '#tips', '#growth']
  },
  {
    id: '3',
    title: 'Behind the scenes del mio setup 🎬',
    thumbnail: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&h=400&fit=crop',
    platform: 'instagram',
    views: 450000,
    likes: 38000,
    comments: 2100,
    shares: 4500,
    engagementRate: 10.2,
    watchTime: 42.1,
    retention: 65.8,
    postedAt: new Date('2024-01-22T17:45:00'),
    duration: 60,
    hashtags: ['#bts', '#setup', '#creatorlife', '#studio']
  },
  {
    id: '4',
    title: '3 errori che stai facendo su TikTok ❌',
    thumbnail: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=300&h=400&fit=crop',
    platform: 'tiktok',
    views: 720000,
    likes: 54000,
    comments: 3800,
    shares: 7600,
    engagementRate: 11.2,
    watchTime: 44.5,
    retention: 68.9,
    postedAt: new Date('2024-01-20T20:15:00'),
    duration: 32,
    hashtags: ['#mistakes', '#tiktoktips', '#learn', '#growth']
  },
  {
    id: '5',
    title: 'La mia routine mattutina ☀️',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&h=400&fit=crop',
    platform: 'instagram',
    views: 380000,
    likes: 31000,
    comments: 1800,
    shares: 3200,
    engagementRate: 9.8,
    watchTime: 38.9,
    retention: 62.4,
    postedAt: new Date('2024-01-18T08:00:00'),
    duration: 45,
    hashtags: ['#morningroutine', '#lifestyle', '#productivity', '#morning']
  },
  {
    id: '6',
    title: 'Come creo i miei reel virali 🎥',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=300&h=400&fit=crop',
    platform: 'instagram',
    views: 620000,
    likes: 48000,
    comments: 2900,
    shares: 5800,
    engagementRate: 10.9,
    watchTime: 46.2,
    retention: 70.1,
    postedAt: new Date('2024-01-15T19:30:00'),
    duration: 30,
    hashtags: ['#reels', '#viral', '#tutorial', '#contentcreation']
  }
];

export const mockInsights: AlgorithmInsight[] = [
  {
    id: '1',
    type: 'time',
    title: 'Orario d\'oro identificato',
    description: 'I tuoi contenuti performano meglio tra le 18:00 e le 20:00',
    impact: 'high',
    metric: 'Engagement',
    value: '+34%',
    recommendation: 'Programma i tuoi post principali in questa fascia oraria'
  },
  {
    id: '2',
    type: 'duration',
    title: 'Durata ideale: 30-45 secondi',
    description: 'I video di questa durata hanno il 28% di retention in più',
    impact: 'high',
    metric: 'Retention',
    value: '+28%',
    recommendation: 'Mantieni i video brevi e concetti per massimizzare la retention'
  },
  {
    id: '3',
    type: 'format',
    title: 'Formato "How-to" performante',
    description: 'I tutorial hanno un engagement rate del 15.2%',
    impact: 'high',
    metric: 'Engagement',
    value: '15.2%',
    recommendation: 'Crea più contenuti educativi e tutorial'
  },
  {
    id: '4',
    type: 'hashtag',
    title: 'Hashtag strategici',
    description: '#tiktoktips e #growth portano il 40% di views in più',
    impact: 'medium',
    metric: 'Views',
    value: '+40%',
    recommendation: 'Usa questi hashtag nei contenuti principali'
  },
  {
    id: '5',
    type: 'content',
    title: 'Hook efficace nei primi 3 secondi',
    description: 'I video con hook forte nei primi 3 secondi hanno retention superiore',
    impact: 'high',
    metric: 'Retention',
    value: '+45%',
    recommendation: 'Inizia sempre con una domanda o una affermazione provocatoria'
  }
];

export const mockBestTimes: BestTimeSlot[] = [
  { day: 'Lun', hour: 18, engagement: 12.5, views: 45000, score: 95 },
  { day: 'Lun', hour: 19, engagement: 11.8, views: 42000, score: 92 },
  { day: 'Mar', hour: 18, engagement: 10.9, views: 38000, score: 88 },
  { day: 'Mar', hour: 20, engagement: 11.2, views: 39000, score: 89 },
  { day: 'Mer', hour: 19, engagement: 13.1, views: 48000, score: 98 },
  { day: 'Mer', hour: 20, engagement: 12.8, views: 47000, score: 97 },
  { day: 'Gio', hour: 18, engagement: 11.5, views: 41000, score: 90 },
  { day: 'Gio', hour: 19, engagement: 12.2, views: 44000, score: 93 },
  { day: 'Ven', hour: 19, engagement: 12.9, views: 46000, score: 96 },
  { day: 'Ven', hour: 20, engagement: 12.4, views: 45000, score: 94 },
  { day: 'Sab', hour: 10, engagement: 10.5, views: 35000, score: 85 },
  { day: 'Sab', hour: 11, engagement: 10.8, views: 36000, score: 86 },
  { day: 'Dom', hour: 15, engagement: 11.0, views: 37000, score: 87 },
  { day: 'Dom', hour: 16, engagement: 11.3, views: 38000, score: 88 }
];

export const mockGeneratedContent: GeneratedContent[] = [
  {
    id: '1',
    type: 'title',
    content: 'Il trucco che ha cambiato il mio algoritmo per sempre 🔥',
    niche: 'social media',
    platform: 'tiktok',
    engagement: 12.5,
    createdAt: new Date()
  },
  {
    id: '2',
    type: 'title',
    content: '3 cose che ho imparato dopo 1 anno su TikTok 📈',
    niche: 'social media',
    platform: 'tiktok',
    engagement: 11.8,
    createdAt: new Date()
  },
  {
    id: '3',
    type: 'description',
    content: 'Scopri i segreti per crescere sui social! 🚀 Segui per più consigli 💡',
    niche: 'social media',
    platform: 'tiktok',
    engagement: 10.2,
    createdAt: new Date()
  },
  {
    id: '4',
    type: 'hashtag',
    content: '#tiktoktips #growth #viral #contentcreator #socialmedia #algorithm #fyp #trending',
    niche: 'social media',
    platform: 'tiktok',
    engagement: 9.8,
    createdAt: new Date()
  },
  {
    id: '5',
    type: 'cta',
    content: 'Doppia tap se vuoi più contenuti così! 👆❤️',
    niche: 'social media',
    platform: 'tiktok',
    engagement: 13.2,
    createdAt: new Date()
  }
];

export const mockVideoAnalysis: VideoAnalysis = {
  id: '1',
  url: 'https://example.com/video1',
  thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=800&fit=crop',
  videoDuration: 45,
  hook: {
    score: 85,
    feedback: 'Hook interessante ma potrebbe essere più provocatorio',
    suggestions: [
      'Inizia con una domanda diretta',
      'Usa numeri specifici per attrarre attenzione',
      'Crea curiosità immediata'
    ]
  },
  pacing: {
    score: 78,
    feedback: 'Ritmo buono ma ci sono momenti di calo',
    suggestions: [
      'Aggiungi più tagli dinamici',
      'Riduci le pause morte',
      'Mantieni l\'energia costante'
    ]
  },
  duration: {
    score: 92,
    feedback: 'Durata ideale per il formato',
    suggestions: [
      'Mantieni questa lunghezza',
      'Testa varianti di 30-60 secondi'
    ]
  },
  overall: {
    score: 82,
    feedback: 'Video di buona qualità con potenziale virale',
    suggestions: [
      'Migliora l\'hook iniziale',
      'Ottimizza il ritmo',
      'Aggiungi CTA più forte'
    ]
  }
};

export const mockCompetitors: Competitor[] = [
  {
    id: '1',
    username: '@creatorexpert',
    platform: 'tiktok',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Expert',
    followers: 450000,
    engagementRate: 14.2,
    avgViews: 320000,
    topVideos: [
      {
        id: '1',
        thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=300&fit=crop',
        views: 2500000,
        likes: 180000,
        comments: 12000,
        engagement: 15.8,
        postedAt: new Date('2024-01-25'),
        caption: 'Come ho raggiunto 1M in 6 mesi'
      },
      {
        id: '2',
        thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=300&fit=crop',
        views: 1800000,
        likes: 135000,
        comments: 8900,
        engagement: 14.9,
        postedAt: new Date('2024-01-20'),
        caption: 'Errore #1 che tutti fanno'
      }
    ],
    strategies: [
      'Posting consistente alle 19:00',
      'Uso massivo di trend audio',
      'Collaborazioni frequenti',
      'Hook provocatori nei primi 3 secondi'
    ]
  },
  {
    id: '2',
    username: '@growthmaster',
    platform: 'instagram',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Master',
    followers: 320000,
    engagementRate: 12.8,
    avgViews: 180000,
    topVideos: [
      {
        id: '1',
        thumbnail: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=200&h=300&fit=crop',
        views: 1200000,
        likes: 95000,
        comments: 6500,
        engagement: 13.5,
        postedAt: new Date('2024-01-22'),
        caption: 'La verità sull\'algoritmo'
      }
    ],
    strategies: [
      'Reel quotidiani',
      'Stories interattive',
      'Guide approfondite',
      'Community engagement'
    ]
  }
];

export const mockPredictions: ViralPrediction[] = [
  {
    contentId: '1',
    title: 'Come sono passato da 0 a 100k in 3 mesi 🔥',
    probability: 87,
    estimatedViews: {
      min: 800000,
      max: 1500000
    },
    factors: [
      { name: 'Hook efficace', score: 90, impact: 'positive' },
      { name: 'Durata ottimale', score: 85, impact: 'positive' },
      { name: 'Trending audio', score: 75, impact: 'positive' },
      { name: 'Competizione alta', score: 60, impact: 'negative' }
    ],
    recommendations: [
      'Pubblica tra le 18:00-20:00',
      'Usa hashtag specifici del tuo niche',
      'Aggiungi CTA chiaro alla fine'
    ]
  },
  {
    contentId: '2',
    title: 'Il segreto dell\'algoritmo che nessuno ti dice 🤫',
    probability: 72,
    estimatedViews: {
      min: 500000,
      max: 900000
    },
    factors: [
      { name: 'Titolo intrigante', score: 88, impact: 'positive' },
      { name: 'Formato educativo', score: 82, impact: 'positive' },
      { name: 'Durata lunga', score: 55, impact: 'negative' }
    ],
    recommendations: [
      'Riduci la durata a 30-40 secondi',
      'Migliora l\'hook visivo'
    ]
  }
];

export const mockNotifications: SmartNotification[] = [
  {
    id: '1',
    type: 'best_time',
    title: 'È il momento perfetto per postare!',
    message: 'Il tuo pubblico è più attivo ora. Pubblica per massimizzare l\'engagement.',
    action: 'Crea post',
    timestamp: new Date(),
    read: false,
    priority: 'high'
  },
  {
    id: '2',
    type: 'trend',
    title: 'Nuovo trend in arrivo! 🚀',
    message: 'Il trend "Day in my life" sta crescendo del 340% nel tuo niche.',
    action: 'Scopri di più',
    timestamp: new Date(Date.now() - 3600000),
    read: false,
    priority: 'high'
  },
  {
    id: '3',
    type: 'performance',
    title: 'Il tuo ultimo video sta performando!',
    message: 'Ha raggiunto 100k views in sole 2 ore. Ottimo lavoro!',
    timestamp: new Date(Date.now() - 7200000),
    read: true,
    priority: 'medium'
  },
  {
    id: '4',
    type: 'suggestion',
    title: 'Suggerimento: Prova questo formato',
    message: 'I "POV" stanno andando forte nel tuo niche. Prova a crearne uno!',
    timestamp: new Date(Date.now() - 86400000),
    read: true,
    priority: 'low'
  }
];

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Tutorial: Come crescere su TikTok',
    description: 'Video educativo su strategie di crescita',
    platform: 'tiktok',
    scheduledAt: new Date('2024-01-31T18:30:00'),
    contentType: 'video',
    status: 'scheduled',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=200&fit=crop'
  },
  {
    id: '2',
    title: 'Behind the scenes',
    platform: 'instagram',
    scheduledAt: new Date('2024-02-01T19:00:00'),
    contentType: 'story',
    status: 'draft'
  },
  {
    id: '3',
    title: 'Reel: 3 errori comuni',
    platform: 'instagram',
    scheduledAt: new Date('2024-02-02T18:00:00'),
    contentType: 'reel',
    status: 'scheduled',
    thumbnail: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=200&fit=crop'
  },
  {
    id: '4',
    title: 'Trending audio reaction',
    platform: 'tiktok',
    scheduledAt: new Date('2024-02-03T20:00:00'),
    contentType: 'video',
    status: 'draft'
  }
];

export const mockTrends: Trend[] = [
  {
    id: '1',
    name: 'Day in my life',
    category: 'lifestyle',
    growth: 340,
    posts: 2500000,
    views: 850000000,
    platform: 'tiktok',
    startedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Get Ready With Me',
    category: 'beauty',
    growth: 280,
    posts: 1800000,
    views: 620000000,
    platform: 'instagram',
    startedAt: new Date('2024-01-10')
  },
  {
    id: '3',
    name: 'Storytime',
    category: 'entertainment',
    growth: 195,
    posts: 3200000,
    views: 1200000000,
    platform: 'tiktok',
    startedAt: new Date('2024-01-05')
  },
  {
    id: '4',
    name: 'Before & After',
    category: 'transformation',
    growth: 156,
    posts: 980000,
    views: 340000000,
    platform: 'instagram',
    startedAt: new Date('2024-01-08')
  }
];

export const mockNiches: Niche[] = [
  {
    id: '1',
    name: 'Fitness',
    icon: 'Dumbbell',
    description: 'Contenuti su allenamento, salute e benessere',
    popularHashtags: ['#fitness', '#workout', '#gym', '#health', '#training'],
    avgEngagement: 8.5
  },
  {
    id: '2',
    name: 'Gaming',
    icon: 'Gamepad2',
    description: 'Gameplay, recensioni e streaming',
    popularHashtags: ['#gaming', '#gamer', '#gameplay', '#twitch', '#streamer'],
    avgEngagement: 11.2
  },
  {
    id: '3',
    name: 'Business',
    icon: 'Briefcase',
    description: 'Imprenditorialità, marketing e finanza',
    popularHashtags: ['#business', '#entrepreneur', '#marketing', '#success', '#money'],
    avgEngagement: 7.8
  },
  {
    id: '4',
    name: 'Lifestyle',
    icon: 'Heart',
    description: 'Vita quotidiana, moda e tendenze',
    popularHashtags: ['#lifestyle', '#fashion', '#ootd', '#daily', '#life'],
    avgEngagement: 9.3
  },
  {
    id: '5',
    name: 'Tech',
    icon: 'Smartphone',
    description: 'Tecnologia, recensioni e tutorial',
    popularHashtags: ['#tech', '#technology', '#review', '#gadget', '#innovation'],
    avgEngagement: 8.9
  },
  {
    id: '6',
    name: 'Food',
    icon: 'UtensilsCrossed',
    description: 'Ricette, recensioni e food blogging',
    popularHashtags: ['#food', '#foodie', '#recipe', '#cooking', '#yummy'],
    avgEngagement: 10.1
  }
];

export const mockPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      '1 account social',
      '5 analisi al mese',
      '10 generazioni contenuti',
      'Dashboard base',
      'Statistiche essenziali'
    ],
    limits: {
      accounts: 1,
      analysisPerMonth: 5,
      contentGenerations: 10,
      videoAnalysis: 2,
      competitors: 1
    }
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19.99,
    interval: 'month',
    features: [
      '3 account social',
      'Analisi illimitate',
      'Generazioni illimitate',
      'Analisi video avanzata',
      '5 competitor tracking',
      'Predizioni viralità',
      'Notifiche intelligenti',
      'Calendario editoriale',
      'Export report PDF'
    ],
    limits: {
      accounts: 3,
      analysisPerMonth: -1,
      contentGenerations: -1,
      videoAnalysis: 50,
      competitors: 5
    }
  },
  {
    id: 'business',
    name: 'Business',
    price: 49.99,
    interval: 'month',
    features: [
      'Account illimitati',
      'Tutto il piano Pro',
      'API access',
      'White label',
      'Team collaboration',
      'Priority support',
      'Custom integrations',
      'Advanced analytics'
    ],
    limits: {
      accounts: -1,
      analysisPerMonth: -1,
      contentGenerations: -1,
      videoAnalysis: -1,
      competitors: 20
    }
  }
];
