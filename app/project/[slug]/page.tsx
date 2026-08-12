import Image from "next/image";
import { notFound } from "next/navigation";
import {
  MapPin,
  Phone,
  Star,
  CheckCircle,
  Home,
  Landmark,
  IndianRupee,
} from "lucide-react";

import BookingButton from "@/components/BookingButton";

interface Property {
  id: number;
  title: string;
  slug: string;
  location: string;
  price: string;
  property_type: string;
  description: string;
  featured: boolean;
  status: boolean;
  image: string;

  area?: string;
  possession?: string;

  meta_title?: string;
  meta_description?: string;
  keywords?: string;
}

async function getProject(
  slug: string
): Promise<Property | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/properties/public/${slug}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) return null;

    return res.json();
  } catch {
    return null;
  }
}

export default async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-slate-50">

      {/* HERO */}

      <section className="relative h-[85vh] min-h-[650px] overflow-hidden">

        <Image
          src={
            project.image
              ? `${process.env.NEXT_PUBLIC_API_URL}${project.image}`
              : "/placeholder-property.jpg"
          }
          alt={project.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />

        <div className="absolute inset-0 flex items-center">

          <div className="max-w-7xl mx-auto px-6 w-full">

            <div className="flex flex-wrap gap-3 mb-6">

              <span className="bg-amber-500 text-white px-5 py-2 rounded-full text-sm font-semibold">
                {project.property_type}
              </span>

              {project.featured && (
                <span className="flex items-center gap-2 bg-white text-amber-600 px-5 py-2 rounded-full font-semibold">
                  <Star size={16} />
                  Featured Property
                </span>
              )}

              {project.status ? (
                <span className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded-full font-semibold">
                  <CheckCircle size={16} />
                  Active
                </span>
              ) : (
                <span className="bg-red-600 text-white px-5 py-2 rounded-full">
                  Sold Out
                </span>
              )}

            </div>

            <h1 className="text-6xl font-black text-white leading-tight max-w-4xl">
              {project.title}
            </h1>

            <div className="flex items-center mt-6 text-white text-xl">

              <MapPin className="mr-3 text-amber-400" />

              {project.location}

            </div>

            <div className="mt-10 flex flex-wrap gap-5">

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl px-8 py-5 border border-white/20">

                <div className="text-white/70 text-sm">
                  Starting Price
                </div>

                <div className="flex items-center text-4xl font-bold text-amber-400">

                  <IndianRupee size={30} />

                  {project.price}

                </div>

              </div>

              {project.area && (
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl px-8 py-5 border border-white/20">

                  <div className="text-white/70 text-sm">
                    Plot Size
                  </div>

                  <div className="text-white text-3xl font-bold">
                    {project.area}
                  </div>

                </div>
              )}

            </div>

            <div className="mt-12 flex flex-wrap gap-5">

              <BookingButton buttonText="Book-Now" />

              <a
                href="https://wa.me/+919773892312"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold"
              >
                WhatsApp Now
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* PROPERTY DETAILS */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-3 gap-10">

            {/* LEFT */}

            <div className="lg:col-span-2">

              <div className="bg-white rounded-3xl shadow-lg p-10">

                <h2 className="text-4xl font-bold">
                  About This Project
                </h2>

                <p className="mt-8 text-gray-600 leading-9 whitespace-pre-line text-lg">
                  {project.description}
                </p>

              </div>

            </div>

            {/* SIDEBAR */}

            <div>

              <div className="sticky top-28 bg-white rounded-3xl shadow-xl border p-8">

                <h3 className="text-2xl font-bold mb-8">
                  Property Information
                </h3>

                <div className="space-y-5">

                  <div className="flex justify-between border-b pb-4">

                    <div className="flex items-center gap-2">

                      <Home size={18} />

                      Type

                    </div>

                    <strong>
                      {project.property_type}
                    </strong>

                  </div>

                  <div className="flex justify-between border-b pb-4">

                    <div className="flex items-center gap-2">

                      <MapPin size={18} />

                      Location

                    </div>

                    <strong>
                      {project.location}
                    </strong>

                  </div>

                  <div className="flex justify-between border-b pb-4">

                    <div className="flex items-center gap-2">

                      <IndianRupee size={18} />

                      Price

                    </div>

                    <strong className="text-amber-600">
                      {project.price}
                    </strong>

                  </div>

                  {project.area && (
                    <div className="flex justify-between border-b pb-4">

                      <span>Area</span>

                      <strong>
                        {project.area}
                      </strong>

                    </div>
                  )}

                  {project.possession && (
                    <div className="flex justify-between border-b pb-4">

                      <div className="flex items-center gap-2">

                        <Landmark size={18} />

                        Possession

                      </div>

                      <strong>
                        {project.possession}
                      </strong>

                    </div>
                  )}

                </div>

                <div className="mt-8">

                  <BookingButton buttonText="Book Now" />

                </div>

                <a
                  href="tel:+919773892312"
                  className="mt-4 flex justify-center items-center gap-2 border-2 border-slate-900 py-4 rounded-xl font-semibold hover:bg-slate-900 hover:text-white transition"
                >
                  <Phone size={18} />
                  Call Now
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>
            {/* PROJECT HIGHLIGHTS */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <span className="inline-block bg-amber-100 text-amber-700 px-5 py-2 rounded-full font-semibold">
              Why Invest?
            </span>

            <h2 className="mt-5 text-4xl font-bold text-slate-900">
              Project Highlights
            </h2>

            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              Premium investment opportunity inside India's first Greenfield Smart City.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-slate-50 rounded-3xl p-8 border">

              <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 text-3xl">
                🏙️
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Smart City
              </h3>

              <p className="mt-3 text-gray-600">
                Located inside Dholera Smart City with world-class infrastructure.
              </p>

            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border">

              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
                ✈️
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Airport Nearby
              </h3>

              <p className="mt-3 text-gray-600">
                Close to Dholera International Airport and expressway.
              </p>

            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border">

              <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl">
                📈
              </div>

              <h3 className="mt-6 text-xl font-bold">
                High ROI
              </h3>

              <p className="mt-3 text-gray-600">
                Excellent appreciation potential with long-term investment growth.
              </p>

            </div>

            <div className="bg-slate-50 rounded-3xl p-8 border">

              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center text-3xl">
                🛣️
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Excellent Connectivity
              </h3>

              <p className="mt-3 text-gray-600">
                Connected by highways, metro and industrial corridors.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* AMENITIES */}

      <section className="py-20 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold">
              Premium Amenities
            </h2>

            <p className="mt-4 text-gray-600">
              Designed for comfortable living and secure investment.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              "24×7 Security",
              "Wide Roads",
              "Street Lights",
              "Garden",
              "Children Park",
              "Water Supply",
              "Underground Drainage",
              "Electricity",
              "Commercial Zone",
              "Club House",
              "CCTV Surveillance",
              "Landscaped Garden",
            ].map((item) => (

              <div
                key={item}
                className="bg-white rounded-2xl shadow-sm border p-6 flex items-center gap-4"
              >

                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">

                  ✓

                </div>

                <span className="font-medium">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* GOOGLE MAP */}

     {/* GOOGLE MAP */}

<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold">
        Project Location
      </h2>

      <p className="mt-4 text-gray-600">
        {project.location}
      </p>
    </div>

    <div className="overflow-hidden rounded-3xl shadow-2xl border">

      <iframe
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          project.location
        )}&output=embed`}
        width="100%"
        height="550"
        loading="lazy"
        className="border-0"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />

    </div>

    <div className="flex justify-center mt-6">
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          project.location
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-slate-900 hover:bg-amber-500 text-white px-6 py-3 rounded-xl font-semibold transition"
      >
        <MapPin size={20} />
        Open Location in Google Maps
      </a>
    </div>

  </div>
</section>
      {/* INVESTMENT BENEFITS */}

      <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>

              <h2 className="text-5xl font-bold text-white">

                Why Invest in
                <span className="text-amber-400">
                  {" "}
                  {project.title}
                </span>

              </h2>

              <p className="mt-8 text-slate-300 leading-8">

                This project offers a rare opportunity to invest in one of India's
                fastest-growing smart cities. With modern infrastructure,
                industrial development, excellent connectivity, and government-backed
                planning, it is an ideal choice for both investors and end users.

              </p>

            </div>

            <div className="grid gap-6">

              {[
                "Government Approved Project",
                "Clear Title Documentation",
                "High Appreciation Potential",
                "Easy EMI Options",
                "Excellent Connectivity",
                "Trusted Developer",
              ].map((item) => (

                <div
                  key={item}
                  className="bg-white/10 backdrop-blur rounded-2xl p-6 flex items-center gap-4"
                >

                  <div className="text-green-400 text-2xl">
                    ✓
                  </div>

                  <div className="text-white font-semibold">
                    {item}
                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>
            {/* Premium Features */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <h2 className="text-4xl font-bold text-slate-900">
              Why Invest in {project.title}?
            </h2>

            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
              Experience premium infrastructure, strategic location,
              excellent connectivity, and strong future appreciation in
              one of Dholera Smart City's most promising developments.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="rounded-2xl border p-8 text-center hover:shadow-xl transition">

              <div className="text-5xl mb-4">🏙️</div>

              <h3 className="font-bold text-xl">
                Smart Infrastructure
              </h3>

              <p className="text-gray-600 mt-3">
                Modern planning with world-class infrastructure,
                wide roads and future-ready utilities.
              </p>

            </div>

            <div className="rounded-2xl border p-8 text-center hover:shadow-xl transition">

              <div className="text-5xl mb-4">📈</div>

              <h3 className="font-bold text-xl">
                High Appreciation
              </h3>

              <p className="text-gray-600 mt-3">
                Excellent long-term investment opportunity with
                continuously increasing land value.
              </p>

            </div>

            <div className="rounded-2xl border p-8 text-center hover:shadow-xl transition">

              <div className="text-5xl mb-4">✈️</div>

              <h3 className="font-bold text-xl">
                Excellent Connectivity
              </h3>

              <p className="text-gray-600 mt-3">
                Close to Airport, Expressway,
                Metro and Industrial Corridor.
              </p>

            </div>

            <div className="rounded-2xl border p-8 text-center hover:shadow-xl transition">

              <div className="text-5xl mb-4">🏡</div>

              <h3 className="font-bold text-xl">
                Secure Investment
              </h3>

              <p className="text-gray-600 mt-3">
                Government-backed smart city development with
                transparent documentation.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Bottom CTA */}

      <section className="bg-slate-900 py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <span className="inline-flex bg-amber-500 text-white px-4 py-2 rounded-full font-semibold mb-6">
            Limited Inventory Available
          </span>

          <h2 className="text-5xl font-bold text-white">
            Invest in{" "}
            <span className="text-amber-400">
              {project.title}
            </span>
          </h2>

          <p className="text-slate-300 mt-6 text-lg max-w-3xl mx-auto">
            Book site today and discover why investors
            are choosing Vision-Dholera Smart City for exceptional returns.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">

            <BookingButton
              buttonText="Book-Now"
            />

            <a
              href="https://wa.me/919773892312"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition"
            >
              WhatsApp Now
            </a>

            <a
              href="tel:+919773892312"
              className="px-8 py-4 rounded-xl border border-white text-white hover:bg-white hover:text-slate-900 transition font-semibold"
            >
              Call Now
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}