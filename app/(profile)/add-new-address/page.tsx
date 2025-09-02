"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { z } from "zod";
import { countries } from "@/constants";
import { toast } from "sonner";
import { LoaderCircle } from "lucide-react";

// ✅ Improved validation with clear error messages
const formSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters." }),
  street: z
    .string()
    .min(5, { message: "Street address must be at least 5 characters." }),
  city: z.string().min(2, { message: "Enter a valid city." }),
  state: z.string().min(2, { message: "Enter a valid state." }),
  postalCode: z
    .string()
    .regex(/^\d{4,10}$/, { message: "Postal code must be 4–10 digits." }),
  country: z.string().min(2, { message: "Select your country." }),
});

export default function AddNewAddressPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      street: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    },
  });

  // ✅ Auto-detect default country from browser locale
  useEffect(() => {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale; // e.g. "en-US"
    const countryCode = locale.split("-")[1]; // e.g. "US"
    if (countryCode && countries.includes(countryCode)) {
      form.setValue("country", countryCode);
    }
  }, [form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setLoading(true);

      const response = await fetch("/api/address/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (result?.success) {
        toast.success("Address added successfully! Redirecting...");
        setTimeout(() => router.replace("/my-addresses"), 1500);
      } else if (result?.message === "Unauthorized") {
        toast.error("Unauthorized");
        router.replace("/sign-in");
      } else {
        toast.error(result?.message || "Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      toast.error((error as Error)?.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col gap-y-2">
        <h2 className="text-4xl font-semibold">Add Address.</h2>
        <p className="text-sm text-gray-500 w-64">
          Add a new address to use it in the checkout process.
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl"
        >
          <fieldset disabled={loading} className="contents">
            {/* Full Name */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="!text-black font-medium">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <input
                      placeholder="Full Name"
                      className="border border-black p-2 outline-none text-black text-sm w-full"
                      {...field}
                    />
                  </FormControl>
                  <p className="text-xs text-gray-500 mt-1">
                    Enter your full legal name.
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Street */}
            <FormField
              control={form.control}
              name="street"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="!text-black font-medium">
                    Street
                  </FormLabel>
                  <FormControl>
                    <input
                      placeholder="Street address"
                      className="border border-black p-2 outline-none text-black text-sm w-full"
                      {...field}
                    />
                  </FormControl>
                  <p className="text-xs text-gray-500 mt-1">
                    Include apartment or suite number.
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* City */}
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="!text-black font-medium">
                    City
                  </FormLabel>
                  <FormControl>
                    <input
                      placeholder="City"
                      className="border border-black p-2 outline-none text-black text-sm w-full"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* State */}
            <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="!text-black font-medium">
                    State
                  </FormLabel>
                  <FormControl>
                    <input
                      placeholder="State"
                      className="border border-black p-2 outline-none text-black text-sm w-full"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Postal Code */}
            <FormField
              control={form.control}
              name="postalCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="!text-black font-medium">
                    Postal Code
                  </FormLabel>
                  <FormControl>
                    <input
                      placeholder="Postal Code"
                      className="border border-black p-2 outline-none text-black text-sm w-full"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Country */}
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="!text-black font-medium">
                    Country
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full border !rounded-none !cursor-pointer border-black">
                        <SelectValue placeholder="Choose Your Country" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {countries.map((country: string, index: number) => (
                        <SelectItem key={index} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </fieldset>

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2">
            <button
              className="flex w-full items-center cursor-pointer justify-center gap-2 bg-black text-white p-3 rounded-lg font-medium text-sm transition-all hover:bg-black/80 disabled:bg-black/45 disabled:cursor-not-allowed"
              type="submit"
              disabled={loading}
            >
              {loading && <LoaderCircle size={22} className="animate-spin" />}
              Add New Address
            </button>
          </div>
        </form>
      </Form>

      {/* Live Preview */}
      <div className="mt-6 border p-4 rounded-md bg-gray-50 text-sm text-gray-700 max-w-md">
        <p className="font-semibold">📦 Address Preview</p>
        <p>{form.watch("fullName")}</p>
        <p>{form.watch("street")}</p>
        <p>
          {form.watch("city")}, {form.watch("state")} {form.watch("postalCode")}
        </p>
        <p>{form.watch("country")}</p>
      </div>
    </div>
  );
}
