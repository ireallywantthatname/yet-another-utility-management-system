"use client";

import { useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    XAxis,
    YAxis,
    ResponsiveContainer,
} from "recharts";
import api from "@/lib/api";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";

interface MonthlyRevenue {
    month: string;
    revenue: number;
    payments: number;
    outstanding: number;
}

const chartConfig = {
    revenue: {
        label: "Billed",
        color: "var(--chart-1)",
    },
    payments: {
        label: "Collected",
        color: "var(--chart-2)",
    },
    outstanding: {
        label: "Outstanding",
        color: "var(--chart-3)",
    },
} satisfies ChartConfig;

export function MonthlyRevenueChart() {
    const [data, setData] = useState<MonthlyRevenue[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get("/analytics/monthly-revenue")
            .then((res) => {
                setData(res.data || []);
            })
            .catch((err) => {
                console.error("Error fetching monthly revenue:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const formatCurrency = (value: number) => {
        if (value >= 1000000) {
            return `${(value / 1000000).toFixed(1)}M`;
        }
        if (value >= 1000) {
            return `${(value / 1000).toFixed(0)}K`;
        }
        return value.toString();
    };

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-4 w-56 mt-2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-[300px] w-full" />
                </CardContent>
            </Card>
        );
    }

    // Take only last 6 months for cleaner display
    const displayData = data.slice(-6);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Monthly Revenue</CardTitle>
                <CardDescription>Billing and collection comparison</CardDescription>
            </CardHeader>
            <CardContent>
                {displayData.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-8">
                        No revenue data available
                    </p>
                ) : (
                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                        <BarChart data={displayData}>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={(value) => {
                                    const parts = value.split(" ");
                                    return parts[0]; // Just show month abbreviation
                                }}
                            />
                            <YAxis
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                tickFormatter={formatCurrency}
                            />
                            <ChartTooltip
                                content={
                                    <ChartTooltipContent
                                        formatter={(value) => {
                                            return new Intl.NumberFormat("en-LK", {
                                                style: "currency",
                                                currency: "LKR",
                                            }).format(value as number);
                                        }}
                                    />
                                }
                            />
                            <Bar
                                dataKey="revenue"
                                fill="var(--color-revenue)"
                                radius={[4, 4, 0, 0]}
                            />
                            <Bar
                                dataKey="payments"
                                fill="var(--color-payments)"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
    );
}
