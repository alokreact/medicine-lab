import React from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero2";
import PromoBanner from "../components/home/PromoBanner";
import ProductSlider from "../components/home/ProductSlider";
import ProductsSection from "../components/home/ProductsSection";
import Footer from "../components/layout/Footer";


export default function PathoLabFrontPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <PromoBanner />
      <ProductSlider />
      <ProductsSection />
      <Footer/>
    </div>
  );
}