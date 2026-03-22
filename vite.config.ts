import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Lock, 
  Eye, 
  Database, 
  Cookie, 
  Mail,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText
} from 'lucide-react';

interface PrivacyPolicyProps {
  onBack?: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  const lastUpdated = '22 Marzo 2024';

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center gap-4">
        {onBack && (
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        )}
        <div>
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-muted-foreground">Ultimo aggiornamento: {lastUpdated}</p>
        </div>
      </div>

      <Alert className="bg-blue-500/10 border-blue-500/20">
        <Shield className="h-5 w-5 text-blue-500" />
        <AlertDescription className="text-blue-700">
          La tua privacy è importante per noi. Questa policy spiega come raccogliamo, 
          usiamo e proteggiamo i tuoi dati personali in conformità con il GDPR.
        </AlertDescription>
      </Alert>

      {/* Table of Contents */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Indice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              '1. Titolare del Trattamento',
              '2. Dati Raccolti',
              '3. Finalità del Trattamento',
              '4. Base Giuridica',
              '5. Conservazione dei Dati',
              '6. Condivisione dei Dati',
              '7. I Tuoi Diritti',
              '8. Sicurezza',
              '9. Cookie',
              '10. Contatti'
            ].map((item, i) => (
              <a 
                key={i} 
                href={`#section-${i + 1}`}
                className="text-sm text-primary hover:underline py-1"
              >
                {item}
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Section 1 */}
      <section id="section-1" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">1. Titolare del Trattamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Il titolare del trattamento dei dati personali è:
            </p>
            <div className="p-4 rounded-lg bg-muted/50">
              <p className="font-medium">SocialAI Pro S.r.l.</p>
              <p className="text-sm text-muted-foreground">Via Roma 123, 20121 Milano (MI)</p>
              <p className="text-sm text-muted-foreground">P.IVA: 12345678901</p>
              <p className="text-sm text-muted-foreground">Email: privacy@socialaipro.com</p>
              <p className="text-sm text-muted-foreground">PEC: socialaipro@pec.it</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Il Data Protection Officer (DPO) può essere contattato all'indirizzo 
              <a href="mailto:dpo@socialaipro.com" className="text-primary hover:underline ml-1">
                dpo@socialaipro.com
              </a>
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Section 2 */}
      <section id="section-2" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Database className="h-5 w-5" />
              2. Dati Raccolti
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Raccogliamo i seguenti tipi di dati:
            </p>
            
            <div className="space-y-3">
              <div className="p-4 rounded-lg border border-border">
                <p className="font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Dati di Registrazione
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Nome, email, password (criptata), numero di telefono (opzionale)
                </p>
              </div>
              
              <div className="p-4 rounded-lg border border-border">
                <p className="font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Dati dei Social Media Collegati
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Username, follower, post, engagement, statistiche pubbliche (solo con il tuo consenso)
                </p>
              </div>
              
              <div className="p-4 rounded-lg border border-border">
                <p className="font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Dati di Utilizzo
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Log di accesso, funzionalità utilizzate, preferenze (solo se accetti i cookie analitici)
                </p>
              </div>
              
              <div className="p-4 rounded-lg border border-border">
                <p className="font-medium flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  Dati di Pagamento
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Gestiti esclusivamente da Stripe/PayPal. Non memorizziamo i dati della carta.
                </p>
              </div>
            </div>

            <Alert className="bg-yellow-500/10 border-yellow-500/20">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              <AlertDescription className="text-yellow-700 text-sm">
                <strong>Non raccogliamo mai:</strong> password dei social media, dati sensibili, 
                informazioni su minori senza consenso dei genitori.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </section>

