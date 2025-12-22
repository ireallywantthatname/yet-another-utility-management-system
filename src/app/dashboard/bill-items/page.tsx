"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { BillItem } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditBillItemDialog } from "@/components/edit-dialogs";
import { CreateBillItemDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function BillItemsPage() {
    const [billItems, setBillItems] = useState<BillItem[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<BillItem | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllBillItems = () => {
        api
            .get("/bill_item", {
                withCredentials: true,
            })
            .then((res) => {
                setBillItems(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching bill items");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: BillItem) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/bill_item/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setBillItems(billItems.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting bill item");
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
        getAllBillItems();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Bill Item Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Bill Item
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={billItems} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Bill Item"
                message="You want to delete this bill item?"
            />

            <EditBillItemDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllBillItems}
            />

            <CreateBillItemDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllBillItems}
            />
        </div>
    );
}
