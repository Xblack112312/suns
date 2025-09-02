"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import { LoaderCircle } from "lucide-react";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });

    const data = await res.json();

    if (data?.success) {
      setLoading(false);
      toast.success("Password Changed Successfully.");
      router.replace("/");
    } else {
      setLoading(false);
      toast.error(data?.message);
    }
  };

  if (!token) {
    return <p className="text-center mt-10">Invalid reset link</p>;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white mt-52 w-[325px] md:w-[445px] rounded-xl p-4 mx-auto flex flex-col gap-4"
    >
      <div>
        <h1 className="text-2xl font-semibold text-black">Reset Password</h1>
        <p className="text-sm text-black/40">
          Put Your New Password To Change Your Password
        </p>
      </div>
      <div className="flex flex-col items-start gap-y-2">
        <label className="text-lg font-medium !text-black">New Password</label>
        <input
          type="password"
          placeholder="New password"
          className="w-full p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex items-center cursor-pointer justify-center gap-2 bg-black text-white p-3 rounded-lg font-medium text-sm transition-all hover:bg-black/80 disabled:bg-black/45 disabled:cursor-not-allowed"
      >
        {loading && <LoaderCircle size={20} className="animate-spin" />}
        Reset Password
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <section>
      <Navbar />
      <Suspense fallback={<p className="text-center mt-10">Loading...</p>}>
        <ResetPasswordContent />
      </Suspense>
      <Footer />
    </section>
  );
}
