import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import {
  Lightbulb,
  Clock,
  Hash,
  Video,
  TrendingUp,
  Zap,
  Filter,
  Download
} from 'lucide-react';
import { mockInsights, mockBestTimes } from '@/data/mockData';
import { cn } from '@/lib/utils';

const performanceByDay = [
  { day: 'Lun', views: 45000, engagement: 8.5 },
  { day: 'Mar', views: 52000, engagement: 9.2 },
  { day: 'Mer', views: 61000, engagement: 10.1 },
  { day: 'Gio', views: 58000, engagement: 9.8 },
  { day: 'Ven', views: 72000, engagement: 11.5 },
  { day: 'Sab', views: 85000, engagement: 12.8 },
  { day: 'Dom', views: 78000, engagement: 11.9 },
];

const contentTypeData = [
  { name: 'Tutorial', value: 35, color: 'hsl(262 83% 58%)' },
  { name: 'Entertainment', value: 28, color: 'hsl(326 100% 60%)' },
  { name: 'Behind the scenes', value: 20, color: 'hsl(190 80% 50%)' },
  { name: 'Trending', value: 17, color: 'hsl(45 100% 50%)' },
];

const radarData = [
  { subject: 'Hook', A: 85, fullMark: 100 },
  { subject: 'Ritmo', A: 78, fullMark: 100 },
  { subject: 'Durata', A: 92, fullMark: 100 },
  { subject: 'Hashtag', A: 75, fullMark: 100 },
  { subject: 'Audio', A: 88, fullMark: 100 },
  { subject: 'CTA', A: 70, fullMark: 100 },
];

