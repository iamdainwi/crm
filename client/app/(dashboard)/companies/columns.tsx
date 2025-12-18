"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, Building2, Globe, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Company = {
  id: number;
  name: string;
  domain?: string;
  address?: string;
  createdAt: string;
};

export const columns: ColumnDef<Company>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Company Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => (
      <div className="flex items-center gap-2 font-medium">
        <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary">
          <Building2 className="h-4 w-4" />
        </div>
        {row.getValue("name")}
      </div>
    ),
  },
  {
    accessorKey: "domain",
    header: "Domain",
    cell: ({ row }) => {
      const domain = row.getValue("domain") as string;
      return domain ? (
        <div className="flex items-center gap-2 text-blue-600 hover:underline cursor-pointer">
          <Globe className="h-3 w-3" />
          <a href={`https://${domain}`} target="_blank" rel="noreferrer">
            {domain}
          </a>
        </div>
      ) : (
        <span className="text-muted-foreground text-xs">--</span>
      );
    },
  },
  {
    accessorKey: "address",
    header: "Address",
    cell: ({ row }) => {
      const address = row.getValue("address") as string;
      return address ? (
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {address}
        </div>
      ) : (
        <span className="text-muted-foreground text-xs">--</span>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "Added On",
    cell: ({ row }) => (
      <div className="flex items-center gap-2 text-muted-foreground text-xs">
        <Calendar className="h-3 w-3" />
        {new Date(row.getValue("createdAt")).toLocaleDateString()}
      </div>
    ),
  },
];
