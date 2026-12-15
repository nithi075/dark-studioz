import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import "./App.css";
import Navbar from "./components/Navbar/Navbar.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat/WhatsAppFloat.jsx";
import Preloader from "./components/Preloader/Preloader.jsx";
import Cursor from "./components/Cursor/Cursor.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Home from "./pages/Home/Home.jsx";
import Story from "./pages/Story/Story.jsx";
import Privacy from "./pages/Privacy/Privacy.jsx";
import Testimonial from "./pages/Testimonial/Testimonial.jsx";
import Admin from "./pages/Admin/Admin.jsx";
import LeadPopup from "./components/LeadPopup/LeadPopup.jsx";
import About from "./pages/About/About.jsx";
import Portfolio from "./pages/Portfolio/Portfolio.jsx";
import Packages from "./pages/Packages/Packages.jsx";
import Contact from "./pages/Contact/Contact.jsx";

export default function App() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <Preloader />
      <Cursor />
      <LeadPopup />
      <motion.div className="progress" style={{ scaleX }} />
      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main id="main" tabIndex={-1} key={location.pathname} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:slug" element={<Story />} />
            <Route path="/testimonial" element={<Testimonial />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
