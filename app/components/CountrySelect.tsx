"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { COUNTRIES, flagEmoji } from "@/app/lib/countries";

/**
 * Searchable country picker. Renders a text box that filters the ISO 3166-1
 * list as you type; selecting an entry stores its 2-letter code in a hidden
 * input named `name` (so the form submits the code, not the display label).
 */
export default function CountrySelect({
  id,
  name,
  required,
  defaultValue,
  placeholder = "Search countries…",
  onChange,
}: {
  id?: string;
  name: string;
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
  /** Fires with the 2-letter code on selection, "" when the choice is cleared. */
  onChange?: (code: string) => void;
}) {
  const initial = defaultValue
    ? COUNTRIES.find((c) => c.code === defaultValue.toUpperCase())
    : undefined;

  const [code, setCode] = useState(initial?.code ?? "");
  const [query, setQuery] = useState(
    initial ? `${initial.name}` : "",
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q,
    );
  }, [query]);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function select(c: { code: string; name: string }) {
    setCode(c.code);
    setQuery(c.name);
    setOpen(false);
    onChange?.(c.code);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, matches.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      if (open && matches[active]) {
        e.preventDefault();
        select(matches[active]);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const flag = flagEmoji(code);

  return (
    <div className="relative">
      {/* Submitted value: the 2-letter code. */}
      <input type="hidden" name={name} value={code} required={required} />
      <div className="relative">
        {flag && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base">
            {flag}
          </span>
        )}
        <input
          id={id}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-required={required}
          aria-activedescendant={
            open && matches[active] ? `${listId}-${matches[active].code}` : undefined
          }
          aria-expanded={open}
          aria-controls={listId}
          autoComplete="off"
          value={query}
          placeholder={placeholder}
          onChange={(e) => {
            setQuery(e.target.value);
            setCode(""); // typing invalidates the prior selection
            onChange?.("");
            setActive(0);
            setOpen(true);
          }}
          onClick={() => setOpen(true)}
          onBlur={() => {
            setOpen(false);
            const typed = query.trim().toLowerCase();
            const exact = COUNTRIES.find((c) => c.name.toLowerCase() === typed);
            if (!code && exact) select(exact);
          }}
          onKeyDown={onKeyDown}
          className="field w-full"
          // Inline style: .form-field input's padding outranks a pl-* utility,
          // which left the flag sitting on top of the text.
          style={flag ? { paddingLeft: "2.25rem" } : undefined}
        />
      </div>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          onMouseDown={(e) => e.preventDefault()}
          className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded border border-rule bg-elevated py-1 text-sm shadow-lg"
        >
          {matches.length === 0 ? (
            <li className="px-3 py-2 text-muted">No match</li>
          ) : (
            matches.map((c, i) => (
              <li
                key={c.code}
                id={`${listId}-${c.code}`}
                role="option"
                aria-selected={c.code === code}
                onMouseEnter={() => setActive(i)}
                onClick={() => select(c)}
                className={`flex cursor-pointer items-center gap-2 px-3 py-1.5 ${
                  i === active ? "bg-rule/40" : ""
                } ${c.code === code ? "font-medium" : ""}`}
              >
                <span aria-hidden="true">{flagEmoji(c.code)}</span>
                <span className="flex-1">{c.name}</span>
                <span className="text-muted">{c.code}</span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
