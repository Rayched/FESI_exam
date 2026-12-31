"use client";

import Button from "@/app/_lib/_components/Button";
import ModalButton from "../../(modal)/Button";

export const ModalTitle = ({children}: {children: React.ReactNode}) => {
  return (
    <h2 className="text-xl font-bold">{children}</h2>
  );
};

export const ModalFooter = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="mt-6 flex justify-end gap-2">{children}</div>
  );
}

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function Modal({open,children, onClose}: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-96 rounded-xl bg-white p-6">
        {children}
      </div>
    </div>
  );
}
