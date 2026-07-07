import React from "react";
import "@/App.css";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import RoleBanner from "@/components/RoleBanner";
import NewVibesSection from "@/components/NewVibesSection";
import TrustBar from "@/components/TrustBar";
import BestOfNexora from "@/components/BestOfNexora";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="App">
      <Navigation />
      <HeroSection />
      <RoleBanner />
      <NewVibesSection />
      <TrustBar />
      <BestOfNexora />
      <Footer />
    </div>
  );
}

export default App;
