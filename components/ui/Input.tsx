"use client";

import {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
  forwardRef,
} from "react";
import clsx from "clsx";

const fieldBase =
  "w-full rounded-xl bg-base border border-surface-border px-4 py-3 text-ink placeholder:text-ink-faint " +
  "focus:border-gold focus:ring-1 focus:ring-gold/50 outline-none transition-colors";

interface FieldWrapperProps {
  label?: string;
  error?: string;
  children: React.ReactNode;
}

export function FieldWrapper({ label, error, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-ink-muted">{label}</label>
      )}
      {children}
      {error && <span className="text-sm text-bad">{error}</span>}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => (
    <FieldWrapper label={label} error={error}>
      <input
        ref={ref}
        className={clsx(fieldBase, error && "border-bad", className)}
        {...props}
      />
    </FieldWrapper>
  )
);
Input.displayName = "Input";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className, ...props }, ref) => (
    <FieldWrapper label={label} error={error}>
      <textarea
        ref={ref}
        className={clsx(fieldBase, "min-h-[96px] resize-y", error && "border-bad", className)}
        {...props}
      />
    </FieldWrapper>
  )
);
TextArea.displayName = "TextArea";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, className, children, ...props }, ref) => (
    <FieldWrapper label={label} error={error}>
      <select
        ref={ref}
        className={clsx(fieldBase, "cursor-pointer", error && "border-bad", className)}
        {...props}
      >
        {children}
      </select>
    </FieldWrapper>
  )
);
Select.displayName = "Select";
