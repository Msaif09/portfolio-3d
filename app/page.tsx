"use client";

import Scene from "@/components/Scene";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Projects from "@/components/Projects";
import About from "@/components/About";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#06070B] text-[#F4F6FB]">
      {/* Subtle 3D Atmospheric Canvas + Architectural Grid */}
      <Scene />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />

      {/* Sticky Glass Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <AboutMe />
        <Projects />
        <About />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>Made with ❤️ by Mohammad Saif</p>
          <p className="font-mono text-[11px] text-slate-600">
            Android Engineer · Kotlin · Jetpack Compose
          </p>
        </div>
      </footer>
    </div>
  );
}
