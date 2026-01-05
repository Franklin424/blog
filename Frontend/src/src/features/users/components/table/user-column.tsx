'use client';

import { ColumnDef } from '@tanstack/react-table';
import { DataTableColumnHeader } from '@/src/components/ui/table/data-table-column-header';
import { EyeIcon, PencilIcon } from 'lucide-react'; // Exemples d'icônes pour les actions
import { User } from '../../types/user.types'; // Import de l'interface User
import { PATH_BLOG_DASHBOARD } from '@/src/config/paths';
import Link from 'next/link';
import { cn } from '@/src/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/overlays/tooltip';
import { buttonVariants } from '@/src/components/ui/form-elements/button';

/**
 * Définit les colonnes pour l'affichage des données de l'entité User dans une table.
 */
export const userColumns: ColumnDef<User>[] = [ // Renamed and updated generic type
    {
        id: 'rowNumber', // Identifiant unique pour cette colonne
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title='N°' className='text-start' /> // En-tête de la colonne
        ),
        cell: ({ row }) => <div className='font-medium'>{row.index + 1}</div>, // Affiche le numéro de ligne (index + 1)
        enableSorting: false, // Désactive le tri pour cette colonne
        enableHiding: false, // Empêche de cacher cette colonne
    },
    {
        accessorKey: 'nom', // Updated accessorKey
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Nom de l'utilisateur" /> // Updated title
        ),
        cell: ({ row }) => <div className='font-medium'>{row.getValue('nom')}</div>, // Updated value
    },
    {
        accessorKey: 'email', // New accessorKey for email
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title='Email' /> // New title
        ),
        cell: ({ row }) => <div className='font-medium'>{row.getValue('email')}</div>, // New value
    },
    {
        id: 'actions',
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title='Actions' />
        ),
        cell: ({ row }) => {
            return (
                <div className='flex items-center space-x-2'>

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link
                                href={`${PATH_BLOG_DASHBOARD.detail_user}/${row.original.id}`} // Updated href
                                className={cn(buttonVariants({ variant: 'ghost' }))}
                            >
                                <EyeIcon className='h-4 w-4' />
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="top">Voir un utilisateur</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Link
                                href={`${PATH_BLOG_DASHBOARD.edit_user}/${row.original.id}`} // Updated href
                                className={cn(buttonVariants({ variant: 'ghost' }))}
                            >
                                <PencilIcon className='h-4 w-4' />
                            </Link>
                        </TooltipTrigger>
                        <TooltipContent side="top">Modifier un utilisateur</TooltipContent>
                    </Tooltip>
                </div>
            )
        },
    },
];