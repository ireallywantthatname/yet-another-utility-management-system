"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useAuthStore } from "@/lib/auth-store";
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
import { Bill } from "@/types";

interface CreatePaymentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreatePaymentDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreatePaymentDialogProps) {
    const { user } = useAuthStore();
    const [formData, setFormData] = useState({
        payment_date: new Date().toISOString().split("T")[0],
        amount: 0,
        payment_method: "CASH" as "CASH" | "CARD" | "ONLINE",
        reference_number: "",
        bill_id: 0,
    });
    const [bills, setBills] = useState<Bill[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/bill", { withCredentials: true }).then((res) => setBills(res.data));
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = {
                ...formData,
                payment_date: formData.payment_date ? `${formData.payment_date}T00:00:00Z` : "",
                recieved_by: user?.id || 0,
            };
            await api.post("/payment", submitData, { withCredentials: true });
            toast.success("Payment created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create payment");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            payment_date: new Date().toISOString().split("T")[0],
            amount: 0,
            payment_method: "CASH",
            reference_number: "",
            bill_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md overflow-hidden">
                <DialogHeader>
                    <DialogTitle>Create Payment</DialogTitle>
                    <DialogDescription>
                        Record a new payment for a bill.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="w-full overflow-hidden">
                    <div className="grid gap-4 py-4 w-full">
                        <div className="grid gap-2">
                            <Label htmlFor="bill_id">Bill</Label>
                            <Select
                                value={formData.bill_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, bill_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select bill" />
                                </SelectTrigger>
                                <SelectContent>
                                    {bills.map((bill) => (
                                        <SelectItem key={bill.ID} value={bill.ID!.toString()}>
                                            {bill.bill_number} - LKR {bill.outstanding_amount?.toFixed(2)} outstanding
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="recieved_by">Received By</Label>
                            <Input
                                id="recieved_by"
                                value={user?.full_name || ""}
                                disabled
                                className="bg-muted"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4 w-full min-w-0">
                            <div className="grid gap-2 min-w-0">
                                <Label htmlFor="payment_date">Payment Date</Label>
                                <FormDatePicker
                                    id="payment_date"
                                    value={formData.payment_date}
                                    onChange={(value) =>
                                        setFormData({ ...formData, payment_date: value })
                                    }
                                    placeholder="Select payment date"
                                />
                            </div>
                            <div className="grid gap-2 min-w-0">
                                <Label htmlFor="amount">Amount</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="payment_method">Payment Method</Label>
                            <Select
                                value={formData.payment_method}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, payment_method: value as typeof formData.payment_method })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select payment method" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="CASH">Cash</SelectItem>
                                    <SelectItem value="CARD">Card</SelectItem>
                                    <SelectItem value="ONLINE">Online</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="reference_number">Reference Number</Label>
                            <Input
                                id="reference_number"
                                value={formData.reference_number}
                                onChange={(e) =>
                                    setFormData({ ...formData, reference_number: e.target.value })
                                }
                                required
                            />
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
