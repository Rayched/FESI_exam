"use client";

import { ModalContext } from "@/app/_context/ModalContext";
import ModalButton from "../../(modal)/Button";
import { useContext } from "react";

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

export function ModalCloseBtn(){
  const onClose = useContext(ModalContext);

  if(!onClose) throw new Error("This Button can use in <Modal />");
  
  return (
    <ModalButton variant="outline" onClick={onClose}>
      취소
    </ModalButton>
  );
}

export function Modal({open,children, onClose}: ModalProps) {
  if (!open) return null;
  return (
    <ModalContext value={onClose}>
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <div className="w-96 rounded-xl bg-white p-6">
          {children}
        </div>
      </div>
    </ModalContext>
  );
}
