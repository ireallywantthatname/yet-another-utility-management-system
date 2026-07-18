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
import { BillItem, Bill, MeterReading, TariffSlab } from "@/types";

interface EditBillItemDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: BillItem | null;
    onSuccess: () => void;
}

export function EditBillItemDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditBillItemDialogProps) {
    const [formData, setFormData] = useState({
        consumption_units: 0,
        rate_per_unit: 0,
        amount: 0,
        description: "",
        bill_id: 0,
        meter_reading_id: 0,
        tariff_slab_id: 0,
    });
    const [loading, setLoading] = useState(false);
    const [bills, setBills] = useState<Bill[]>([]);
    const [meterReadings, setMeterReadings] = useState<MeterReading[]>([]);
    const [tariffSlabs, setTariffSlabs] = useState<TariffSlab[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [billRes, mrRes, tsRes] = await Promise.all([
                    api.get("/bill", { withCredentials: true }),
                    api.get("/meter_reading", { withCredentials: true }),
                    api.get("/tariff_slab", { withCredentials: true }),
                ]);
                setBills(billRes.data);
                setMeterReadings(mrRes.data);
                setTariffSlabs(tsRes.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                consumption_units: item.consumption_units || 0,
                rate_per_unit: item.rate_per_unit || 0,
                amount: item.amount || 0,
                description: item.description || "",
                bill_id: item.bill_id || 0,
                meter_reading_id: item.meter_reading_id || 0,
                tariff_slab_id: item.tariff_slab_id || 0,
            });
        }
    }, [item]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!item?.ID) return;

        setLoading(true);
        try {
            await api.put(`/bill_item/${item.ID}`, formData, { withCredentials: true });
            toast.success("Bill item updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update bill item");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Bill Item</DialogTitle>
                    <DialogDescription>
                        Update the bill item details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({ ...formData, description: e.target.value })
                                }
                                required
                            />
                        </div>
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
                        <div className="grid gap-2">
                            <Label htmlFor="meter_reading_id">Meter Reading</Label>
                            <Select
                                value={String(formData.meter_reading_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, meter_reading_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select meter reading" />
                                </SelectTrigger>
                                <SelectContent>
                                    {meterReadings.map((mr) => (
                                        <SelectItem key={mr.ID} value={String(mr.ID)}>
                                            #{mr.ID} - {mr.reading_period}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="tariff_slab_id">Tariff Slab</Label>
                            <Select
                                value={String(formData.tariff_slab_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, tariff_slab_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select tariff slab" />
                                </SelectTrigger>
                                <SelectContent>
                                    {tariffSlabs.map((ts) => (
                                        <SelectItem key={ts.ID} value={String(ts.ID)}>
                                            {ts.range_start} - {ts.range_end} ({ts.currency})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="consumption_units">Consumption</Label>
                                <Input
                                    id="consumption_units"
                                    type="number"
                                    step="0.01"
                                    value={formData.consumption_units}
                                    onChange={(e) =>
                                        setFormData({ ...formData, consumption_units: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="rate_per_unit">Rate/Unit</Label>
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
