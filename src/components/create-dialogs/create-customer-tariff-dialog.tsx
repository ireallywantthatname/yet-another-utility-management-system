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
import { ServiceConnection, TariffPlan, Subsidy } from "@/types";

interface CreateCustomerTariffDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateCustomerTariffDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateCustomerTariffDialogProps) {
    const [formData, setFormData] = useState({
        assigned_from: "",
        assigned_to: "",
        service_connection_id: 0,
        tariff_plan_id: 0,
        subsidy_id: 0,
    });
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);
    const [tariffPlans, setTariffPlans] = useState<TariffPlan[]>([]);
    const [subsidies, setSubsidies] = useState<Subsidy[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (open) {
            api.get("/service_connection", { withCredentials: true }).then((res) => setServiceConnections(res.data));
            api.get("/tariff_plan", { withCredentials: true }).then((res) => setTariffPlans(res.data));
            api.get("/subsidy", { withCredentials: true }).then((res) => setSubsidies(res.data));
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await api.post("/customer_tariff", formData, { withCredentials: true });
            toast.success("Customer tariff created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create customer tariff");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            assigned_from: "",
            assigned_to: "",
            service_connection_id: 0,
            tariff_plan_id: 0,
            subsidy_id: 0,
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Create Customer Tariff</DialogTitle>
                    <DialogDescription>
                        Assign a tariff plan to a customer.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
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
                            <Label htmlFor="subsidy_id">Subsidy</Label>
                            <Select
                                value={formData.subsidy_id.toString()}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, subsidy_id: parseInt(value) })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select subsidy" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subsidies.map((subsidy) => (
                                        <SelectItem key={subsidy.ID} value={subsidy.ID!.toString()}>
                                            {subsidy.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="assigned_from">Assigned From</Label>
                                <Input
                                    id="assigned_from"
                                    type="date"
                                    value={formData.assigned_from}
                                    onChange={(e) =>
                                        setFormData({ ...formData, assigned_from: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="assigned_to">Assigned To</Label>
                                <Input
                                    id="assigned_to"
                                    type="date"
                                    value={formData.assigned_to}
                                    onChange={(e) =>
                                        setFormData({ ...formData, assigned_to: e.target.value })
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
