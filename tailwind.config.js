import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import {
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Users,
  TrendingUp,
  Clock,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { mockStats, mockChartData, mockContent, mockBestTimes, mockInsights } from '@/data/mockData';
import { cn } from '@/lib/utils';

function StatCard({ 
  title, 
  value, 
  change, 
  icon: Icon
}: { 
  title: string; 
  value: string; 
  change: number; 
  icon: React.ElementType;
}) {
  const isPositive = change >= 0;
  
  return (
    <Card className="card-hover">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div className={cn(
            'flex items-center gap-1 text-sm font-medium',
            isPositive ? 'text-green-500' : 'text-red-500'
          )}>
            {isPositive ? (
              <ArrowUpRight className="h-4 w-4" />
            ) : (
              <ArrowDownRight className="h-4 w-4" />
            )}
            {Math.abs(change)}%
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function Dashboard() {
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
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <p className="text-muted-foreground">Panoramica delle tue performance</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Ultimi 30 giorni
          </Button>
          <Button size="sm" className="gradient-primary">
            <Zap className="h-4 w-4 mr-2" />
            Genera Contenuto
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Views Totali"
          value={formatNumber(mockStats.views)}
          change={mockStats.viewsChange}
          icon={Eye}
        />
        <StatCard
          title="Like"
          value={formatNumber(mockStats.likes)}
          change={mockStats.likesChange}
          icon={Heart}
        />
        <StatCard
          title="Commenti"
          value={formatNumber(mockStats.comments)}
          change={mockStats.commentsChange}
          icon={MessageCircle}
        />
        <StatCard
          title="Condivisioni"
          value={formatNumber(mockStats.shares)}
          change={mockStats.sharesChange}
          icon={Share2}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Users className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Follower</p>
                <p className="text-xl font-bold">{formatNumber(mockStats.followers)}</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Badge variant="secondary" className="text-green-500">
                +{mockStats.followersChange}%
              </Badge>
              <span className="text-xs text-muted-foreground">questo mese</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Engagement Rate</p>
                <p className="text-xl font-bold">{mockStats.engagementRate}%</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Badge variant="secondary" className="text-green-500">
                +{mockStats.engagementChange}%
              </Badge>
              <span className="text-xs text-muted-foreground">vs mese scorso</span>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Clock className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Watch Time Medio</p>
                <p className="text-xl font-bold">{mockStats.watchTime}s</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Badge variant="secondary" className="text-green-500">
                +{mockStats.watchTimeChange}%
              </Badge>
              <span className="text-xs text-muted-foreground">miglioramento</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Andamento Performance</CardTitle>
            <Tabs defaultValue="views" className="w-auto">
              <TabsList className="h-8">
                <TabsTrigger value="views" className="text-xs px-3">Views</TabsTrigger>
                <TabsTrigger value="engagement" className="text-xs px-3">Engagement</TabsTrigger>
                <TabsTrigger value="followers" className="text-xs px-3">Follower</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockChartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(262 83% 58%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(262 83% 58%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' })}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => formatNumber(value)}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => formatNumber(value)}
                />
                <Area 
                  type="monotone" 
                  dataKey="views" 
                  stroke="hsl(262 83% 58%)" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorViews)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Orari Migliori</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockBestTimes.slice(0, 5).map((slot, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium text-primary">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{slot.day} {slot.hour}:00</span>
                      <span className="text-sm text-muted-foreground">{slot.engagement}% eng.</span>
                    </div>
                    <Progress value={slot.score} className="h-2 mt-1" />
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-sm" size="sm">
              Vedi tutti
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Content & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Contenuti Più Performanti</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockContent.slice(0, 4).map((content) => (
                <div key={content.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                  <img 
                    src={content.thumbnail} 
                    alt={content.title}
                    className="w-16 h-20 object-cover rounded-md"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{content.title}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {formatNumber(content.views)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        {formatNumber(content.likes)}
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        {content.engagementRate}%
                      </span>
                    </div>
                  </div>
                  <Badge variant={content.platform === 'tiktok' ? 'default' : 'secondary'} className="text-xs">
                    {content.platform}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Insights Chiave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockInsights.slice(0, 4).map((insight) => (
                <div key={insight.id} className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      'p-2 rounded-lg',
                      insight.impact === 'high' ? 'bg-green-500/10' : 'bg-yellow-500/10'
                    )}>
                      <Target className={cn(
                        'h-4 w-4',
                        insight.impact === 'high' ? 'text-green-500' : 'text-yellow-500'
                      )} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{insight.title}</p>
                        <Badge variant="outline" className="text-xs">
                          {insight.value}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                      <p className="text-xs text-primary mt-2">{insight.recommendation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
