import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import BrandedLoader from '../components/BrandedLoader';

// Code-split routes so initial bundle loads fast and pages load on demand
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Profile = lazy(() => import('../pages/Profile'));
const MyTrips = lazy(() => import('../pages/MyTrips'));
const TravelGuides = lazy(() => import('../pages/TravelGuides'));
const AboutUs = lazy(() => import('../pages/AboutUs'));
const ContactUs = lazy(() => import('../pages/ContactUs'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));

// Guard component for protected routes
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <BrandedLoader message="Checking your session..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Guard component to prevent logged-in users from accessing login/signup
const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// Public landing page for visitors; redirects signed-in users to their trip dashboard
const HomeRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <BrandedLoader message="Preparing your workspace..." />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <TravelGuides isHome />;
};

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <Suspense fallback={<BrandedLoader />}>
          <Routes location={location}>
            <Route path="/" element={<HomeRoute />} />

            {/* Public Editorial & Information Pages */}
            <Route path="/guides" element={<TravelGuides />} />
            <Route path="/guides/:slug" element={<TravelGuides />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />

            <Route path="/login" element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            } />

            <Route path="/signup" element={
              <GuestRoute>
                <Register />
              </GuestRoute>
            } />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />

            <Route path="/my-trips" element={
              <ProtectedRoute>
                <MyTrips />
              </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
};

export default AppRoutes;
