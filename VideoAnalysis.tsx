import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Search,
  Plus,
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  Target,
  Lightbulb,
  ExternalLink,
  BarChart3,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { mockCompetitors, mockTrends } from '@/data/mockData';

export function Competitors() {
  const [searchQuery, setSearchQuery] = useState('');
  const competitors = mockCompetitors;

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
          <h2 className="text-2xl font-bold">Analisi Competitor</h2>
          <p className="text-muted-foreground">Monitora e analizza i tuoi competitor</p>
        </div>
        <Button className="gradient-primary">
          <Plus className="h-4 w-4 mr-2" />
          Aggiungi Competitor
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Cerca account da analizzare..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Target className="h-4 w-4 mr-2" />
              Filtra
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Competitors List */}
      <div className="space-y-4">
        {competitors.map((competitor) => (
          <Card key={competitor.id} className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                {/* Avatar & Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={competitor.avatar} />
                    <AvatarFallback>{competitor.username[1]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">{competitor.username}</h3>
                    <Badge variant="outline" className="mt-1">
                      {competitor.platform}
                    </Badge>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <p className="text-xl font-bold">{formatNumber(competitor.followers)}</p>
                    <p className="text-xs text-muted-foreground">Follower</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <p className="text-xl font-bold text-green-500">{competitor.engagementRate}%</p>
                    <p className="text-xs text-muted-foreground">Engagement</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <p className="text-xl font-bold">{formatNumber(competitor.avgViews)}</p>
                    <p className="text-xs text-muted-foreground">Views Medie</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-muted/50">
                    <p className="text-xl font-bold text-primary">{competitor.topVideos.length}</p>
                    <p className="text-xs text-muted-foreground">Video Virali</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visita
                  </Button>
                  <Button size="sm" variant="ghost">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Dettagli
                  </Button>
                </div>
              </div>

              {/* Top Videos */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="text-sm font-medium mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Contenuti Più Virali
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {competitor.topVideos.map((video) => (
                    <div key={video.id} className="flex gap-3 p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                      <img 
                        src={video.thumbnail} 
                        alt=""
                        className="w-20 h-28 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-2">{video.caption}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {formatNumber(video.views)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            {formatNumber(video.likes)}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="h-3 w-3" />
                            {formatNumber(video.comments)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="secondary" className="text-xs">
                            {video.engagement}% eng.
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(video.postedAt).toLocaleDateString('it-IT')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategies */}
              <div className="mt-4 pt-4 border-t border-border">
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-yellow-500" />
                  Strategie Identificate
                </h4>
                <div className="flex flex-wrap gap-2">
                  {competitor.strategies.map((strategy, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {strategy}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Trends Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Trend Emergenti nel Tuo Niche
          </CardTitle>
          <CardDescription>Trend popolari tra i tuoi competitor</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockTrends.map((trend) => (
              <div key={trend.id} className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between">
                  <Badge variant="outline" className="text-xs">
                    {trend.platform}
                  </Badge>
                  <div className="flex items-center gap-1 text-green-500">
                    <ArrowUpRight className="h-3 w-3" />
                    <span className="text-xs font-medium">+{trend.growth}%</span>
                  </div>
                </div>
                <p className="font-medium mt-2">{trend.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{trend.category}</p>
                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                  <span>{formatNumber(trend.posts)} post</span>
                  <span>{formatNumber(trend.views)} views</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card className="gradient-primary">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-white/20">
              <Target className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">Insights Competitor</h3>
              <p className="text-white/80 mt-1">Cosa puoi imparare dai tuoi competitor</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">Posting Consistente</p>
                  <p className="text-xs text-white/70 mt-1">I top performer pubblicano 2-3 volte al giorno</p>
                </div>
                <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">Hook Potenti</p>
                  <p className="text-xs text-white/70 mt-1">I primi 3 secondi determinano il successo</p>
                </div>
                <div className="p-4 rounded-lg bg-white/10 backdrop-blur-sm">
                  <p className="text-sm font-medium text-white">Trending Audio</p>
                  <p className="text-xs text-white/70 mt-1">Usa audio trending entro 24-48h</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
