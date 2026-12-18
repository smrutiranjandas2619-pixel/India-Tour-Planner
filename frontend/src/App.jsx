import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import Ambient3DBackground from './components/Ambient3DBackground';

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
          <div className="relative flex flex-col min-h-screen bg-[#080b11]">
            {/* Real-time 3D Constellation & Comet Background + Perspective Horizon */}
            <Ambient3DBackground />
            <div className="ambient-3d-stage" aria-hidden="true">
              <div className="ambient-3d-orb-a absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sunsetCoral/15 blur-3xl" />
              <div className="ambient-3d-orb-b absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-oceanTeal/15 blur-3xl" />
              <div className="ambient-3d-grid" />
            </div>

            <Navbar />
            <main className="relative z-10 flex-grow pt-[112px] sm:pt-[76px]">
              <AppRoutes />
            </main>
            <div className="relative z-10">
              <Footer />
            </div>
          </div>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
