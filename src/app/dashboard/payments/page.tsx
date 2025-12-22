"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Payment } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditPaymentDialog } from "@/components/edit-dialogs";
import { CreatePaymentDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function PaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<Payment | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllPayments = () => {
        api
            .get("/payment", {
                withCredentials: true,
            })
            .then((res) => {
                setPayments(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching payments");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: Payment) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/payment/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setPayments(payments.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting payment");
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
        getAllPayments();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Payment Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Payment
                </Button>
            </div>

            <div className="mt-8">
                {/* desktop table */}
                <div className="hidden md:block">
                    <DataTable columns={columns} data={payments} onDelete={handleDeleteClick} onEdit={handleEditClick} />
                </div>

                {/* mobile cards */}
                <div className="flex flex-col gap-2 md:hidden">
                    {payments.map((item) => (
                        <Card key={item.ID}>
                            <CardContent className="flex items-center justify-between p-5">
                                <div className="text-sm">
                                    <h2 className="font-bold">{item.reference_number}</h2>
                                    <span className="text-xs">
                                        ${item.amount?.toFixed(2)} - {item.payment_method}
                                    </span>
                                </div>
                                <div className="flex gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-blue-400 hover:text-blue-500"
                                        onClick={() => handleEditClick(item)}
                                    >
                                        <Pencil className="h-5 w-5" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-red-400 hover:text-red-500"
                                        onClick={() => handleDeleteClick(item.ID!)}
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Payment"
                message="You want to delete this payment?"
            />

            <EditPaymentDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllPayments}
            />

            <CreatePaymentDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllPayments}
            />
        </div>
    );
}
