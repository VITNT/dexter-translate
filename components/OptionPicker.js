"use client";

import { useEffect, useRef, useState } from "react";

export default function OptionPicker({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const picker = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!picker.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current.focus();
  }

  function handleKey(event) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    }
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    setOpen(true);
    requestAnimationFrame(() => {
      if (!picker.current) return;
      const buttons = [...picker.current.querySelectorAll(".language-options button")];
      const index = buttons.indexOf(document.activeElement);
      const down = event.key === "ArrowDown";
      const next = down ? index + 1 : index - 1;
      (buttons[next] ?? buttons.at(down ? 0 : -1))?.focus();
    });
  }

  return (
    <div className="language-picker" ref={picker} onKeyDown={handleKey}>
      <button type="button" className="language-trigger" ref={trigger}
        aria-label={`${label}, ${options[value]}`} aria-expanded={open}
        onClick={() => setOpen(!open)}>
        {options[value]}
        <svg className="language-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="language-options" role="group" aria-label={label}>
          {Object.entries(options).map(([code, name]) => (
            <button type="button" key={code} aria-pressed={value === code}
              onClick={() => { if (value !== code) onChange(code); close(); }}>
              {name}
              {value === code && (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
