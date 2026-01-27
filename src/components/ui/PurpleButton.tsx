"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface PurpleButtonProps {
  href?: string;
  onClick?: () => void;
  icon?: LucideIcon;
  children: React.ReactNode;
  className?: string;
}

export default function PurpleButton({
  href,
  onClick,
  icon: Icon,
  children,
  className = "",
}: PurpleButtonProps) {
  const baseClasses =
    "inline-flex items-center gap-2 px-4 py-2 rounded-lg font-nunito transition-colors";
  const style = {
    backgroundColor: "var(--color-accent-purple)",
    color: "var(--color-text-primary)",
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.backgroundColor = "var(--color-accent-purple-hover)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.backgroundColor = "var(--color-accent-purple)";
  };

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseClasses} ${className}`}
        style={style}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {Icon && <Icon className="w-4 h-4" />}
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${className}`}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </button>
  );
}
