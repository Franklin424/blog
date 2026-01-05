'use client';

import PageContainer from '@/src/components/ThemeToggle/page-container';
import React from 'react';

interface DashboardShellProps {
    children: React.ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
    return (
        <PageContainer>
            <div className='flex flex-1 flex-col space-y-2'>
                <div className='flex items-center justify-between space-y-2'>
                    <h2 className='text-2xl font-bold tracking-tight mb-3'>
                        Bienvenue à vous!
                    </h2>
                </div>
                {children}
            </div>
        </PageContainer>
    );
}