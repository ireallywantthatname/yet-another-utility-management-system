"use client";

import { useState, useEffect } from "react";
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
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Complaint, User } from "@/types";

interface EditComplaintDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    item: Complaint | null;
    onSuccess: () => void;
}

export function EditComplaintDialog({
    open,
    onOpenChange,
    item,
    onSuccess,
}: EditComplaintDialogProps) {
    const [formData, setFormData] = useState({
        subject: "",
        description: "",
        category: "OTHER" as "BILLING" | "METER" | "SERVICE" | "OUTAGE" | "QUALITY" | "CONNECTION" | "OTHER",
        priority: "MEDIUM" as "LOW" | "MEDIUM" | "HIGH" | "URGENT",
        status: "OPEN" as "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED",
        resolution: "",
        assigned_to: null as number | null,
    });
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        if (open) {
            // Fetch users for assignment
            api.get("/user").then((res) => {
                setUsers(res.data || []);
            }).catch(() => {
                // Silently fail - may not have access
            });
        }
    }, [open]);

    useEffect(() => {
        if (item) {
            setFormData({
                subject: item.subject || "",
                description: item.description || "",
                category: item.category || "OTHER",
                priority: item.priority || "MEDIUM",
                status: item.status || "OPEN",
                resolution: item.resolution || "",
                assigned_to: item.assigned_to || null,
            });
        }
    }, [item]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!item?.ID) return;

        setLoading(true);
        try {
            const payload = {
                ...formData,
                assigned_to: formData.assigned_to || undefined,
            };
            await api.put(`/complaint/${item.ID}`, payload, { withCredentials: true });
            toast.success("Complaint updated successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to update complaint");
        } finally {
            setLoading(false);
        }
    };

    const handleQuickResolve = async () => {
        if (!item?.ID || !formData.resolution) {
            toast.error("Please provide a resolution message");
            return;
        }

        setLoading(true);
        try {
            await api.post(`/complaint/${item.ID}/resolve`, {
                resolution: formData.resolution,
            }, { withCredentials: true });
            toast.success("Complaint resolved successfully");
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            toast.error("Failed to resolve complaint");
        } finally {
            setLoading(false);
        }
    };

    const statusColors: Record<string, string> = {
        OPEN: "bg-blue-500",
        IN_PROGRESS: "bg-yellow-500",
        RESOLVED: "bg-green-500",
        CLOSED: "bg-gray-500",
    };

    const priorityColors: Record<string, string> = {
        LOW: "bg-gray-400",
        MEDIUM: "bg-blue-400",
        HIGH: "bg-orange-500",
        URGENT: "bg-red-600",
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        Complaint Details
                        {item?.complaint_number && (
                            <span className="text-sm text-muted-foreground font-normal">
                                #{item.complaint_number}
                            </span>
                        )}
                    </DialogTitle>
                    <DialogDescription className="flex items-center gap-2">
                        Customer ID: {item?.customer_id}
                        {item?.CreatedAt && (
                            <span>• Created: {new Date(item.CreatedAt).toLocaleDateString()}</span>
                        )}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        {/* Current Status Display */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Status:</span>
                                <Badge className={statusColors[formData.status]}>
                                    {formData.status.replace("_", " ")}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Priority:</span>
                                <Badge className={priorityColors[formData.priority]}>
                                    {formData.priority}
                                </Badge>
                            </div>
                        </div>

                        <Separator />

                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="category">Category</Label>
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
                                <Label htmlFor="priority">Priority</Label>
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
                        </div>

                        <div className="grid grid-cols-2 gap-4">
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
                                        <SelectItem value="OPEN">Open</SelectItem>
                                        <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                        <SelectItem value="RESOLVED">Resolved</SelectItem>
                                        <SelectItem value="CLOSED">Closed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="assigned_to">Assigned To</Label>
                                <Select
                                    value={formData.assigned_to ? String(formData.assigned_to) : "unassigned"}
                                    onValueChange={(value) =>
                                        setFormData({
                                            ...formData,
                                            assigned_to: value === "unassigned" ? null : parseInt(value)
                                        })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Assign to user" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="unassigned">Unassigned</SelectItem>
                                        {users.filter(u => u.role === "ADMIN").map((user) => (
                                            <SelectItem key={user.ID} value={String(user.ID)}>
                                                {user.full_name} ({user.username})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input
                                id="subject"
                                value={formData.subject}
                                onChange={(e) =>
                                    setFormData({ ...formData, subject: e.target.value })
                                }
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={formData.description}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                    setFormData({ ...formData, description: e.target.value })
                                }
                                rows={4}
                                required
                            />
                        </div>

                        <Separator />

                        <div className="grid gap-2">
                            <Label htmlFor="resolution">Resolution Notes</Label>
                            <Textarea
                                id="resolution"
                                value={formData.resolution}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                    setFormData({ ...formData, resolution: e.target.value })
                                }
                                placeholder="Enter resolution details when the complaint is resolved..."
                                rows={3}
                            />
                        </div>

                        {item?.resolved_at && (
                            <div className="text-sm text-muted-foreground">
                                Resolved on: {new Date(item.resolved_at).toLocaleString()}
                            </div>
                        )}
                    </div>
                    <DialogFooter className="gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        {formData.status !== "RESOLVED" && formData.status !== "CLOSED" && (
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleQuickResolve}
                                disabled={loading || !formData.resolution}
                            >
                                Mark Resolved
                            </Button>
                        )}
                        <Button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Changes"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
