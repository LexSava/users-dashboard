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
      className="inline-flex items-center gap-2 mb-8 font-medium transition-colors font-nunito text-accent-purple hover:text-accent-purple-hover"
    >
      <ArrowLeft className="w-4 h-4" />
      {label}
    </Link>
  );
}
