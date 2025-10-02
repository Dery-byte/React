import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardUser from './pages/DashboardUser';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import DashboardAdmin from './pages/DashboardAdmin';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
     <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user" element={<DashboardUser />} />
        <Route path="/admin" element={<DashboardAdmin />} />
      </Routes>
    </Router>
    );
}

export default App
