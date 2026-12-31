"use client";

import { useState } from "react";
import { Modal } from "../_components/(productlist)/organisms/modal";
import Button from "@/app/_lib/_components/Button";

export default function ModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="flex h-screen items-center justify-center">
      <Button variant="primary" onClick={() => setOpen(true)}>이름 바꾸기</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="이름 바꾸기"
        inputLabel="새 이름"
        submitLabel="저장"
        cancelLabel="취소"
        onSubmit={() => setOpen(false)}
      />
    </main>
  );
}
