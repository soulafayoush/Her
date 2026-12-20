"use client";

import { Trash2 } from "lucide-react";

/** Submit button for a delete <form action={serverAction}> with a native confirmation */
export function DeleteButton({ label, confirmMessage }: { label: string; confirmMessage: string }) {
  return (
    <button
      type="submit"
      aria-label={label}
      title={label}
      onClick={(e) => {
        if (!window.confirm(confirmMessage)) e.preventDefault();
      }}
      className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center hover:bg-red-100 transition-colors"
    >
      <Trash2 className="w-4 h-4 text-red-500" />
    </button>
  );
}
