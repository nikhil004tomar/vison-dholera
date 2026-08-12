"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import api from "@/lib/api";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    loadGallery();
  }, []);

  async function loadGallery() {
    try {
      const res = await api.get("/api/gallery/public");
      setImages(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (images.length === 0) return;

    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [images]);

  if (images.length === 0) {
    return (
      <section className="py-20 text-center">
        No Gallery Images
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10">

          <h2 className="text-5xl font-bold">
            Gallery
          </h2>

          <p className="text-gray-500 mt-3">
            Explore Our Projects
          </p>

        </div>

        <div className="relative">

          <Image
            src={`http://127.0.0.1:8000${images[current].image}`}
            alt={images[current].title}
            width={1500}
            height={900}
            className="rounded-3xl h-[600px] object-cover w-full"
          />

          <button
            onClick={() =>
              setCurrent(
                current === 0
                  ? images.length - 1
                  : current - 1
              )
            }
            className="absolute left-5 top-1/2 bg-white p-3 rounded-full"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={() =>
              setCurrent(
                current === images.length - 1
                  ? 0
                  : current + 1
              )
            }
            className="absolute right-5 top-1/2 bg-white p-3 rounded-full"
          >
            <ChevronRight />
          </button>

          <div className="absolute bottom-10 left-10 text-white">

            <h3 className="text-4xl font-bold">
              {images[current].title}
            </h3>

            <p>
              {images[current].description}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}