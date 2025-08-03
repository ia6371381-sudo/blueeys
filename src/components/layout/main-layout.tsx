"use client";
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { useIsMobile } from '@/hooks/use-mobile';
import { usePathname } from 'next/navigation';
import React from 'react';
import { Loader2 } from 'lucide-react';

function AppContent({ children }: { children: React.ReactNode }) {
    const { loading, user } = useAuth();
    const pathname = usePathname();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen w-full">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
        );
    }

    if (!user && pathname !== '/login') {
        // AuthProvider will handle the redirect.
        // You can show a loading spinner or a blank page here.
        return (
             <div className="flex items-center justify-center min-h-screen w-full">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!user && pathname === '/login') {
         return <>{children}</>;
    }

    return (
      <>
        <AppSidebar />
        <SidebarInset>
            {children}
        </SidebarInset>
      </>
    );
}

export function MainLayout({ children }: { children: React.ReactNode }) {
    const isMobile = useIsMobile();
    
    return (
        <AuthProvider>
            <SidebarProvider key={isMobile ? 'mobile' : 'desktop'}>
                <div className="flex min-h-screen w-full">
                    <AppContent>{children}</AppContent>
                </div>
            </SidebarProvider>
        </AuthProvider>
    );
}
