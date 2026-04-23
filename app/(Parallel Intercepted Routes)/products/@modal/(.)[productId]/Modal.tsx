"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

export default function Modal({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    // Open the modal on mount
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, []);

  // Called by buttons — closes the dialog, which then fires onClose
  const closeModal = () => {
    dialogRef.current?.close();
  };

  // When clicking the backdrop, the click target is the <dialog> element itself
  const onBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) closeModal();
  };

  // Called by the native dialog `onClose` event (fires after dialog is closed)
  const onDialogClose = () => {
    router.back();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onDialogClose}
      onClick={onBackdropClick}
      className="backdrop:bg-black/50 backdrop:backdrop-blur-xs rounded-lg p-0 shadow-2xl m-auto"
    >
      <div className="relative flex flex-col p-6 border min-w-[300px] max-w-md mx-auto">
        <button
          onClick={closeModal}
          aria-label="Close modal"
          className="text-gray-500 absolute top-2 inset-e-2"
        >
          X
        </button>
        <div>{children}</div>
      </div>
    </dialog>
  );
}
