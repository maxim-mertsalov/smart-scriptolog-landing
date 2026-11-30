"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import s from "./customSelect.module.scss";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface CustomSelectProps<T extends string = string> {
  id?: string;
  ariaLabel?: string;
  value: T;
  options: Array<SelectOption<T>>;
  onChange: (value: T) => void;
  compact?: boolean;
}

/**
 * Safari-proof custom dropdown replacing native `<select>` elements.
 * Supports Escape, click-outside dismissal, and accessible ARIA roles.
 */
export function CustomSelect<T extends string = string>({
  id,
  ariaLabel,
  value,
  options,
  onChange,
  compact = false,
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const activeOption = options.find((opt) => opt.value === value) || options[0];

  function toggleOpen() {
    if (!open && rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 270 && rect.top > spaceBelow);
    }
    setOpen((prev) => !prev);
  }

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`${s.wrapper} ${compact ? s.compact : ""}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`${s.trigger} ${compact ? s.compactTrigger : ""} ${open ? s.open : ""}`}
        onClick={toggleOpen}
      >
        <span>{activeOption?.label}</span>
        <ChevronDown size={compact ? 14 : 16} className={`${s.chevron} ${open ? s.rotated : ""}`} />
      </button>

      {open && (
        <ul role="listbox" className={`${s.menu} ${openUpward ? s.menuUp : ""}`}>
          {options.map((opt) => {
            const selected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`${s.option} ${selected ? s.selected : ""}`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span>{opt.label}</span>
                  {selected && <Check size={14} color="#4ade80" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
