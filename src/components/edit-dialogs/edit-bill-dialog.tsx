"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { FormDatePicker } from "@/components/ui/date-picker";
import { Bill, ServiceConnection, User } from "@/types";

interface EditBillDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: Bill | null;
    onSuccess: () => void;
}

export function EditBillDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditBillDialogProps) {
    const [formData, setFormData] = useState({
        bill_number: "",
        billing_period: "",
        billing_date: "",
        due_date: "",
        total_consumption: 0,
        total_amount: 0,
        tax_amount: 0,
        subsidy_amount: 0,
        net_amount: 0,
        amount_paid: 0,
        outstanding_amount: 0,
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        service_connection_id: 0,
        generated_by: 0,
    });
    const [loading, setLoading] = useState(false);
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [scRes, userRes] = await Promise.all([
                    api.get("/service_connection", { withCredentials: true }),
                    api.get("/user", { withCredentials: true }),
                ]);
                setServiceConnections(scRes.data);
                setUsers(userRes.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                bill_number: item.bill_number || "",
                billing_period: item.billing_period || "",
                billing_date: item.billing_date?.split("T")[0] || "",
                due_date: item.due_date?.split("T")[0] || "",
                total_consumption: item.total_consumption || 0,
                total_amount: item.total_amount || 0,
                tax_amount: item.tax_amount || 0,
                subsidy_amount: item.subsidy_amount || 0,
                net_amount: item.net_amount || 0,
                amount_paid: item.amount_paid || 0,
                outstanding_amount: item.outstanding_amount || 0,
                status: item.status || "ACTIVE",
                service_connection_id: item.service_connection_id || 0,
                generated_by: item.generated_by || 0,
            });
        }
    }, [item]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!item?.ID) return;

        setLoading(true);
        try {
            const submitData = {
                ...formData,
                billing_date: formData.billing_date ? `${formData.billing_date}T00:00:00Z` : "",
                due_date: formData.due_date ? `${formData.due_date}T00:00:00Z` : "",
            };
            await api.put(`/bill/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Bill updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update bill");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Bill</DialogTitle>
                    <DialogDescription>
                        Update the bill details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="bill_number">Bill Number</Label>
                                <Input
                                    id="bill_number"
                                    value={formData.bill_number}
                                    onChange={(e) =>
                                        setFormData({ ...formData, bill_number: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="billing_period">Billing Period</Label>
                                <Input
                                    id="billing_period"
                                    value={formData.billing_period}
                                    onChange={(e) =>
                                        setFormData({ ...formData, billing_period: e.target.value })
                                    }
                                    placeholder="e.g., 2025-01"
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="service_connection_id">Service Connection</Label>
                            <Select
                                value={String(formData.service_connection_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, service_connection_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select service connection" />
                                </SelectTrigger>
                                <SelectContent>
                                    {serviceConnections.map((sc) => (
                                        <SelectItem key={sc.ID} value={String(sc.ID)}>
                                            {sc.connection_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="billing_date">Billing Date</Label>
                                <FormDatePicker
                                    id="billing_date"
                                    value={formData.billing_date}
                                    onChange={(value) =>
                                        setFormData({ ...formData, billing_date: value })
                                    }
                                    placeholder="Select billing date"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="due_date">Due Date</Label>
                                <FormDatePicker
                                    id="due_date"
                                    value={formData.due_date}
                                    onChange={(value) =>
                                        setFormData({ ...formData, due_date: value })
                                    }
                                    placeholder="Select due date"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="total_consumption">Total Consumption</Label>
                                <Input
                                    id="total_consumption"
                                    type="number"
                                    step="0.01"
                                    value={formData.total_consumption}
                                    onChange={(e) =>
                                        setFormData({ ...formData, total_consumption: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="total_amount">Total Amount</Label>
                                <Input
                                    id="total_amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.total_amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, total_amount: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="tax_amount">Tax Amount</Label>
                                <Input
                                    id="tax_amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.tax_amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, tax_amount: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="subsidy_amount">Subsidy Amount</Label>
                                <Input
                                    id="subsidy_amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.subsidy_amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, subsidy_amount: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="net_amount">Net Amount</Label>
                                <Input
                                    id="net_amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.net_amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, net_amount: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="amount_paid">Amount Paid</Label>
                                <Input
                                    id="amount_paid"
                                    type="number"
                                    step="0.01"
                                    value={formData.amount_paid}
                                    onChange={(e) =>
                                        setFormData({ ...formData, amount_paid: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="outstanding_amount">Outstanding Amount</Label>
                                <Input
                                    id="outstanding_amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.outstanding_amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, outstanding_amount: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="generated_by">Generated By</Label>
                                <Select
                                    value={String(formData.generated_by)}
                                    onValueChange={(value) =>
                                        setFormData({ ...formData, generated_by: Number(value) })
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select user" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {users.map((u) => (
                                            <SelectItem key={u.ID} value={String(u.ID)}>
                                                {u.full_name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="status">Status</Label>
                                <Select
                                    value={formData.status}
                                    onValueChange={(value) =>
                                        setFormData({ ...formData, status: value as typeof formData.status })
                                    }
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ACTIVE">Active</SelectItem>
                                        <SelectItem value="INACTIVE">Inactive</SelectItem>
                                        <SelectItem value="DISCONNECTED">Disconnected</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
