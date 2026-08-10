import { useEffect, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
}

function Modal({ isOpen, onClose, children }: ModalProps) {
  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modalEl = modalRef.current;
    if (!modalEl) return;

    if (isOpen) {
      modalEl.showModal();
    } else {
      modalEl.close();
    }
  }, [isOpen]);

  return (
    <dialog ref={modalRef} className="modal">
      {children}
      <button className="modal-close-btn" onClick={onClose}>
        Close
      </button>
    </dialog>
  );
}

export default Modal;
