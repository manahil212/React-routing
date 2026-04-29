import React, { useState } from 'react'
import { BrowserRouter,Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';



// link(aik link sai dusri link pr jana without refreshing the page this is routing)
  
  const App = () => {
    return (
  
    <BrowserRouter>
     <nav>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link>
      </nav>
{/* link pr click honai kai bad kn sa page khul raha hai */}
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>


    </BrowserRouter>
    )}

export default App
