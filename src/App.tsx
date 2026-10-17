import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SafetyProvider } from './context/SafetyContext';
import { AppLayout } from './components/layout/AppLayout';
import { ToastContainer } from './components/common/Toast';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Pages are loaded only when their route is visited. This keeps the first load
// focused on the app shell and avoids downloading maps, charts, and analysis UI
// for users who do not open them.
const Login = lazy(() => import('./pages/Login').then(({ Login }) => ({ default: Login })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(({ Dashboard }) => ({ default: Dashboard })));
const Analyzer = lazy(() => import('./pages/Analyzer').then(({ Analyzer }) => ({ default: Analyzer })));
const BulkUpload = lazy(() => import('./pages/BulkUpload').then(({ BulkUpload }) => ({ default: BulkUpload })));
const Reports = lazy(() => import('./pages/Reports').then(({ Reports }) => ({ default: Reports })));
const Analytics = lazy(() => import('./pages/Analytics').then(({ Analytics }) => ({ default: Analytics })));
const BarrierFailures = lazy(() => import('./pages/BarrierFailures').then(({ BarrierFailures }) => ({ default: BarrierFailures })));
const HeatMap = lazy(() => import('./pages/HeatMap').then(({ HeatMap }) => ({ default: HeatMap })));
const IOGPRules = lazy(() => import('./pages/IOGPRules').then(({ IOGPRules }) => ({ default: IOGPRules })));
const Sites = lazy(() => import('./pages/Sites').then(({ Sites }) => ({ default: Sites })));
const Architecture = lazy(() => import('./pages/Architecture').then(({ Architecture }) => ({ default: Architecture })));
const Settings = lazy(() => import('./pages/Settings').then(({ Settings }) => ({ default: Settings })));
const NotFound = lazy(() => import('./pages/NotFound').then(({ NotFound }) => ({ default: NotFound })));

export const App: React.FC = () => {
  return (
    <SafetyProvider>
      <Router>
        <ToastContainer />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/" element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              <Route path="analyzer" element={<Analyzer />} />
              <Route path="bulk-upload" element={<BulkUpload />} />
              <Route path="reports" element={<Reports />} />
              <Route path="reports/:reportId" element={<Reports />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="barrier-failures" element={<BarrierFailures />} />
              <Route path="shift-radar" element={<HeatMap />} />
              <Route path="heat-map" element={<Navigate to="/shift-radar" replace />} />
              <Route path="rules" element={<IOGPRules />} />
              <Route path="sites" element={<Sites />} />
              <Route path="architecture" element={<Architecture />} />
              <Route path="model" element={<Navigate to="/architecture" replace />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Router>
    </SafetyProvider>
  );
};

export default App;
