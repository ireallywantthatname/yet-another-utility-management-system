"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ServiceConnection } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditServiceConnectionDialog } from "@/components/edit-dialogs";
import { CreateServiceConnectionDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function ServiceConnectionsPage() {
    const [serviceConnections, setServiceConnections] = useState<ServiceConnection[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<ServiceConnection | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllServiceConnections = () => {
        api
            .get("/service_connection", {
                withCredentials: true,
            })
            .then((res) => {
                setServiceConnections(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching service connections");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: ServiceConnection) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/service_connection/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setServiceConnections(serviceConnections.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting service connection");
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
        getAllServiceConnections();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Service Connection Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Connection
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={serviceConnections} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Service Connection"
                message="You want to delete this service connection?"
            />

            <EditServiceConnectionDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllServiceConnections}
            />

            <CreateServiceConnectionDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllServiceConnections}
            />
        </div>
    );
}