      {/* Section 3 */}
      <section id="section-3" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">3. Finalità del Trattamento</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { title: 'Fornitura del Servizio', desc: 'Per permetterti di usare SocialAI Pro e le sue funzionalità' },
                { title: 'Analisi e Insights', desc: 'Per fornirti statistiche e suggerimenti sui tuoi contenuti' },
                { title: 'Comunicazioni', desc: 'Per inviarti aggiornamenti sul servizio (solo se autorizzato)' },
                { title: 'Marketing', desc: 'Per proporti offerte personalizzate (solo con consenso esplicito)' },
                { title: 'Sicurezza', desc: 'Per proteggere il tuo account da accessi non autorizzati' },
                { title: 'Obblighi Legali', desc: 'Per adempiere agli obblighi previsti dalla legge' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-medium text-primary">{i + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Section 4 */}
      <section id="section-4" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">4. Base Giuridica del Trattamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Trattiamo i tuoi dati in base alle seguenti basi giuridiche:
            </p>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              <li><strong>Esecuzione del contratto</strong> (Art. 6(1)(b) GDPR): per fornirti il servizio</li>
              <li><strong>Consenso</strong> (Art. 6(1)(a) GDPR): per marketing e cookie non essenziali</li>
              <li><strong>Obblighi legali</strong> (Art. 6(1)(c) GDPR): per adempiere a normative fiscali</li>
              <li><strong>Legittimo interesse</strong> (Art. 6(1)(f) GDPR): per sicurezza e prevenzione frodi</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Section 5 */}
      <section id="section-5" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">5. Periodo di Conservazione</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { type: 'Dati account', period: 'Fino alla cancellazione dell\'account + 1 anno (obblighi legali)' },
                { type: 'Dati social collegati', period: 'Sincronizzati ogni 24h, storico di 12 mesi' },
                { type: 'Log di accesso', period: '12 mesi (sicurezza)' },
                { type: 'Dati di pagamento', period: '10 anni (obblighi fiscali)' },
                { type: 'Cookie', period: 'Da sessione a 1 anno (in base al tipo)' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="font-medium text-sm">{item.type}</span>
                  <span className="text-sm text-muted-foreground text-right">{item.period}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Section 6 */}
      <section id="section-6" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">6. Condivisione dei Dati</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Non vendiamo mai i tuoi dati. Li condividiamo solo con:
            </p>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              <li><strong>Fornitori di servizi</strong> (hosting, analytics) - solo i dati necessari</li>
              <li><strong>Autorità competenti</strong> - solo se richiesto per legge</li>
              <li><strong>Piattaforme social</strong> - solo per sincronizzare i tuoi dati pubblici</li>
            </ul>
            <p className="text-sm text-muted-foreground">
              Tutti i nostri fornitori sono conformi al GDPR e hanno sottoscritto accordi di trattamento dati.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Section 7 */}
      <section id="section-7" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Eye className="h-5 w-5" />
              7. I Tuoi Diritti (GDPR)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Hai i seguenti diritti riguardo i tuoi dati personali:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { right: 'Diritto di Accesso', desc: 'Ottieni una copia dei tuoi dati' },
                { right: 'Diritto di Rettifica', desc: 'Correggi dati inesatti' },
                { right: 'Diritto alla Cancellazione', desc: 'Richiedi l\'eliminazione ("diritto all\'oblio")' },
                { right: 'Diritto di Limitazione', desc: 'Limita il trattamento in certi casi' },
                { right: 'Diritto alla Portabilità', desc: 'Ricevi i dati in formato strutturato' },
                { right: 'Diritto di Opposizione', desc: 'Opponiti al trattamento per marketing' },
                { right: 'Diritto di Revoca', desc: 'Revoca il consenso in qualsiasi momento' },
                { right: 'Diritto di Reclamo', desc: 'Reclama al Garante Privacy' }
              ].map((item, i) => (
                <div key={i} className="p-3 rounded-lg border border-border">
                  <p className="font-medium text-sm">{item.right}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Per esercitare i tuoi diritti, contattaci a{' '}
              <a href="mailto:privacy@socialaipro.com" className="text-primary hover:underline">
                privacy@socialaipro.com
              </a>
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Section 8 */}
      <section id="section-8" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Lock className="h-5 w-5" />
              8. Sicurezza dei Dati
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Adottiamo misure di sicurezza tecniche e organizzative per proteggere i tuoi dati:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Crittografia AES-256 per i dati a riposo',
                'TLS 1.3 per i dati in transito',
                'Autenticazione a due fattori (2FA)',
                'Monitoraggio continuo delle minacce',
                'Backup criptati e geograficamente distribuiti',
                'Accesso limitato al personale autorizzato',
                'Audit di sicurezza regolari',
                'Conformità ISO 27001'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                  <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Section 9 */}
      <section id="section-9" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Cookie className="h-5 w-5" />
              9. Cookie e Tecnologie Simili
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Utilizziamo i seguenti tipi di cookie:
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Cookie Necessari</p>
                  <Badge>Obbligatori</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Essenziali per il funzionamento del sito. Non possono essere disabilitati.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Cookie Analitici</p>
                  <Badge variant="outline">Con consenso</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Ci aiutano a capire come usi il sito per migliorarlo.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <p className="font-medium">Cookie di Marketing</p>
                  <Badge variant="outline">Con consenso</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Usati per mostrarti pubblicità personalizzata.
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Puoi gestire le tue preferenze cookie in qualsiasi momento dalle impostazioni del tuo account.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Section 10 */}
      <section id="section-10" className="scroll-mt-20">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Mail className="h-5 w-5" />
              10. Contatti
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Per qualsiasi domanda sulla privacy o per esercitare i tuoi diritti:
            </p>
            <div className="p-4 rounded-lg bg-muted/50 space-y-2">
              <p><strong>Email Privacy:</strong> <a href="mailto:privacy@socialaipro.com" className="text-primary hover:underline">privacy@socialaipro.com</a></p>
              <p><strong>DPO:</strong> <a href="mailto:dpo@socialaipro.com" className="text-primary hover:underline">dpo@socialaipro.com</a></p>
              <p><strong>Indirizzo:</strong> Via Roma 123, 20121 Milano (MI)</p>
              <p><strong>PEC:</strong> socialaipro@pec.it</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Hai anche il diritto di presentare un reclamo al{' '}
              <a 
                href="https://www.garanteprivacy.it" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Garante per la Protezione dei Dati Personali
              </a>
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground pt-8">
        <p>© 2024 SocialAI Pro. Tutti i diritti riservati.</p>
        <p className="mt-1">
          Questa Privacy Policy è conforme al Regolamento (UE) 2016/679 (GDPR).
        </p>
      </div>
    </div>
  );
}

// Missing import
import { Alert, AlertDescription } from '@/components/ui/alert';
