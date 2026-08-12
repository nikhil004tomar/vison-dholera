"use client";

import { useRouter } from "next/navigation";
import PropertyForm from "@/components/admin/PropertyForm";
import {
  createProperty,
  uploadPropertyImage,
} from "@/lib/property";

export default function NewPropertyPage() {
  const router = useRouter();

  async function handleCreate(
    data: any,
    image?: File
  ) {
    try {
      // Generate slug automatically
      const payload = {
        ...data,
        slug: data.title
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-")
          .replace(/[^\w-]+/g, ""),

        featured: data.featured ?? false,
        status: data.status ?? true,
      };

      const property = await createProperty(payload);

      if (image) {
        await uploadPropertyImage(property.id, image);
      }

      alert("Property created successfully!");

      router.push("/admin/properties");
    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.detail ||
          "Failed to create property."
      );
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Add Property
      </h1>

      <PropertyForm onSubmit={handleCreate} />
    </div>
  );
}