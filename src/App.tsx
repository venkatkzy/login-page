import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./utils/ProtectedRoute";
import ProtectedRoute2 from "./utils/ProtectedRoute2";

import "./App.css";
import Login from "./Comp/login";
import Signup from "./Comp/signup";
import Dashboard from "./Comp/Dashboard";


const App: React.FC = () => {
  return (
    <BrowserRouter>
   
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route
            path="/login"
            element={
              <ProtectedRoute2>
                <Login />
              </ProtectedRoute2>
            }
          />
          <Route
            path="/sign-up"
            element={
              <ProtectedRoute2>
                <Signup />
              </ProtectedRoute2>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
         
        </Routes>
  
    </BrowserRouter>
  );
};

export default App;
