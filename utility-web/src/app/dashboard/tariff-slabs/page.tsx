"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { TariffSlab } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditTariffSlabDialog } from "@/components/edit-dialogs";
import { CreateTariffSlabDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function TariffSlabsPage() {
    const [tariffSlabs, setTariffSlabs] = useState<TariffSlab[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<TariffSlab | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllTariffSlabs = () => {
        api
            .get("/tariff_slab", {
                withCredentials: true,
            })
            .then((res) => {
                setTariffSlabs(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching tariff slabs");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: TariffSlab) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/tariff_slab/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setTariffSlabs(tariffSlabs.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting tariff slab");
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
        getAllTariffSlabs();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Tariff Slab Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Tariff Slab
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={tariffSlabs} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Tariff Slab"
                message="You want to delete this tariff slab?"
            />

            <EditTariffSlabDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllTariffSlabs}
            />

            <CreateTariffSlabDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllTariffSlabs}
            />
        </div>
    );
}
