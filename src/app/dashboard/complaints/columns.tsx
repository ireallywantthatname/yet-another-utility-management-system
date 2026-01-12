"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Complaint } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusColors: Record<string, string> = {
    OPEN: "bg-blue-500",
    IN_PROGRESS: "bg-yellow-500",
    RESOLVED: "bg-green-500",
    CLOSED: "bg-gray-500",
};

const priorityColors: Record<string, string> = {
    LOW: "bg-gray-400",
    MEDIUM: "bg-blue-400",
    HIGH: "bg-orange-500",
    URGENT: "bg-red-600",
};

const categoryLabels: Record<string, string> = {
    BILLING: "Billing",
    METER: "Meter",
    SERVICE: "Service",
    OUTAGE: "Outage",
    QUALITY: "Quality",
    CONNECTION: "Connection",
    OTHER: "Other",
};

export const columns: ColumnDef<Complaint>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "complaint_number",
        header: "Complaint #",
    },
    {
        accessorKey: "subject",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Subject
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => (
            <div className="max-w-[200px] truncate" title={row.getValue("subject")}>
                {row.getValue("subject")}
            </div>
        ),
    },
    {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
            <Badge variant="outline">
                {categoryLabels[row.getValue("category") as string] || row.getValue("category")}
            </Badge>
        ),
    },
    {
        accessorKey: "priority",
        header: "Priority",
        cell: ({ row }) => (
            <Badge className={priorityColors[row.getValue("priority") as string]}>
                {row.getValue("priority")}
            </Badge>
        ),
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
            <Badge className={statusColors[row.getValue("status") as string]}>
                {(row.getValue("status") as string)?.replace("_", " ")}
            </Badge>
        ),
    },
    {
        accessorKey: "customer_id",
        header: "Customer ID",
    },
    {
        accessorKey: "CreatedAt",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Created
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const date = row.getValue("CreatedAt") as string;
            return date ? new Date(date).toLocaleDateString() : "-";
        },
    },
    {
        accessorKey: "resolved_at",
        header: "Resolved",
        cell: ({ row }) => {
            const date = row.getValue("resolved_at") as string;
            return date ? new Date(date).toLocaleDateString() : "-";
        },
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row, table }) => {
            const item = row.original;
            const meta = table.options.meta as {
                onDelete?: (id: number) => void;
                onEdit?: (item: Complaint) => void;
            };

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                            onClick={() => navigator.clipboard.writeText(item.complaint_number || "")}
                        >
                            Copy Complaint #
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => meta?.onEdit?.(item)}>
                            View / Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => meta?.onDelete?.(item.ID!)}
                        >
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
