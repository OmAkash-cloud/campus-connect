import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bus, MapPin, Clock, AlertTriangle, Loader2 } from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';

type BusType = Database['public']['Tables']['buses']['Row'];
type BusRoute = Database['public']['Tables']['bus_routes']['Row'];
type BusStatus = Database['public']['Enums']['bus_status'];

interface BusWithRoute extends BusType {
  route?: BusRoute;
}

const statusConfig: Record<BusStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  active: { label: 'On Route', variant: 'default' },
  delayed: { label: 'Delayed', variant: 'destructive' },
  cancelled: { label: 'Cancelled', variant: 'secondary' },
  completed: { label: 'Completed', variant: 'outline' },
};

function BusCard({ bus }: { bus: BusWithRoute }) {
  const status = statusConfig[bus.status];
  const lastUpdate = bus.last_location_update 
    ? new Date(bus.last_location_update).toLocaleTimeString()
    : 'N/A';

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[hsl(var(--transport))]/10 flex items-center justify-center">
              <Bus className="h-6 w-6 text-[hsl(var(--transport))]" />
            </div>
            <div>
              <CardTitle className="text-lg">Bus {bus.bus_number}</CardTitle>
              <CardDescription>
                {bus.route?.route_name || 'No route assigned'}
              </CardDescription>
            </div>
          </div>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>
              {bus.current_latitude && bus.current_longitude 
                ? 'Location available'
                : 'Location unavailable'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Updated: {lastUpdate}</span>
          </div>
        </div>
        
        {bus.route && (
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Route: {bus.route.route_number}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function BusTracking() {
  const [buses, setBuses] = useState<BusWithRoute[]>([]);
  const [routes, setRoutes] = useState<BusRoute[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // Fetch routes
      const { data: routesData } = await supabase
        .from('bus_routes')
        .select('*')
        .eq('is_active', true);

      setRoutes(routesData || []);

      // Fetch buses
      const { data: busesData, error } = await supabase
        .from('buses')
        .select('*')
        .order('bus_number', { ascending: true });

      if (error) {
        console.error('Error fetching buses:', error);
      } else {
        // Merge route data
        const busesWithRoutes = (busesData || []).map(bus => ({
          ...bus,
          route: routesData?.find(r => r.id === bus.route_id),
        }));
        setBuses(busesWithRoutes);
      }
      setLoading(false);
    };

    fetchData();

    // Set up realtime subscription for bus location updates
    const channel = supabase
      .channel('buses-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'buses',
        },
        () => {
          fetchData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const activeBuses = buses.filter(b => b.status === 'active');
  const delayedBuses = buses.filter(b => b.status === 'delayed');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Bus className="h-6 w-6 text-[hsl(var(--transport))]" />
            Bus Tracking
          </h1>
          <p className="text-muted-foreground">Real-time college bus locations</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{buses.length}</div>
              <p className="text-sm text-muted-foreground">Total Buses</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--success))]">{activeBuses.length}</div>
              <p className="text-sm text-muted-foreground">On Route</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{routes.length}</div>
              <p className="text-sm text-muted-foreground">Active Routes</p>
            </CardContent>
          </Card>
        </div>

        {/* Delayed Alert */}
        {delayedBuses.length > 0 && (
          <Card className="border-[hsl(var(--warning))]/50 bg-[hsl(var(--warning))]/5">
            <CardContent className="py-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-[hsl(var(--warning))]" />
                <p className="text-sm">
                  <span className="font-medium">{delayedBuses.length} bus(es) delayed:</span>{' '}
                  {delayedBuses.map(b => b.bus_number).join(', ')}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Map Placeholder */}
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              <MapPin className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="font-medium">Interactive Map</p>
              <p className="text-sm">Real-time bus tracking map will be displayed here</p>
              <p className="text-xs mt-2">Requires GPS integration</p>
            </div>
          </CardContent>
        </Card>

        {/* Buses List */}
        <div>
          <h2 className="text-lg font-semibold mb-4">All Buses</h2>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : buses.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Bus className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No buses registered yet</p>
                <p className="text-sm text-muted-foreground">Buses will appear here once added by transport staff</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {buses.map(bus => (
                <BusCard key={bus.id} bus={bus} />
              ))}
            </div>
          )}
        </div>

        {/* Routes */}
        {routes.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Active Routes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {routes.map(route => (
                <Card key={route.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{route.route_name}</CardTitle>
                      <Badge variant="outline">{route.route_number}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {Array.isArray(route.stops) ? `${route.stops.length} stops` : 'No stops defined'}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}