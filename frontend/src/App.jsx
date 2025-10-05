import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Navbar from './ui/Navbar';
import PrivateRoute from './components/PrivateRoute';
import { useEffect, useState } from 'react';

function App() {
  // Global login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check if token exists whenever page loads
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token); // true if token exists, false otherwise
  }, []);

  return (
    <BrowserRouter>
      {/* Pass login state and setter to Navbar */}
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <Routes>
        {/* Protected route — visible only if logged in */}
        <Route
          path="/"
          element={
            <PrivateRoute isLoggedIn={isLoggedIn}>
              <Home />
            </PrivateRoute>
          }
        />

        {/* Login page updates the login state */}
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

        {/* Signup page redirects to Login */}
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
