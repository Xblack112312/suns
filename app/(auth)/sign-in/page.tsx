"use client";
import React, { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { LoaderCircle } from "lucide-react";
import { signIn, useSession } from "next-auth/react";

const signInSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(8),
});

const forgotSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

const Page = () => {
  const { status } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/");
    }
  }, [status, router]);

  const signInForm = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const forgotForm = useForm<z.infer<typeof forgotSchema>>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  const onSignIn = async (values: z.infer<typeof signInSchema>) => {
    const { email, password } = values;

    try {
      setLoading(true);
      const results = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (results?.ok) {
        setLoading(false);
        toast.success("Welcome Back");

        setTimeout(() => {
          router.replace("/");
        }, 1500);
      } else {
        setLoading(false);
        if (results?.error === "CredentialsSignin") {
          toast.error("Invalid Password.")
        } else {
          toast.error(results?.error)
        }
      }
    } catch (error) {
      console.log(error);
      toast("Failed To Sign In.");
      setLoading(false);
    }
  };

  const onForgotPassword = async (values: z.infer<typeof forgotSchema>) => {
    try {
      setLoading(true);
      const res = await fetch("/api/auth/forget-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      toast.success(data.message || "Check your email");
      setForgotMode(false);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-neutral-50 flex flex-col">
      <Navbar />
      <div className="flex flex-col justify-center items-center flex-1">
        {!forgotMode ? (
          // Sign In form
          <Form {...signInForm}>
            <form
              onSubmit={signInForm.handleSubmit(onSignIn)}
              className="bg-white mt-52 w-[325px] md:w-[445px] rounded-xl p-4 mx-auto flex flex-col gap-4"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h2>

              <FormField
                control={signInForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="email"
                        placeholder="Email"
                        className="p-3 border border-gray-300 outline-none focus:border-black transition-all rounded-lg w-full text-black"
                      />
                    </FormControl>
                    <FormMessage className="text-sm text-red-500 mt-1" />
                  </FormItem>
                )}
              />

              <FormField
                control={signInForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="password"
                        placeholder="Password"
                        className="p-3 border border-gray-300 outline-none focus:border-black transition-all rounded-lg w-full text-black"
                      />
                    </FormControl>
                    <FormMessage className="text-sm text-red-500 mt-1" />
                  </FormItem>
                )}
              />

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-black text-white p-3 rounded-lg font-medium text-sm transition-all hover:bg-black/80 disabled:bg-black/45 disabled:cursor-not-allowed"
              >
                {loading && <LoaderCircle size={20} className="animate-spin" />}
                Sign In
              </button>

              <div className="flex justify-between items-center text-sm text-gray-600">
                <p>
                  Don’t have an account?{" "}
                  <Link href="/sign-up" className="text-black font-medium">
                    Sign Up
                  </Link>
                </p>
                <button
                  type="button"
                  onClick={() => setForgotMode(true)}
                  className="text-black font-medium underline"
                >
                  Forgot Password?
                </button>
              </div>
            </form>
          </Form>
        ) : (
          // Forgot Password form
          <Form {...forgotForm}>
            <form
              onSubmit={forgotForm.handleSubmit(onForgotPassword)}
              className="bg-white mt-32 w-[325px] md:w-[445px] rounded-xl p-6 mx-auto flex flex-col gap-y-4 border shadow-sm"
            >
              <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Forgot Password
              </h2>
              <p className="text-sm text-gray-600">
                Enter your email and we’ll send you a password reset link.
              </p>
              </div>

              <FormField
                control={forgotForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <input
                        {...field}
                        type="email"
                        placeholder="Email"
                        className="p-3 border border-gray-300 outline-none focus:border-black transition-all rounded-lg w-full text-black"
                      />
                    </FormControl>
                    <FormMessage className="text-sm text-red-500 mt-1" />
                  </FormItem>
                )}
              />

              <button
                type="submit"
                disabled={loading}
                className="flex cursor-pointer items-center justify-center gap-2 bg-black text-white p-3 rounded-lg font-medium text-sm transition-all hover:bg-black/80 disabled:bg-black/45 disabled:cursor-not-allowed"
              >
                {loading && <LoaderCircle size={20} className="animate-spin" />}
                Forgot My Password
              </button>

              <button
                type="button"
                onClick={() => setForgotMode(false)}
                className="text-sm text-gray-600 underline"
              >
                Back to Sign In
              </button>
            </form>
          </Form>
        )}
      </div>
      <Footer />
    </section>
  );
};

export default Page;
