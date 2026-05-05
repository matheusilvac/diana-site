'use client';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ValueProposition from '../components/ValueProposition';
import HowItWorks from '../components/HowItWorks';
import Problem from '../components/Problem';
import Benefits from '../components/Benefits';
import PublicPage from '../components/PublicPage';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <ValueProposition />
        <HowItWorks />
        <Problem />
        <Benefits />
        <PublicPage />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
