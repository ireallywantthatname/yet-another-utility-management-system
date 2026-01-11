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
import { MeterReading, Meter, User } from "@/types";

interface EditMeterReadingDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: MeterReading | null;
    onSuccess: () => void;
}

export function EditMeterReadingDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditMeterReadingDialogProps) {
    const [formData, setFormData] = useState({
        reading_date: "",
        current_reading: 0,
        previous_reading: 0,
        consumption: 0,
        reading_period: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        remarks: "",
        meter_id: 0,
        recorded_by: 0,
    });
    const [loading, setLoading] = useState(false);
    const [meters, setMeters] = useState<Meter[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [meterRes, userRes] = await Promise.all([
                    api.get("/meter", { withCredentials: true }),
                    api.get("/user", { withCredentials: true }),
                ]);
                setMeters(meterRes.data);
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
                reading_date: item.reading_date?.split("T")[0] || "",
                current_reading: item.current_reading || 0,
                previous_reading: item.previous_reading || 0,
                consumption: item.consumption || 0,
                reading_period: item.reading_period || "",
                status: item.status || "ACTIVE",
                remarks: item.remarks || "",
                meter_id: item.meter_id || 0,
                recorded_by: item.recorded_by || 0,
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
                reading_date: formData.reading_date ? `${formData.reading_date}T00:00:00Z` : "",
            };
            await api.put(`/meter_reading/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Meter reading updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update meter reading");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Meter Reading</DialogTitle>
                    <DialogDescription>
                        Update the meter reading details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="meter_id">Meter</Label>
                            <Select
                                value={String(formData.meter_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, meter_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select meter" />
                                </SelectTrigger>
                                <SelectContent>
                                    {meters.map((m) => (
                                        <SelectItem key={m.ID} value={String(m.ID)}>
                                            {m.meter_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="reading_date">Reading Date</Label>
                                <FormDatePicker
                                    id="reading_date"
                                    value={formData.reading_date}
                                    onChange={(value) =>
                                        setFormData({ ...formData, reading_date: value })
                                    }
                                    placeholder="Select reading date"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="reading_period">Reading Period</Label>
                                <Input
                                    id="reading_period"
                                    value={formData.reading_period}
                                    onChange={(e) =>
                                        setFormData({ ...formData, reading_period: e.target.value })
                                    }
                                    placeholder="e.g., 2025-01"
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="previous_reading">Previous</Label>
                                <Input
                                    id="previous_reading"
                                    type="number"
                                    value={formData.previous_reading}
                                    onChange={(e) =>
                                        setFormData({ ...formData, previous_reading: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="current_reading">Current</Label>
                                <Input
                                    id="current_reading"
                                    type="number"
                                    value={formData.current_reading}
                                    onChange={(e) =>
                                        setFormData({ ...formData, current_reading: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="consumption">Consumption</Label>
                                <Input
                                    id="consumption"
                                    type="number"
                                    value={formData.consumption}
                                    onChange={(e) =>
                                        setFormData({ ...formData, consumption: Number(e.target.value) })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="recorded_by">Recorded By</Label>
                            <Select
                                value={String(formData.recorded_by)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, recorded_by: Number(value) })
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
                        <div className="grid gap-2">
                            <Label htmlFor="remarks">Remarks</Label>
                            <Input
                                id="remarks"
                                value={formData.remarks}
                                onChange={(e) =>
                                    setFormData({ ...formData, remarks: e.target.value })
                                }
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
