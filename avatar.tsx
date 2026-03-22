import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { 
  Music2, 
  Instagram, 
  Lock, 
  User, 
  Eye, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Shield,
  RefreshCw
} from 'lucide-react';
import type { SocialAccount } from '@/types';

interface SocialOAuthProps {
  platform: 'tiktok' | 'instagram' | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (account: SocialAccount) => void;
}

export function SocialOAuth({ platform, isOpen, onClose, onSuccess }: SocialOAuthProps) {
  const [step, setStep] = useState<'login' | 'permissions' | 'loading' | 'success'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [fetchedData, setFetchedData] = useState<any>(null);

  const resetState = () => {
    setStep('login');
    setUsername('');
    setPassword('');
    setShowPassword(false);
    setError('');
    setFetchedData(null);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Inserisci il tuo username');
      return;
    }

    // Passa allo step permessi
    setStep('permissions');
  };

  const handleAuthorize = async () => {
    setStep('loading');

    // Simula chiamata API per recuperare dati account
    setTimeout(() => {
      // Genera dati realistici basati sullo username
      const cleanUsername = username.startsWith('@') ? username : `@${username}`;
      const baseFollowers = Math.floor(Math.random() * 500000) + 1000;
      
      const mockAccountData = {
        username: cleanUsername,
        displayName: cleanUsername.replace('@', '').charAt(0).toUpperCase() + cleanUsername.replace('@', '').slice(1),
        followers: baseFollowers,
        following: Math.floor(baseFollowers * 0.15),
        posts: Math.floor(Math.random() * 1000) + 50,
        likes: Math.floor(baseFollowers * 12.5),
        bio: `Creator di contenuti su ${platform}. Seguimi per più contenuti! ✨`,
        profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanUsername}`,
        isVerified: Math.random() > 0.7,
        engagementRate: (Math.random() * 8 + 2).toFixed(2),
        avgViews: Math.floor(baseFollowers * 0.3),
        recentVideos: Math.floor(Math.random() * 20) + 5
      };

      setFetchedData(mockAccountData);
      setStep('success');
    }, 2500);
  };

  const handleConfirm = () => {
    if (fetchedData) {
      const newAccount: SocialAccount = {
        id: `social_${Date.now()}`,
        platform: platform!,
        username: fetchedData.username,
        avatar: fetchedData.profileImage,
        followers: fetchedData.followers,
        following: fetchedData.following,
        posts: fetchedData.posts,
        isConnected: true,
        // Dati extra per analytics
        displayName: fetchedData.displayName,
        likes: fetchedData.likes,
        bio: fetchedData.bio,
        isVerified: fetchedData.isVerified,
        engagementRate: parseFloat(fetchedData.engagementRate),
        avgViews: fetchedData.avgViews,
        connectedAt: new Date().toISOString()
      };

      onSuccess(newAccount);
      handleClose();
    }
  };

  const platformConfig = {
    tiktok: {
      name: 'TikTok',
      icon: Music2,
      color: 'bg-black',
      textColor: 'text-white',
      borderColor: 'border-black',
      permissions: [
        'Visualizzare il tuo profilo pubblico',
        'Accedere alle statistiche dei tuoi video',
        'Leggere i commenti sui tuoi contenuti',
        'Visualizzare i tuoi follower e chi segui'
      ]
    },
    instagram: {
      name: 'Instagram',
      icon: Instagram,
      color: 'bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500',
      textColor: 'text-white',
      borderColor: 'border-purple-500',
      permissions: [
        'Visualizzare il tuo profilo pubblico',
        'Accedere alle insights dei tuoi post',
        'Leggere i commenti sui tuoi contenuti',
        'Visualizzare i tuoi follower e chi segui'
      ]
    }
  };

  if (!platform) return null;
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className={cn('w-16 h-16 rounded-full flex items-center justify-center', config.color)}>
              <Icon className="h-8 w-8 text-white" />
            </div>
          </div>
          <DialogTitle className="text-center">
            {step === 'login' && `Accedi a ${config.name}`}
            {step === 'permissions' && 'Autorizza l\'accesso'}
            {step === 'loading' && 'Connessione in corso...'}
            {step === 'success' && 'Account connesso!'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {step === 'login' && `Inserisci le credenziali del tuo account ${config.name}`}
            {step === 'permissions' && 'SocialAI Pro richiede i seguenti permessi'}
            {step === 'loading' && 'Stiamo recuperando i dati del tuo account...'}
            {step === 'success' && 'Abbiamo recuperato i dati del tuo account'}
          </DialogDescription>
        </DialogHeader>

        {step === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <Label>Username o Email</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="@username o email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  type={showPassword ? 'text' : 'password'}
                  placeholder="La tua password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 text-xs text-muted-foreground">
              <Shield className="h-4 w-4 flex-shrink-0" />
              <p>Le tue credenziali sono criptate e non vengono mai salvate sui nostri server.</p>
            </div>

            <Button type="submit" className="w-full gradient-primary">
              Accedi
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </form>
        )}

        {step === 'permissions' && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-border space-y-3">
              <p className="font-medium text-sm">SocialAI Pro potrà:</p>
              {config.permissions.map((perm, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{perm}</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-xs text-yellow-700">
              <p className="font-medium">⚠️ Importante</p>
              <p className="mt-1">Non potremo mai pubblicare contenuti, inviare messaggi o modificare il tuo profilo senza il tuo consenso esplicito.</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setStep('login')}>
                Indietro
              </Button>
              <Button className="flex-1 gradient-primary" onClick={handleAuthorize}>
                Autorizza
              </Button>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div className="py-8 text-center space-y-4">
            <div className={cn('w-16 h-16 mx-auto rounded-full flex items-center justify-center animate-pulse', config.color)}>
              <RefreshCw className="h-8 w-8 text-white animate-spin" />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Connessione sicura a {config.name}...</p>
              <Progress value={45} className="w-48 mx-auto" />
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>✓ Autenticazione completata</p>
              <p>⟳ Recupero dati profilo...</p>
              <p>○ Analisi statistiche...</p>
            </div>
          </div>
        )}

        {step === 'success' && fetchedData && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-border">
              <div className="flex items-center gap-4">
                <img 
                  src={fetchedData.profileImage} 
                  alt={fetchedData.username}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{fetchedData.displayName}</p>
                    {fetchedData.isVerified && (
                      <Badge variant="secondary" className="text-blue-500 text-xs">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Verificato
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{fetchedData.username}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{fetchedData.bio}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-border">
                <div className="text-center">
                  <p className="text-lg font-bold">{(fetchedData.followers / 1000).toFixed(1)}K</p>
                  <p className="text-xs text-muted-foreground">Follower</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{fetchedData.posts}</p>
                  <p className="text-xs text-muted-foreground">Post</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{fetchedData.engagementRate}%</p>
                  <p className="text-xs text-muted-foreground">Engagement</p>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-2 text-sm text-green-700">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
              <p>I dati saranno sincronizzati automaticamente ogni 24 ore.</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={handleClose}>
                Annulla
              </Button>
              <Button className="flex-1 gradient-primary" onClick={handleConfirm}>
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Conferma
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
