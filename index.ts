import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Sparkles,
  Copy,
  RefreshCw,
  Hash,
  Type,
  MessageSquare,
  Megaphone,
  TrendingUp,
  Check,
  Lightbulb,
  Target
} from 'lucide-react';
import { mockGeneratedContent, mockNiches } from '@/data/mockData';

export function ContentGenerator() {
  const [niche, setNiche] = useState('social media');
  const [platform, setPlatform] = useState<'tiktok' | 'instagram'>('tiktok');
  const [contentType, setContentType] = useState<'title' | 'description' | 'hashtag' | 'cta'>('title');
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('energetic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItems, setGeneratedItems] = useState(mockGeneratedContent);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newItems = [
        {
          id: Date.now().toString(),
          type: contentType,
          content: generateMockContent(contentType, niche, topic),
          niche,
          platform,
          engagement: Math.floor(Math.random() * 5) + 8,
          createdAt: new Date()
        },
        {
          id: (Date.now() + 1).toString(),
          type: contentType,
          content: generateMockContent(contentType, niche, topic),
          niche,
          platform,
          engagement: Math.floor(Math.random() * 5) + 7,
          createdAt: new Date()
        },
        {
          id: (Date.now() + 2).toString(),
          type: contentType,
          content: generateMockContent(contentType, niche, topic),
          niche,
          platform,
          engagement: Math.floor(Math.random() * 5) + 6,
          createdAt: new Date()
        }
      ];
      setGeneratedItems(prev => [...newItems, ...prev]);
      setIsGenerating(false);
    }, 1500);
  };

  const generateMockContent = (type: string, niche: string, topic: string) => {
    const titles = [
      `Il segreto del ${niche} che nessuno ti dice 🤫`,
      `Come sono passato da 0 a 100k in 3 mesi 🔥`,
      `3 errori che stai facendo nel ${niche} ❌`,
      `La verità sull'algoritmo rivelata 📈`,
      `${topic || 'Questo trucco'} ha cambiato tutto per me ✨`,
      `Perché i tuoi video non virano (e come risolvere) 💡`,
      `Il metodo che uso per creare contenuti ogni giorno 🎯`,
      `Cosa ho imparato dopo 1 anno su ${platform} 🎓`
    ];
    
    const descriptions = [
      `Scopri i segreti per crescere nel ${niche}! 🚀 Segui per più consigli 💡`,
      `Se questo video ti è utile, salvalo e condividilo! 🔖 ${topic || ''}`,
      `Qual è la tua esperienza con ${topic || niche}? Dimelo nei commenti! 👇`,
      `Link in bio per il mio corso completo! 🎓 Non perdere questa opportunità`
    ];
    
    const hashtags = [
      `#${niche.replace(/\s+/g, '')} #viral #trending #fyp #contentcreator #growth #tips`,
      `#${platform}tips #${niche.replace(/\s+/g, '')} #algorithm #creator #socialmedia #engagement`,
      `#viralvideo #${topic?.replace(/\s+/g, '') || 'trending'} #foryou #explore #content`,
      `#${niche.replace(/\s+/g, '')}life #creatorlife #behindthescenes #bts #authentic`
    ];
    
    const ctas = [
      'Doppia tap se vuoi più contenuti così! 👆❤️',
      'Commenta "SÌ" se vuoi che faccia un tutorial completo! 👇',
      'Tagga un amico che ha bisogno di vedere questo! 👥',
      'Salva questo video per non perdere questi consigli! 🔖',
      'Seguimi per non perdere i prossimi aggiornamenti! 🔔',
      'Qual è la tua opinione? Fammi sapere nei commenti! 💬'
    ];

    const arrays = { title: titles, description: descriptions, hashtag: hashtags, cta: ctas };
    const arr = arrays[type as keyof typeof arrays] || titles;
    return arr[Math.floor(Math.random() * arr.length)];
  };

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Generatore di Contenuti AI</h2>
          <p className="text-muted-foreground">Crea titoli virali, descrizioni e hashtag ottimizzati</p>
        </div>
        <Badge variant="secondary" className="gradient-primary text-white">
          <Sparkles className="h-3 w-3 mr-1" />
          Powered by AI
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Configurazione
            </CardTitle>
            <CardDescription>Personalizza la generazione</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Piattaforma</Label>
              <div className="flex gap-2">
                <Button
                  variant={platform === 'tiktok' ? 'default' : 'outline'}
                  className="flex-1"
                  size="sm"
                  onClick={() => setPlatform('tiktok')}
                >
                  TikTok
                </Button>
                <Button
                  variant={platform === 'instagram' ? 'default' : 'outline'}
                  className="flex-1"
                  size="sm"
                  onClick={() => setPlatform('instagram')}
                >
                  Instagram
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Niche / Categoria</Label>
              <Select value={niche} onValueChange={setNiche}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockNiches.map((n) => (
                    <SelectItem key={n.id} value={n.name.toLowerCase()}>
                      {n.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tipo di Contenuto</Label>
              <Tabs value={contentType} onValueChange={(v) => setContentType(v as any)}>
                <TabsList className="grid grid-cols-2">
                  <TabsTrigger value="title" className="text-xs">
                    <Type className="h-3 w-3 mr-1" />
                    Titoli
                  </TabsTrigger>
                  <TabsTrigger value="description" className="text-xs">
                    <MessageSquare className="h-3 w-3 mr-1" />
                    Descrizioni
                  </TabsTrigger>
                  <TabsTrigger value="hashtag" className="text-xs">
                    <Hash className="h-3 w-3 mr-1" />
                    Hashtag
                  </TabsTrigger>
                  <TabsTrigger value="cta" className="text-xs">
                    <Megaphone className="h-3 w-3 mr-1" />
                    CTA
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="space-y-2">
              <Label>Argomento / Tema (opzionale)</Label>
              <Input
                placeholder="Es: crescita su TikTok"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Tono di Voce</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="energetic">Energico & Entusiasta</SelectItem>
                  <SelectItem value="professional">Professionale</SelectItem>
                  <SelectItem value="casual">Casuale & Friendly</SelectItem>
                  <SelectItem value="provocative">Provocatorio</SelectItem>
                  <SelectItem value="educational">Educativo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="emoji" className="cursor-pointer">Includi Emoji</Label>
              <Switch id="emoji" defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="trending" className="cursor-pointer">Usa Trending Words</Label>
              <Switch id="trending" defaultChecked />
            </div>

            <Button 
              className="w-full gradient-primary" 
              size="lg"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Generazione...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Genera Contenuto
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              Risultati Generati
            </CardTitle>
            <CardDescription>Clicca per copiare il contenuto</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {generatedItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                  onClick={() => handleCopy(item.id, item.content)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs capitalize">
                          {item.type}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {item.engagement}% eng.
                        </Badge>
                      </div>
                      <p className="text-sm leading-relaxed">{item.content}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {generatedItems.length === 0 && (
              <div className="text-center py-12">
                <Sparkles className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Genera il tuo primo contenuto!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <Type className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="font-medium">Titoli Efficaci</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Inizia con numeri, domande o affermazioni provocatorie
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-blue-500/20">
                <Hash className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="font-medium">Hashtag Strategici</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Usa 3-5 hashtag specifici + 2-3 trending + 1-2 branded
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-green-500/20">
                <Megaphone className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="font-medium">CTA Potenti</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Chiedi azioni specifiche: commenta, salva, condividi
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
