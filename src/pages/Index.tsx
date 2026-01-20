import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import Profile from "@/components/Profile";
import Footer from "@/components/Footer";
import GrowthShowcase from "@/components/GrowthShowcase";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Brands />
      <Profile />
      <GrowthShowcase/>
      <Footer />

    </main>
  );
};

export default Index;
