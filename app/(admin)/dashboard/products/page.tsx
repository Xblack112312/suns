"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Edit,
  Loader,
  LoaderCircle,
  Pen,
  Pencil,
  Plus,
  SearchSlash,
  Trash2,
  Upload,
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
import { products } from "@/constants";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { z } from "zod";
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
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { GetTrueDate } from "@/lib/utils";

const formSchema = z.object({
  title: z
    .string()
    .min(5, {
      message: "Title Must Be Contains At Least 5 Characters",
    })
    .max(50),
  description: z
    .string()
    .min(20, {
      message: "Description Must Be Contains At Least 20 Characters",
    })
    .max(1000),
  price: z.number({
    message: "Price Must Be Decimal Number",
  }),
  category: z
    .string()
    .min(1, {
      message: "Category is Required",
    })
    .max(50),
  SubCategory: z
    .string()
    .min(2, {
      message: "SubCategory is Required",
    })
    .max(50)
    .optional(),
  qty: z.string().optional(),
});

const Page = () => {
  const [AddProductDialog, setAddProductDialog] = useState(false);
  const [Loading, setLoading] = useState(false);
  const [TableLoading, setTableLoading] = useState(false);
  const [Products, SetProducts] = useState([]);
  const [file, setFile] = useState<File | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      category: "",
      SubCategory: "",
      qty: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      if (!file) return toast.error("Please Select an Image.");

      setLoading(true);

      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("price", String(values.price));
      formData.append("category", values.category);
      formData.append("subCategory", values?.SubCategory || "");
      formData.append("qty", String(values.qty));
      formData.append("file", file);

      const response = await fetch("/api/admin/products/add", {
        method: "POST",
        body: formData,
      });

      const results = await response.json();

      if (results?.success) {
        toast.success("Product Created Successfully");
        setLoading(false);
        setAddProductDialog(false);
      } else {
        toast.error(results?.message);
        setLoading(false);
        setAddProductDialog(false);
      }
    } catch (error) {
      toast.error("Something went wrong.");
      console.log(error);
    }
  };

  const UpdateProduct = async (values: z.infer<typeof formSchema>) => {
    try {
      if (!selectedProduct?._id) return toast.error("Missing Product ID");

      setLoading(true);

      const response = await fetch("/api/admin/products/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: selectedProduct._id,
          ...values,
        }),
      });

      const result = await response.json();

      if (result?.success) {
        toast.success("Product Updated Successfully");
        setIsUpdateDialogOpen(false);
        setSelectedProduct(null);
        FetchProducts(); // refresh product list
      } else {
        toast.error(result?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update product");
    } finally {
      setLoading(false);
    }
  };

  const FetchProducts = async () => {
    try {
      setTableLoading(true);

      const response = await fetch("/api/admin/products/list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ VerificationCode: "252525" }),
      });

      const results = await response.json();

      if (results?.success) {
        SetProducts(results?.products);
        setTableLoading(false);
      } else {
        toast.error(results?.message);
        setTableLoading(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(error as string);
    }
  };

  const DeleteProduct = async (_id: string) => {
    try {
      const response = await fetch("/api/admin/products/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: _id }),
      });

      const data = await response.json();

      if (data?.success) {
        toast.success("Product Deleted Successfully.");
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error as string);
    }
  };

  useEffect(() => {
    FetchProducts();
  }, [setTableLoading]);

  return (
    <div>
      <Breadcrumb className="text-sm">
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
            <BreadcrumbLink href="/products">Products</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <h1 className="text-3xl font-semibold leading-[26px] mt-4">
        All Products
      </h1>

      <button
        onClick={() => setAddProductDialog(true)}
        className="flex items-center gap-2 w-max  justify-center text-center bg-black text-white rounded cursor-pointer font-medium transition-all ease-in-out duration-150 hover:bg-black/90 py-3 px-4 mt-3 "
      >
        <Plus size={23} /> Add Product
      </button>

      <hr className="w-full mt-4" />

      <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center font-medium">
              Update Product
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[500px]">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(UpdateProduct)}
                className="space-y-3"
              >
                {/* Title */}
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="!text-black font-medium">
                        Title
                      </FormLabel>
                      <FormControl>
                        <input
                          className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                          placeholder="Product Title"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="!text-black font-medium">
                        Description
                      </FormLabel>
                      <FormControl>
                        <textarea
                          className="p-3 resize-none rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                          placeholder="Product Description"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Price */}
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="!text-black font-medium">
                        Price
                      </FormLabel>
                      <FormControl>
                        <input
                          type="number"
                          className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                          placeholder="Product Price"
                          {...field}
                          onChange={(e) => field.onChange(+e.target.value)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Quantity */}
                <FormField
                  control={form.control}
                  name="qty"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="!text-black font-medium">
                        Quantity
                      </FormLabel>
                      <FormControl>
                        <input
                          type="number"
                          className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                          placeholder="Product Quantity"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Category */}
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="!text-black font-medium">
                        Category
                      </FormLabel>
                      <FormControl>
                        <input
                          className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                          placeholder="Product Category"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* SubCategory */}
                <FormField
                  control={form.control}
                  name="SubCategory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="!text-black font-medium">
                        SubCategory
                      </FormLabel>
                      <FormControl>
                        <input
                          className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                          placeholder="Product SubCategory"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit + Cancel */}
                <div>
                  <Button
                    type="submit"
                    className="flex items-center justify-center text-center bg-black text-white font-medium w-full p-3 drop-shadow-sm mt-4 cursor-pointer transition-all ease-linear duration-75 hover:bg-black/80"
                  >
                    {Loading && (
                      <LoaderCircle size={23} className="animate-spin" />
                    )}
                    Update Product
                  </Button>
                  <Button
                    className="bg-gray-300/50 cursor-pointer hover:bg-gray-300/60 w-full p-3 rounded-md text-center font-medium drop-shadow-sm mt-3 !py-2 text-black"
                    onClick={() => {
                      setIsUpdateDialogOpen(false);
                      setSelectedProduct(null);
                    }}
                    type="button"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      <Dialog open={AddProductDialog} onOpenChange={setAddProductDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center font-medium">
              Add New Product?
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[500px]">
            <div>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-3"
                >
                  {/* Title */}
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="!text-black font-medium">
                          Title (required)
                        </FormLabel>
                        <FormControl>
                          <input
                            className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                            placeholder="Product Title"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Description */}
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="!text-black font-medium">
                          Description (required)
                        </FormLabel>
                        <FormControl>
                          <textarea
                            className="p-3 resize-none rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                            placeholder="Product Description"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Price */}
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="!text-black font-medium">
                          Price (required)
                        </FormLabel>
                        <FormControl>
                          <input
                            type="number"
                            className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                            placeholder="Product Price"
                            {...field}
                            onChange={(e) => field.onChange(+e.target.value)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Quantity */}
                  <FormField
                    control={form.control}
                    name="qty"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="!text-black font-medium">
                          Quantity (required)
                        </FormLabel>
                        <FormControl>
                          <input
                            type="number"
                            className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                            placeholder="Product Quantity"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Category */}
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="!text-black font-medium">
                          Category (required)
                        </FormLabel>
                        <FormControl>
                          <input
                            className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                            placeholder="Product Category"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* SubCategory */}
                  <FormField
                    control={form.control}
                    name="SubCategory"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="!text-black font-medium">
                          SubCategory (optional)
                        </FormLabel>
                        <FormControl>
                          <input
                            className="p-3 rounded-lg border border-solid focus:!border-black border-gray-300 text-black w-full"
                            placeholder="Product SubCategory"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Image Upload */}
                  <div>
                    <label htmlFor="image" className="cursor-pointer block">
                      {file ? (
                        <Image
                          src={URL.createObjectURL(file)}
                          alt="Preview"
                          width={100}
                          height={100}
                          className="rounded-md border object-cover"
                        />
                      ) : (
                        <div className="w-[100px] h-[100px] flex items-center justify-center border border-dashed rounded-md text-white bg-black">
                          <Upload size={32} />
                        </div>
                      )}
                    </label>
                    <input
                      type="file"
                      id="image"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const selected = e.target.files?.[0];
                        if (selected) {
                          setFile(selected);
                        }
                      }}
                    />
                  </div>

                  <div>
                    <Button
                      type="submit"
                      className="flex items-center justify-center text-center bg-black text-white font-medium w-full p-3 drop-shadow-sm mt-4 cursor-pointer transition-all ease-linear duration-75 hover:bg-black/80"
                    >
                      {Loading ? (
                        <LoaderCircle size={23} className="animate-spin" />
                      ) : null}
                      Add Product
                    </Button>
                    <Button
                      className="bg-gray-300/50 cursor-pointer hover:bg-gray-300/60 w-full p-3 rounded-md text-center font-medium drop-shadow-sm mt-3 !py-2 text-black"
                      onClick={() => setAddProductDialog(false)}
                      type="button"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Table View */}
      <div className="mt-5 hidden md:block">
        {TableLoading ? (
          <div className="flex gap-1 items-center text-gray-600 w-full justify-start mx-auto">
            <LoaderCircle
              size={25}
              className="transition-all ease-in-out duration-150 animate-spin"
            />
            <p>Loading...</p>
          </div>
        ) : Products.length === 0 ? (
          <div className="flex items-center justify-start gap-1 text-gray-900 text-lg">
            <SearchSlash size={24} />
            <p>Not Found Product</p>
          </div>
        ) : (
          <ScrollArea className="h-96">
            <Table className="min-w-[600px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>SubCategory</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Products?.map((item: any, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Image
                        src={item?.image}
                        alt="image"
                        width={50}
                        height={50}
                        loading="lazy"
                      />
                    </TableCell>
                    <TableCell>{item?.title}</TableCell>
                    <TableCell>{item?.subCategory}</TableCell>
                    <TableCell>{item?.category}</TableCell>
                    <TableCell>{item?.description.slice(0, 30)}...</TableCell>
                    <TableCell>${item?.price}.00</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger>
                          <Pen size={18} className="cursor-pointer" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedProduct(item);
                              form.reset({
                                title: item.title,
                                description: item.description,
                                price: item.price,
                                qty: item.qty,
                                category: item.category,
                                SubCategory: item.subCategory || "",
                              });
                              setIsUpdateDialogOpen(true);
                            }}
                            className="cursor-pointer"
                          >
                            <Image
                              src="/icons/edit.svg"
                              width={20}
                              height={20}
                              alt="EditIco"
                              loading="lazy"
                            />{" "}
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => DeleteProduct(item?._id)}
                            className="cursor-pointer"
                          >
                            <Image
                              src="/icons/delete.svg"
                              width={20}
                              height={20}
                              alt="DeleteIco"
                              loading="lazy"
                            />{" "}
                            Delete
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

      {/* Cards For Mobile */}
      <section className="md:hidden block mt-5 space-y-4">
        {TableLoading ? (
          <div className="flex text-gray-500 w-full items-center justify-start gap-2">
            <LoaderCircle size={25} className="animate-spin" />
            <p>Loading...</p>
          </div>
        ) : Products?.length === 0 ? (
          <div className="flex items-center gap-2 justify-start w-full text-gray-900">
            <p className="font-medium">No Products Found</p>
            <SearchSlash size={22} />
          </div>
        ) : (
          <div className="flex items-start flex-col gap-y-6">
            {Products.map((item: any, index) => (
              <div
                key={index}
                className={`group w-[300px] rounded-md bg-white drop-shadow-smtransition-all duration-300 overflow-hidden`}
              >
                <Link
                  href={`/products/${item?._id}`}
                  className="block relative"
                >
                  <Image
                    src={item?.image}
                    alt="product-image"
                    width={300}
                    height={300}
                    loading="lazy"
                    className="rounded-t-2xl object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="px-4 py-3">
                  <p className="text-lg font-sans font-semibold text-neutral-900 leading-snug line-clamp-2">
                    {item?.title}
                  </p>
                  <span className="block mt-1 text-base text-neutral-600 font-light">
                    ${item?.price}
                  </span>
                </div>

                <div className="px-4 flex items-center w-full justify-between py-2">
                  <p className="bg-gray-50 text-sm text-gray-600 ">
                    {GetTrueDate(item?.createdAt as string)}
                  </p>

                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Edit size={25} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem
                        className="flex items-center gap-2"
                        onClick={() => {
                          setSelectedProduct(item);
                          form.reset({
                            title: item.title,
                            description: item.description,
                            price: item.price,
                            qty: item.qty,
                            category: item.category,
                            SubCategory: item.subCategory || "",
                          });
                          setIsUpdateDialogOpen(true);
                        }}
                      >
                        <Image
                          src="/icons/edit.svg"
                          width={30}
                          height={30}
                          loading="lazy"
                          alt="editicon"
                        />{" "}
                        Update
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="cursor-pointer"
                        onClick={() => DeleteProduct(item?._id)}
                      >
                        <Image
                          src="/icons/delete.svg"
                          width={30}
                          height={30}
                          loading="lazy"
                          alt="deleteicon"
                        />{" "}
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Page