"use client";

import React from "react";
import { VoiceInputButton } from "./voice-input-button";

interface VoiceInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onVoiceInput?: (value: string) => void;
  containerClassName?: string;
}

export function VoiceInput({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  onVoiceInput,
  containerClassName = "",
  className = "",
  disabled = false,
  required = false,
  ...rest
}: VoiceInputProps) {
  const isPassword = type === "password";

  const handleVoice = (text: string) => {
    if (onVoiceInput) {
      onVoiceInput(text);
    } else if (onChange) {
      // Simulate synthetic change event
      const event = {
        target: { value: text, name: rest.name, id },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  return (
    <div className={`space-y-1 ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className="block text-xs font-semibold text-[#103B24]">
          {label} {required && <span className="text-rose-600">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`w-full py-2 rounded-xl bg-white border border-[#E8DEC8] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-none focus:border-[#103B24] transition-all ${
            isPassword ? "px-3" : "pl-3 pr-10"
          } ${className}`}
          {...rest}
        />
        {/* Strictly disallow voice input on password fields */}
        {!isPassword && !disabled && (
          <div className="absolute right-1.5 inset-y-0 flex items-center">
            <VoiceInputButton onTranscript={handleVoice} size="sm" />
          </div>
        )}
      </div>
    </div>
  );
}

interface VoiceTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  onVoiceInput?: (value: string) => void;
  containerClassName?: string;
}

export function VoiceTextarea({
  label,
  id,
  placeholder,
  value,
  onChange,
  onVoiceInput,
  containerClassName = "",
  className = "",
  disabled = false,
  required = false,
  rows = 3,
  ...rest
}: VoiceTextareaProps) {
  const handleVoice = (text: string) => {
    const combined = value ? `${value} ${text}` : text;
    if (onVoiceInput) {
      onVoiceInput(combined);
    } else if (onChange) {
      const event = {
        target: { value: combined, name: rest.name, id },
      } as React.ChangeEvent<HTMLTextAreaElement>;
      onChange(event);
    }
  };

  return (
    <div className={`space-y-1 ${containerClassName}`}>
      {label && (
        <div className="flex items-center justify-between">
          <label htmlFor={id} className="block text-xs font-semibold text-[#103B24]">
            {label} {required && <span className="text-rose-600">*</span>}
          </label>
          <VoiceInputButton onTranscript={handleVoice} size="sm" title="Dictate into description" />
        </div>
      )}
      <div className="relative">
        <textarea
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          rows={rows}
          className={`w-full p-3 rounded-xl bg-white border border-[#E8DEC8] text-xs text-[#103B24] placeholder:text-[#103B24]/40 focus:outline-none focus:border-[#103B24] transition-all leading-relaxed ${className}`}
          {...rest}
        />
        {!label && !disabled && (
          <div className="absolute right-2 top-2">
            <VoiceInputButton onTranscript={handleVoice} size="sm" />
          </div>
        )}
      </div>
    </div>
  );
}
