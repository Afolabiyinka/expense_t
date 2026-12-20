import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  isCloseDisabled?: boolean;
  maxWidth?: "md" | "lg";
}

export default function Modal({
  open,
  title,
  onClose,
  children,
  isCloseDisabled = false,
  maxWidth = "md",
}: ModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !isCloseDisabled) onClose();
      }}
    >
      <DialogContent
        className={`max-h-[90vh] overflow-y-auto ${
          maxWidth === "lg" ? "sm:max-w-lg" : "sm:max-w-md"
        }`}
        showCloseButton={!isCloseDisabled}
        onEscapeKeyDown={(event) => {
          if (isCloseDisabled) event.preventDefault();
        }}
        onPointerDownOutside={(event) => {
          if (isCloseDisabled) event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
