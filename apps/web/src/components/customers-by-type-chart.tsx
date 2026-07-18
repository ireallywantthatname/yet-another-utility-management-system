"use client";

import { useEffect, useState } from "react";
import { Pie, PieChart, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import api from "@/lib/api";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface CustomersByType {
    customer_type: string;
    count: number;
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export function CustomersByTypeChart() {
    const [data, setData] = useState<CustomersByType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get("/analytics/customers-by-type")
            .then((res) => {
                setData(res.data || []);
            })
            .catch((err) => {
                console.error("Error fetching customers by type:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-4 w-32 mt-2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-[200px] w-full" />
                </CardContent>
            </Card>
        );
    }

    const total = data.reduce((acc, item) => acc + item.count, 0);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Customers by Type</CardTitle>
                <CardDescription>Distribution of {total} customers</CardDescription>
            </CardHeader>
            <CardContent>
                {data.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-8">
                        No customer data available
                    </p>
                ) : (
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={80}
                                paddingAngle={2}
                                dataKey="count"
                                nameKey="customer_type"
                                label={({ customer_type, percent }) =>
                                    `${customer_type} (${(percent * 100).toFixed(0)}%)`
                                }
                                labelLine={false}
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value: number, name: string) => [value, name]}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </CardContent>
        </Card>
    );
}
