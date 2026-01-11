"use client";

import { useEffect, useState } from "react";
import { Plus, Zap } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Bill } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditBillDialog } from "@/components/edit-dialogs";
import { CreateBillDialog, GenerateBillDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function BillsPage() {
    const [bills, setBills] = useState<Bill[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<Bill | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const [generateDialogOpen, setGenerateDialogOpen] = useState(false);

    const getAllBills = () => {
        api
            .get("/bill", {
                withCredentials: true,
            })
            .then((res) => {
                setBills(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching bills");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: Bill) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/bill/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setBills(bills.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting bill");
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
        getAllBills();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Bill Management</h1>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="flex items-center gap-1" onClick={() => setGenerateDialogOpen(true)}>
                        <Zap className="h-4 w-4" />
                        Generate Bill
                    </Button>
                    <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                        <Plus className="h-4 w-4" />
                        Add Bill
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={bills} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Bill"
                message="You want to delete this bill?"
            />

            <EditBillDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllBills}
            />

            <CreateBillDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllBills}
            />

            <GenerateBillDialog
                open={generateDialogOpen}
                onOpenChange={setGenerateDialogOpen}
                onSuccess={getAllBills}
            />
        </div>
    );
}
