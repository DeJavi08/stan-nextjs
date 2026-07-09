import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Navbar from "@/components/layout/Navbar";
import ScrollToTop from "@/components/layout/ScrollToTop";
import PageWrapper from "@/components/layout/PageWrapper";

// Lazy load or direct imports
import Home from "@/pages/Home";
import Timeline from "@/pages/Timeline";
import Focus from "@/pages/Focus";
import SKD from "@/pages/SKD";
import TPA from "@/pages/TPA";
import TBI from "@/pages/TBI";
import Fisik from "@/pages/Fisik";
import Strategi from "@/pages/Strategi";

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/timeline" element={<PageWrapper><Timeline /></PageWrapper>} />
        <Route path="/focus" element={<PageWrapper><Focus /></PageWrapper>} />
        <Route path="/skd" element={<PageWrapper><SKD /></PageWrapper>} />
        <Route path="/tpa" element={<PageWrapper><TPA /></PageWrapper>} />
        <Route path="/tbi" element={<PageWrapper><TBI /></PageWrapper>} />
        <Route path="/fisik" element={<PageWrapper><Fisik /></PageWrapper>} />
        <Route path="/strategi" element={<PageWrapper><Strategi /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
        <Navbar />
        <AnimatedRoutes />
        
        {/* Ambient background particles/glows */}
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
        </div>

        <footer className="py-12 border-t border-primary/5 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} STAN Study Hub. Built for Javier's 2026 Preparation.</p>
        </footer>
      </div>
    </Router>
  );
}

