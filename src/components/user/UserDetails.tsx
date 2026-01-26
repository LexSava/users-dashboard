"use client";

import { Mail, Phone, MapPin, Globe } from "lucide-react";
import type { User } from "@/types/user";
import DetailField from "@/components/fields/DetailField";
import BackLink from "@/components/navigation/BackLink";
import CompanyField from "@/components/fields/CompanyField";

interface UserDetailsProps {
  user: User;
}

export default function UserDetails({ user }: UserDetailsProps) {
  const fullAddress = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

  return (
    <div className="max-w-2xl mx-auto">
      <BackLink href="/users" label="Back to Users" />
      <div
        className="rounded-lg p-8"
        style={{
          backgroundColor: "var(--color-bg-secondary)",
          border: "1px solid var(--color-bg-secondary)",
        }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 font-nunito" style={{ color: "var(--color-text-primary)" }}>
          {user.name}
        </h1>
        
        <div className="space-y-6">
          <DetailField icon={Mail} label="Email" value={user.email} />
          <DetailField icon={Phone} label="Phone" value={user.phone} />
          <DetailField icon={MapPin} label="Address" value={fullAddress} />
          <CompanyField companyName={user.company.name} catchPhrase={user.company.catchPhrase} />
          <DetailField
            icon={Globe}
            label="Website"
            value={user.website}
            isLink={true}
            href={`https://${user.website}`}
          />
        </div>
      </div>
    </div>
  );
}
