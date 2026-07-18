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
import { ServiceConnection } from "@/types";

interface CreateMeterDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateMeterDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateMeterDialogProps) {
    const [formData, setFormData] = useState({
        meter_number: "",
        meter_type: "MAIN" as "MAIN" | "SUB",
        installation_date: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        service_connection_id: 0,
    });
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/service_connection", { withCredentials: true }).then((res) => setServiceConnections(res.data));
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = {
                ...formData,
                installation_date: formData.installation_date ? `${formData.installation_date}T00:00:00Z` : "",
            };
            await api.post("/meter", submitData, { withCredentials: true });
            toast.success("Meter created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create meter");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            meter_number: "",
            meter_type: "MAIN",
            installation_date: "",
            status: "ACTIVE",
            service_connection_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Create Meter</DialogTitle>
                    <DialogDescription>
                        Add a new meter to the system.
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
                                value={formData.service_connection_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, service_connection_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select service connection" />
                                </SelectTrigger>
                                <SelectContent>
                                    {serviceConnections.map((conn) => (
                                        <SelectItem key={conn.ID} value={conn.ID!.toString()}>
                                            {conn.connection_number}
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
                                <SelectTrigger>
                                    <SelectValue placeholder="Select meter type" />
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
