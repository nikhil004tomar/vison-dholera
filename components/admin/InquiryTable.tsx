"use client";

import {
  CheckCircle,
  Trash2,
} from "lucide-react";

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: string;
  created_at: string;
}

interface Props {
  inquiries: Inquiry[];
  onDelete(id: number): void;
  onStatus(id: number): void;
}

export default function InquiryTable({
  inquiries,
  onDelete,
  onStatus,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4 text-left">Name</th>

            <th className="p-4 text-left">Phone</th>

            <th className="p-4 text-left">Email</th>

            <th className="p-4 text-left">Status</th>

            <th className="p-4 text-left">Date</th>

            <th className="p-4 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {inquiries.map((item) => (

            <tr
              key={item.id}
              className="border-t"
            >

              <td className="p-4">
                {item.name}
              </td>

              <td className="p-4">
                {item.phone}
              </td>

              <td className="p-4">
                {item.email}
              </td>

              <td className="p-4">

                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    item.status === "New"
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {item.status}
                </span>

              </td>

              <td className="p-4">
                {new Date(
                  item.created_at
                ).toLocaleDateString()}
              </td>

              <td className="p-4">

                <div className="flex justify-center gap-3">

                  <button
                    onClick={() =>
                      onStatus(item.id)
                    }
                    className="text-green-600"
                  >
                    <CheckCircle />
                  </button>

                  <button
                    onClick={() =>
                      onDelete(item.id)
                    }
                    className="text-red-600"
                  >
                    <Trash2 />
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}