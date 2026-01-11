"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { SectionCards } from "@/components/section-cards";
import { RecentActivity } from "@/components/recent-activity";
import { CustomersByTypeChart } from "@/components/customers-by-type-chart";
import { MonthlyRevenueChart } from "@/components/monthly-revenue-chart";
import { Button } from "@/components/ui/button";
import { Customer } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditCustomerDialog } from "@/components/edit-dialogs";
import { CreateCustomerDialog } from "@/components/create-dialogs";
import { columns } from "./customers/columns";
import { DataTable } from "./customers/data-table";

export default function Page() {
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
    <div>
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-3 lg:px-6">
              <div className="lg:col-span-2">
                <MonthlyRevenueChart />
              </div>
              <div className="lg:col-span-1">
                <RecentActivity />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-3 lg:px-6">
              <div className="lg:col-span-1">
                <CustomersByTypeChart />
              </div>
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Recent Customers</h2>
                  <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Customer
                  </Button>
                </div>
                <DataTable columns={columns} data={customers.slice(0, 5)} onDelete={handleDeleteClick} onEdit={handleEditClick} />
              </div>
            </div>
          </div>
        </div>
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
