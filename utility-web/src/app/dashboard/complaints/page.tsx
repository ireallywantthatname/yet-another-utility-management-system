"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Complaint } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditComplaintDialog } from "@/components/edit-dialogs";
import { CreateComplaintDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";
import { ComplaintStats } from "./complaint-stats";

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<Complaint | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllComplaints = () => {
        api
            .get("/complaint", {
                withCredentials: true,
            })
            .then((res) => {
                setComplaints(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching complaints");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: Complaint) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/complaint/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setComplaints(complaints.filter((item) => item.ID !== itemToDelete));
                    toast.success("Complaint deleted successfully");
                })
                .catch((err) => {
                    toast.error("Error deleting complaint");
                });
        }
        setConfirmOpen(false);
        setItemToDelete(null);
    };

    const handleCancelDelete = () => {
        setConfirmOpen(false);
        setItemToDelete(null);
    };

    useEffect(() => {
        getAllComplaints();
    }, []);

    return (
        <div className="w-full space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Complaint Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    New Complaint
                </Button>
            </div>

            <ComplaintStats />

            <div className="mt-8">
                <DataTable columns={columns} data={complaints} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Complaint"
                message="Are you sure you want to delete this complaint?"
            />

            <EditComplaintDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllComplaints}
            />

            <CreateComplaintDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllComplaints}
            />
        </div>
    );
}
