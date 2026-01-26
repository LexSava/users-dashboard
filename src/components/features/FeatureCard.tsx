"use client";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div
      className="rounded-lg p-6 transition-all duration-300 hover:transform hover:scale-105"
      style={{ backgroundColor: "var(--color-bg-secondary)", border: "1px solid var(--color-bg-secondary)" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--color-accent-purple)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--color-bg-secondary)";
      }}
    >
      <div className="mb-3" style={{ color: "var(--color-accent-purple)" }}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 font-nunito" style={{ color: "var(--color-text-primary)" }}>
        {title}
      </h3>
      <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
        {description}
      </p>
    </div>
  );
}
