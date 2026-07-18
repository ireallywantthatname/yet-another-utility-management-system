"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Customer, ServiceConnection } from "@/types";

interface CreateComplaintDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function CreateComplaintDialog({
    open,
    onOpenChange,
    onSuccess,
}: CreateComplaintDialogProps) {
    const [formData, setFormData] = useState({
        subject: "",
        description: "",
        category: "OTHER" as "BILLING" | "METER" | "SERVICE" | "OUTAGE" | "QUALITY" | "CONNECTION" | "OTHER",
        priority: "MEDIUM" as "LOW" | "MEDIUM" | "HIGH" | "URGENT",
        customer_id: 0,
        service_connection_id: null as number | null,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);

    useEffect(() => {
        if (open) {
            // Fetch customers
            api.get("/customer").then((res) => {
                setCustomers(res.data || []);
            }).catch(() => {
                toast.error("Failed to load customers");
            });

            // Fetch service connections
            api.get("/service_connection").then((res) => {
                setServiceConnections(res.data || []);
            }).catch(() => {
                // May not have access depending on role
            });
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload = {
                ...formData,
                service_connection_id: formData.service_connection_id || undefined,
            };
            await api.post("/complaint", payload, { withCredentials: true });
            toast.success("Complaint created successfully");
            onOpenChange(false);
            resetForm();
            onSuccess();
        } catch (error) {
            toast.error("Failed to create complaint");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            subject: "",
            description: "",
            category: "OTHER",
            priority: "MEDIUM",
            customer_id: 0,
            service_connection_id: null,
        });
    };

    // Filter service connections by selected customer
    const filteredConnections = serviceConnections.filter(
        (conn) => conn.customer_id === formData.customer_id
    );

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create Complaint</DialogTitle>
                    <DialogDescription>
                        Register a new customer complaint.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="customer_id">Customer *</Label>
                            <Select
                                value={formData.customer_id ? String(formData.customer_id) : ""}
                                onValueChange={(value) =>
                                    setFormData({
                                        ...formData,
                                        customer_id: parseInt(value),
                                        service_connection_id: null
                                    })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select customer" />
                                </SelectTrigger>
                                <SelectContent>
                                    {customers.map((customer) => (
                                        <SelectItem key={customer.ID} value={String(customer.ID)}>
                                            {customer.name} ({customer.identification})
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="service_connection_id">Service Connection (Optional)</Label>
                            <Select
                                value={formData.service_connection_id ? String(formData.service_connection_id) : "none"}
                                onValueChange={(value) =>
                                    setFormData({
                                        ...formData,
                                        service_connection_id: value === "none" ? null : parseInt(value)
                                    })
                                }
                                disabled={!formData.customer_id}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select service connection" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">None</SelectItem>
                                    {filteredConnections.map((conn) => (
                                        <SelectItem key={conn.ID} value={String(conn.ID)}>
                                            {conn.connection_number}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="category">Category *</Label>
                            <Select
                                value={formData.category}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, category: value as typeof formData.category })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="BILLING">Billing</SelectItem>
                                    <SelectItem value="METER">Meter</SelectItem>
                                    <SelectItem value="SERVICE">Service</SelectItem>
                                    <SelectItem value="OUTAGE">Outage</SelectItem>
                                    <SelectItem value="QUALITY">Quality</SelectItem>
                                    <SelectItem value="CONNECTION">Connection</SelectItem>
                                    <SelectItem value="OTHER">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="priority">Priority *</Label>
                            <Select
                                value={formData.priority}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, priority: value as typeof formData.priority })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="LOW">Low</SelectItem>
                                    <SelectItem value="MEDIUM">Medium</SelectItem>
                                    <SelectItem value="HIGH">High</SelectItem>
                                    <SelectItem value="URGENT">Urgent</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="subject">Subject *</Label>
                            <Input
                                id="subject"
                                value={formData.subject}
                                onChange={(e) =>
                                    setFormData({ ...formData, subject: e.target.value })
                                }
                                placeholder="Brief summary of the complaint"
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">Description *</Label>
                            <Textarea
                                id="description"
                                value={formData.description}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                    setFormData({ ...formData, description: e.target.value })
                                }
                                placeholder="Detailed description of the issue..."
                                rows={4}
                                required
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
                        <Button type="submit" disabled={isSubmitting || !formData.customer_id}>
                            {isSubmitting ? "Creating..." : "Create Complaint"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
