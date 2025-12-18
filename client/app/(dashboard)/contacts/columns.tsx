"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, User, Building2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

// Define the Shape of our Data
export type Contact = {
  id: number;
  firstName: string;
  lastName?: string;
  email: string;
  status: string;
  company?: {
    id: number;
    name: string;
  };
};

export const columns: ColumnDef<Contact>[] = [
  {
    accessorKey: "name", // Custom accessor for combined name
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    // Combine First and Last Name for display
    accessorFn: (row) => `${row.firstName} ${row.lastName || ""}`,
    cell: ({ row }) => (
      <div className="flex items-center gap-2 font-medium capitalize">
        <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
          <User className="h-4 w-4" />
        </div>
        {row.getValue("name")}
      </div>
    ),
  },
  {
    accessorKey: "company.name", // ✨ Automagically handles nested data
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Company
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const companyName = row.original.company?.name;
      return companyName ? (
        <div className="flex items-center gap-2">
          <Building2 className="h-3 w-3 text-muted-foreground" />
          {companyName}
        </div>
      ) : (
        <span className="text-muted-foreground text-xs">Unassigned</span>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Mail className="h-3 w-3" />
        {row.getValue("email")}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
        {row.getValue("status")}
      </span>
    ),
  },
];
