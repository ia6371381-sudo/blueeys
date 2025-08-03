"use client";
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const isMobile = useIsMobile();
    
    // The key forces a re-mount on mobile/desktop change, fixing an issue with sidebar state
    return (
        <SidebarProvider key={isMobile ? 'mobile' : 'desktop'}>
            <div className="flex min-h-screen w-full">
                <AppSidebar />
                <SidebarInset>
                    {children}
                </SidebarInset>
            </div>
        </SidebarProvider>
    )
}
