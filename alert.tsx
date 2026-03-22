import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Cookie, Shield } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';

interface ConsentSettings {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function GDPRBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consents, setConsents] = useState<ConsentSettings>({
    necessary: true,
    analytics: false,
    marketing: false,
    timestamp: ''
  });

  useEffect(() => {
    const savedConsent = localStorage.getItem('gdpr-consent');
    if (!savedConsent) {
      setShowBanner(true);
    } else {
      setConsents(JSON.parse(savedConsent));
    }
  }, []);

  const handleAcceptAll = () => {
    const newConsents = {
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('gdpr-consent', JSON.stringify(newConsents));
    setConsents(newConsents);
    setShowBanner(false);
  };

  const handleAcceptSelected = () => {
    const newConsents = {
      ...consents,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('gdpr-consent', JSON.stringify(newConsents));
    setShowBanner(false);
  };

  const handleReject = () => {
    const newConsents = {
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('gdpr-consent', JSON.stringify(newConsents));
    setConsents(newConsents);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 rounded-lg bg-primary/10">
              <Cookie className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Utilizziamo i cookie</p>
              <p className="text-sm text-muted-foreground">
                Usiamo cookie necessari, analitici e di marketing per migliorare la tua esperienza. 
                Puoi gestire le tue preferenze in qualsiasi momento.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button variant="outline" size="sm" onClick={() => setShowDetails(true)}>
              <Shield className="h-4 w-4 mr-2" />
              Gestisci
            </Button>
            <Button variant="outline" size="sm" onClick={handleReject}>
              Rifiuta
            </Button>
            <Button size="sm" className="gradient-primary" onClick={handleAcceptAll}>
              Accetta Tutti
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Preferenze Privacy
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Cookie Necessari</p>
                  <p className="text-sm text-muted-foreground">
                    Essenziali per il funzionamento del sito. Non possono essere disabilitati.
                  </p>
                </div>
                <Switch checked disabled />
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Cookie Analitici</p>
                  <p className="text-sm text-muted-foreground">
                    Ci aiutano a capire come usi il sito per migliorarlo.
                  </p>
                </div>
                <Switch 
                  checked={consents.analytics}
                  onCheckedChange={(v) => setConsents(prev => ({ ...prev, analytics: v }))}
                />
              </div>
            </div>

            <div className="p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Cookie di Marketing</p>
                  <p className="text-sm text-muted-foreground">
                    Usati per mostrarti pubblicità personalizzata.
                  </p>
                </div>
                <Switch 
                  checked={consents.marketing}
                  onCheckedChange={(v) => setConsents(prev => ({ ...prev, marketing: v }))}
                />
              </div>
            </div>

            <div className="text-xs text-muted-foreground">
              <p>Puoi modificare queste preferenze in qualsiasi momento dalle impostazioni.</p>
              <p className="mt-1">
                Per maggiori informazioni, consulta la nostra{' '}
                <a href="#privacy" className="text-primary hover:underline">Privacy Policy</a>.
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleReject}>
              Rifiuta Tutti
            </Button>
            <Button className="gradient-primary" onClick={handleAcceptSelected}>
              Salva Preferenze
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
