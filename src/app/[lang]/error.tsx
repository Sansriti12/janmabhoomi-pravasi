"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw, Home } from "lucide-react";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function LocalizedError({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("Janmabhoomi Pravasi UI Runtime Error:", error);
  }, [error]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="border border-red-200 bg-white p-8 sm:p-12 shadow-xs">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 mb-4">
          <AlertCircle className="h-6 w-6" />
        </div>

        {/* Gujarati Notice */}
        <div className="border-b border-gray-200 pb-5">
          <h1 className="text-xl sm:text-2xl font-bold font-serif text-gray-900">
            કંઈક ભૂલ થઈ છે
          </h1>
          <p className="text-sm text-gray-600 mt-1 leading-relaxed">
            આ પાનું લોડ કરતી વખતે તકનીકી સમસ્યા આવી છે. કૃપા કરીને ફરી પ્રયાસ કરો અથવા હોમ પેજ પર પાછા ફરો.
          </p>
        </div>

        {/* English Notice */}
        <div className="mt-5">
          <h2 className="text-base sm:text-lg font-bold text-gray-800">
            An unexpected error occurred
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
            We encountered a technical issue while rendering this section.
          </p>
        </div>

        {/* Recovery Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 bg-brand-primary px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-brand-accent transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>ફરી પ્રયાસ કરો (Retry)</span>
          </button>

          <Link
            href="/gu"
            className="inline-flex items-center gap-2 border border-gray-300 bg-gray-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>મુખ્ય પૃષ્ઠ (Home)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
