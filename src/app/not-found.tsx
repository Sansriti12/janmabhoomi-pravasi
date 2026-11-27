import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";

export default function RootNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] px-4 py-16 text-center">
      <div className="border border-gray-200 bg-white p-8 sm:p-12 shadow-sm max-w-lg w-full">
        <span className="text-5xl font-black text-[#016BB7]">404</span>
        <h1 className="text-xl font-bold font-serif text-gray-900 mt-4">
          જન્મભૂમિ પ્રવાસી - પાનું મળ્યું નથી
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Page not found. Return to the Janmabhoomi Pravasi homepage.
        </p>
        <div className="mt-6">
          <Link
            href="/gu"
            className="inline-flex items-center gap-2 bg-[#016BB7] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B3558] transition-colors rounded"
          >
            <Home className="w-4 h-4" />
            <span>મુખ્ય પૃષ્ઠ પર જાઓ (Home)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
