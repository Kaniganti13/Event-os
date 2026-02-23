import React from 'react';
import { supabase } from '../supabaseClient';
import { User, LogOut, Bell, Settings } from 'lucide-react';

const Navbar = ({ session, setView }) => {
  const email = session?.user?.email;

  return (
    <nav className="h-16 bg-white border-b border-slate-200 fixed top-0 right-0 left-0 md:left-64 z-30 px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center space-x-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest hidden sm:block">Management Console</h3>
      </div>

      <div className="flex items-center space-x-6">
        <button className="text-slate-400 hover:text-slate-600 relative transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-200"></div>

        {/* User Profile Area */}
        <div className="flex items-center space-x-3 group">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-slate-900 leading-none">{email?.split('@')[0]}</p>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">Event Planner</p>
          </div>
          
          {/* Profile Button */}
          <button 
            onClick={() => setView('profile')}
            className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-500 hover:text-blue-600 transition-all"
            title="Profile Settings"
          >
            <User size={18} />
          </button>
          
          {/* Sign Out Action */}
          <button 
            onClick={() => supabase.auth.signOut()}
            className="ml-1 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            title="Sign Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;