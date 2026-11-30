import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './Component/Header';
import Footer from './Component/Footer';

import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;