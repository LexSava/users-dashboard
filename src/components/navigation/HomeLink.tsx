"use client";

import { ArrowRight } from "lucide-react";
import PurpleButton from "@/components/ui/PurpleButton";

export default function HomeLink() {
  return (
    <div className="group">
      <PurpleButton href="/users" className="text-lg px-6 py-3">
        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        View Users
      </PurpleButton>
    </div>
  );
}
