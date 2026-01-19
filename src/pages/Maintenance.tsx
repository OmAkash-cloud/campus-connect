import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuthContext } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Wrench, Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';

type Complaint = Database['public']['Tables']['maintenance_complaints']['Row'];
type ComplaintStatus = Database['public']['Enums']['complaint_status'];
type ComplaintCategory = Database['public']['Enums']['complaint_category'];

const statusConfig: Record<ComplaintStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: React.ElementType }> = {
  pending: { label: 'Pending', variant: 'secondary', icon: Clock },
  assigned: { label: 'Assigned', variant: 'outline', icon: AlertCircle },
  in_progress: { label: 'In Progress', variant: 'default', icon: Wrench },
  resolved: { label: 'Resolved', variant: 'default', icon: CheckCircle },
  closed: { label: 'Closed', variant: 'secondary', icon: CheckCircle },
};

const categoryLabels: Record<ComplaintCategory, string> = {
  water: 'Water Issue',
  electrical: 'Electrical',
  cleaning: 'Cleaning',
  food: 'Food Related',
  furniture: 'Furniture',
  other: 'Other',
};

function ComplaintCard({ complaint }: { complaint: Complaint }) {
  const status = statusConfig[complaint.status];
  const StatusIcon = status.icon;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{complaint.title}</CardTitle>
            <CardDescription className="mt-1">
              {categoryLabels[complaint.category]} • Room {complaint.room_number}, {complaint.hostel_block}
            </CardDescription>
          </div>
          <Badge variant={status.variant} className="flex items-center gap-1">
            <StatusIcon className="h-3 w-3" />
            {status.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{complaint.description}</p>
        <p className="text-xs text-muted-foreground mt-3">
          Submitted {new Date(complaint.created_at).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  );
}

export default function Maintenance() {
  const { user } = useAuthContext();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!user) return;

    const fetchComplaints = async () => {
      const { data, error } = await supabase
        .from('maintenance_complaints')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching complaints:', error);
      } else {
        setComplaints(data || []);
      }
      setLoading(false);
    };

    fetchComplaints();

    // Set up realtime subscription
    const channel = supabase
      .channel('complaints-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'maintenance_complaints',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchComplaints();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const filteredComplaints = complaints.filter(c => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return ['pending', 'assigned', 'in_progress'].includes(c.status);
    if (activeTab === 'resolved') return ['resolved', 'closed'].includes(c.status);
    return true;
  });

  const activeCount = complaints.filter(c => ['pending', 'assigned', 'in_progress'].includes(c.status)).length;
  const resolvedCount = complaints.filter(c => ['resolved', 'closed'].includes(c.status)).length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Wrench className="h-6 w-6 text-[hsl(var(--maintenance))]" />
              Maintenance Requests
            </h1>
            <p className="text-muted-foreground">Report and track hostel issues</p>
          </div>
          <Link to="/maintenance/new">
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              New Request
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{complaints.length}</div>
              <p className="text-sm text-muted-foreground">Total Requests</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--warning))]">{activeCount}</div>
              <p className="text-sm text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-[hsl(var(--success))]">{resolvedCount}</div>
              <p className="text-sm text-muted-foreground">Resolved</p>
            </CardContent>
          </Card>
        </div>

        {/* Complaints List */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All ({complaints.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({activeCount})</TabsTrigger>
            <TabsTrigger value="resolved">Resolved ({resolvedCount})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : filteredComplaints.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Wrench className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No maintenance requests found</p>
                  <Link to="/maintenance/new">
                    <Button variant="outline" className="mt-4">
                      Create your first request
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredComplaints.map(complaint => (
                  <ComplaintCard key={complaint.id} complaint={complaint} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}