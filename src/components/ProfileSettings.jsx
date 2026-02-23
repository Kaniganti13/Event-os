import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Save, User, Calendar, Type } from 'lucide-react';

const ProfileSettings = ({ session }) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    full_name: '',
    event_name: 'My Grand Event',
    event_date: '2026-12-12'
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error) throw error;
      if (data) setProfile(data);
    } catch (error) {
      console.error("Error fetching profile:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: session.user.id,
          ...profile,
          updated_at: new Date()
        });

      if (error) throw error;
      alert("Profile updated successfully! 🎉");
    } catch (error) {
      alert("Error updating profile: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 text-slate-500">Loading profile data...</div>;

  return (
    <div className="p-4 md:p-10 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-blue-600 font-bold text-xs uppercase tracking-[0.2em] mb-1">Settings</h2>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Profile & Event</h1>
        <p className="text-slate-500 mt-2 font-medium">Manage your personal details and event configuration.</p>
      </div>

      <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
        
        <form onSubmit={updateProfile} className="space-y-6 relative z-10 max-w-2xl">
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Your Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                type="text" 
                value={profile.full_name || ''}
                onChange={(e) => setProfile({...profile, full_name: e.target.value})}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-slate-700"
                placeholder="e.g. Roshita Kaniganti"
              />
            </div>
          </div>

          {/* Event Name */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Event Name</label>
            <div className="relative">
              <Type className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                type="text" 
                value={profile.event_name || ''}
                onChange={(e) => setProfile({...profile, event_name: e.target.value})}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-slate-700"
                placeholder="e.g. The Grand Wedding"
              />
            </div>
          </div>

          {/* Event Date */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Target Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                type="date" 
                value={profile.event_date || ''}
                onChange={(e) => setProfile({...profile, event_date: e.target.value})}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium text-slate-700"
              />
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              disabled={saving}
              className="flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-slate-900/20 disabled:opacity-70"
            >
              <Save size={18} className="mr-2" />
              {saving ? 'Saving...' : 'Save Profile Details'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSettings;