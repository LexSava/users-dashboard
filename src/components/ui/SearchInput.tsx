"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search by name...",
}: SearchInputProps) {
  return (
    <div className="w-full max-w-md relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: "var(--color-text-secondary)" }} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 rounded-lg font-nunito transition-colors"
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          border: "1px solid var(--color-bg-secondary)",
          color: "var(--color-text-primary)",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "var(--color-accent-purple)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "var(--color-bg-secondary)";
        }}
      />
    </div>
  );
}
