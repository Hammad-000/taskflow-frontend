
"use client";

import { ArrowLeft } from "lucide-react";

export default function GoBackButton() {
  return (
    <button
      onClick={() => window.history.back()}
      className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition hover:bg-muted"
    >
      <ArrowLeft className="h-4 w-4" />
      Go Back
    </button>
  );
}
