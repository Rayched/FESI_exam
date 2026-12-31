"use client";

import Button from "@/app/_lib/_components/Button";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  inputLabel?: string;
  submitLabel: string;
  cancelLabel?: string;
  onSubmit: () => void;
};

export function Modal({
  open,
  onClose,
  title,
  description,
  inputLabel,
  submitLabel,
  cancelLabel,
  onSubmit,
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-96 rounded-xl bg-white p-6">
        <h2 className="text-xl font-bold">{title}</h2>
        {description && <p className="mt-2">{description}</p>}
        {inputLabel && (
          <label className="mt-4 block text-sm">
            {inputLabel}
            <input className="mt-1 w-full rounded-md border border-border px-3 py-2" />
          </label>
        )}
        <div className="mt-6 flex justify-end gap-2">
          {cancelLabel && (
            <Button variant="outline" onClick={onClose}>
              {cancelLabel}
            </Button>
          )}
          <Button variant="primary" onClick={onSubmit}>{submitLabel}</Button>
        </div>
      </div>
    </div>
  );
}
