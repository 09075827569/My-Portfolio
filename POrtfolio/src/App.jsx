import React from 'react'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Form from './pages/Form';
function App() {
  return (
    <div>

    <Router>
      <Routes>
        <Route index element={<Home/>} />
      </Routes>
    </Router>
    
    </div>
  )
}

export default App
