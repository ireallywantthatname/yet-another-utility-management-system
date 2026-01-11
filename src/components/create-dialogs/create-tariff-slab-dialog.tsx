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
import { TariffPlan, UtilityType } from "@/types";

interface CreateTariffSlabDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateTariffSlabDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateTariffSlabDialogProps) {
    const [formData, setFormData] = useState({
        range_start: 0,
        range_end: 0,
        rate_per_unit: 0,
        currency: "LKR",
        tariff_plan_id: 0,
        utility_type_id: 0,
    });
    const [tariffPlans, setTariffPlans] = useState<TariffPlan[]>([]);
    const [utilityTypes, setUtilityTypes] = useState<UtilityType[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/tariff_plan", { withCredentials: true }).then((res) => setTariffPlans(res.data));
            api.get("/utility_type", { withCredentials: true }).then((res) => setUtilityTypes(res.data));
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await api.post("/tariff_slab", formData, { withCredentials: true });
            toast.success("Tariff slab created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create tariff slab");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            range_start: 0,
            range_end: 0,
            rate_per_unit: 0,
            currency: "LKR",
            tariff_plan_id: 0,
            utility_type_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Create Tariff Slab</DialogTitle>
                    <DialogDescription>
                        Add a new tariff slab to the system.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="tariff_plan_id">Tariff Plan</Label>
                            <Select
                                value={formData.tariff_plan_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, tariff_plan_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select tariff plan" />
                                </SelectTrigger>
                                <SelectContent>
                                    {tariffPlans.map((plan) => (
                                        <SelectItem key={plan.ID} value={plan.ID!.toString()}>
                                            {plan.name}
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
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="range_start">Range Start</Label>
                                <Input
                                    id="range_start"
                                    type="number"
                                    value={formData.range_start}
                                    onChange={(e) =>
                                        setFormData({ ...formData, range_start: parseFloat(e.target.value) || 0 })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="range_end">Range End</Label>
                                <Input
                                    id="range_end"
                                    type="number"
                                    value={formData.range_end}
                                    onChange={(e) =>
                                        setFormData({ ...formData, range_end: parseFloat(e.target.value) || 0 })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="rate_per_unit">Rate per Unit</Label>
                                <Input
                                    id="rate_per_unit"
                                    type="number"
                                    step="0.01"
                                    value={formData.rate_per_unit}
                                    onChange={(e) =>
                                        setFormData({ ...formData, rate_per_unit: parseFloat(e.target.value) || 0 })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="currency">Currency</Label>
                                <Input
                                    id="currency"
                                    value={formData.currency}
                                    onChange={(e) =>
                                        setFormData({ ...formData, currency: e.target.value })
                                    }
                                    required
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
