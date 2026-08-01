import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Admin from './pages/Admin.jsx'

function App() {
  return (
    <div className="app-wrapper">
      <header className="sticky-nav">
        <div className="container">
          <div className="brand">mylove</div>
          <nav>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="brand">mylove</div>
            <div className="footer-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Manifesto</a>
            </div>
            <p className="footer-copy">© 2024 mylove. Designed for meaningful connection.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;