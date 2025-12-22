"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CustomerTariff } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditCustomerTariffDialog } from "@/components/edit-dialogs";
import { CreateCustomerTariffDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function CustomerTariffsPage() {
    const [customerTariffs, setCustomerTariffs] = useState<CustomerTariff[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<CustomerTariff | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllCustomerTariffs = () => {
        api
            .get("/customer_tariff", {
                withCredentials: true,
            })
            .then((res) => {
                setCustomerTariffs(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching customer tariffs");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: CustomerTariff) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/customer_tariff/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setCustomerTariffs(customerTariffs.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting customer tariff");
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
        getAllCustomerTariffs();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Customer Tariff Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Customer Tariff
                </Button>
            </div>

            <div className="mt-8">
                {/* desktop table */}
                <div className="hidden md:block">
                    <DataTable columns={columns} data={customerTariffs} onDelete={handleDeleteClick} onEdit={handleEditClick} />
                </div>

                {/* mobile cards */}
                <div className="flex flex-col gap-2 md:hidden">
                    {customerTariffs.map((item) => (
                        <Card key={item.ID}>
                            <CardContent className="flex items-center justify-between p-5">
                                <div className="text-sm">
                                    <h2 className="font-bold">Connection #{item.service_connection_id}</h2>
                                    <span className="text-xs">
                                        Plan #{item.tariff_plan_id}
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
                title="Delete Customer Tariff"
                message="You want to delete this customer tariff?"
            />

            <EditCustomerTariffDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllCustomerTariffs}
            />

            <CreateCustomerTariffDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllCustomerTariffs}
            />
        </div>
    );
}
