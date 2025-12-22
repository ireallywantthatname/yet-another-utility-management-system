"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Customer } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditCustomerDialog } from "@/components/edit-dialogs";
import { CreateCustomerDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function CustomersPage() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<Customer | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllCustomers = () => {
        api
            .get("/customer", {
                withCredentials: true,
            })
            .then((res) => {
                setCustomers(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching customers");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: Customer) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/customer/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setCustomers(customers.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting customer");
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
        getAllCustomers();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Customer Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Customer
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={customers} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Customer"
                message="You want to delete this customer?"
            />

            <EditCustomerDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllCustomers}
            />

            <CreateCustomerDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllCustomers}
            />
        </div>
    );
}
