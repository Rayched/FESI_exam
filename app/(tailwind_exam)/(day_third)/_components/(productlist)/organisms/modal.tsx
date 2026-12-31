"use client";

import { ModalContext } from "@/app/(tailwind_exam)/_context/ModalContext";
import ModalButton from "../../(modal)/Button";
import { useContext, useLayoutEffect, useRef } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const ModalTitle = ({children}: {children: React.ReactNode}) => {
  return (
    <h2 className="text-xl font-bold">{children}</h2>
  );
};

export const ModalContents = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="flex flex-col gap-2">
      {children}
    </div>
  );
};

export const ModalFooter = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="mt-6 flex justify-end gap-2">{children}</div>
  );
}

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
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if(!open) return;
  }, [open]);

  if (!open) return null;
  return (
    <ModalContext value={onClose}>
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <div className="w-96 h-64 rounded-xl bg-white p-6">
          {children}
        </div>
      </div>
    </ModalContext>
  );
}
