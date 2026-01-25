// src/App.jsx
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

import Gynecology from "./pages/Gynecology";
import Pediatrics from "./pages/Pediatrics";
import Radiology from "./pages/Radiology";
import OurDoctors from "./pages/OurDoctors";
import Jahnavi from "./pages/Jahnavi";
import Rajesh from "./pages/Rajesh";
import Testimonials from "./pages/Testimonials";
import Facilities from "./pages/Facilities";
import AboutUs from "./pages/AboutUs";
import AboutPavithra from "./pages/AboutPavithra";
import PediatricSurgery from "./pages/PediatricSurgery";
import PediatricOrthopedics from "./pages/PediatricOrthopedics";
import PlasticSurgery from "./pages/PlasticSurgery";
import GeneralMedicine from "./pages/GeneralMedicine";
import ObstetricsGynecology from "./pages/ObstetricsGynecology";
import Appointment from "./pages/Appointment";
import TeleConsultation from "./pages/TeleConsultation.jsx";

import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminHeader from "./components/AdminHeader.jsx";
import GeneralSurgery from "./pages/GeneralSurgery.jsx";

import ScrollToTop from "./components/ScrollToTop";
import AppointmentSuccess from "./pages/AppointmentSuccess";

/* ------------ Layout that can see the current route ------------ */
function AppLayout() {
  const location = useLocation();

  // ✅ Routes where we want to show AdminHeader instead of normal Header
  const adminRoutes = ["/register", "/login", "/dashboard"];
  const isAdminRoute = adminRoutes.includes(location.pathname);

  return (
    <>
      {/* Header (switch between normal & admin) */}
      {isAdminRoute ? <AdminHeader /> : <Header />}
       <ScrollToTop /> {/* ✅ THIS FIXES THE ISSUE */}

      {/* Page content */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gynecology" element={<Gynecology />} />
        <Route path="/pediatrics" element={<Pediatrics />} />
        <Route path="/radiology" element={<Radiology />} />
        <Route path="/PediatricSurgery" element={<PediatricSurgery />} />
        <Route path="/PediatricOrthopedics" element={<PediatricOrthopedics />} />
        <Route path="/GeneralMedicine" element={<GeneralMedicine />} />
        <Route path="/PlasticSurgery" element={<PlasticSurgery />} />
        <Route path="/GeneralSurgery" element={<GeneralSurgery />} />
        <Route
          path="/ObstetricsGynecology"
          element={<ObstetricsGynecology />}
        />
        <Route path="/doctors" element={<OurDoctors />} />
        <Route path="/doctors/pavithra" element={<Jahnavi />} />
        <Route path="/doctors/dinesh" element={<Rajesh />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/about-pavithra" element={<AboutPavithra />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/appointment-success" element={<AppointmentSuccess />} />
        <Route path="/teleconsultation" element={<TeleConsultation />} />
        {/* Admin/auth pages */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
      </Routes>

      {/* Common footer for all pages */}
      <Footer />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate data loading or initial setup
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader logoSrc="/photos/logo.jpeg" text=" " size={112} />;
  }

  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
