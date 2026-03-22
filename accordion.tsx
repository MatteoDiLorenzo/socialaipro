import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Dashboard } from '@/sections/Dashboard';
import { Analytics } from '@/sections/Analytics';
import { ContentGenerator } from '@/sections/ContentGenerator';
import { Scheduler } from '@/sections/Scheduler';
import { VideoAnalysis } from '@/sections/VideoAnalysis';
import { Competitors } from '@/sections/Competitors';
import { Predictions } from '@/sections/Predictions';
import { Notifications } from '@/sections/Notifications';
import { Settings } from '@/sections/Settings';
import { Onboarding } from '@/sections/Onboarding';
import { PrivacyPolicy } from '@/sections/PrivacyPolicy';
import { TermsOfService } from '@/sections/TermsOfService';
import { GDPRBanner } from '@/components/GDPRBanner';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Bell, Sparkles } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { mockNotifications } from '@/data/mockData';

export type Section = 
  | 'dashboard' 
  | 'analytics' 
  | 'content' 
  | 'scheduler' 
  | 'video' 
  | 'competitors' 
  | 'predictions' 
  | 'notifications' 
  | 'settings'
  | 'onboarding'
  | 'privacy'
  | 'terms';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const { theme, toggleTheme } = useTheme();
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      case 'content':
        return <ContentGenerator />;
      case 'scheduler':
        return <Scheduler />;
      case 'video':
        return <VideoAnalysis />;
      case 'competitors':
        return <Competitors />;
      case 'predictions':
        return <Predictions />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <Settings />;
      case 'onboarding':
        return <Onboarding />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfService />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold gradient-text">
              SocialAI Pro
            </h1>
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
              PRO Plan
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="hidden md:flex"
              onClick={() => setActiveSection('onboarding')}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Crea Brand
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setActiveSection('notifications')}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
            
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-border">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marco"
                alt="Profile"
                className="h-8 w-8 rounded-full ring-2 ring-primary/20"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-medium">Marco Creator</p>
                <p className="text-xs text-muted-foreground">@marcocreator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto scrollbar-thin p-6">
          {renderSection()}
        </main>
        
        {/* GDPR Cookie Banner */}
        <GDPRBanner />
      </div>
    </div>
  );
}

export default App;
