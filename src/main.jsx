import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Pages

import Access from './pages/Accessories.jsx'
import Cloth from './pages/Clothes.jsx'
import Women from './pages/Womens.jsx'
import Men from './pages/Mens.jsx'
import Kites from './pages/Kites.jsx'

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Nbar from './components/Nbar.jsx';
import Nbody from './components/Navbody.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <header>
        <section>
          <Nbar />
          <Nbody />
        </section>
      </header>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/Accessories' element={<Access />} />
        <Route path='/Cloth' element={<Cloth />} />
        <Route path='/Men' element={<Men />} />
        <Route path='/Women' element={<Women />} />
        <Route path='/Kit' element={<Kites />} />
      </Routes>
    </Router>
  </StrictMode>,
)
