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
import { ServiceConnection, User } from "@/types";

interface CreateBillDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateBillDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateBillDialogProps) {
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
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/service_connection", { withCredentials: true }).then((res) => setServiceConnections(res.data));
            api.get("/user", { withCredentials: true }).then((res) => setUsers(res.data));
        }
    }, [open]);

    useEffect(() => {
        const net = formData.total_amount + formData.tax_amount - formData.subsidy_amount;
        const outstanding = net - formData.amount_paid;
        setFormData((prev) => ({
            ...prev,
            net_amount: net > 0 ? net : 0,
            outstanding_amount: outstanding > 0 ? outstanding : 0,
        }));
    }, [formData.total_amount, formData.tax_amount, formData.subsidy_amount, formData.amount_paid]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = {
                ...formData,
                billing_date: formData.billing_date ? `${formData.billing_date}T00:00:00Z` : "",
                due_date: formData.due_date ? `${formData.due_date}T00:00:00Z` : "",
            };
            await api.post("/bill", submitData, { withCredentials: true });
            toast.success("Bill created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create bill");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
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
            status: "ACTIVE",
            service_connection_id: 0,
            generated_by: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Bill</DialogTitle>
                    <DialogDescription>
                        Generate a new bill for a service connection.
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
                                    placeholder="e.g., 2024-01"
                                    onChange={(e) =>
                                        setFormData({ ...formData, billing_period: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="service_connection_id">Service Connection</Label>
                            <Select
                                value={formData.service_connection_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, service_connection_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select service connection" />
                                </SelectTrigger>
                                <SelectContent>
                                    {serviceConnections.map((conn) => (
                                        <SelectItem key={conn.ID} value={conn.ID!.toString()}>
                                            {conn.connection_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="generated_by">Generated By</Label>
                            <Select
                                value={formData.generated_by.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, generated_by: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select user" />
                                </SelectTrigger>
                                <SelectContent>
                                    {users.map((user) => (
                                        <SelectItem key={user.ID} value={user.ID!.toString()}>
                                            {user.full_name}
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
                                        setFormData({ ...formData, total_consumption: parseFloat(e.target.value) || 0 })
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
                                        setFormData({ ...formData, total_amount: parseFloat(e.target.value) || 0 })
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
                                        setFormData({ ...formData, tax_amount: parseFloat(e.target.value) || 0 })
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
                                        setFormData({ ...formData, subsidy_amount: parseFloat(e.target.value) || 0 })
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
                                    disabled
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
                                        setFormData({ ...formData, amount_paid: parseFloat(e.target.value) || 0 })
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
                                    disabled
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="status">Status</Label>
                            <Select
                                value={formData.status}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, status: value as typeof formData.status })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ACTIVE">Active</SelectItem>
                                    <SelectItem value="INACTIVE">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Creating..." : "Create"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
