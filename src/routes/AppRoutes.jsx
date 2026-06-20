import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Admission from "../pages/Admission";
import Programs from "../pages/Programs";
import SpotRound from "../pages/SpotRound";
import Contact from "../pages/Contact";

import StudentLogin from "../auth/Student/StudentLogin";
import InstituteLogin from "../auth/Institute/InstituteLogin";
import StudentProfile from "../dashboard/Student/StudentProfile";
import AdminLogin from "../auth/Admin/AdminLogin";
import StudentDocuments from "../dashboard/Student/StudentDocuments";
import AvailableVacantSeats from "../dashboard/Student/AvailableVacantSeats";
import StudentDashboard from "../dashboard/Student/StudentDashboard";
import MyApplications from "../dashboard/Student/MyApplications";  
import SeatAllotment from "../dashboard/Student/SeatAllotment";
import InstituteDashboard from "../dashboard/Institute/InstituteDashboard";
import InstituteVacantSeats from "../dashboard/Institute/InstituteVacantSeats";
import CreateSpotRound from "../dashboard/Institute/CreateSpotRound";
import ApplicationsReceived from "../dashboard/Institute/ApplicationsReceived";
import Allotments from "../dashboard/Institute/Allotments";
export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/admission" element={<Admission />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/spot-round" element={<SpotRound />} />
      <Route path="/contact" element={<Contact />} />

      {/* Login Pages */}
      <Route path="/student-login" element={<StudentLogin />} />
      <Route path="/institute-login" element={<InstituteLogin />} />
      <Route path="/admin-login" element={<AdminLogin />} />

      {/* Dashboard */}
      <Route
        path="/student-dashboard"
        element={<StudentDashboard />}
      />
      <Route
  path="/student-profile"
  element={<StudentProfile />}

/>
<Route
  path="/student-documents"
  element={<StudentDocuments />}
/>
<Route
  path="/available-vacant-seats"
  element={<AvailableVacantSeats />}
/>
<Route
  path="/my-applications"
  element={<MyApplications />}
/>
<Route
  path="/seat-allotment"
  element={<SeatAllotment />}
/>
<Route
  path="/institute-dashboard"
  element={<InstituteDashboard />}
/>
<Route
  path="/institute-vacant-seats"
  element={<InstituteVacantSeats />}
/>
<Route
  path="/create-spot-round"
  element={<CreateSpotRound />}
/>
<Route
  path="/applications-received"
  element={<ApplicationsReceived />}
/>
<Route
  path="/allotments"
  element={<Allotments />}
/>
    </Routes>
  );
}