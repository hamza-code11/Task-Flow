import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { ClipboardList, ListTodo, LayoutGrid } from 'lucide-react';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'List',
        href: '/lists',
        icon: ClipboardList,
    },
    {
        title: 'Task',
        href: '/tasks',
        icon: ListTodo,
    },
];

export function AppSidebar() {
    return (
        <Sidebar
            collapsible="icon"
            variant="inset"
            className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-r border-gray-200 dark:border-gray-700 shadow-sm"
        >
            {/* Header with Logo & Title */}
            <SidebarHeader className="py-4 px-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        >
                            <Link href="/dashboard" prefetch>
                                <div className="flex items-center gap-3">
                                    <img
                                        src="https://freelogopng.com/images/all_img/1664536987alight-motion-logo-transparent.png"
                                        alt="Task Flow"
                                        className="w-8 h-8 object-contain"
                                    />
                                    <span className="font-bold text-gray-800 dark:text-gray-100 hidden lg:inline">
                                        TaskFlow
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* Main Navigation */}
            <SidebarContent className="mt-2">
                <NavMain items={mainNavItems} />
            </SidebarContent>

            {/* User Section Only */}
            <SidebarFooter className="pb-4 px-3 border-t border-gray-200 dark:border-gray-700">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
