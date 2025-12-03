// "use client";

// import { useUser } from "@clerk/nextjs";
// import Link from "next/link";
// import Image from "next/image";

// export default function Home() {
//   const { user, isLoaded } = useUser();

//   if (!isLoaded) return null;

//   return (
//     <section className="relative min-h-screen flex items-center justify-center">
      
//       {/* Background Image */}
//       <img
//         src="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg"
//         className="absolute inset-0 w-full h-full object-cover opacity-80"
//         alt="Background"
//       />

//       {/* Dark overlay */}
//       <div className="absolute inset-0 bg-black/50" />

//       {/* Content */}
//       <div className="relative z-10 text-center text-white space-y-6">
//         <h1 className="text-4xl font-bold">MOCKER AI</h1>
//         <p className="text-lg opacity-90 max-w-xl mx-auto">
//           AI-powered mock interview trainer to help you get hired faster.
//         </p>

//         {/* Buttons */}
//         <div className="flex gap-4 justify-center mt-4">

//           {/* SIGN IN */}
//           <Link
//             href="/sign-in"
//             className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
//           >
//             Sign In
//           </Link>

//           {/* SIGN UP */}
//           <Link
//             href="/sign-up"
//             className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
//           >
//             Sign Up
//           </Link>

//           {/* DASHBOARD */}
//           <Link
//             href={user ? "/dashboard" : "/sign-in"}
//             className="bg-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
//           >
//             Dashboard
//           </Link>

//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null;

  return (
    <>

      {/* ===================== HERO SECTION ===================== */}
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
            <Link
              href="/sign-in"
              className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-blue-900"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-blue-900"
            >
              Sign Up
            </Link>

            <Link
              href={user ? "/dashboard" : "/sign-in"}
              className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-blue-900"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS SECTION ===================== */}
      <section className="py-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-3">How it Works?</h2>
        <p className="text-center text-gray-600 mb-12">
          Give mock interview in just 4 simple easy steps
        </p>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">

          {/* Card 1 */}
          <div className="p-8 bg-white shadow-xl rounded-xl text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">
              Set Your Interview Goal
            </h3>
            <p className="text-gray-600">
              Describe your dream job or the position you're aiming for — the AI will guide you with customized questions to help you succeed.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 bg-white shadow-xl rounded-xl text-center">
            <div className="text-4xl mb-4">✏️</div>
            <h3 className="text-xl font-semibold mb-2">Customize Your Interview Flow</h3>
            <p className="text-gray-600">
              Fine-tune your mock interview by adjusting the question style, difficulty level, and skill focus.Personalize each session to match the exact role you’re preparing for.
              Shape the interview flow so the AI challenges you the way a real interviewer would.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 bg-white shadow-xl rounded-xl text-center">
            <div className="text-4xl mb-4">🔗</div>
            <h3 className="text-xl font-semibold mb-2">
              Share & Start Accepting Responses
            </h3>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Ex et quo possimus adipisci distinctio alias voluptatum blanditiis laudantium.
            </p>
          </div>

          {/* Card 4 */}
          <div className="p-8 bg-white shadow-xl rounded-xl text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">
              Full Evaluation System
            </h3>
            <p className="text-gray-600">
              Detailed Evaluation After Every Attempt

              The AI analyzes your responses, provides ratings, and highlights areas to improve.
              You’ll also receive example answers so you know exactly how to respond next time.
              A complete feedback loop designed to help you grow faster.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
