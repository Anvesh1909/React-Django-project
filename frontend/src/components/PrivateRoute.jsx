import React from 'react';
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, isLoggedIn }) => {
  // If logged in → show component, else redirect to /login
  return isLoggedIn ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
