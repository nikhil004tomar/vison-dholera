"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface Props {
  initialData?: any;
  onSubmit: (
    data: any,
    image?: File
  ) => Promise<void>;
}

export default function PropertyForm({
  initialData,
  onSubmit,
}: Props) {
  const [image, setImage] = useState<File>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      location: "",
      price: "",
      property_type: "Residential",
      description: "",
      featured: false,
      status: true,
      ...initialData,
    },
  });

  return (
    <form
      onSubmit={handleSubmit((data) =>
        onSubmit(data, image)
      )}
      className="bg-white rounded-xl shadow border p-8 space-y-6"
    >
      {/* Title */}
      <div>
        <label className="block mb-2 font-medium">
          Property Title
        </label>

        <input
          {...register("title", {
            required: "Title is required",
          })}
          className="w-full border rounded-lg p-3"
        />

        {errors.title && (
          <p className="text-red-500 text-sm">
            {String(errors.title.message)}
          </p>
        )}
      </div>

      {/* Location & Price */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-medium">
            Location
          </label>

          <input
            {...register("location", {
              required: true,
            })}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Price
          </label>

          <input
            {...register("price", {
              required: true,
            })}
            className="w-full border rounded-lg p-3"
          />
        </div>
      </div>

      {/* Property Type */}
      <div>
        <label className="block mb-2 font-medium">
          Property Type
        </label>

        <select
          {...register("property_type")}
          className="w-full border rounded-lg p-3"
        >
          <option value="Residential">
            Residential
          </option>

          <option value="Commercial">
            Commercial
          </option>

          <option value="Industrial">
            Industrial
          </option>

          <option value="Agricultural">
            Agricultural
          </option>
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="block mb-2 font-medium">
          Description
        </label>

        <textarea
          rows={5}
          {...register("description", {
            required: true,
          })}
          className="w-full border rounded-lg p-3"
        />
      </div>

      {/* Checkboxes */}
      <div className="flex gap-8">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            {...register("featured")}
          />
          Featured Property
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            defaultChecked
            {...register("status")}
          />
          Active
        </label>
      </div>

      {/* Image */}
      <div>
        <label className="block mb-2 font-medium">
          Property Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setImage(e.target.files?.[0])
          }
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition disabled:opacity-50"
      >
        {isSubmitting
          ? "Saving..."
          : "Save Property"}
      </button>
    </form>
  );
}