"use client";

import { useEffect, useState } from "react";
import { Modal, ModalFooter, ModalTitle } from "../_components/(productlist)/organisms/modal";
import Button from "@/app/_lib/_components/Button";
import ModalButton from "../_components/(modal)/Button";

export default function ModalPage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    console.log(open);
  }, [open]);

  return (
    <main className="flex h-screen items-center justify-center">
      <ModalButton onClick={() => setOpen(true)}>이름 바꾸기</ModalButton>
      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalTitle>이름 바꾸기</ModalTitle>
          <label className="mt-4 block text-sm">
            새 이름
            <input className="mt-1 w-full rounded-md border border-btn_border px-3 py-2 outline-brand" />
          </label>
        <ModalFooter>
          <ModalButton variant="primary" onClick={() => setOpen(false)}>저장</ModalButton>
          <ModalButton variant="outline" onClick={() => setOpen(false)}>취소</ModalButton>
        </ModalFooter>
      </Modal>
    </main>
  );
}

/**
 * title="이름 바꾸기"
        inputLabel="새 이름"
        submitLabel="저장"
        cancelLabel="취소"
 */