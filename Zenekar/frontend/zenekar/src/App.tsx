import { useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Kezdooldal from './pages/Kezdooldal'
import NagyCsapatok from './pages/NagyCsapatai'
import './App.css'

function App() {

  return (
    <>
      <div>
        <header>
          <nav>
              <NavLink to="/" className={({isActive}) => (isActive? "top-link active": "top-link")}>Kezdöoldal</NavLink>
              <NavLink to="/NagyCsapatai" className={({isActive}) => (isActive? "top-link active": "top-link")}>A rock zene nagy csapatai</NavLink>
              <NavLink to="/EgyutesFeltoltes" className={({isActive}) => (isActive? "top-link active": "top-link")}>Együttes feltöltése</NavLink>
          </nav>
        </header>

        <main>
            <Routes>
              <Route path='/' element={<Kezdooldal/>}/>
              <Route path='/NagyCsapatai' element={<NagyCsapatok/>}/>
            </Routes>
        </main>
      </div>
    </>
  )
}

export default App
