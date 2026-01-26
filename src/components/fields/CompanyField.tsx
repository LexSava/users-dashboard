"use client";

import { Building } from "lucide-react";
import DetailField from "./DetailField";

interface CompanyFieldProps {
  companyName: string;
  catchPhrase: string;
}

export default function CompanyField({
  companyName,
  catchPhrase,
}: CompanyFieldProps) {
  return (
    <div>
      <DetailField icon={Building} label="Company" value={companyName} />
      <p
        className="text-sm font-nunito mt-1"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {catchPhrase}
      </p>
    </div>
  );
}
