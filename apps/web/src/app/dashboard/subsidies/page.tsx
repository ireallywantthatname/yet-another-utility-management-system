"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Subsidy } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditSubsidyDialog } from "@/components/edit-dialogs";
import { CreateSubsidyDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function SubsidiesPage() {
    const [subsidies, setSubsidies] = useState<Subsidy[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<Subsidy | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllSubsidies = () => {
        api
            .get("/subsidy", {
                withCredentials: true,
            })
            .then((res) => {
                setSubsidies(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching subsidies");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: Subsidy) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/subsidy/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setSubsidies(subsidies.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting subsidy");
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
        getAllSubsidies();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Subsidy Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Subsidy
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={subsidies} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Subsidy"
                message="You want to delete this subsidy?"
            />

            <EditSubsidyDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllSubsidies}
            />

            <CreateSubsidyDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllSubsidies}
            />
        </div>
    );
}
