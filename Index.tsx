import Hero from "@/components/Hero";
import MetricsCards from "@/components/MetricsCards";
import AreaWasteChart from "@/components/AreaWasteChart";
import ProductsBreakdown from "@/components/ProductsBreakdown";
import PolicySection from "@/components/PolicySection";
import UserEngagement from "@/components/UserEngagement";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <MetricsCards />
      <AreaWasteChart />
      <ProductsBreakdown />
      <PolicySection />
      <UserEngagement />
      
      <footer className="border-t border-border mt-16 py-8">
        <div className="container max-w-6xl mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 Punarjanm. Supporting Swachh Bharat Mission - Building a sustainable future together.</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
