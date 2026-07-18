"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Meter } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditMeterDialog } from "@/components/edit-dialogs";
import { CreateMeterDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function MetersPage() {
    const [meters, setMeters] = useState<Meter[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<Meter | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllMeters = () => {
        api
            .get("/meter", {
                withCredentials: true,
            })
            .then((res) => {
                setMeters(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching meters");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: Meter) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/meter/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setMeters(meters.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting meter");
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
        getAllMeters();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Meter Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Meter
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={meters} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Meter"
                message="You want to delete this meter?"
            />

            <EditMeterDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllMeters}
            />

            <CreateMeterDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllMeters}
            />
        </div>
    );
}
