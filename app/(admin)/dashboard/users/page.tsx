"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  LoaderCircle,
  Plus,
  Trash2,
  Pen,
  SearchSlash,
  UserRound,
  Terminal,
  Shield,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useSession } from "next-auth/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const UsersPage = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const { data: session } = useSession();

  // Role change dialog state
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [newRole, setNewRole] = useState<"user" | "admin">("user");

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/users/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminCode: "252525" }),
      });
      const data = await res.json();
      if (data?.success) {
        setUsers(data?.users || []);
      } else {
        toast.error(data?.message || "Failed to fetch users");
      }
    } catch (error) {
      toast.error("Error fetching users");
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const deleteUser = async (_id: string) => {
    try {
      const res = await fetch("/api/admin/users/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: _id }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("User deleted");
        fetchUsers();
      } else {
        toast.error(data.message || "Failed to delete user");
      }
    } catch (error) {
      toast.error("Error deleting user");
    }
  };

  // Change user role
  const changeUserRole = async (userId: string, role: "user" | "admin") => {
    try {
      const res = await fetch("/api/user/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("User role updated successfully");
        fetchUsers();
      } else {
        toast.error(data.error || "Failed to update role");
      }
    } catch (error) {
      toast.error("Error updating role");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="pb-10">
      {/* Breadcrumb */}
      <Breadcrumb className="text-sm text-muted-foreground">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex justify-between items-center mt-6 mb-3">
        <h1 className="text-3xl font-bold tracking-tight">Users</h1>
      </div>

      {/* Users Table */}
      <div className="hidden md:block">
        {loading ? (
          <div className="flex items-center gap-2 text-gray-500">
            <LoaderCircle size={20} className="animate-spin" />
            <p>Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="flex items-center gap-2 text-gray-500 mt-4">
            <SearchSlash size={20} />
            <p>No users found</p>
          </div>
        ) : (
          <ScrollArea className="h-[500px]">
            <Table className="min-w-[800px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[220px]">User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user: any) => (
                  <TableRow key={user._id}>
                    <TableCell className="flex items-center gap-3">
                      <div className="bg-black text-white w-9 h-9 rounded-full flex items-center justify-center text-xs uppercase font-bold">
                        {user.name?.[0] || <UserRound size={14} />}
                      </div>
                      <div>
                        <p className="font-medium">{user.name || "Unnamed"}</p>
                        <p className="text-xs text-muted-foreground">
                          @{user.username || user.email?.split("@")[0]}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{user.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          user.role === "admin" ? "default" : "outline"
                        }
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {user.active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {new Date(user.createdAt).toLocaleDateString()}
                      <br />
                      <span className="text-[11px]">
                        {new Date(user.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger>
                          <Pen size={16} className="cursor-pointer" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedUser(user);
                              setNewRole(user.role);
                              setOpenDialog(true);
                            }}
                            className="text-black cursor-pointer"
                          >
                            <Terminal size={16} />
                            <span className="ml-2">Change Role</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => deleteUser(user._id)}
                            className="text-red-600 cursor-pointer"
                          >
                            <Trash2 size={16} />
                            <span className="ml-2">Delete</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden block mt-6 space-y-4">
        {loading ? (
          <div className="flex items-center gap-2 text-gray-500">
            <LoaderCircle size={20} className="animate-spin" />
            <p>Loading users...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="flex items-center gap-2 text-gray-500">
            <SearchSlash size={20} />
            <p>No users found</p>
          </div>
        ) : (
          users.map((user: any) => (
            <Card
              key={user._id}
              className="p-4 space-y-2 border bg-white text-sm"
            >
              <div className="flex items-center gap-3">
                <div className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center text-xs uppercase font-semibold">
                  {user.name?.[0] || <UserRound size={16} />}
                </div>
                <div>
                  <p className="font-medium">{user.name || "Unnamed"}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                  <p className="text-xs text-muted-foreground">
                    @{user.username || user.email?.split("@")[0]}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap mt-2">
                <Badge variant={user.role === "admin" ? "default" : "outline"}>
                  {user.role}
                </Badge>
                <Badge variant="secondary">
                  {user.active ? "Active" : "Inactive"}
                </Badge>
              </div>
              <div className="text-xs text-muted-foreground">
                Joined: {new Date(user.createdAt).toLocaleDateString()}
              </div>
              <div className="text-right">
                <button
                  onClick={() => deleteUser(user._id)}
                  className="text-red-500 text-xs font-medium hover:underline flex items-center gap-1"
                >
                  <Trash2 className="text-red-500" size={14} />
                  Delete
                </button>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Role Change Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-md rounded-2xl shadow-lg">
          <DialogHeader className="text-center flex flex-col items-center justify-center">
            <DialogTitle className="text-xl font-bold">
              Change User Role
            </DialogTitle>
            <DialogDescription>
              Assign a new role for{" "}
              <span className="font-semibold">{selectedUser?.name}</span>.
            </DialogDescription>
          </DialogHeader>

          <RadioGroup
            value={newRole}
            onValueChange={(val: "user" | "admin") => setNewRole(val)}
            className="space-y-3 mt-4"
          >
            <div className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/40 transition">
              <RadioGroupItem value="user" id="user" />
              <Label htmlFor="user" className="flex flex-col items-start cursor-pointer">
                <span className="flex items-center gap-2 font-medium">
                  <UserRound size={16} /> User
                </span>
                <span className="text-xs text-muted-foreground">
                  Standard account with limited permissions. Can use the app but
                  cannot manage other users.
                </span>
              </Label>
            </div>

            <div className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/40 transition">
              <RadioGroupItem value="admin" id="admin" />
              <Label htmlFor="admin" className="flex items-start flex-col cursor-pointer">
                <span className="flex items-center gap-2 font-medium">
                  <Shield size={16} /> Admin
                </span>
                <span className="text-xs text-muted-foreground">
                  Elevated permissions. Can manage users, roles, and access
                  sensitive data.
                </span>
              </Label>
            </div>
          </RadioGroup>

          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setOpenDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (selectedUser) {
                  changeUserRole(selectedUser._id, newRole);
                  setOpenDialog(false);
                }
              }}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UsersPage;
