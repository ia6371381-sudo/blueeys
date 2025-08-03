"use client";
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const isMobile = useIsMobile();
    
    return (
        <SidebarProvider key={isMobile ? 'mobile' : 'desktop'}>
            <div className="flex min-h-screen w-full">
                <AppSidebar />
                <SidebarInset>
                    {children}
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
}
