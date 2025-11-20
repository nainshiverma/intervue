// app/sign-in/page.jsx
import React from "react";
import { SignIn } from "@clerk/nextjs";


export default function Page() {
  return (
    <section className="min-h-screen bg-white text-slate-900">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">

        {/* LEFT SIDE */}
        <aside className="relative h-44 bg-slate-900 lg:col-span-5 lg:h-auto xl:col-span-6">
          <img
            className="absolute inset-0 h-full w-full object-cover opacity-80"
            src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg"
            alt="Decorative background"
          />

          <div className="relative hidden lg:flex lg:flex-col lg:items-start lg:justify-end lg:p-12">
            <a className="mb-6 inline-block text-white" href="#" aria-label="Home">
              
              <svg
                width="67px"
                height="67px"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>

                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="#CCCCCC"
                  strokeWidth="0.8"
                ></g>

                <g id="SVGRepo_iconCarrier">
                  <path
                    d="M97.8357 54.6682C177.199 59.5311..."
                    stroke="#ffffff"
                    strokeOpacity="0.9"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </a>

            <div className="max-w-xs text-white">
              <h2 className="mb-2 text-2xl font-semibold">MOCKER AI</h2>
              <p className="text-sm opacity-90">
                Mocker.ai is your ultimate interview preparation platform powered by AI.
                Practice real interview scenarios and receive instant feedback to help you get hired faster.
              </p>
            </div>

          </div>
        </aside>

        {/* RIGHT: CLERK SIGN-IN */}
        <main className="flex items-center justify-center p-6 sm:p-12 lg:col-span-7 xl:col-span-6">
          <div className="w-full max-w-md">
            <header className="mb-6">
              <h1 className="text-2xl font-bold">Sign in to your account</h1>
              <p className="mt-1 text-sm text-slate-600">
                Use Clerk authentication below.
              </p>
            </header>

            <SignIn
            
              appearance={{
                elements: {
                  card: "shadow-none border border-gray-200 rounded-xl",
                },
              }}
            />

            <footer className="mt-8 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} Your Company. All rights reserved.
            </footer>
          </div>
        </main>

      </div>
    </section>
  );
}
