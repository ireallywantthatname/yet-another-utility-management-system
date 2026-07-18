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
import { UtilityType } from "@/types";

interface EditUtilityTypeDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: UtilityType | null;
    onSuccess: () => void;
}

export function EditUtilityTypeDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditUtilityTypeDialogProps) {
    const [formData, setFormData] = useState({
        code: "",
        name: "",
        unit_of_measure: "",
        description: "",
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (item) {
            setFormData({
                code: item.code || "",
                name: item.name || "",
                unit_of_measure: item.unit_of_measure || "",
                description: item.description || "",
            });
        }
    }, [item]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!item?.ID) return;

        setLoading(true);
        try {
            await api.put(`/utility_type/${item.ID}`, formData, {
                withCredentials: true,
            });
            toast.success("Utility type updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update utility type");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Utility Type</DialogTitle>
                    <DialogDescription>
                        Update the utility type details below.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="code">Code</Label>
                            <Input
                                id="code"
                                value={formData.code}
                                onChange={(e) =>
                                    setFormData({ ...formData, code: e.target.value })
                                }
                                required
                            />
                        </div>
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
                            <Label htmlFor="unit_of_measure">Unit of Measure</Label>
                            <Input
                                id="unit_of_measure"
                                value={formData.unit_of_measure}
                                onChange={(e) =>
                                    setFormData({ ...formData, unit_of_measure: e.target.value })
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
                            />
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
