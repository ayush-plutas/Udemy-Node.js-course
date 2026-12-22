import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
//page imports
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { AppliedJobs } from "./pages/AppliedJobs";
import Profile from "./pages/Profile";
import PostJob from "./pages/PostJob";
import ProtectedRoute from './components/ProtectedRoute'
import AdminDashboard from "./pages/AdminDashboard";


function App() {


  return (
    <BrowserRouter>
      <Navbar />

      {/*Public Routes (Login/register) */}
      <Routes>
        {/* default root for the paltform */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* common protected routes user/ employer */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />
        <Route path="/profile" element={<Profile />} />

        {/* Job Seeker Routes (User Only)  */}
        <Route path="/applied-jobs" element={
          <ProtectedRoute role="employer">
            <AppliedJobs />
          </ProtectedRoute>} />


        {/* Employer Routes (Employer Only)  */}
        <Route path="/post-job" element={
          <ProtectedRoute role="employer">
            <PostJob />
          </ProtectedRoute>} />
        <Route path="/job/edit/:id" element={<PostJob />} />

        {/* admin route only */}
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
