"use client";

import React, { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

export function PasswordField({ 
  id, 
  label, 
  placeholder,
  value,
  onChange
}: { 
  id: string; 
  label: string; 
  placeholder: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const [visible, setVisible] = useState(false);
  const ToggleIcon = visible ? EyeOff : Eye;

  return (
    <div className="auth-field">
      <label className="sr-only" htmlFor={id}>{label}</label>
      <LockKeyhole aria-hidden="true" />
      <input 
        id={id} 
        type={visible ? "text" : "password"} 
        placeholder={placeholder} 
        value={value}
        onChange={onChange}
        required 
      />
      <button 
        className="auth-field__toggle cursor-pointer" 
        type="button" 
        aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`} 
        aria-controls={id} 
        onClick={() => setVisible(!visible)}
      >
        <ToggleIcon aria-hidden="true" />
      </button>
    </div>
  );
}
