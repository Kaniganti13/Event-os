import React, { useState, useEffect } from 'react';
import { supabase, TEMP_USER_ID } from '../supabaseClient'; // Import the ID
import { Star, MapPin } from 'lucide-react';

const VendorMarketplace = ({ session }) => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  // 1. Fetch Vendors on Load
  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const { data, error } = await supabase.from('vendors').select('*');
      if (error) throw error;
      setVendors(data);
    } catch (error) {
      console.error("Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. The Booking Function
 // Updated Booking Function
  const handleBooking = async (vendor) => {
    // 1. Check if user is logged in
    if (!session || !session.user) {
      alert("Please log in to book a vendor!");
      return;
    }

    const confirm = window.confirm(`Send booking request to ${vendor.name} for ₹${vendor.price_range}?`);
    if (!confirm) return;

    try {
      const { error } = await supabase
        .from('bookings')
        .insert([
          { 
            user_id: session.user.id,   // <--- USE REAL ID
            vendor_id: vendor.id,
            status: 'pending',
            agreed_price: parseFloat(vendor.price_range) // <--- SAVE PRICE
          }
        ]);

      if (error) throw error;
      alert("Booking Request Sent! 🚀 Check your Dashboard.");
      
    } catch (error) {
      alert("Error booking: " + error.message);
    }
  };

  const filteredVendors = filter === 'All' ? vendors : vendors.filter(v => v.category === filter);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Vendor Marketplace</h2>
      
      {/* Category Tabs */}
      <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
        {['All', 'Photography', 'Catering', 'Decor', 'Venue'].map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              filter === cat ? 'bg-slate-900 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && <p>Loading vendors...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map(vendor => (
          <div key={vendor.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-40 bg-gray-200 w-full flex items-center justify-center text-gray-400">
              [Image: {vendor.name}]
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase">{vendor.category}</span>
                  <h3 className="font-bold text-lg text-gray-900">{vendor.name}</h3>
                </div>
                <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-700 text-xs font-bold">
                  <Star size={12} className="mr-1 fill-current" /> {vendor.rating}
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-gray-100 mt-4">
                <span className="font-bold text-gray-900">₹{vendor.price_range}</span>
                
                {/* THE MAGIC BUTTON */}
                <button 
                  onClick={() => handleBooking(vendor)}
                  className="px-4 py-2 bg-slate-900 text-white text-sm rounded-lg hover:bg-slate-800 transition shadow-lg shadow-blue-900/20"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorMarketplace;