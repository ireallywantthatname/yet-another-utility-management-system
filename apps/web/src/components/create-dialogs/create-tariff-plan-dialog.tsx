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
import { UtilityType } from "@/types";

interface CreateTariffPlanDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateTariffPlanDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateTariffPlanDialogProps) {
    const [formData, setFormData] = useState({
        name: "",
        customer_type: "DOMESTIC" as "DOMESTIC" | "BUSINESS" | "GOVERNMENT" | "RELIGIOUS",
        effective_from: "",
        effective_to: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        fixed_monthly_charge: 0,
        utility_type_id: 0,
    });
    const [utilityTypes, setUtilityTypes] = useState<UtilityType[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/utility_type", { withCredentials: true }).then((res) => setUtilityTypes(res.data));
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = {
                ...formData,
                effective_from: formData.effective_from ? `${formData.effective_from}T00:00:00Z` : "",
                effective_to: formData.effective_to ? `${formData.effective_to}T00:00:00Z` : "",
            };
            await api.post("/tariff_plan", submitData, { withCredentials: true });
            toast.success("Tariff plan created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create tariff plan");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: "",
            customer_type: "DOMESTIC",
            effective_from: "",
            effective_to: "",
            status: "ACTIVE",
            fixed_monthly_charge: 0,
            utility_type_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Tariff Plan</DialogTitle>
                    <DialogDescription>
                        Add a new tariff plan to the system.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                required
                            />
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
                            <Label htmlFor="customer_type">Customer Type</Label>
                            <Select
                                value={formData.customer_type}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, customer_type: value as typeof formData.customer_type })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select customer type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="DOMESTIC">Domestic</SelectItem>
                                    <SelectItem value="BUSINESS">Business</SelectItem>
                                    <SelectItem value="GOVERNMENT">Government</SelectItem>
                                    <SelectItem value="RELIGIOUS">Religious</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="fixed_monthly_charge">Fixed Monthly Charge</Label>
                            <Input
                                id="fixed_monthly_charge"
                                type="number"
                                step="0.01"
                                value={formData.fixed_monthly_charge}
                                onChange={(e) =>
                                    setFormData({ ...formData, fixed_monthly_charge: parseFloat(e.target.value) || 0 })
                                }
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="effective_from">Effective From</Label>
                                <FormDatePicker
                                    id="effective_from"
                                    value={formData.effective_from}
                                    onChange={(value) =>
                                        setFormData({ ...formData, effective_from: value })
                                    }
                                    placeholder="Select start date"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="effective_to">Effective To</Label>
                                <FormDatePicker
                                    id="effective_to"
                                    value={formData.effective_to}
                                    onChange={(value) =>
                                        setFormData({ ...formData, effective_to: value })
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
