import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Admission from "../pages/Admission";
import Programs from "../pages/Programs";
import SpotRound from "../pages/SpotRound";
import Contact from "../pages/Contact";
import StudentLogin from "../auth/Student/StudentLogin";
import InstituteLogin from "../auth/Institute/InstituteLogin";
import AdminLogin from "../auth/Admin/AdminLogin";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admission" element={<Admission />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/spot-round" element={<SpotRound />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/student-login" element={<StudentLogin />} />
      <Route path="/institute-login" element={<InstituteLogin />} />
      <Route path="/admin-login" element={<AdminLogin />} />
    </Routes>
  );
}