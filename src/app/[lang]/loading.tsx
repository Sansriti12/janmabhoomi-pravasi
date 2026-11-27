import React from "react";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-pulse">
      <div className="h-8 w-64 rounded bg-gray-200" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-96 rounded bg-gray-200" />
        <div className="lg:col-span-4 space-y-4">
          <div className="h-44 rounded bg-gray-200" />
          <div className="h-44 rounded bg-gray-200" />
        </div>
      </div>
    </div>
  );
}
