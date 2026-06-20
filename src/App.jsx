import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Services from "./pages/Services"; // Make sure extension is .jsx
import Login from "./pages/Login";   // Make sure extension is .jsx
import Signup from "./pages/Signup"; // Make sure extension is .jsx
import { AppProvider } from "./context/AppContext";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  // API se data mangwane ke liye (Testing ke liye rakha hai)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log("API Error:", err));
  }, []);

  return (
    <AppProvider>
      <BrowserRouter>
        
        {/* Navigation Bar */}
        <nav className="p-4 bg-slate-800 text-white shadow-md flex justify-between items-center">
          <div className="flex gap-6">
            <Link to="/" className="hover:text-blue-400 font-semibold">Home</Link>
            <Link to="/about" className="hover:text-blue-400 font-semibold">About</Link>
            <Link to="/profile" className="hover:text-blue-400 font-semibold">Profile</Link>
            <Link to="/services" className="hover:text-blue-400 font-semibold">Services</Link>
          </div>

          <div className="flex gap-4">
            <Link 
              to="/login" 
              className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-sm font-medium transition"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-sm font-medium transition"
            >
              Signup
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="container mx-auto mt-8 px-4">
          <Routes>
            <Route path="/" element={<Home users={users} />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>

      </BrowserRouter>
    </AppProvider>
  );
}

export default App;