"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import {
    IconReceipt,
    IconCash,
    IconUser,
    IconActivity,
} from "@tabler/icons-react";
import api from "@/lib/api";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface Activity {
    type: string;
    description: string;
    amount?: number;
    timestamp: string;
}

export function RecentActivity() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get("/analytics/recent-activity")
            .then((res) => {
                setActivities(res.data || []);
            })
            .catch((err) => {
                console.error("Error fetching recent activity:", err);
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

    const getIcon = (type: string) => {
        switch (type) {
            case "payment":
                return <IconCash className="h-4 w-4 text-green-500" />;
            case "bill":
                return <IconReceipt className="h-4 w-4 text-blue-500" />;
            case "customer":
                return <IconUser className="h-4 w-4 text-purple-500" />;
            default:
                return <IconActivity className="h-4 w-4 text-gray-500" />;
        }
    };

    const getBadgeVariant = (type: string) => {
        switch (type) {
            case "payment":
                return "default";
            case "bill":
                return "secondary";
            case "customer":
                return "outline";
            default:
                return "outline";
        }
    };

    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-48 mt-2" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center gap-4">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <div className="flex-1">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-3 w-24 mt-1" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest system activities and transactions</CardDescription>
            </CardHeader>
            <CardContent>
                {activities.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-4">
                        No recent activity
                    </p>
                ) : (
                    <div className="space-y-4">
                        {activities.map((activity, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 pb-4 border-b last:border-0 last:pb-0"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                                    {getIcon(activity.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">
                                        {activity.description}
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Badge variant={getBadgeVariant(activity.type)}>
                                            {activity.type}
                                        </Badge>
                                        <span className="text-xs text-muted-foreground">
                                            {formatDistanceToNow(new Date(activity.timestamp), {
                                                addSuffix: true,
                                            })}
                                        </span>
                                    </div>
                                </div>
                                {activity.amount && activity.amount > 0 && (
                                    <div className="text-sm font-medium text-right">
                                        {formatCurrency(activity.amount)}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
