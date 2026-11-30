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
 * Safari-proof, WCAG-accessible custom dropdown with full keyboard support
 * (ArrowUp/ArrowDown/Home/End/Enter/Space/Escape) and automatic upward flip.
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
  const selectedIdx = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );
  const [focusedIdx, setFocusedIdx] = useState(selectedIdx);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const activeOption = options[selectedIdx] || options[0];

  function openMenu() {
    if (rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 270 && rect.top > spaceBelow);
    }
    setFocusedIdx(selectedIdx);
    setOpen(true);
  }

  function toggleOpen() {
    if (open) setOpen(false);
    else openMenu();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIdx((prev) => (prev + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIdx((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      setFocusedIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setFocusedIdx(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const chosen = options[focusedIdx];
      if (chosen) onChange(chosen.value);
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const listId = id ? `${id}-listbox` : undefined;

  return (
    <div ref={rootRef} className={`${s.wrapper} ${compact ? s.compact : ""}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        className={`${s.trigger} ${compact ? s.compactTrigger : ""} ${open ? s.open : ""}`}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
      >
        <span>{activeOption?.label}</span>
        <ChevronDown
          size={compact ? 14 : 16}
          aria-hidden="true"
          className={`${s.chevron} ${open ? s.rotated : ""}`}
        />
      </button>

      {open && (
        <ul id={listId} role="listbox" className={`${s.menu} ${openUpward ? s.menuUp : ""}`}>
          {options.map((opt, idx) => {
            const selected = opt.value === value;
            const focused = idx === focusedIdx;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  className={`${s.option} ${selected || focused ? s.selected : ""}`}
                  onMouseEnter={() => setFocusedIdx(idx)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <span>{opt.label}</span>
                  {selected && <Check size={14} color="#4ade80" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
