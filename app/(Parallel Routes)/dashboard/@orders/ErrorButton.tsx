"use client";
import { useState } from "react";

export default function ErrorButton() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    // This happens during RENDER, so error.tsx will catch it
    throw new Error("Orders Error");
  }

  return (
    <button
      onClick={() => setShouldError(true)}
      className="cursor-pointer text-sm text-red-400"
    >
      Trigger Error
    </button>
  );
}
