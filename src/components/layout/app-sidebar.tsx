"use client";

import * as React from "react";
import { BookOpen, Calendar, Home, Music, NotebookPen, GraduationCap } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
} from "@/components/ui/sidebar";

const navItems = [
    {
        title: "Home",
        url: "/",
        icon: Home,
    },
    {
        title: "Learn",
        url: "/learn",
        icon: GraduationCap,
        subItems: [
            { title: "Notes Trainer", url: "/learn/notes" }
        ]
    },
    {
        title: "Music Tools",
        url: "/music",
        icon: Music,
    },
    {
        title: "Journal",
        url: "/notes",
        icon: NotebookPen,
    },
    {
        title: "Calendar",
        url: "/calendar",
        icon: Calendar,
    },
];

export function AppSidebar() {
    const pathname = usePathname();

    return (
        <Sidebar variant="inset">
            <SidebarHeader className="h-16 flex items-center px-4 border-b">
                <span className="font-bold text-lg tracking-tight">Room 5012</span>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Menu</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => {
                                const isActive = pathname === item.url || (item.url !== "/" && pathname.startsWith(item.url));
                                return (
                                    <React.Fragment key={item.title}>
                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
                                                <Link href={item.url}>
                                                    <item.icon />
                                                    <span>{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                        {item.subItems?.map((sub) => (
                                            <SidebarMenuItem key={sub.title}>
                                                <SidebarMenuButton asChild isActive={pathname === sub.url} className="pl-8 text-sm">
                                                    <Link href={sub.url}>
                                                        <span>{sub.title}</span>
                                                    </Link>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </React.Fragment>
                                );
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}
