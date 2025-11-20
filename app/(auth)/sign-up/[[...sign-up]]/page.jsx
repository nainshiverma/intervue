// app/sign-up/page.jsx
import React from "react";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <section className="min-h-screen bg-white text-slate-900">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">
        
        {/* Left Section - Same as Sign-In */}
        <aside className="relative h-44 bg-slate-900 lg:col-span-5 lg:h-auto xl:col-span-6">

          <div className="relative hidden lg:flex lg:flex-col lg:items-start lg:justify-end lg:p-12">
            <a className="mb-6 inline-block text-white" href="#" aria-label="Home">
              {/* Put your logo SVG here (same as sign-in page) */}
              <svg width="67" height="67" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <path d="M97.8357 54.6682C177.199 59.5311..." stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
                {/* (rest of your paths omitted for brevity) */}
              </svg>
            </a>

            <div className="max-w-xs text-white">
              <h2 className="mb-2 text-2xl font-semibold">MOCKER AI</h2>
              <p className="text-sm opacity-90">
                Mocker.ai helps you practice interviews with AI — improve communication, body
                language, and confidence to land your dream job.
              </p>
            </div>
          </div>
        </aside>

        {/* Right Section - Clerk Sign-Up */}
        <main className="flex items-center justify-center p-6 sm:p-12 lg:col-span-7 xl:col-span-6">
          <div className="w-full max-w-md">
            <header className="mb-6">
              <h1 className="text-2xl font-bold">Create your account</h1>
              <p className="mt-1 text-sm text-slate-600">Use Clerk sign-up below.</p>
            </header>

            <SignUp
              appearance={{
                elements: {
                  card: "shadow-none border border-gray-200 rounded-xl",
                },
              }}
            />

            <footer className="mt-8 text-center text-xs text-slate-400">
              <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
            </footer>
          </div>
        </main>

      </div>
    </section>
  );
}
