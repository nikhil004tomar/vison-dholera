"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import PropertyForm from "@/components/admin/PropertyForm";
import {
  getProperty,
  updateProperty,
  uploadPropertyImage,
} from "@/lib/property";

export default function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();

  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProperty() {
      try {
        const data = await getProperty(Number(params.id));
        setProperty(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadProperty();
  }, [params.id]);

  async function handleUpdate(data: any, image?: File) {
    try {
      await updateProperty(Number(params.id), data);

      if (image) {
        await uploadPropertyImage(Number(params.id), image);
      }

      alert("Property updated successfully!");

      router.push("/admin/properties");
    } catch (error) {
      console.error(error);
      alert("Failed to update property.");
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        Loading...
      </div>
    );
  }

  if (!property) {
    return (
      <div className="p-8 text-red-600">
        Property not found.
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Edit Property
      </h1>

      <PropertyForm
        initialData={property}
        onSubmit={handleUpdate}
      />
    </div>
  );
}