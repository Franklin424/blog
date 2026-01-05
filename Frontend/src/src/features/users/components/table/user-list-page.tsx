'use client';

import { Heading } from '@/src/components/ui/display/heading';
import { Separator } from '@/src/components/ui/display/separator';
import { buttonVariants } from '@/src/components/ui/form-elements/button';
// import { DataTableSkeleton } from '@/src/features/shared/components/dynamic-data-table';
import { DynamicDataTable } from '@/src/features/shared/components/dynamic-data-table';
import { cn } from '@/src/lib/utils';
import { IconPlus } from '@tabler/icons-react';
import Link from 'next/link';
import { Suspense } from 'react';
import { useUsers } from '../../hooks/use-users'; // Updated hook
import { userColumns } from './user-column'; // Updated import
import { Alert, AlertDescription, AlertTitle } from '@/src/components/ui/display/alert';
import { OctagonAlert } from 'lucide-react';
import PageContainer from '@/src/components/ThemeToggle/page-container';
import { PATH_BLOG_DASHBOARD } from '@/src/config/paths';
import { DataTableSkeleton } from '@/src/components/ui/table/data-table-skeleton';

export default function UserListPage() { // Renamed component

    // Utilisez le hook useUsers pour récupérer les données, l'état de chargement et les erreurs
    const { userList, error } = useUsers(); // Updated hook usage and state variable

    // Si une erreur survient lors du chargement des utilisateurs, affichez un message d'erreur
    if (error) {
        return (
            <PageContainer scrollable={false}>
                <div className='flex flex-1 flex-col space-y-4'>
                    <Heading
                        title='Gestion des utilisateurs' // Updated title
                        description='Impossible de charger les utilisateurs.' // Updated description
                    />
                    <Separator />
                    <Alert className="bg-destructive/10 dark:bg-destructive/20 border-destructive/50 dark:border-destructive/70">
                        <OctagonAlert className="h-4 w-4 !text-destructive" />
                        <AlertTitle>Une erreur est survenue!</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                </div>
            </PageContainer>
        );
    }

    return (
        <PageContainer scrollable={false}>
            <div className='flex flex-1 flex-col space-y-4'>
                <div className='flex items-start justify-between'>
                    <Heading
                        title='Gestion des utilisateurs' // Updated title
                        description='Gérer les utilisateurs de votre application' // Updated description
                    />
                    <Link
                        href={PATH_BLOG_DASHBOARD.add_user || '/dashboard/users/add'} // Updated href to add_user (assuming it will be defined)
                        className={cn(buttonVariants(), 'text-xs md:text-sm')}
                    >
                        <IconPlus className='mr-2 h-4 w-4' /> Ajouter un nouvel utilisateur
                    </Link>
                </div>
                <Separator />
                {/* Affichez un squelette de chargement si les données sont en cours de récupération */}
                <Suspense
                    fallback={
                        <DataTableSkeleton columnCount={6} rowCount={8} filterCount={3} />
                    }
                >
                    <DynamicDataTable
                        data={userList} // Passed userList
                        totalItems={userList.length} // Used userList length
                        columns={userColumns} // Used userColumns
                    />
                </Suspense>
            </div>
        </PageContainer>
    );
}