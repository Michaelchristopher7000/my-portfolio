import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Work from "./pages/Work";
import ProjectDetails from "./pages/ProjectDetails";
import About from "./pages/About";
import BottomNav from "./components/BottomNav";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<ProjectDetails />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
      <BottomNav />
    </div>
  );
}