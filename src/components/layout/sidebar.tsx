"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, BarChart2, MessageSquare, Users, Trophy, Video, Languages, Clapperboard } from 'lucide-react';
import { 
  Sidebar, 
  SidebarHeader, 
  SidebarContent, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton, 
  SidebarFooter 
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function AppSidebar() {
    const pathname = usePathname();

    const navItems = [
        { href: '/', label: 'Dashboard', icon: BarChart2 },
        { href: '/find-partner', label: 'Find a Partner', icon: Users },
        { href: '/video-chat', label: 'Video Chat', icon: Video },
        { href: '/practice', label: 'Practice', icon: BookOpen },
        { href: '/create-video', label: 'Create Video', icon: Clapperboard },
        { href: '/challenges', label: 'Challenges', icon: Trophy },
        { href: '/community', label: 'Community', icon: MessageSquare },
    ];

    return (
        <Sidebar>
            <SidebarHeader className="p-4">
                <div className="flex items-center gap-3">
                    <div className="bg-primary p-2 rounded-lg">
                        <Languages className="size-6 text-primary-foreground" />
                    </div>
                    <h1 className="font-headline text-xl font-bold text-primary group-data-[collapsible=icon]:hidden">GLEN</h1>
                </div>
            </SidebarHeader>
            <SidebarContent className="p-4 pt-0">
                <SidebarMenu>
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                                <Link href={item.href}>
                                    <item.icon />
                                    <span>{item.label}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="p-4 mt-auto border-t">
                <div className="flex items-center gap-3 w-full">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" data-ai-hint="user avatar" />
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col group-data-[collapsible=icon]:hidden text-left">
                        <span className="font-semibold text-sm">Guest User</span>
                        <span className="text-xs text-muted-foreground">Welcome!</span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
