import { NavLink, useLocation } from 'react-router-dom';
import { useAuthContext } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import {
  GraduationCap,
  LayoutDashboard,
  Wrench,
  UtensilsCrossed,
  Bus,
  Bell,
  Settings,
  LogOut,
  Users,
  ChevronLeft,
  Menu,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  collapsed: boolean;
  variant?: 'default' | 'maintenance' | 'canteen' | 'transport';
}

function NavItem({ to, icon: Icon, label, collapsed, variant = 'default' }: NavItemProps) {
  const location = useLocation();
  const isActive = location.pathname === to || location.pathname.startsWith(`${to}/`);
  
  const variantStyles = {
    default: '',
    maintenance: 'data-[active=true]:bg-[hsl(var(--maintenance))]/10 data-[active=true]:text-[hsl(var(--maintenance))] hover:bg-[hsl(var(--maintenance))]/5',
    canteen: 'data-[active=true]:bg-[hsl(var(--canteen))]/10 data-[active=true]:text-[hsl(var(--canteen))] hover:bg-[hsl(var(--canteen))]/5',
    transport: 'data-[active=true]:bg-[hsl(var(--transport))]/10 data-[active=true]:text-[hsl(var(--transport))] hover:bg-[hsl(var(--transport))]/5',
  };

  return (
    <NavLink
      to={to}
      data-active={isActive}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
        'text-muted-foreground hover:text-foreground hover:bg-accent',
        'data-[active=true]:bg-primary/10 data-[active=true]:text-primary data-[active=true]:font-medium',
        variantStyles[variant],
        collapsed && 'justify-center px-2'
      )}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
    </NavLink>
  );
}

export function Sidebar() {
  const { user, signOut, isAdmin, isStaff } = useAuthContext();
  const [collapsed, setCollapsed] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <aside
      className={cn(
        'h-screen flex flex-col border-r border-border bg-sidebar-background transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">MyCampus</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" collapsed={collapsed} />
        
        <div className={cn('my-4', !collapsed && 'px-3')}>
          {!collapsed && <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Modules</p>}
          {collapsed && <div className="border-t border-border" />}
        </div>
        
        <NavItem to="/maintenance" icon={Wrench} label="Maintenance" collapsed={collapsed} variant="maintenance" />
        <NavItem to="/canteen" icon={UtensilsCrossed} label="Canteen" collapsed={collapsed} variant="canteen" />
        <NavItem to="/bus-tracking" icon={Bus} label="Bus Tracking" collapsed={collapsed} variant="transport" />
        
        <div className={cn('my-4', !collapsed && 'px-3')}>
          {!collapsed && <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Account</p>}
          {collapsed && <div className="border-t border-border" />}
        </div>
        
        <NavItem to="/notifications" icon={Bell} label="Notifications" collapsed={collapsed} />
        <NavItem to="/settings" icon={Settings} label="Settings" collapsed={collapsed} />
        
        {isAdmin() && (
          <>
            <div className={cn('my-4', !collapsed && 'px-3')}>
              {!collapsed && <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Admin</p>}
              {collapsed && <div className="border-t border-border" />}
            </div>
            <NavItem to="/admin" icon={Users} label="Admin Panel" collapsed={collapsed} />
          </>
        )}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-border">
        <Button
          variant="ghost"
          onClick={handleSignOut}
          className={cn(
            'w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10',
            collapsed && 'justify-center px-2'
          )}
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span className="ml-3">Sign Out</span>}
        </Button>
      </div>
    </aside>
  );
}