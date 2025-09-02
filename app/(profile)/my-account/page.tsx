"use client";
import { useSession, signOut } from "next-auth/react";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LoaderCircle, LogOut, Save, Key } from "lucide-react";
import { toast } from "sonner";

const Page = () => {
  const { data: session } = useSession();
  const [OpenDialog, setOpenDialog] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [PasswordDialogLoading, setPasswordDialogLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [infoLoading, setInfoLoading] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name ?? "");
      setEmail(session.user.email ?? "");
    }
  }, [session]);

  // ✅ Handle Password Change
  const HandleChange = async () => {
    if (!oldPassword || !newPassword) {
      return toast.error("Missing password fields");
    }

    try {
      setPasswordDialogLoading(true);

      const res = await fetch("/api/user/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to change password");
      } else {
        toast.success("Password changed successfully!");
        setOldPassword("");
        setNewPassword("");
        setOpenDialog(false);
      }
    } catch (error) {
      toast.error("An error occurred while changing password.");
      console.error(error);
    } finally {
      setPasswordDialogLoading(false);
    }
  };

  // ✅ Handle Info Update
  const HandleUpdateInformation = async () => {
    if (!name) return toast.error("Name is required");

    try {
      setInfoLoading(true);

      const response = await fetch("/api/user/update-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const results = await response.json();

      if (results?.success) {
        toast.success("Your Personal Information Updated Successfully");
      } else {
        toast.error(results?.error || "Update failed");
      }
    } catch (error) {
      toast.error("Failed to change your personal information.");
      console.error(error);
    } finally {
      setInfoLoading(false);
    }
  };

  return (
    <section className="flex flex-col gap-y-6 max-w-3xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between w-full">
        <div>
          <h2 className="text-4xl font-semibold mb-4">My Account</h2>
          <p className="text-sm text-gray-500">
            Manage your personal information and security settings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => signOut({ redirect: true, callbackUrl: "/sign-in" })}
            className="flex items-center gap-2 border border-black px-3 py-2 cursor-pointer text-sm font-medium hover:bg-black hover:text-white transition rounded"
          >
            <LogOut size={16} />
            Sign Out
          </button>
          <button
            onClick={HandleUpdateInformation}
            className="flex items-center gap-2 bg-black text-white px-3 cursor-pointer py-2 text-sm font-medium hover:bg-black/80 transition rounded disabled:opacity-50"
            disabled={infoLoading}
          >
            {infoLoading ? (
              <LoaderCircle className="animate-spin" size={18} />
            ) : (
              <Save size={16} />
            )}
            Save Changes
          </button>
        </div>
      </div>

      <hr className="border-gray-300" />

      {/* Info Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-black">
            Personal Information
          </h3>
          <p className="text-sm text-gray-600">
            Update your profile details below.
          </p>
        </div>

        <div className="flex flex-col gap-y-4">
          {/* Name */}
          <div className="flex flex-col">
            <label htmlFor="name" className="text-sm text-black font-medium">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-black rounded p-2 text-black w-full"
              placeholder="Your name"
            />
          </div>

          {/* Email (locked) */}
          <div className="flex flex-col">
            <label className="text-sm text-black font-medium">Email</label>
            <input
              type="email"
              disabled
              value={email}
              className="border border-gray-400 rounded p-2 bg-gray-100 text-gray-600 cursor-not-allowed w-full"
            />
            <p className="text-xs text-gray-500 mt-1">
              Email is locked and cannot be changed.
            </p>
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-sm text-black font-medium">Password</label>
            <input
              disabled
              type="password"
              value="********"
              className="border border-gray-400 rounded p-2 bg-gray-100 text-gray-600 cursor-not-allowed w-full"
            />
            <button
              className="mt-3 cursor-po flex items-center gap-2 px-4 py-2 rounded bg-black text-white text-sm hover:bg-black/80 transition w-fit"
              onClick={() => setOpenDialog(true)}
            >
              <Key size={16} />
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* Change Password Dialog */}
      <Dialog open={OpenDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center text-xl text-black">
              Change Password?
            </DialogTitle>

            <div className="flex flex-col gap-y-3 mt-4">
              {/* Old Password Input */}
              <div className="bg-gray-100/10 rounded-md px-4 py-2 w-full">
                <label className="text-sm text-black">Old Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm mt-1"
                />
              </div>

              {/* New Password Input */}
              <div className="bg-gray-100/10 rounded-md px-4 py-2 w-full">
                <label className="text-sm text-black">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-transparent outline-none text-sm mt-1"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-4 w-full mt-4">
                <button
                  onClick={HandleChange}
                  disabled={PasswordDialogLoading}
                  className="bg-black text-white py-3 px-6 cursor-pointer rounded w-full flex justify-center items-center gap-2 disabled:bg-black/45 disabled:cursor-not-allowed hover:bg-black/70"
                >
                  {PasswordDialogLoading && (
                    <LoaderCircle className="animate-spin" size={20} />
                  )}
                  Yes, Change Password
                </button>
                <button
                  onClick={() => setOpenDialog(false)}
                  className="bg-gray-300/45 hover:bg-gray-300/60 cursor-pointer text-black py-3 px-6 rounded w-full"
                >
                  Cancel
                </button>
              </div>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Page;
