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
import { Bill, MeterReading, TariffSlab } from "@/types";

interface CreateBillItemDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateBillItemDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateBillItemDialogProps) {
    const [formData, setFormData] = useState({
        consumption_units: 0,
        rate_per_unit: 0,
        amount: 0,
        description: "",
        bill_id: 0,
        meter_reading_id: 0,
        tariff_slab_id: 0,
    });
    const [bills, setBills] = useState<Bill[]>([]);
    const [meterReadings, setMeterReadings] = useState<MeterReading[]>([]);
    const [tariffSlabs, setTariffSlabs] = useState<TariffSlab[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/bill", { withCredentials: true }).then((res) => setBills(res.data));
            api.get("/meter_reading", { withCredentials: true }).then((res) => setMeterReadings(res.data));
            api.get("/tariff_slab", { withCredentials: true }).then((res) => setTariffSlabs(res.data));
        }
    }, [open]);

    useEffect(() => {
        const amount = formData.consumption_units * formData.rate_per_unit;
        setFormData((prev) => ({ ...prev, amount: amount > 0 ? amount : 0 }));
    }, [formData.consumption_units, formData.rate_per_unit]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await api.post("/bill_item", formData, { withCredentials: true });
            toast.success("Bill item created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create bill item");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            consumption_units: 0,
            rate_per_unit: 0,
            amount: 0,
            description: "",
            bill_id: 0,
            meter_reading_id: 0,
            tariff_slab_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Bill Item</DialogTitle>
                    <DialogDescription>
                        Add a new line item to a bill.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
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
                                            {bill.bill_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="meter_reading_id">Meter Reading</Label>
                            <Select
                                value={formData.meter_reading_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, meter_reading_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select meter reading" />
                                </SelectTrigger>
                                <SelectContent>
                                    {meterReadings.map((reading) => (
                                        <SelectItem key={reading.ID} value={reading.ID!.toString()}>
                                            {reading.reading_period} - {reading.consumption} units
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="tariff_slab_id">Tariff Slab</Label>
                            <Select
                                value={formData.tariff_slab_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, tariff_slab_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select tariff slab" />
                                </SelectTrigger>
                                <SelectContent>
                                    {tariffSlabs.map((slab) => (
                                        <SelectItem key={slab.ID} value={slab.ID!.toString()}>
                                            {slab.range_start}-{slab.range_end} @ {slab.rate_per_unit} {slab.currency}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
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
                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="consumption_units">Consumption Units</Label>
                                <Input
                                    id="consumption_units"
                                    type="number"
                                    step="0.01"
                                    value={formData.consumption_units}
                                    onChange={(e) =>
                                        setFormData({ ...formData, consumption_units: parseFloat(e.target.value) || 0 })
                                    }
                                    required
                                />
                            </div>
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
                                <Label htmlFor="amount">Amount</Label>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.amount}
                                    disabled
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
