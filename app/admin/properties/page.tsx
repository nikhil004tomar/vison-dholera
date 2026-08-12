"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import PropertyTable from "@/components/admin/PropertyTable";
import {
  getProperties,
  deleteProperty,
} from "@/lib/property";

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  image?: string;
  status: boolean;
}

export default function PropertiesPage() {
  const router = useRouter();

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProperties() {
    try {
      const data = await getProperties();
      setProperties(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProperties();
  }, []);

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Delete this property?"
    );

    if (!confirmed) return;

    await deleteProperty(id);

    loadProperties();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">
          Properties
        </h1>

        <button
          onClick={() =>
            router.push("/admin/properties/new")
          }
          className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          + Add Property
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <PropertyTable
          properties={properties}
          onDelete={handleDelete}
          onEdit={(id) =>
            router.push(`/admin/properties/${id}/edit`)
          }
        />
      )}
    </div>
  );
}