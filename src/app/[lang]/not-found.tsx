import React from "react";
import Link from "next/link";
import { Home } from "lucide-react";

export default function LocalizedNotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <div className="border border-gray-200 bg-white p-8 sm:p-12 shadow-xs">
        <span className="text-4xl sm:text-5xl font-black text-brand-primary tracking-tight">
          404
        </span>

        {/* Gujarati Notice */}
        <div className="mt-4 border-b border-gray-200 pb-6">
          <h1 className="text-xl sm:text-2xl font-bold font-serif text-gray-900">
            આ પાનું મળ્યું નથી
          </h1>
          <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">
            તમે જે સાપ્તાહિક અહેવાલ અથવા વિભાગ શોધી રહ્યા છો તે કદાચ ખસેડવામાં આવ્યો છે અથવા ઉપલબ્ધ નથી.
          </p>
        </div>

        {/* English Notice */}
        <div className="mt-6">
          <h2 className="text-lg font-bold text-gray-800">
            Page Not Found
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
            The requested page or article could not be located in the Janmabhoomi Pravasi publication.
          </p>
        </div>

        {/* Navigation Recovery Options */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/gu"
            className="inline-flex items-center gap-2 bg-brand-primary px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-brand-accent transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>મુખ્ય પૃષ્ઠ (Home)</span>
          </Link>

          <Link
            href="/gu/latest"
            className="inline-flex items-center gap-2 border border-brand-primary bg-[#FAF8F3] px-4 py-2.5 text-xs sm:text-sm font-bold text-brand-primary hover:bg-blue-50 transition-colors"
          >
            <span>તાજા સમાચાર (Latest)</span>
          </Link>

          <Link
            href="/gu/epaper"
            className="inline-flex items-center gap-2 border border-gray-300 bg-gray-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <span>ઈ-પેપર (E-Paper)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
