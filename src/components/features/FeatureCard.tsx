interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-bg-secondary border border-bg-secondary hover:border-accent-purple rounded-lg p-6 transition-all duration-300 hover:scale-105">
      <div className="mb-3 text-accent-purple">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 font-nunito text-text-primary">{title}</h3>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  );
}
