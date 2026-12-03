import { NavLink, Routes, Route } from 'react-router-dom';
import Kezdolap from './pages/Kezdooldal';
import Egitestek from './pages/Naprendszeregitestei';
import UjEgitest from './pages/Ujegitest';
import EgitestTorlese from './pages/Egitesttorles';
import './App.css'

function App() {

  return (
    <>
      <div className="app-shell">
      <header className="top-navbar">
        <nav className="top-nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'top-link active' : 'top-link')}
          >
            Kezdőoldal
          </NavLink>
          <NavLink
            to="/egitestek"
            className={({ isActive }) => (isActive ? 'top-link active' : 'top-link')}
          >
            A naprendszer égitestjei
          </NavLink>
          <NavLink
            to="/uj-egitest"
            className={({ isActive }) => (isActive ? 'top-link active' : 'top-link')}
          >
            Új égitest feltöltése
          </NavLink>
          <NavLink
            to="/torles"
            className={({ isActive }) => (isActive ? 'top-link active' : 'top-link')}
          >
            Égitest törlése
          </NavLink>
        </nav>
      </header>

      <main className="app-body">
        <Routes>
          <Route path="/" element={<Kezdolap />} />
          <Route path="/egitestek" element={<Egitestek />} />
          <Route path="/uj-egitest" element={<UjEgitest />} />
          <Route path="/torles" element={<EgitestTorlese />} />
        </Routes>
      </main>
    </div>
    </>
  )
}

export default App
