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
import { TariffSlab, TariffPlan, UtilityType } from "@/types";

interface EditTariffSlabDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: TariffSlab | null;
    onSuccess: () => void;
}

export function EditTariffSlabDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditTariffSlabDialogProps) {
    const [formData, setFormData] = useState({
        range_start: 0,
        range_end: 0,
        rate_per_unit: 0,
        currency: "",
        tariff_plan_id: 0,
        utility_type_id: 0,
    });
    const [loading, setLoading] = useState(false);
    const [tariffPlans, setTariffPlans] = useState<TariffPlan[]>([]);
    const [utilityTypes, setUtilityTypes] = useState<UtilityType[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tpRes, utRes] = await Promise.all([
                    api.get("/tariff_plan", { withCredentials: true }),
                    api.get("/utility_type", { withCredentials: true }),
                ]);
                setTariffPlans(tpRes.data);
                setUtilityTypes(utRes.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                range_start: item.range_start || 0,
                range_end: item.range_end || 0,
                rate_per_unit: item.rate_per_unit || 0,
                currency: item.currency || "",
                tariff_plan_id: item.tariff_plan_id || 0,
                utility_type_id: item.utility_type_id || 0,
            });
        }
    }, [item]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!item?.ID) return;

        setLoading(true);
        try {
            await api.put(`/tariff_slab/${item.ID}`, formData, { withCredentials: true });
            toast.success("Tariff slab updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update tariff slab");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Tariff Slab</DialogTitle>
                    <DialogDescription>
                        Update the tariff slab details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="tariff_plan_id">Tariff Plan</Label>
                            <Select
                                value={String(formData.tariff_plan_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, tariff_plan_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select tariff plan" />
                                </SelectTrigger>
                                <SelectContent>
                                    {tariffPlans.map((tp) => (
                                        <SelectItem key={tp.ID} value={String(tp.ID)}>
                                            {tp.name}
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
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="range_start">Range Start</Label>
                                <Input
                                    id="range_start"
                                    type="number"
                                    value={formData.range_start}
                                    onChange={(e) =>
                                        setFormData({ ...formData, range_start: Number(e.target.value) })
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
                                        setFormData({ ...formData, range_end: Number(e.target.value) })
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
                                        setFormData({ ...formData, rate_per_unit: Number(e.target.value) })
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
