"use client";

import { useEffect, useState } from "react";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import api from "@/lib/api";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardStats {
  total_revenue: number;
  revenue_growth: number;
  total_customers: number;
  customer_growth: number;
  active_connections: number;
  connection_growth: number;
  total_consumption: number;
  consumption_growth: number;
  pending_bills: number;
  overdue_bills: number;
  total_payments_today: number;
  unbilled_meter_readings: number;
}

export function SectionCards() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/analytics/dashboard")
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.error("Error fetching dashboard stats:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("en-LK").format(value);
  };

  const formatGrowth = (value: number) => {
    const sign = value >= 0 ? "+" : "";
    return `${sign}${value.toFixed(1)}%`;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="@container/card">
            <CardHeader>
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-32 mt-2" />
            </CardHeader>
            <CardFooter>
              <Skeleton className="h-4 w-48" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Monthly Revenue</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {formatCurrency(stats.total_revenue)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {stats.revenue_growth >= 0 ? (
                <IconTrendingUp className="mr-1" />
              ) : (
                <IconTrendingDown className="mr-1" />
              )}
              {formatGrowth(stats.revenue_growth)}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {stats.revenue_growth >= 0 ? "Trending up" : "Trending down"} this month
            {stats.revenue_growth >= 0 ? (
              <IconTrendingUp className="size-4" />
            ) : (
              <IconTrendingDown className="size-4" />
            )}
          </div>
          <div className="text-muted-foreground">
            vs last month billing
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Customers</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {formatNumber(stats.total_customers)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {stats.customer_growth >= 0 ? (
                <IconTrendingUp className="mr-1" />
              ) : (
                <IconTrendingDown className="mr-1" />
              )}
              {formatGrowth(stats.customer_growth)}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {stats.customer_growth >= 0 ? "Customer base growing" : "Customer acquisition needs attention"}
            {stats.customer_growth >= 0 ? (
              <IconTrendingUp className="size-4" />
            ) : (
              <IconTrendingDown className="size-4" />
            )}
          </div>
          <div className="text-muted-foreground">
            {stats.pending_bills} pending bills | {stats.overdue_bills} overdue
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Active Connections</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {formatNumber(stats.active_connections)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {stats.connection_growth >= 0 ? (
                <IconTrendingUp className="mr-1" />
              ) : (
                <IconTrendingDown className="mr-1" />
              )}
              {formatGrowth(stats.connection_growth)}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {stats.connection_growth >= 0 ? "Strong network growth" : "Connection rate declining"}
            {stats.connection_growth >= 0 ? (
              <IconTrendingUp className="size-4" />
            ) : (
              <IconTrendingDown className="size-4" />
            )}
          </div>
          <div className="text-muted-foreground">
            {stats.unbilled_meter_readings} unbilled readings
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Today&apos;s Collections</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {formatCurrency(stats.total_payments_today)}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {stats.consumption_growth >= 0 ? (
                <IconTrendingUp className="mr-1" />
              ) : (
                <IconTrendingDown className="mr-1" />
              )}
              {formatGrowth(stats.consumption_growth)}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Monthly consumption: {formatNumber(stats.total_consumption)} units
          </div>
          <div className="text-muted-foreground">
            Consumption {stats.consumption_growth >= 0 ? "up" : "down"} vs last month
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
