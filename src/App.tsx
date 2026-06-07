import { useEffect } from "react";
import { useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturesShowcase from "./components/FeaturesShowcase";
import ParlayBuilder from "./components/ParlayBuilder";
import MatchAnalysis from "./components/MatchAnalysis";
import Strategies from "./components/Strategies";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import Toast from "./components/Toast";
import Chatbot from "./components/Chatbot";
import Confetti from "./components/Confetti";
import RealityCheck from "./components/RealityCheck";
import AchievementToast from "./components/AchievementToast";
import Onboarding from "./components/Onboarding";
import VIPModal from "./components/VIPModal";
import VIPFloatingButton from "./components/VIPFloatingButton";
import VIPBanner from "./components/VIPBanner";
import Dashboard from "./pages/Dashboard";
import Wallet from "./pages/Wallet";
import History from "./pages/History";
import Profile from "./pages/Profile";
import LiveCenter from "./pages/LiveCenter";
import AIGenerator from "./pages/AIGenerator";
import Analytics from "./pages/Analytics";
import Achievements from "./pages/Achievements";
import Leaderboard from "./pages/Leaderboard";
import Bankroll from "./pages/Bankroll";
import Safety from "./pages/Safety";

function HomePage() {
  return (
    <>
      <Hero />
      <VIPBanner />
      <FeaturesShowcase />
      <ParlayBuilder />
      <MatchAnalysis />
      <Strategies />
      <Testimonials />
    </>
  );
}

export default function App() {
  const { currentPage } = useApp();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans antialiased">
      <Navbar />
      <main>
        {currentPage === "home" && <HomePage />}
        {currentPage === "parlay" && <div className="pt-16"><ParlayBuilder /></div>}
        {currentPage === "analysis" && <div className="pt-16"><MatchAnalysis /></div>}
        {currentPage === "strategies" && <div className="pt-16"><Strategies /></div>}
        {currentPage === "live" && <LiveCenter />}
        {currentPage === "ai" && <AIGenerator />}
        {currentPage === "analytics" && <Analytics />}
        {currentPage === "achievements" && <Achievements />}
        {currentPage === "leaderboard" && <Leaderboard />}
        {currentPage === "bankroll" && <Bankroll />}
        {currentPage === "safety" && <Safety />}
        {currentPage === "dashboard" && <Dashboard />}
        {currentPage === "wallet" && <Wallet />}
        {currentPage === "history" && <History />}
        {currentPage === "profile" && <Profile />}
      </main>
      <Footer />
      <AuthModal />
      <Toast />
      <Chatbot />
      <Confetti />
      <RealityCheck />
      <AchievementToast />
      <Onboarding />
      <VIPModal />
      <VIPFloatingButton />
    </div>
  );
}
