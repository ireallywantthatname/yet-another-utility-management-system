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
import { Meter, ServiceConnection } from "@/types";

interface EditMeterDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: Meter | null;
    onSuccess: () => void;
}

export function EditMeterDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditMeterDialogProps) {
    const [formData, setFormData] = useState({
        meter_number: "",
        meter_type: "MAIN" as "MAIN" | "SUB",
        installation_date: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        service_connection_id: 0,
    });
    const [loading, setLoading] = useState(false);
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get("/service_connection", { withCredentials: true });
                setServiceConnections(res.data);
            } catch (error) {
                console.error("Failed to fetch service connections", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                meter_number: item.meter_number || "",
                meter_type: item.meter_type || "MAIN",
                installation_date: item.installation_date?.split("T")[0] || "",
                status: item.status || "ACTIVE",
                service_connection_id: item.service_connection_id || 0,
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
                installation_date: formData.installation_date ? `${formData.installation_date}T00:00:00Z` : "",
            };
            await api.put(`/meter/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Meter updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update meter");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Meter</DialogTitle>
                    <DialogDescription>
                        Update the meter details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="meter_number">Meter Number</Label>
                            <Input
                                id="meter_number"
                                value={formData.meter_number}
                                onChange={(e) =>
                                    setFormData({ ...formData, meter_number: e.target.value })
                                }
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="service_connection_id">Service Connection</Label>
                            <Select
                                value={String(formData.service_connection_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, service_connection_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select service connection" />
                                </SelectTrigger>
                                <SelectContent>
                                    {serviceConnections.map((sc) => (
                                        <SelectItem key={sc.ID} value={String(sc.ID)}>
                                            {sc.connection_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="meter_type">Meter Type</Label>
                            <Select
                                value={formData.meter_type}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, meter_type: value as typeof formData.meter_type })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="MAIN">Main</SelectItem>
                                    <SelectItem value="SUB">Sub</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="installation_date">Installation Date</Label>
                            <FormDatePicker
                                id="installation_date"
                                value={formData.installation_date}
                                onChange={(value) =>
                                    setFormData({ ...formData, installation_date: value })
                                }
                                placeholder="Select installation date"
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
