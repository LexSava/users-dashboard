"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BackLinkProps {
  href: string;
  label: string;
}

export default function BackLink({ href, label }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 mb-8 font-medium transition-colors font-nunito"
      style={{ color: "var(--color-accent-purple)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--color-accent-purple-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--color-accent-purple)";
      }}
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </Link>
  );
}
