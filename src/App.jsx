import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import Auth from './components/Auth';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import BudgetOptimizer from './components/BudgetOptimizer';
import VendorMarketplace from './components/VendorMarketplace';
import Navbar from './components/Navbar';
import ProfileSettings from './components/ProfileSettings';

function App() {
  const [session, setSession] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (!session) {
    return <Auth />;
  }

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen font-sans antialiased">
      {/* Sidebar stays on the left */}
      <Sidebar currentView={currentView} setView={setCurrentView} />

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:ml-64 relative">
        
        {/* Professional Top Nav */}
        <Navbar session={session} setView={setCurrentView} />

        {/* Page Content with top padding so it doesn't hide under Navbar */}
        <main className="mt-16 flex-1 overflow-y-auto">
          {currentView === 'dashboard' && <Dashboard session={session} />}
          {currentView === 'budget' && <BudgetOptimizer />}
          {currentView === 'vendors' && <VendorMarketplace session={session} />}
          {currentView === 'profile' && <ProfileSettings session={session} />}
        </main>
      </div>
    </div>
  );
}

export default App;