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
import { Meter, User } from "@/types";

interface CreateMeterReadingDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateMeterReadingDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateMeterReadingDialogProps) {
    const [formData, setFormData] = useState({
        reading_date: new Date().toISOString().split("T")[0],
        current_reading: 0,
        previous_reading: 0,
        consumption: 0,
        reading_period: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        remarks: "",
        meter_id: 0,
        recorded_by: 0,
    });
    const [meters, setMeters] = useState<Meter[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/meter", { withCredentials: true }).then((res) => setMeters(res.data));
            api.get("/user", { withCredentials: true }).then((res) => setUsers(res.data));
        }
    }, [open]);

    useEffect(() => {
        const consumption = formData.current_reading - formData.previous_reading;
        setFormData((prev) => ({ ...prev, consumption: consumption > 0 ? consumption : 0 }));
    }, [formData.current_reading, formData.previous_reading]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = {
                ...formData,
                reading_date: formData.reading_date ? `${formData.reading_date}T00:00:00Z` : "",
            };
            await api.post("/meter_reading", submitData, { withCredentials: true });
            toast.success("Meter reading created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create meter reading");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            reading_date: new Date().toISOString().split("T")[0],
            current_reading: 0,
            previous_reading: 0,
            consumption: 0,
            reading_period: "",
            status: "ACTIVE",
            remarks: "",
            meter_id: 0,
            recorded_by: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Meter Reading</DialogTitle>
                    <DialogDescription>
                        Record a new meter reading.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="meter_id">Meter</Label>
                            <Select
                                value={formData.meter_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, meter_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select meter" />
                                </SelectTrigger>
                                <SelectContent>
                                    {meters.map((meter) => (
                                        <SelectItem key={meter.ID} value={meter.ID!.toString()}>
                                            {meter.meter_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="recorded_by">Recorded By</Label>
                            <Select
                                value={formData.recorded_by.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, recorded_by: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select user" />
                                </SelectTrigger>
                                <SelectContent>
                                    {users.map((user) => (
                                        <SelectItem key={user.ID} value={user.ID!.toString()}>
                                            {user.full_name}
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
                                    placeholder="e.g., 2024-01"
                                    onChange={(e) =>
                                        setFormData({ ...formData, reading_period: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="previous_reading">Previous Reading</Label>
                                <Input
                                    id="previous_reading"
                                    type="number"
                                    value={formData.previous_reading}
                                    onChange={(e) =>
                                        setFormData({ ...formData, previous_reading: parseFloat(e.target.value) || 0 })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="current_reading">Current Reading</Label>
                                <Input
                                    id="current_reading"
                                    type="number"
                                    value={formData.current_reading}
                                    onChange={(e) =>
                                        setFormData({ ...formData, current_reading: parseFloat(e.target.value) || 0 })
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
                                    disabled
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
