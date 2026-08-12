import api from "./api";

export interface Property {
  id: number;
  title: string;
  slug: string;
  location: string;
  price: string;
  property_type: string;
  description: string;
  featured: boolean;
  status: boolean;
  image?: string | null;
}

// Get all properties
export async function getProperties() {
  const res = await api.get("/api/properties/");
  return res.data;
}

// Get single property
export async function getProperty(id: number) {
  const res = await api.get(`/api/properties/${id}`);
  return res.data;
}

// Create property
export async function createProperty(data: any) {
  const res = await api.post("/api/properties/", data);
  return res.data;
}

// Update property
export async function updateProperty(id: number, data: any) {
  const res = await api.put(`/api/properties/${id}`, data);
  return res.data;
}

// Delete property
export async function deleteProperty(id: number) {
  const res = await api.delete(`/api/properties/${id}`);
  return res.data;
}

// Upload property image
export async function uploadPropertyImage(
  id: number,
  file: File
) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await api.post(
    `/api/properties/${id}/image`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
}