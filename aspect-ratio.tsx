import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { Section } from '@/App';
import {
  LayoutDashboard,
  BarChart3,
  Sparkles,
  Calendar,
  Video,
  Users,
  TrendingUp,
  Bell,
  Settings,
  Zap,
  ChevronLeft,
  ChevronRight,
  Wand2,
  Shield,
  FileText
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

const menuItems: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analisi', icon: BarChart3 },
  { id: 'content', label: 'Generatore AI', icon: Sparkles },
  { id: 'scheduler', label: 'Calendario', icon: Calendar },
  { id: 'video', label: 'Analisi Video', icon: Video },
  { id: 'competitors', label: 'Competitor', icon: Users },
  { id: 'predictions', label: 'Predizioni', icon: TrendingUp },
  { id: 'notifications', label: 'Notifiche', icon: Bell },
  { id: 'settings', label: 'Impostazioni', icon: Settings },
  { id: 'onboarding', label: 'Crea Brand', icon: Wand2 },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'h-screen bg-card border-r border-border flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-border px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <Zap className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg gradient-text">SocialAI</span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <Button
              key={item.id}
              variant={isActive ? 'default' : 'ghost'}
              className={cn(
                'w-full justify-start gap-3 h-11 transition-all duration-200',
                isActive && 'gradient-primary text-white shadow-lg shadow-primary/25',
                collapsed && 'justify-center px-2'
              )}
              onClick={() => onSectionChange(item.id)}
            >
              <Icon className={cn('h-5 w-5 flex-shrink-0', isActive && 'text-white')} />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Button>
          );
        })}
        
        {/* Legal Links */}
        <div className="pt-4 mt-4 border-t border-border">
          {!collapsed && (
            <p className="px-3 text-xs text-muted-foreground mb-2">Legale</p>
          )}
          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start gap-3 h-9 transition-all duration-200 text-muted-foreground',
              activeSection === 'privacy' && 'text-primary',
              collapsed && 'justify-center px-2'
            )}
            onClick={() => onSectionChange('privacy')}
          >
            <Shield className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span className="text-xs">Privacy</span>}
          </Button>
          <Button
            variant="ghost"
            className={cn(
              'w-full justify-start gap-3 h-9 transition-all duration-200 text-muted-foreground',
              activeSection === 'terms' && 'text-primary',
              collapsed && 'justify-center px-2'
            )}
            onClick={() => onSectionChange('terms')}
          >
            <FileText className="h-4 w-4 flex-shrink-0" />
            {!collapsed && <span className="text-xs">Termini</span>}
          </Button>
        </div>
      </nav>

      {/* Collapse Button */}
      <div className="p-2 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-center"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <div className="flex items-center gap-2">
              <ChevronLeft className="h-4 w-4" />
              <span className="text-xs">Comprimi</span>
            </div>
          )}
        </Button>
      </div>
    </aside>
  );
}
