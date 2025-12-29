import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PublicLayout from "./components/public/PublicLayout";
import Landing from "./pages/public/Landing";
import About from "./pages/public/About";
import HowItWorks from "./pages/public/HowItWorks";
import FAQ from "./pages/public/FAQ";
import Contact from "./pages/public/Contact";
import Terms from "./pages/legal/Terms";
import Privacy from "./pages/legal/Privacy";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import RegisterBuyer from "./pages/auth/RegisterBuyer";
import RegisterCompany from "./pages/auth/RegisterCompany";
import Pending from "./pages/auth/Pending";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public site + Auth */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/buyer" element={<RegisterBuyer />} />
          <Route path="/register/company" element={<RegisterCompany />} />
          <Route path="/pending" element={<Pending />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
