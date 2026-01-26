"use client";

import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface DetailFieldProps {
  icon: LucideIcon;
  label: string;
  value: string | React.ReactNode;
  isLink?: boolean;
  href?: string;
}

export default function DetailField({
  icon: Icon,
  label,
  value,
  isLink = false,
  href,
}: DetailFieldProps) {
  const content =
    isLink && href ? (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-nunito transition-colors"
        style={{ color: "var(--color-accent-purple)" }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "var(--color-accent-purple-hover)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--color-accent-purple)";
        }}
      >
        {value}
      </Link>
    ) : (
      <p className="font-nunito" style={{ color: "var(--color-text-primary)" }}>
        {value}
      </p>
    );

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon
          className="w-5 h-5"
          style={{ color: "var(--color-accent-purple)" }}
        />
        <h2
          className="text-sm font-semibold uppercase font-nunito"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {label}
        </h2>
      </div>
      {content}
    </div>
  );
}
