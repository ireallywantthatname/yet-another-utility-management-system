"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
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
import { CustomerTariff, ServiceConnection, TariffPlan, Subsidy } from "@/types";

interface EditCustomerTariffDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: CustomerTariff | null;
    onSuccess: () => void;
}

export function EditCustomerTariffDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditCustomerTariffDialogProps) {
    const [formData, setFormData] = useState({
        assigned_from: "",
        assigned_to: "",
        service_connection_id: 0,
        tariff_plan_id: 0,
        subsidy_id: 0,
    });
    const [loading, setLoading] = useState(false);
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);
    const [tariffPlans, setTariffPlans] = useState<TariffPlan[]>([]);
    const [subsidies, setSubsidies] = useState<Subsidy[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [scRes, tpRes, subRes] = await Promise.all([
                    api.get("/service_connection", { withCredentials: true }),
                    api.get("/tariff_plan", { withCredentials: true }),
                    api.get("/subsidy", { withCredentials: true }),
                ]);
                setServiceConnections(scRes.data);
                setTariffPlans(tpRes.data);
                setSubsidies(subRes.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                assigned_from: item.assigned_from?.split("T")[0] || "",
                assigned_to: item.assigned_to?.split("T")[0] || "",
                service_connection_id: item.service_connection_id || 0,
                tariff_plan_id: item.tariff_plan_id || 0,
                subsidy_id: item.subsidy_id || 0,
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
                assigned_from: formData.assigned_from ? `${formData.assigned_from}T00:00:00Z` : "",
                assigned_to: formData.assigned_to ? `${formData.assigned_to}T00:00:00Z` : "",
            };
            await api.put(`/customer_tariff/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Customer tariff updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update customer tariff");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Customer Tariff</DialogTitle>
                    <DialogDescription>
                        Update the customer tariff assignment below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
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
                            <Label htmlFor="subsidy_id">Subsidy</Label>
                            <Select
                                value={String(formData.subsidy_id)}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, subsidy_id: Number(value) })
                                }
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select subsidy" />
                                </SelectTrigger>
                                <SelectContent>
                                    {subsidies.map((sub) => (
                                        <SelectItem key={sub.ID} value={String(sub.ID)}>
                                            {sub.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="assigned_from">Assigned From</Label>
                                <FormDatePicker
                                    id="assigned_from"
                                    value={formData.assigned_from}
                                    onChange={(value) =>
                                        setFormData({ ...formData, assigned_from: value })
                                    }
                                    placeholder="Select start date"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="assigned_to">Assigned To</Label>
                                <FormDatePicker
                                    id="assigned_to"
                                    value={formData.assigned_to}
                                    onChange={(value) =>
                                        setFormData({ ...formData, assigned_to: value })
                                    }
                                    placeholder="Select end date"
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
