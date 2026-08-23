import { Route, Routes } from "react-router-dom";

import { AppLayout } from "@/components/AppLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import ActivityDashboard from "@/pages/ActivityDashboard";
import AeoSeo from "@/pages/AeoSeo";
import AeoSeoReport from "@/pages/AeoSeoReport";
import AssignmentBacklog from "@/pages/AssignmentBacklog";
import AssignmentLog from "@/pages/AssignmentLog";
import Assignments from "@/pages/Assignments";
import AwaitingAccess from "@/pages/AwaitingAccess";
import Calendar from "@/pages/Calendar";
import Certifications from "@/pages/Certifications";
import ClientDetail from "@/pages/ClientDetail";
import ClientProgress from "@/pages/ClientProgress";
import ClientReport from "@/pages/ClientReport";
import Clients from "@/pages/Clients";
import Conversations from "@/pages/Conversations";
import Dashboard from "@/pages/Dashboard";
import Docs from "@/pages/Docs";
import Drummers from "@/pages/Drummers";
import Email from "@/pages/Email";
import Glossary from "@/pages/Glossary";
import LiveSphere from "@/pages/LiveSphere";
import LiveSphereClient from "@/pages/LiveSphereClient";
import Lms from "@/pages/Lms";
import Login from "@/pages/Login";
import Messages from "@/pages/Messages";
import Metrics from "@/pages/Metrics";
import NotFound from "@/pages/NotFound";
import Portal from "@/pages/Portal";
import Queue from "@/pages/Queue";
import ResetPassword from "@/pages/ResetPassword";
import Resources from "@/pages/Resources";
import Review from "@/pages/Review";
import Settings from "@/pages/Settings";
import Tasks from "@/pages/Tasks";
import Analytics from "@/pages/Analytics";

function ProtectedShell() {
  return (
    <ProtectedRoute>
      <AppLayout />
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/awaiting-access" element={<AwaitingAccess />} />
      <Route path="/docs/*" element={<Docs />} />

      <Route element={<ProtectedShell />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/queue" element={<Queue />} />
        <Route path="/review" element={<Review />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/metrics" element={<Metrics />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/email" element={<Email />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/conversations" element={<Conversations />} />
        <Route path="/aeo-seo" element={<AeoSeo />} />
        <Route path="/aeo-seo/report" element={<AeoSeoReport />} />
        <Route path="/live-sphere" element={<LiveSphere />} />
        <Route path="/live-sphere/:clientId" element={<LiveSphereClient />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/clients/:clientId" element={<ClientDetail />} />
        <Route
          path="/clients/:clientId/report"
          element={<ClientReport />}
        />
        <Route
          path="/clients/:clientId/progress"
          element={<ClientProgress />}
        />
        <Route path="/portal" element={<Portal />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/drummers" element={<Drummers />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/lms" element={<Lms />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/activity-dashboard" element={<ActivityDashboard />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/assignment-backlog" element={<AssignmentBacklog />} />
        <Route path="/assignment-log" element={<AssignmentLog />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
