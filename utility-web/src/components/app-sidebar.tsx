"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    UserCog,
    Zap,
    Cable,
    Gauge,
    Receipt,
    Layers,
    BadgePercent,
    UserCheck,
    Activity,
    FileText,
    ListTree,
    CreditCard,
    ChevronUp,
    User2,
    LogOut,
    MessageSquareWarning,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore, type AuthUser } from "@/lib/auth-store";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type UserRole = AuthUser["role"];

interface NavItem {
    title: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
    roles: UserRole[];
}

const mainNavItems: NavItem[] = [
    {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        roles: ["ADMIN", "READER", "CASHIER", "MANAGER"],
    },
];

// ADMIN: Customer information, service connections, tariff plans
const adminItems: NavItem[] = [
    {
        title: "Customers",
        url: "/dashboard/customers",
        icon: Users,
        roles: ["ADMIN"],
    },
    {
        title: "Service Connections",
        url: "/dashboard/service-connections",
        icon: Cable,
        roles: ["ADMIN"],
    },
    {
        title: "Customer Tariffs",
        url: "/dashboard/customer-tariffs",
        icon: UserCheck,
        roles: ["ADMIN"],
    },
    {
        title: "Utility Types",
        url: "/dashboard/utility-types",
        icon: Zap,
        roles: ["ADMIN"],
    },
    {
        title: "Meters",
        url: "/dashboard/meters",
        icon: Gauge,
        roles: ["ADMIN"],
    },
    {
        title: "Tariff Plans",
        url: "/dashboard/tariff-plans",
        icon: Receipt,
        roles: ["ADMIN"],
    },
    {
        title: "Tariff Slabs",
        url: "/dashboard/tariff-slabs",
        icon: Layers,
        roles: ["ADMIN"],
    },
    {
        title: "Subsidies",
        url: "/dashboard/subsidies",
        icon: BadgePercent,
        roles: ["ADMIN"],
    },
    {
        title: "Complaints",
        url: "/dashboard/complaints",
        icon: MessageSquareWarning,
        roles: ["ADMIN"],
    },
    {
        title: "Users",
        url: "/dashboard/users",
        icon: UserCog,
        roles: ["ADMIN"],
    },
];

// READER: Meter readings
const readerItems: NavItem[] = [
    {
        title: "Meter Readings",
        url: "/dashboard/meter-readings",
        icon: Activity,
        roles: ["READER"],
    },
];

// CASHIER: Bills, bill items, payments
const cashierItems: NavItem[] = [
    {
        title: "Bills",
        url: "/dashboard/bills",
        icon: FileText,
        roles: ["CASHIER"],
    },
    {
        title: "Bill Items",
        url: "/dashboard/bill-items",
        icon: ListTree,
        roles: ["CASHIER"],
    },
    {
        title: "Payments",
        url: "/dashboard/payments",
        icon: CreditCard,
        roles: ["CASHIER"],
    },
];

// MANAGER: Reports (read-only access to analyze data)
const managerItems: NavItem[] = [
    {
        title: "Reports",
        url: "/dashboard/reports",
        icon: LayoutDashboard,
        roles: ["MANAGER"],
    },
];

const filterByRole = (items: NavItem[], role?: UserRole) => {
    if (!role) return [];
    return items.filter((item) => item.roles.includes(role));
};

export function AppSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuthStore();

    const isActive = (url: string) => {
        if (url === "/dashboard") {
            return pathname === url;
        }
        return pathname.startsWith(url);
    };

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const getRoleBadgeVariant = (role: string) => {
        switch (role) {
            case "ADMIN":
                return "destructive";
            case "MANAGER":
                return "default";
            case "CASHIER":
                return "secondary";
            default:
                return "outline";
        }
    };

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard">
                                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                    <Zap className="size-4" />
                                </div>
                                <div className="flex flex-col gap-0.5 leading-none">
                                    <span className="font-semibold">Utility Manager</span>
                                    <span className="text-xs text-muted-foreground">
                                        Dashboard
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Main</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {filterByRole(mainNavItems, user?.role).map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild isActive={isActive(item.url)}>
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

                {/* ADMIN: Customer & System Management */}
                {user?.role === "ADMIN" && (
                    <SidebarGroup>
                        <SidebarGroupLabel>Administration</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {adminItems.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild isActive={isActive(item.url)}>
                                            <Link href={item.url}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                )}

                {/* READER: Meter Readings */}
                {user?.role === "READER" && (
                    <SidebarGroup>
                        <SidebarGroupLabel>Meter Readings</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {readerItems.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild isActive={isActive(item.url)}>
                                            <Link href={item.url}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                )}

                {/* CASHIER: Billing & Payments */}
                {user?.role === "CASHIER" && (
                    <SidebarGroup>
                        <SidebarGroupLabel>Billing</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {cashierItems.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild isActive={isActive(item.url)}>
                                            <Link href={item.url}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                )}

                {/* MANAGER: Reports & Analytics */}
                {user?.role === "MANAGER" && (
                    <SidebarGroup>
                        <SidebarGroupLabel>Analytics</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {managerItems.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild isActive={isActive(item.url)}>
                                            <Link href={item.url}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                )}
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <SidebarMenuButton className="h-auto py-2">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback className="text-xs">
                                            {user?.full_name ? getInitials(user.full_name) : <User2 className="h-4 w-4" />}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex flex-col items-start gap-0.5 leading-none">
                                        <span className="font-medium">{user?.full_name || "User"}</span>
                                        <span className="text-xs text-muted-foreground">{user?.email}</span>
                                    </div>
                                    <ChevronUp className="ml-auto" />
                                </SidebarMenuButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                side="top"
                                className="w-[--radix-popper-anchor-width]"
                            >
                                <div className="flex items-center gap-2 px-2 py-1.5">
                                    <span className="text-sm font-medium">{user?.full_name}</span>
                                    <Badge variant={getRoleBadgeVariant(user?.role || "")}>
                                        {user?.role}
                                    </Badge>
                                </div>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Sign out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
