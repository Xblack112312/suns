"use client";

import React, { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import { toast } from "sonner";

// UI components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { signIn } from "next-auth/react";

// =======================
// ✅ Zod Schema Definition
// =======================
const registrationSchema = z.object({
  username: z.string().min(3, "Username too short").max(50),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

type RegistrationData = z.infer<typeof registrationSchema>;

// =======================
// ✅ Main Component
// =======================
const SignUpForm = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  // =======================
  // 🔁 Form Submission Handler
  // =======================
  const handleSignUp = async (formData: RegistrationData) => {
    setIsSubmitting(true);

    const { email, password } = formData;

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const result = await response.json();

      if (result.success) {
        const res = await signIn("credentials", {
          email,
          password,
          redirect: false
        })

        if (res?.ok) {
          toast("Your Acccount Created Successfully");
          setTimeout(() => {
            router.replace("/")
          }, 900);
        }
      } else {
        toast("Sign up failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // =======================
  // 🧩 Reusable Input Renderer
  // =======================
  const renderFormInput = (
    name: keyof RegistrationData,
    label: string,
    type: string,
    placeholder: string
  ) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-base font-semibold text-gray-700">
            {label}
          </FormLabel>
          <FormControl>
            <input
              {...field}
              type={type}
              placeholder={placeholder}
              className="p-3 border border-gray-300 rounded-lg w-full text-black outline-none focus:border-black focus:ring-1"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  // =======================
  // 🖼️ Render JSX
  // =======================
  return (
    <section className="min-h-screen bg-neutral-50 flex flex-col">
      <Navbar />

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSignUp)}
          className="bg-white mt-52 w-[325px] md:w-[445px] rounded-xl p-4 mx-auto flex flex-col gap-4"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Create an Account
          </h2>

          {renderFormInput("username", "Username", "text", "Full Name")}
          {renderFormInput("email", "Email", "email", "Email Address")}
          {renderFormInput("password", "Password", "password", "Create Password")}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center cursor-pointer justify-center gap-2 bg-black text-white p-3 rounded-lg font-medium text-sm transition-all hover:bg-black/80 disabled:bg-black/45 disabled:cursor-not-allowed"
          >
            {isSubmitting && <LoaderCircle size={20} className="animate-spin" />}
            Sign Up
          </button>

          <p className="text-sm text-black/60 text-start">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-black font-medium">
              Sign In
            </Link>
          </p>
        </form>
      </Form>

      <Footer />
    </section>
  );
};

export default SignUpForm;
