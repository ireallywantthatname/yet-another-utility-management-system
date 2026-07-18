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
import { ServiceConnection, UtilityType, Customer } from "@/types";

interface EditServiceConnectionDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: ServiceConnection | null;
    onSuccess: () => void;
}

export function EditServiceConnectionDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditServiceConnectionDialogProps) {
    const [formData, setFormData] = useState({
        connection_number: "",
        supply_address: "",
        city: "",
        province: "",
        postal_code: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        start_date: "",
        end_date: "",
        utility_type_id: 0,
        customer_id: 0,
    });
    const [loading, setLoading] = useState(false);
    const [utilityTypes, setUtilityTypes] = useState<UtilityType[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [utRes, custRes] = await Promise.all([
                    api.get("/utility_type", { withCredentials: true }),
                    api.get("/customer", { withCredentials: true }),
                ]);
                setUtilityTypes(utRes.data);
                setCustomers(custRes.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                connection_number: item.connection_number || "",
                supply_address: item.supply_address || "",
                city: item.city || "",
                province: item.province || "",
                postal_code: item.postal_code || "",
                status: item.status || "ACTIVE",
                start_date: item.start_date?.split("T")[0] || "",
                end_date: item.end_date?.split("T")[0] || "",
                utility_type_id: item.utility_type_id || 0,
                customer_id: item.customer_id || 0,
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
                start_date: formData.start_date ? `${formData.start_date}T00:00:00Z` : "",
                end_date: formData.end_date ? `${formData.end_date}T00:00:00Z` : "",
            };
            await api.put(`/service_connection/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Service connection updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update service connection");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Service Connection</DialogTitle>
                    <DialogDescription>
                        Update the service connection details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="connection_number">Connection Number</Label>
                            <Input
                                id="connection_number"
                                value={formData.connection_number}
                                onChange={(e) =>
                                    setFormData({ ...formData, connection_number: e.target.value })
                                }
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="customer_id">Customer</Label>
                            <Select
                                value={String(formData.customer_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, customer_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select customer" />
                                </SelectTrigger>
                                <SelectContent>
                                    {customers.map((c) => (
                                        <SelectItem key={c.ID} value={String(c.ID)}>
                                            {c.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="utility_type_id">Utility Type</Label>
                            <Select
                                value={String(formData.utility_type_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, utility_type_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select utility type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {utilityTypes.map((ut) => (
                                        <SelectItem key={ut.ID} value={String(ut.ID)}>
                                            {ut.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="supply_address">Supply Address</Label>
                            <Input
                                id="supply_address"
                                value={formData.supply_address}
                                onChange={(e) =>
                                    setFormData({ ...formData, supply_address: e.target.value })
                                }
                                required
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="city">City</Label>
                                <Input
                                    id="city"
                                    value={formData.city}
                                    onChange={(e) =>
                                        setFormData({ ...formData, city: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="province">Province</Label>
                                <Input
                                    id="province"
                                    value={formData.province}
                                    onChange={(e) =>
                                        setFormData({ ...formData, province: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="postal_code">Postal Code</Label>
                                <Input
                                    id="postal_code"
                                    value={formData.postal_code}
                                    onChange={(e) =>
                                        setFormData({ ...formData, postal_code: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="start_date">Start Date</Label>
                                <FormDatePicker
                                    id="start_date"
                                    value={formData.start_date}
                                    onChange={(value) =>
                                        setFormData({ ...formData, start_date: value })
                                    }
                                    placeholder="Select start date"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="end_date">End Date</Label>
                                <FormDatePicker
                                    id="end_date"
                                    value={formData.end_date}
                                    onChange={(value) =>
                                        setFormData({ ...formData, end_date: value })
                                    }
                                    placeholder="Select end date"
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
