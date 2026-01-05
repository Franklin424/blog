import AppSidebar from '@/src/components/ThemeToggle/app-sidebar';
import Header from '@/src/components/ThemeToggle/header';
import { SidebarProvider, SidebarInset } from '@/src/components/ui/navigation/sidebar';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';

export const metadata: Metadata = {
    title: 'BLOG | Tableau de bord',
    description: 'Tableau de bord de gestion pour BLOG.'
};

export default async function DashboardRootLayout({
    children
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

    return (
            <SidebarProvider defaultOpen={defaultOpen}>
                <AppSidebar />
                <SidebarInset>
                    <Header />
                        {children}
                </SidebarInset>
            </SidebarProvider>
    );
}