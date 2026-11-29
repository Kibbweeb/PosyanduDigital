import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";
import PublicRoute from './PublicRoute'
import PublicLayout from '../components/layout/PublicLayout'
import Landing from '../pages/public/Landing'
import RequireChild from "./RequireChild";
// import ChildOnboarding from "../pages/user/ChildOnboarding";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import NotFound from "../pages/NotFound";

import UserDashboard from "../pages/user/Dashboard";
import Growth from "../pages/user/Growth";
import Milestone from "../pages/user/Milestone";
import Immunization from "../pages/user/Immunization";
import UserInformation from '../pages/user/Information'
// import ChildProfile from "../pages/user/ChildProfile";

import PuskesmasDashboard from "../pages/puskesmas/Dashboard";
import MonitoringGrowth from "../pages/puskesmas/MonitoringGrowth";
import MonitoringDetail from '../pages/puskesmas/MonitoringDetail'
import ImmunizationManage from "../pages/puskesmas/ImmunizationManage";
import Information from "../pages/puskesmas/Information";

import AdminDashboard from "../pages/admin/Dashboard";
// import ManageUsers from "../pages/admin/ManageUsers";
import ManagePuskesmas from "../pages/admin/ManagePuskesmas";
// import ManageContent from "../pages/admin/ManageContent";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />  
      </Route>

    <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route path="/user" element={<DashboardLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="growth" element={<Growth />} />
          <Route path="milestone" element={<Milestone />} />
          <Route path="immunization" element={<Immunization />} />
          <Route path="information" element={<UserInformation />} />
          {/* <Route path="child" element={<ChildOnboarding />} /> */}
        </Route>

        <Route element={<RequireChild />}>
          <Route path="/user" element={<DashboardLayout />}>
            <Route index element={<UserDashboard />} />
            <Route path="growth" element={<Growth />} />
            <Route path="milestone" element={<Milestone />} />
            <Route path="immunization" element={<Immunization />} />
            <Route path="information" element={<UserInformation />} />
            {/* <Route path="child" element={<ChildProfile />} /> */}
          </Route>
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["puskesmas"]} />}>
        <Route path="/puskesmas" element={<DashboardLayout />}>
          <Route index element={<PuskesmasDashboard />} />
          <Route path="monitoring" element={<MonitoringGrowth />} />
          <Route path="monitoring/:childId" element={<MonitoringDetail />} />
          <Route path="immunization" element={<ImmunizationManage />} />
          <Route path="information" element={<Information />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index element={<AdminDashboard />} />
          {/* <Route path="users" element={<ManageUsers />} /> */}
          <Route path="puskesmas" element={<ManagePuskesmas />} />
          {/* <Route path="content" element={<ManageContent />} /> */}
        </Route>
      </Route> 

      <Route path="*" element={<NotFound />} /> 
    </Routes>
  );
}
