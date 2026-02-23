import React from 'react';
import { Activity, Calendar, DollarSign, Users } from 'lucide-react';

const Sidebar = ({ currentView, setView }) => {
  
  // Helper to style active/inactive buttons
  const getButtonClass = (viewName) => {
    const base = "flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition ";
    if (currentView === viewName) {
      return base + "bg-slate-800 text-orange-400"; // Active Style
    }
    return base + "hover:bg-slate-800 text-white"; // Inactive Style
  };

  return (
    <div className="w-64 bg-slate-900 text-white p-5 hidden md:block h-screen fixed left-0 top-0">
      <h1 className="text-2xl font-bold text-orange-500 mb-10">EventOS</h1>
      
      <nav className="space-y-4">
        {/* Dashboard Button */}
        <div 
          className={getButtonClass('dashboard')} 
          onClick={() => setView('dashboard')}
        >
          <Activity size={20} />
          <span className="font-medium">Dashboard</span>
        </div>

        {/* Budget Button */}
        <div 
          className={getButtonClass('budget')} 
          onClick={() => setView('budget')}
        >
          <DollarSign size={20} />
          <span>Budget Plan</span>
        </div>

        {/* Vendors Button (Coming Soon) */}
        <div 
          className={getButtonClass('vendors')} 
          onClick={() => setView('vendors')}
        >
          <Users size={20} />
          <span>Vendors</span>
        </div>
      </nav>
      
    </div>
    
  );
};

export default Sidebar;