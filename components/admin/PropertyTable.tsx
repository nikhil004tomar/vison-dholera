"use client";

import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  image?: string;
  status: boolean;
}

interface Props {
  properties: Property[];
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

export default function PropertyTable({
  properties,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow border overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-4 text-left">Image</th>
            <th className="p-4 text-left">Title</th>
            <th className="p-4 text-left">Location</th>
            <th className="p-4 text-left">Price</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {properties.map((property) => (
            <tr key={property.id} className="border-t">
              <td className="p-4">
                <Image
                  src={
                    property.image
                      ? `http://127.0.0.1:8000${property.image}`
                      : "/placeholder-property.jpg"
                  }
                  alt={property.title}
                  width={70}
                  height={50}
                  className="rounded-lg object-cover"
                />
              </td>

              <td className="p-4 font-medium">{property.title}</td>

              <td className="p-4">{property.location}</td>

              <td className="p-4">{property.price}</td>

              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    property.status
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {property.status ? "Active" : "Inactive"}
                </span>
              </td>

              <td className="p-4">
                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => onEdit(property.id)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => onDelete(property.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {properties.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="text-center py-8 text-gray-500"
              >
                No properties found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}