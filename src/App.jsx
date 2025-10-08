import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterPage from "./Components/RegisterPage";
import Login from "./Components/Login";
import Home from "./Components/Home";
import Dashboard from "./Pages/Dashboard";
import { UserProvider } from "./Context/UserContext";
import ProtectedRoute from "./Pages/ProtectedRoute";
import NavigationGuard from "./Pages/NavigationGuard";
import "./Components/Style.css";

function App() {
  return (
    <UserProvider>
      <Router>
        {/* NavigationGuard must be inside Router */}
        <NavigationGuard>
          <Routes>
            <Route path="/" element={<RegisterPage />} />
            {/* <Route path="/register" element={<RegisterPage />} /> */}
            <Route path="/login" element={<Login />} />

            
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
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

           
            <Route path="*" element={<RegisterPage />} />
          </Routes>
        </NavigationGuard>
      </Router>
    </UserProvider>
  );
}

export default App;
