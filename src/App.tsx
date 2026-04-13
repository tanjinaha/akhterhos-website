import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Bengali from "./pages/Bengali";
import Shop from "./pages/Shop";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav className="mx-auto mt-4 flex w-fit justify-center gap-6 rounded-full bg-white/70 px-6 py-3 text-sm font-medium shadow-sm backdrop-blur-md">
          <Link to="/" className="text-slate-700 hover:text-sky-600 transition">
            Forside
          </Link>

          <Link to="/about" className="text-slate-700 hover:text-sky-600 transition">
            Om oss
          </Link>

          <Link to="/services" className="text-slate-700 hover:text-sky-600 transition">
            Tjenester
          </Link>

          <Link to="/bengali" className="text-slate-700 hover:text-sky-600 transition">
            Bengali
          </Link>

          <Link to="/shop" className="text-slate-700 hover:text-sky-600 transition">
            Nettbutikk
          </Link>

          <Link to="/contact" className="text-slate-700 hover:text-sky-600 transition">
            Kontakt
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/bengali" element={<Bengali />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;