export function Analytics() {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analisi Algoritmica</h2>
          <p className="text-muted-foreground">Pattern e insights per ottimizzare i tuoi contenuti</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filtra
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Esporta
          </Button>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockInsights.slice(0, 4).map((insight) => (
          <Card key={insight.id} className="card-hover">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <div className={cn(
                  'p-2 rounded-lg',
                  insight.type === 'time' && 'bg-blue-500/10',
                  insight.type === 'duration' && 'bg-green-500/10',
                  insight.type === 'format' && 'bg-purple-500/10',
                  insight.type === 'hashtag' && 'bg-orange-500/10',
                  insight.type === 'content' && 'bg-pink-500/10'
                )}>
                  {insight.type === 'time' && <Clock className="h-5 w-5 text-blue-500" />}
                  {insight.type === 'duration' && <Video className="h-5 w-5 text-green-500" />}
                  {insight.type === 'format' && <TrendingUp className="h-5 w-5 text-purple-500" />}
                  {insight.type === 'hashtag' && <Hash className="h-5 w-5 text-orange-500" />}
                  {insight.type === 'content' && <Lightbulb className="h-5 w-5 text-pink-500" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{insight.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-xs">
                      {insight.value}
                    </Badge>
                    <span className={cn(
                      'text-xs font-medium',
                      insight.impact === 'high' ? 'text-green-500' : 'text-yellow-500'
                    )}>
                      {insight.impact === 'high' ? 'Alto impatto' : 'Medio impatto'}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList>
          <TabsTrigger value="performance">Performance per Giorno</TabsTrigger>
          <TabsTrigger value="content">Tipo di Contenuto</TabsTrigger>
          <TabsTrigger value="quality">Qualità Contenuto</TabsTrigger>
          <TabsTrigger value="timing">Timing Ottimale</TabsTrigger>
        </TabsList>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Performance Settimanale</CardTitle>
              <CardDescription>Views e engagement rate per giorno della settimana</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={performanceByDay}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => formatNumber(v)} />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => v + '%'} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar yAxisId="left" dataKey="views" fill="hsl(262 83% 58%)" radius={[4, 4, 0, 0]} />
                  <Bar yAxisId="right" dataKey="engagement" fill="hsl(326 100% 60%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribuzione per Tipo</CardTitle>
                <CardDescription>Quali formati funzionano meglio per il tuo account</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={contentTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {contentTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {contentTypeData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm">{item.name}: {item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance per Formato</CardTitle>
                <CardDescription>Engagement rate medio per tipo di contenuto</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { format: 'Tutorial', rate: 15.2, color: 'bg-purple-500' },
                  { format: 'Behind the scenes', rate: 12.8, color: 'bg-pink-500' },
                  { format: 'Trending audio', rate: 11.5, color: 'bg-blue-500' },
                  { format: 'Entertainment', rate: 10.3, color: 'bg-green-500' },
                ].map((item) => (
                  <div key={item.format}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{item.format}</span>
                      <span className="text-sm text-muted-foreground">{item.rate}% eng.</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className={cn('h-full rounded-full', item.color)} style={{ width: `${(item.rate / 20) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="quality">
          <Card>
            <CardHeader>
              <CardTitle>Analisi Qualità Contenuto</CardTitle>
              <CardDescription>Punteggi per diversi aspetti dei tuoi video</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                    <Radar
                      name="Punteggio"
                      dataKey="A"
                      stroke="hsl(262 83% 58%)"
                      fill="hsl(262 83% 58%)"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>

                <div className="space-y-4">
                  <h4 className="font-medium">Dettaglio Punteggi</h4>
                  {radarData.map((item) => (
                    <div key={item.subject} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm">{item.subject}</span>
                      <div className="flex items-center gap-3">
                        <Progress value={item.A} className="w-24 h-2" />
                        <span className={cn(
                          'text-sm font-medium w-10 text-right',
                          item.A >= 80 ? 'text-green-500' : item.A >= 60 ? 'text-yellow-500' : 'text-red-500'
                        )}>
                          {item.A}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timing">
          <Card>
            <CardHeader>
              <CardTitle>Heatmap Orari Ottimali</CardTitle>
              <CardDescription>Gli orari con il miglior engagement per pubblicare</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map((day) => (
                  <div key={day} className="text-center">
                    <p className="text-xs font-medium mb-2">{day}</p>
                    <div className="space-y-1">
                      {[10, 12, 14, 16, 18, 20, 22].map((hour) => {
                        const slot = mockBestTimes.find(s => s.day === day && s.hour === hour);
                        const score = slot?.score || Math.floor(Math.random() * 40) + 30;
                        return (
                          <div
                            key={hour}
                            className={cn(
                              'h-8 rounded-md flex items-center justify-center text-xs font-medium cursor-pointer transition-all hover:scale-105',
                              score >= 90 ? 'bg-green-500 text-white' :
                              score >= 75 ? 'bg-green-400 text-white' :
                              score >= 60 ? 'bg-yellow-400 text-black' :
                              score >= 45 ? 'bg-orange-400 text-white' :
                              'bg-red-400 text-white'
                            )}
                            title={`${day} ${hour}:00 - Score: ${score}`}
                          >
                            {hour}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-500" />
                  <span className="text-xs">Eccellente (90-100)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-400" />
                  <span className="text-xs">Ottimo (75-89)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-yellow-400" />
                  <span className="text-xs">Buono (60-74)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-orange-400" />
                  <span className="text-xs">Medio (45-59)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-400" />
                  <span className="text-xs">Scarso (&lt;45)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Recommendations */}
      <Card className="gradient-primary">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-white/20">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Raccomandazioni Personalizzate</h3>
              <p className="text-white/80 mt-1">Basate sull&apos;analisi dei tuoi ultimi 30 giorni</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">Pubblica di Mercoledì</p>
                  <p className="text-xs text-white/70 mt-1">+34% engagement rispetto agli altri giorni</p>
                </div>
                <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">Video 30-45 secondi</p>
                  <p className="text-xs text-white/70 mt-1">Durata ideale per la tua audience</p>
                </div>
                <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">Crea più Tutorial</p>
                  <p className="text-xs text-white/70 mt-1">Hanno il 48% di views in più</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
