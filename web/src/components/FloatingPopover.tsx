import React, { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface FloatingPopoverProps {
  anchorRef: React.RefObject<HTMLElement | null>;
  owner: string;
  preferSide?: "top" | "bottom" | "right";
  align?: "start" | "end";
  offset?: number;
  className?: string;
  style?: React.CSSProperties;
  role?: string;
  ariaLabel?: string;
  onMouseLeave?: React.MouseEventHandler<HTMLDivElement>;
  children: React.ReactNode;
}

export const FloatingPopover: React.FC<FloatingPopoverProps> = ({
  anchorRef,
  owner,
  preferSide = "top",
  align = "start",
  offset = 8,
  className,
  style,
  role,
  ariaLabel,
  onMouseLeave,
  children,
}) => {
  const popRef = useRef<HTMLDivElement | null>(null);
  const [posStyle, setPosStyle] = useState<React.CSSProperties>({
    position: "fixed",
    zIndex: preferSide === "right" ? 210 : 200,
    left: 0,
    top: 0,
    visibility: "hidden",
  });

  useLayoutEffect(() => {
    const updatePosition = () => {
      const anchorEl = anchorRef.current;
      const popEl = popRef.current;
      if (!anchorEl || !popEl) return;

      const anchor = anchorEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 12;
      const gap = offset;

      const popWidth = popEl.offsetWidth || 260;
      const naturalHeight = Math.max(popEl.scrollHeight, popEl.offsetHeight) || 240;

      if (preferSide === "right") {
        let left = anchor.right + 6;
        if (left + popWidth > vw - margin) {
          left = anchor.left - 6 - popWidth;
        }
        left = Math.max(margin, Math.min(left, vw - popWidth - margin));

        const maxHeight = Math.max(160, vh - margin * 2);
        const renderedHeight = Math.min(naturalHeight, maxHeight);
        const top = Math.max(margin, Math.min(anchor.top - 6, vh - renderedHeight - margin));

        setPosStyle({
          position: "fixed",
          zIndex: 210,
          left,
          top,
          bottom: "auto",
          maxHeight,
          visibility: "visible",
        });
        return;
      }

      const spaceAbove = anchor.top - margin - gap;
      const spaceBelow = vh - anchor.bottom - margin - gap;

      let side: "top" | "bottom" = preferSide;
      if (preferSide === "bottom") {
        side = spaceBelow >= Math.min(naturalHeight, 220) || spaceBelow >= spaceAbove ? "bottom" : "top";
      } else {
        side = spaceAbove >= naturalHeight || spaceAbove >= spaceBelow ? "top" : "bottom";
      }

      const rawLeft = align === "end" ? anchor.right - popWidth : anchor.left;
      const left = Math.max(margin, Math.min(rawLeft, vw - popWidth - margin));

      if (side === "bottom") {
        const top = Math.max(margin, anchor.bottom + gap);
        const maxHeight = Math.max(160, vh - top - margin);
        setPosStyle({
          position: "fixed",
          zIndex: 200,
          left,
          top,
          bottom: "auto",
          maxHeight,
          visibility: "visible",
        });
      } else {
        const bottom = Math.max(margin, vh - anchor.top + gap);
        const maxHeight = Math.max(160, vh - bottom - margin);
        setPosStyle({
          position: "fixed",
          zIndex: 200,
          left,
          top: "auto",
          bottom,
          maxHeight,
          visibility: "visible",
        });
      }
    };

    updatePosition();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && popRef.current) {
      ro = new ResizeObserver(() => updatePosition());
      ro.observe(popRef.current);
    }
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [anchorRef, preferSide, align, offset]);

  return createPortal(
    <div
      ref={popRef}
      data-reins-floating="true"
      data-reins-owner={owner}
      className={className}
      style={{ ...style, ...posStyle }}
      role={role}
      aria-label={ariaLabel}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>,
    document.body
  );
};
