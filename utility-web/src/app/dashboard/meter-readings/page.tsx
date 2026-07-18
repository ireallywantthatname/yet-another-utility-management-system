"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { MeterReading } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditMeterReadingDialog } from "@/components/edit-dialogs";
import { CreateMeterReadingDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function MeterReadingsPage() {
    const [meterReadings, setMeterReadings] = useState<MeterReading[]>([]);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<number | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [itemToEdit, setItemToEdit] = useState<MeterReading | null>(null);
    const [createDialogOpen, setCreateDialogOpen] = useState(false);

    const getAllMeterReadings = () => {
        api
            .get("/meter_reading", {
                withCredentials: true,
            })
            .then((res) => {
                setMeterReadings(res.data);
            })
            .catch((err) => {
                toast.error("Error fetching meter readings");
            });
    };

    const handleDeleteClick = (id: number) => {
        setItemToDelete(id);
        setConfirmOpen(true);
    };

    const handleEditClick = (item: MeterReading) => {
        setItemToEdit(item);
        setEditDialogOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            api
                .delete(`/meter_reading/${itemToDelete}`, { withCredentials: true })
                .then(() => {
                    setMeterReadings(meterReadings.filter((item) => item.ID !== itemToDelete));
                })
                .catch((err) => {
                    toast.error("Error deleting meter reading");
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
        getAllMeterReadings();
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Meter Reading Management</h1>
                <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Meter Reading
                </Button>
            </div>

            <div className="mt-8">
                <DataTable columns={columns} data={meterReadings} onDelete={handleDeleteClick} onEdit={handleEditClick} />
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
                title="Delete Meter Reading"
                message="You want to delete this meter reading?"
            />

            <EditMeterReadingDialog
                open={editDialogOpen}
                onOpenChange={setEditDialogOpen}
                item={itemToEdit}
                onSuccess={getAllMeterReadings}
            />

            <CreateMeterReadingDialog
                open={createDialogOpen}
                onOpenChange={setCreateDialogOpen}
                onSuccess={getAllMeterReadings}
            />
        </div>
    );
}
