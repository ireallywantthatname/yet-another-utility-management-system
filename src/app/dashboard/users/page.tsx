"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User } from "@/types";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EditUserDialog } from "@/components/edit-dialogs";
import { CreateUserDialog } from "@/components/create-dialogs";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const getAllUsers = () => {
    api
      .get("/user", {
        withCredentials: true,
      })
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        toast.error("Error fetching users");
      });
  };

  const handleDeleteClick = (userId: number) => {
    setUserToDelete(userId);
    setConfirmOpen(true);
  };

  const handleEditClick = (user: User) => {
    setUserToEdit(user);
    setEditDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (userToDelete) {
      api
        .delete(`/user/${userToDelete}`, { withCredentials: true })
        .then(() => {
          setUsers(users.filter((user) => user.ID !== userToDelete));
        })
        .catch((err) => {
          toast.error("Error deleting user");
        });
    }
    setConfirmOpen(false);
    setUserToDelete(null);
  };

  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setUserToDelete(null);
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">User Management</h1>
        <Button className="flex items-center gap-1" onClick={() => setCreateDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="mt-8">
        {/* desktop table */}
        <div className="hidden md:block">
          <DataTable columns={columns} data={users} onDelete={handleDeleteClick} onEdit={handleEditClick} />
        </div>

        {/* mobile cards */}
        <div className="flex flex-col gap-2 md:hidden">
          {users.map((user) => (
            <Card key={user.ID}>
              <CardContent className="flex items-center justify-between p-5">
                <div className="flex items-center gap-2">
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={`https://avatar.iran.liara.run/username?username=${user.full_name}`}
                    />
                    <AvatarFallback>{user.full_name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <h2 className="font-bold">{user.full_name}</h2>
                    <span className="text-xs">
                      {user.email}{" "}
                      <span className="text-blue-500">{user.role}</span>
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-blue-400 hover:text-blue-500"
                    onClick={() => handleEditClick(user)}
                  >
                    <Pencil className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-400 hover:text-red-500"
                    onClick={() => handleDeleteClick(user.ID!)}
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
        title="Delete User"
        message="You want to delete this user?"
      />

      <EditUserDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        item={userToEdit}
        onSuccess={getAllUsers}
      />

      <CreateUserDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSuccess={getAllUsers}
      />
    </div>
  );
}
