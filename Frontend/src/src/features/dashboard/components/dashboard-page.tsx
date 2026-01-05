'use client';

import DashboardShell from '@/src/features/dashboard/components/dashboard-shell';
import DashboardCard from '@/src/features/dashboard/components/dashboard-card';
import { useDashboardStats } from '../hooks/use-dashboard-stats';
import { Card, CardHeader, CardTitle } from '@/src/components/ui/display/card';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { stats, loading, error } = useDashboardStats();

  if (loading) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Card className='mx-auto w-full'>
        <CardHeader>
          <CardTitle className='text-left text-2xl font-bold'>
            {error}
          </CardTitle>
        </CardHeader>
      </Card>
    );
  }

  return (
    <DashboardShell>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
        <DashboardCard
          title="Utilisateurs"
          value={stats.users.toString().padStart(2, '0')}
          footerMessage1="Nouveaux utilisateurs enregistrés"
          footerMessage2="Continuez à attirer des partenaires!"
        />
      </div>
    </DashboardShell>
  );
}
