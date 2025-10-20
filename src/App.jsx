import React from "react";
import Header from "./components/Header";
import HeroSection from './components/HeroSection';
import Footer from './components/footer';
import Home from './pages/home';

export default function App() {
  return (
    <div style={{ backgroundColor: "#e8f0f8ff", minHeight: "100vh"}}>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Main Content */}
      <main className="container py-5">
        {/* Home Page / Product Grid */}
        <Home />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
