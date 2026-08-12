"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const router = useRouter();

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await api.post("/api/auth/login", form);

    console.log("Login Response:", res.data);

    if (!res.data.access_token) {
      alert("No access token received from the server.");
      return;
    }

    // Save token
    localStorage.setItem("token", res.data.access_token);

    // Save admin info
    localStorage.setItem("admin", JSON.stringify(res.data.admin));

    console.log("Saved Token:", localStorage.getItem("token"));

    // Redirect
    router.push("/admin/dashboard");

  } catch (error: any) {
    console.error("Login Error:", error);

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);

      alert(error.response.data.detail || "Login failed");
    } else {
      alert("Cannot connect to the backend.");
    }
  }
};

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-700 to-sky-500 text-white text-center p-8">

        <div className="w-20 h-20 rounded-full bg-white/20 mx-auto flex items-center justify-center text-3xl font-bold">

          HR

        </div>

        <h1 className="text-3xl font-bold mt-5">
          Vision Dholera
        </h1>

        <p className="mt-2 text-blue-100">
          Admin Dashboard Login
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="p-8 space-y-6"
      >

        {/* Email */}

        <div>

          <label className="text-sm font-medium">
            Email
          </label>

          <div className="mt-2 relative">

            <Mail
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@example.com"
              className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />

          </div>

        </div>

        {/* Password */}

        <div>

          <label className="text-sm font-medium">
            Password
          </label>

          <div className="mt-2 relative">

            <Lock
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="********"
              className="w-full pl-12 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-3.5 text-gray-500"
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

        </div>

        {/* Remember */}

        <div className="flex items-center justify-between text-sm">

          <label className="flex items-center gap-2">

            <input type="checkbox" />

            Remember Me

          </label>

          <button
            type="button"
            className="text-blue-600 hover:underline"
          >
            Forgot Password?
          </button>

        </div>

        {/* Button */}

        <button
          className="w-full bg-blue-700 hover:bg-blue-800 transition text-white font-semibold py-3 rounded-xl"
        >
          Login
        </button>

      </form>

    </div>
  );
}