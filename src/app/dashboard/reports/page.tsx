"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
    Users,
    FileText,
    CreditCard,
    Activity,
    TrendingUp,
    AlertTriangle,
} from "lucide-react";
import api from "@/lib/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";

interface ReportStats {
    totalCustomers: number;
    totalBills: number;
    totalPayments: number;
    totalMeterReadings: number;
    totalRevenue: number;
    outstandingAmount: number;
}

export default function ReportsPage() {
    const [stats, setStats] = useState<ReportStats>({
        totalCustomers: 0,
        totalBills: 0,
        totalPayments: 0,
        totalMeterReadings: 0,
        totalRevenue: 0,
        outstandingAmount: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReportData = async () => {
            try {
                const [customers, bills, payments, meterReadings] = await Promise.all([
                    api.get("/reports/customers"),
                    api.get("/reports/bills"),
                    api.get("/reports/payments"),
                    api.get("/reports/meter_readings"),
                ]);

                const billsData = bills.data || [];
                const paymentsData = payments.data || [];

                const totalRevenue = paymentsData.reduce(
                    (sum: number, p: { amount: number }) => sum + (p.amount || 0),
                    0
                );
                const outstandingAmount = billsData.reduce(
                    (sum: number, b: { outstanding_amount: number }) => sum + (b.outstanding_amount || 0),
                    0
                );

                setStats({
                    totalCustomers: customers.data?.length || 0,
                    totalBills: billsData.length,
                    totalPayments: paymentsData.length,
                    totalMeterReadings: meterReadings.data?.length || 0,
                    totalRevenue,
                    outstandingAmount,
                });
            } catch (error) {
                toast.error("Failed to load report data");
            } finally {
                setLoading(false);
            }
        };

        fetchReportData();
    }, []);

    const statCards = [
        {
            title: "Total Customers",
            value: stats.totalCustomers,
            icon: Users,
            description: "Active customer accounts",
        },
        {
            title: "Total Bills",
            value: stats.totalBills,
            icon: FileText,
            description: "Bills generated",
        },
        {
            title: "Total Payments",
            value: stats.totalPayments,
            icon: CreditCard,
            description: "Payment transactions",
        },
        {
            title: "Meter Readings",
            value: stats.totalMeterReadings,
            icon: Activity,
            description: "Readings recorded",
        },
        {
            title: "Total Revenue",
            value: `LKR ${stats.totalRevenue.toLocaleString()}`,
            icon: TrendingUp,
            description: "Collected payments",
        },
        {
            title: "Outstanding Amount",
            value: `LKR ${stats.outstandingAmount.toLocaleString()}`,
            icon: AlertTriangle,
            description: "Pending payments",
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Reports & Analytics</h1>
                <p className="text-muted-foreground">
                    Overview of system metrics and performance indicators
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {statCards.map((card) => (
                    <Card key={card.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {card.title}
                            </CardTitle>
                            <card.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {loading ? "..." : card.value}
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {card.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Revenue Trends</CardTitle>
                    <CardDescription>
                        Monthly revenue and payment patterns
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartAreaInteractive />
                </CardContent>
            </Card>
        </div>
    );
}
