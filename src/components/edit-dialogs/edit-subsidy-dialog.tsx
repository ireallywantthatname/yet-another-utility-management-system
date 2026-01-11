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
import { Subsidy, UtilityType } from "@/types";

interface EditSubsidyDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: Subsidy | null;
    onSuccess: () => void;
}

export function EditSubsidyDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditSubsidyDialogProps) {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        discount_precent: 0,
        effective_from: "",
        effective_to: "",
        status: "ACTIVE" as "ACTIVE" | "INACTIVE" | "DISCONNECTED",
        utility_type_id: 0,
    });
    const [loading, setLoading] = useState(false);
    const [utilityTypes, setUtilityTypes] = useState<UtilityType[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get("/utility_type", { withCredentials: true });
                setUtilityTypes(res.data);
            } catch (error) {
                console.error("Failed to fetch utility types", error);
            }
        };
        if (open) fetchData();
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                name: item.name || "",
                description: item.description || "",
                discount_precent: item.discount_precent || 0,
                effective_from: item.effective_from?.split("T")[0] || "",
                effective_to: item.effective_to?.split("T")[0] || "",
                status: item.status || "ACTIVE",
                utility_type_id: item.utility_type_id || 0,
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
                effective_from: formData.effective_from ? `${formData.effective_from}T00:00:00Z` : "",
                effective_to: formData.effective_to ? `${formData.effective_to}T00:00:00Z` : "",
            };
            await api.put(`/subsidy/${item.ID}`, submitData, { withCredentials: true });
            toast.success("Subsidy updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update subsidy");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Subsidy</DialogTitle>
                    <DialogDescription>
                        Update the subsidy details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                required
                            />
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
                        <div className="grid gap-2">
                            <Label htmlFor="discount_precent">Discount Percent</Label>
                            <Input
                                id="discount_precent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.discount_precent}
                                onChange={(e) =>
                                    setFormData({ ...formData, discount_precent: Number(e.target.value) })
                                }
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="effective_from">Effective From</Label>
                                <FormDatePicker
                                    id="effective_from"
                                    value={formData.effective_from}
                                    onChange={(value) =>
                                        setFormData({ ...formData, effective_from: value })
                                    }
                                    placeholder="Select start date"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="effective_to">Effective To</Label>
                                <FormDatePicker
                                    id="effective_to"
                                    value={formData.effective_to}
                                    onChange={(value) =>
                                        setFormData({ ...formData, effective_to: value })
                                    }
                                    placeholder="Select end date"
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
