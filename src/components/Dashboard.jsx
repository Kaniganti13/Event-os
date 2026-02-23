import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { AlertCircle } from 'lucide-react';

const Dashboard = ({ session }) => {
  const [loading, setLoading] = useState(true);
  
  // Profile Data State
  const [profileData, setProfileData] = useState({
    full_name: '',
    event_name: 'My Event',
    event_date: ''
  });

  const [stats, setStats] = useState({
    totalBudget: 500000,
    spent: 0,
    bookingCount: 0
  });

  // Reverted to the clean Green & Gray colors
  const COLORS = ['#10B981', '#E5E7EB']; 

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      if (!session) return;

      // 1. Fetch User Profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (profile) {
        setProfileData({
          full_name: profile.full_name || session.user.email.split('@')[0],
          event_name: profile.event_name || 'My Event',
          event_date: profile.event_date || ''
        });
      }

      // 2. Fetch Bookings
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('agreed_price')
        .eq('user_id', session.user.id);

      if (error) throw error;

      const totalSpent = bookings.reduce((sum, item) => sum + (item.agreed_price || 0), 0);
      setStats({
        totalBudget: 500000,
        spent: totalSpent,
        bookingCount: bookings.length
      });

    } catch (error) {
      console.error("Error loading dashboard:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const healthScore = Math.min(stats.bookingCount * 20, 100);
  const pieData = [{ name: 'Completed', value: healthScore }, { name: 'Remaining', value: 100 - healthScore }];

  // Safe Date Formatting to prevent "Invalid Date"
  let formattedDate = 'No Target Date';
  if (profileData.event_date) {
    const d = new Date(profileData.event_date);
    if (!isNaN(d.getTime())) {
      formattedDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  }

  if (loading) return <div className="p-8 text-gray-500">Loading your dashboard...</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      
      {/* HEADER: Clean and simple */}
      <header className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-1">{profileData.event_name} Console</h2>
          <p className="text-gray-500">Welcome back, <span className="font-semibold text-gray-700">{profileData.full_name}</span>. Target: {formattedDate}</p>
        </div>
        <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${healthScore === 100 ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
          Status: {healthScore === 100 ? 'Ready to Party!' : 'In Progress'}
        </span>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* 1. HEALTH SCORE CARD */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col items-center">
          <h3 className="text-gray-500 font-medium mb-2 uppercase text-xs tracking-wider">Event Health Score</h3>
          <div className="h-40 w-40 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={40} outerRadius={60} startAngle={180} endAngle={0} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pt-10">
              <span className="text-4xl font-bold text-emerald-500">{healthScore}%</span>
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-2 font-medium">{stats.bookingCount} Vendors Booked</p>
        </div>

        {/* 2. REAL BUDGET TRACKING */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 font-medium mb-4 uppercase text-xs tracking-wider">Budget Utilization</h3>
          <div className="flex justify-between items-end mb-2">
            <span className="text-2xl font-bold text-gray-800">₹{stats.spent.toLocaleString()}</span>
            <span className="text-sm text-gray-400 mb-1">of ₹{stats.totalBudget.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5 mt-4">
            <div 
              className="bg-blue-500 h-2.5 rounded-full transition-all duration-1000" 
              style={{ width: `${Math.min((stats.spent / stats.totalBudget) * 100, 100)}%` }}
            ></div>
          </div>
          <p className="text-xs text-blue-600 mt-3 font-medium">
            {Math.round((stats.spent / stats.totalBudget) * 100)}% Budget Used
          </p>
        </div>

        {/* 3. ALERTS */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-red-500 font-medium mb-4 flex items-center uppercase text-xs tracking-wider">
            <AlertCircle size={16} className="mr-2"/> Action Required
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start text-sm text-gray-700 bg-red-50 p-3 rounded-lg border border-red-100">
              <span className="w-2 h-2 bg-red-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
              Review Catering Contracts
            </li>
            <li className="flex items-start text-sm text-gray-700 bg-orange-50 p-3 rounded-lg border border-orange-100">
              <span className="w-2 h-2 bg-orange-500 rounded-full mt-1.5 mr-3 flex-shrink-0"></span>
              Venue Deposit Due
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;