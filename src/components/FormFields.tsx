"use client";

import { useId, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="block font-mono text-[12px] uppercase tracking-widest text-gray-400">
      {children}
    </span>
  );
}

function FieldChrome({
  label,
  htmlFor,
  focused,
  filled,
  children,
}: {
  label: string;
  htmlFor: string;
  focused: boolean;
  filled: boolean;
  children: ReactNode;
}) {
  const isActive = focused || filled;

  return (
    <div className="relative pt-6">
      {/* Floating Label */}
      <label
        htmlFor={htmlFor}
        className={`pointer-events-none absolute left-0 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isActive
            ? "top-0 translate-y-0 text-[12px] font-mono uppercase tracking-widest text-gray-400"
            : "top-6 translate-y-0 text-lg text-gray-400"
        }`}
      >
        {label}
      </label>

      {children}

      {/* Base underline */}
      <div className="relative h-[1px] w-full bg-gray-200">
        {/* Animated Active Accent underline */}
        <motion.span
          className="absolute inset-y-0 left-0 h-[2px] w-full origin-left bg-black"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{
            type: "tween",
            duration: 0.55,
            ease: [0.34, 1.56, 0.64, 1], // gentle one-time overshoot then settle — the "halka wave" feel
          }}
          style={{ top: "-0.5px" }}
        />
      </div>
    </div>
  );
}

export function TextInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const [focused, setFocused] = useState(false);

  return (
    <FieldChrome label={label} htmlFor={id} focused={focused} filled={value.length > 0}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        /*
          field-input: FieldChrome-এর animated underline নিজেই focus indicator
          হিসেবে কাজ করে, তাই globals.css-এ এই class-এর জন্য default
          focus-visible ring off করা হয়েছে (দ্র. globals.css)।

          border-none, outline-none, focus:ring-0 এবং border-transparent
          চারপাশের সব ডিফল্ট বর্ডার বন্ধ করার জন্য ব্যবহার করা হয়েছে।
        */
        className="field-input w-full border-none border-transparent bg-transparent px-0 py-2 text-lg text-black outline-none focus:border-none focus:outline-none focus:ring-0 shadow-none appearance-none"
      />
    </FieldChrome>
  );
}

export function Textarea({
  label,
  name,
  value,
  onChange,
  rows = 3,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  required?: boolean;
}) {
  const id = useId();
  const [focused, setFocused] = useState(false);

  return (
    <FieldChrome label={label} htmlFor={id} focused={focused} filled={value.length > 0}>
      <textarea
        id={id}
        name={name}
        value={value}
        required={required}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="field-input w-full resize-none border-none border-transparent bg-transparent px-0 py-2 text-lg text-black outline-none focus:border-none focus:outline-none focus:ring-0 shadow-none appearance-none"
      />
    </FieldChrome>
  );
}

export function PillGroup({
  label,
  options,
  selected,
  onChange,
  multiple = false,
}: {
  label: string;
  options: readonly string[];
  selected: string[];
  onChange: (next: string[]) => void;
  multiple?: boolean;
}) {
  function handleClick(option: string) {
    if (multiple) {
      onChange(
        selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option]
      );
    } else {
      onChange([option]);
    }
  }

  return (
    <div role={multiple ? "group" : "radiogroup"} aria-label={label}>
      <FieldLabel>{label}</FieldLabel>
      <div className="mt-4 flex flex-wrap gap-3">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <motion.button
              key={option}
              type="button"
              role={multiple ? undefined : "radio"}
              aria-checked={multiple ? undefined : active}
              aria-pressed={multiple ? active : undefined}
              onClick={() => handleClick(option)}
              whileTap={{ scale: 0.96 }}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                active
                  ? "border-black bg-black text-white"
                  : "border-gray-300 bg-transparent text-black hover:border-black"
              }`}
            >
              {option}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}