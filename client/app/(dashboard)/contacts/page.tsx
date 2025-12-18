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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

import { columns } from "./columns";
import { DataTable } from "@/components/data-table";

// 1. Define Types Locally to avoid import errors
type Company = {
  id: number;
  name: string;
};

// 2. Fetchers
const fetchContacts = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get("/api/contacts?limit=100", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

const fetchCompanies = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get("/api/companies?limit=100", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

// 3. Schema
const formSchema = z.object({
  firstName: z.string().min(1, "First Name is required"),
  lastName: z.string().optional(),
  email: z.string().email(),
  companyId: z.string().optional(),
});
type FormValues = z.infer<typeof formSchema>;

export default function ContactsPage() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: contacts = [], isLoading } = useQuery({
    queryKey: ["contacts"],
    queryFn: fetchContacts,
  });

  const { data: companies = [] } = useQuery({
    queryKey: ["companies"],
    queryFn: fetchCompanies,
  });

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const token = localStorage.getItem("token");
      const payload = {
        ...values,
        companyId: values.companyId ? parseInt(values.companyId) : null,
      };
      await axios.post("/api/contacts", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success("Contact added successfully");
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      setIsOpen(false);
      reset();
    },
    onError: () => {
      toast.error("Failed to create contact");
    },
  });

  const { register, handleSubmit, setValue, watch, reset } =
    useForm<FormValues>({
      // 4. FIX: Cast resolver to 'any' to bypass version mismatch error
      resolver: zodResolver(formSchema) as any,
      defaultValues: {
        firstName: "",
        lastName: "",
        email: "",
        companyId: "",
      },
    });

  const selectedCompanyId = watch("companyId");

  // 5. FIX: Removed 'any' type, used 'Company' type
  const selectedCompanyName = companies.find(
    (c: Company) => c.id.toString() === selectedCompanyId
  )?.name;

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
          <p className="text-muted-foreground">Manage your relationships.</p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Contact
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Contact</DialogTitle>
            </DialogHeader>
            <form
              onSubmit={handleSubmit((data) => mutation.mutate(data))}
              className="space-y-4 mt-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input {...register("firstName")} />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input {...register("lastName")} />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input {...register("email")} />
              </div>

              <div className="space-y-2">
                <Label>Company</Label>
                <Select
                  // 6. FIX: Ensure value is never null
                  onValueChange={(val) => setValue("companyId", val)}
                  value={selectedCompanyId || ""}
                >
                  <SelectTrigger>
                    {/* 7. FIX: Removed 'placeholder' prop error by using children */}
                    <SelectValue>
                      {selectedCompanyName || "Select a company"}
                    </SelectValue>
                  </SelectTrigger>
                  {/* 8. FIX: Valid Tailwind Class for Z-Index */}
                  <SelectContent className="z-[9999]">
                    {companies.map((c: Company) => (
                      <SelectItem key={c.id} value={c.id.toString()}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={mutation.isPending}
              >
                {mutation.isPending ? "Saving..." : "Save Contact"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="p-8 text-center">Loading contacts...</div>
      ) : (
        <DataTable columns={columns} data={contacts} />
      )}
    </div>
  );
}
