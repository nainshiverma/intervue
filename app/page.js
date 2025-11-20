"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null;

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      
      {/* Background Image */}
      <img
        src="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
        alt="Background"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center text-white space-y-6">
        <h1 className="text-4xl font-bold">MOCKER AI</h1>
        <p className="text-lg opacity-90 max-w-xl mx-auto">
          AI-powered mock interview trainer to help you get hired faster.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center mt-4">

          {/* SIGN IN */}
          <Link
            href="/sign-in"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            Sign In
          </Link>

          {/* SIGN UP */}
          <Link
            href="/sign-up"
            className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Sign Up
          </Link>

          {/* DASHBOARD */}
          <Link
            href={user ? "/dashboard" : "/sign-in"}
            className="bg-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Dashboard
          </Link>

        </div>
      </div>
    </section>
  );
}
