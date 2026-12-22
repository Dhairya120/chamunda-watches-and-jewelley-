import { RefObject, useEffect, useRef } from "react";

/**
 * Handles Escape-key dismissal, background body scroll locking,
 * and optional delayed focus when an animated overlay opens.
 */
export function useOverlayBehavior(
  isOpen: boolean,
  onClose: () => void,
  focusRef?: RefObject<HTMLElement | null>
) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    const focusTimer = focusRef
      ? window.setTimeout(() => {
          focusRef.current?.focus({ preventScroll: true });
        }, 90)
      : undefined;

    return () => {
      if (focusTimer !== undefined) {
        window.clearTimeout(focusTimer);
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, focusRef]);
}
