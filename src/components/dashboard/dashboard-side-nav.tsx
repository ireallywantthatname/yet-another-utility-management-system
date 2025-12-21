"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListChecks, Users, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function DashboardSideNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/dashboard/customers", icon: ListChecks, label: "Customers" },
    { href: "/dashboard/users", icon: Users, label: "Users" },
    { href: "/dashboard/utility-types", icon: User, label: "Utility Types" },
    {
      href: "/dashboard/service-connections",
      icon: User,
      label: "Service Connections",
    },
    { href: "/dashboard/meters", icon: User, label: "Meters" },
    { href: "/dashboard/tariff-plans", icon: User, label: "Tariff Plans" },
    { href: "/dashboard/tariff-slabs", icon: User, label: "Utility Slabs" },
    { href: "/dashboard/subsidies", icon: User, label: "Subsidies" },
    {
      href: "/dashboard/customer-tariffs",
      icon: User,
      label: "Customer Tariffs",
    },
    { href: "/dashboard/meter-readings", icon: User, label: "Meter Readings" },
    { href: "/dashboard/bills", icon: User, label: "Bills" },
    { href: "/dashboard/bill-items", icon: User, label: "Bill Items" },
    { href: "/dashboard/payments", icon: User, label: "Payments" },
  ];

  return (
    <div className="fixed top-17.5 min-w-62.5 left-0 h-screen bg-secondary shadow-sm border-r border-gray-200 z-40 hidden md:block">
      <div className="p-3 flex flex-col gap-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            className={cn(
              "flex items-center w-full hover:bg-gray-200 p-3 gap-3 rounded-md text-sm transition-all",
              isActive(item.href) ||
                (item.href === "/dashboard/users" &&
                  pathname === "/dashboard/users/add")
                ? "font-semibold scale-102 bg-gray-200"
                : "opacity-70"
            )}
            href={item.href}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
