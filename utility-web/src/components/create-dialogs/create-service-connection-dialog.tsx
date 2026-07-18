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
import { Customer, UtilityType } from "@/types";

interface CreateServiceConnectionDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateServiceConnectionDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateServiceConnectionDialogProps) {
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
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [utilityTypes, setUtilityTypes] = useState<UtilityType[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/customer", { withCredentials: true }).then((res) => setCustomers(res.data));
            api.get("/utility_type", { withCredentials: true }).then((res) => setUtilityTypes(res.data));
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = {
                ...formData,
                start_date: formData.start_date ? `${formData.start_date}T00:00:00Z` : "",
                end_date: formData.end_date ? `${formData.end_date}T00:00:00Z` : "",
            };
            await api.post("/service_connection", submitData, { withCredentials: true });
            toast.success("Service connection created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create service connection");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            connection_number: "",
            supply_address: "",
            city: "",
            province: "",
            postal_code: "",
            status: "ACTIVE",
            start_date: "",
            end_date: "",
            utility_type_id: 0,
            customer_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Service Connection</DialogTitle>
                    <DialogDescription>
                        Add a new service connection to the system.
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
                                value={formData.customer_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, customer_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select customer" />
                                </SelectTrigger>
                                <SelectContent>
                                    {customers.map((customer) => (
                                        <SelectItem key={customer.ID} value={customer.ID!.toString()}>
                                            {customer.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="utility_type_id">Utility Type</Label>
                            <Select
                                value={formData.utility_type_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, utility_type_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select utility type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {utilityTypes.map((type) => (
                                        <SelectItem key={type.ID} value={type.ID!.toString()}>
                                            {type.name}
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
                        <div className="grid grid-cols-2 gap-4">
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
                        </div>
                        <div className="grid grid-cols-2 gap-4">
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
                                        <SelectItem value="DISCONNECTED">Disconnected</SelectItem>
                                    </SelectContent>
                                </Select>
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
