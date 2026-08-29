import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Destinations from "./pages/Destinations";
import Beaches from "./pages/Beaches";
import Experiences from "./pages/Experiences";
import Packages from "./pages/Packages";
import Hotels from "./pages/Hotels";
import Gallery from "./pages/Gallery";
import TravelGuide from "./pages/TravelGuide";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/beaches" element={<Beaches />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/travel-guide" element={<TravelGuide />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;