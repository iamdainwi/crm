"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

import { columns } from "./columns";
import { DataTable } from "@/components/data-table";

// 1. Fetcher
const fetchCompanies = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get("/api/companies?limit=100", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

// 2. Schema
const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  domain: z.string().optional(),
  address: z.string().optional(),
});
type FormValues = z.infer<typeof formSchema>;

export default function CompaniesPage() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  // 3. TanStack Query
  const { data: companies = [], isLoading } = useQuery({
    queryKey: ["companies"],
    queryFn: fetchCompanies,
  });

  // 4. TanStack Mutation
  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const token = localStorage.getItem("token");
      await axios.post("/api/companies", values, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success("Company created successfully");
      queryClient.invalidateQueries({ queryKey: ["companies"] });
      setIsOpen(false);
      reset();
    },
    onError: () => {
      toast.error("Failed to create company");
    },
  });

  const { register, handleSubmit, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema) as any, // Type cast for version safety
  });

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Companies</h1>
          <p className="text-muted-foreground">
            Manage your client organizations.
          </p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Company
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Company</DialogTitle>
            </DialogHeader>
            <form
              onSubmit={handleSubmit((data) => mutation.mutate(data))}
              className="space-y-4 mt-4"
            >
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input placeholder="Acme Inc." {...register("name")} />
              </div>
              <div className="space-y-2">
                <Label>Domain</Label>
                <Input placeholder="acme.com" {...register("domain")} />
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input placeholder="123 Market St" {...register("address")} />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Creating..." : "Create Company"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-muted-foreground">
          Loading companies...
        </div>
      ) : (
        <DataTable columns={columns} data={companies} />
      )}
    </div>
  );
}
