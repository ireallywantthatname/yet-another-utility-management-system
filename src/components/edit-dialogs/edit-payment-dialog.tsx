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
import { Payment, Bill, User } from "@/types";

interface EditPaymentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: Payment | null;
    onSuccess: () => void;
}

export function EditPaymentDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditPaymentDialogProps) {
    const [formData, setFormData] = useState({
        payment_date: "",
        amount: 0,
        payment_method: "CASH" as "CASH" | "CARD" | "ONLINE",
        reference_number: "",
        bill_id: 0,
        recieved_by: 0,
    });
    const [loading, setLoading] = useState(false);
    const [bills, setBills] = useState<Bill[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [billRes, userRes] = await Promise.all([
                    api.get("/bill", { withCredentials: true }),
                    api.get("/user", { withCredentials: true }),
                ]);
                setBills(billRes.data);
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
                payment_date: item.payment_date?.split("T")[0] || "",
                amount: item.amount || 0,
                payment_method: item.payment_method || "CASH",
                reference_number: item.reference_number || "",
                bill_id: item.bill_id || 0,
                recieved_by: item.recieved_by || 0,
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
                payment_date: formData.payment_date ? `${formData.payment_date}T00:00:00Z` : "",
            };
            await api.put(`/payment/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Payment updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update payment");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Payment</DialogTitle>
                    <DialogDescription>
                        Update the payment details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="bill_id">Bill</Label>
                            <Select
                                value={String(formData.bill_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, bill_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select bill" />
                                </SelectTrigger>
                                <SelectContent>
                                    {bills.map((b) => (
                                        <SelectItem key={b.ID} value={String(b.ID)}>
                                            {b.bill_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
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
                            <div className="grid gap-2">
                                <Label htmlFor="amount">Amount</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.amount}
                                    onChange={(e) =>
                                        setFormData({ ...formData, amount: Number(e.target.value) })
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
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select method" />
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
                        <div className="grid gap-2">
                            <Label htmlFor="recieved_by">Received By</Label>
                            <Select
                                value={String(formData.recieved_by)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, recieved_by: Number(value) })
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
