import { useAuthContext } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Wrench, 
  UtensilsCrossed, 
  Bus, 
  Bell, 
  ArrowRight,
  ClipboardList,
  Clock,
  MapPin
} from 'lucide-react';

interface ModuleCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  to: string;
  variant: 'maintenance' | 'canteen' | 'transport';
  stats?: { label: string; value: string }[];
}

function ModuleCard({ title, description, icon: Icon, to, variant, stats }: ModuleCardProps) {
  const variantStyles = {
    maintenance: 'border-[hsl(var(--maintenance))]/20 hover:border-[hsl(var(--maintenance))]/40 hover:shadow-[0_0_30px_-10px_hsl(var(--maintenance))]',
    canteen: 'border-[hsl(var(--canteen))]/20 hover:border-[hsl(var(--canteen))]/40 hover:shadow-[0_0_30px_-10px_hsl(var(--canteen))]',
    transport: 'border-[hsl(var(--transport))]/20 hover:border-[hsl(var(--transport))]/40 hover:shadow-[0_0_30px_-10px_hsl(var(--transport))]',
  };
  
  const iconStyles = {
    maintenance: 'bg-[hsl(var(--maintenance))]/10 text-[hsl(var(--maintenance))]',
    canteen: 'bg-[hsl(var(--canteen))]/10 text-[hsl(var(--canteen))]',
    transport: 'bg-[hsl(var(--transport))]/10 text-[hsl(var(--transport))]',
  };

  return (
    <Link to={to} className="block">
      <Card className={`transition-all duration-300 ${variantStyles[variant]} hover:scale-[1.02]`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconStyles[variant]}`}>
              <Icon className="h-6 w-6" />
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </div>
          <CardTitle className="text-xl mt-4">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        {stats && (
          <CardContent>
            <div className="flex gap-6">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        )}
      </Card>
    </Link>
  );
}

export default function Dashboard() {
  const { profile, user } = useAuthContext();
  
  const firstName = profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Good {getTimeOfDay()}, {firstName}! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening on your campus today
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/maintenance/new">
          <Button variant="outline" className="w-full justify-start h-auto py-4 gap-3">
            <ClipboardList className="h-5 w-5 text-[hsl(var(--maintenance))]" />
            <div className="text-left">
              <p className="font-medium">Report Issue</p>
              <p className="text-sm text-muted-foreground">Submit maintenance request</p>
            </div>
          </Button>
        </Link>
        
        <Link to="/canteen">
          <Button variant="outline" className="w-full justify-start h-auto py-4 gap-3">
            <Clock className="h-5 w-5 text-[hsl(var(--canteen))]" />
            <div className="text-left">
              <p className="font-medium">Order Food</p>
              <p className="text-sm text-muted-foreground">Pre-order from canteen</p>
            </div>
          </Button>
        </Link>
        
        <Link to="/bus-tracking">
          <Button variant="outline" className="w-full justify-start h-auto py-4 gap-3">
            <MapPin className="h-5 w-5 text-[hsl(var(--transport))]" />
            <div className="text-left">
              <p className="font-medium">Track Bus</p>
              <p className="text-sm text-muted-foreground">Live bus locations</p>
            </div>
          </Button>
        </Link>
      </div>

      {/* Module Cards */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Campus Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ModuleCard
            title="Maintenance"
            description="Report and track hostel maintenance issues"
            icon={Wrench}
            to="/maintenance"
            variant="maintenance"
            stats={[
              { label: 'Active', value: '0' },
              { label: 'Resolved', value: '0' }
            ]}
          />
          
          <ModuleCard
            title="Smart Canteen"
            description="Browse menu, order food, and skip the queue"
            icon={UtensilsCrossed}
            to="/canteen"
            variant="canteen"
            stats={[
              { label: 'Orders Today', value: '0' }
            ]}
          />
          
          <ModuleCard
            title="Bus Tracking"
            description="Real-time college bus locations and ETA"
            icon={Bus}
            to="/bus-tracking"
            variant="transport"
            stats={[
              { label: 'Active Buses', value: '0' }
            ]}
          />
        </div>
      </div>

      {/* Recent Notifications */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Updates</h2>
          <Link to="/notifications">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
        
        <Card>
          <CardContent className="py-8">
            <div className="text-center text-muted-foreground">
              <Bell className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No new notifications</p>
              <p className="text-sm">You're all caught up!</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}