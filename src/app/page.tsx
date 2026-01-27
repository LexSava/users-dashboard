import HomeLink from "@/components/navigation/HomeLink";
import FeatureCard from "@/components/features/FeatureCard";
import Container from "@/components/layout/Container";
import { Users, Search, Info } from "lucide-react";

export default function Home() {
  return (
    <Container>
      <header className="mb-16 sm:mb-20 lg:mb-24">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 font-nunito animate-fade-in text-text-primary">
          Users Dashboard
        </h1>
        <p className="text-lg sm:text-xl font-nunito animate-fade-in-delay text-text-secondary">
          Manage and explore user information with ease
        </p>
      </header>

      <main className="space-y-12 sm:space-y-16">
        <section className="animate-slide-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 font-nunito text-text-primary">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="User Management"
              description="Browse and manage user profiles with comprehensive information"
            />
            <FeatureCard
              icon={<Search className="w-8 h-8" />}
              title="Real-time Search"
              description="Instantly filter users by name with live search functionality"
            />
            <FeatureCard
              icon={<Info className="w-8 h-8" />}
              title="Detailed Views"
              description="View complete user details including address and contact info"
            />
          </div>
        </section>

        <section className="text-center animate-slide-up-delay rounded-lg p-8 bg-bg-secondary">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-nunito text-text-primary">
            Get Started
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto font-nunito text-text-secondary">
            Explore our user database and discover detailed information about each user profile
          </p>
          <HomeLink />
        </section>
      </main>
    </Container>
  );
}
