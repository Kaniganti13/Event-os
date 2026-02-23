import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight, DollarSign } from 'lucide-react';

const BudgetOptimizer = () => {
  const [totalBudget, setTotalBudget] = useState(500000); // Default 5 Lakhs
  const [breakdown, setBreakdown] = useState([]);

  // The "AI" Logic: Industry Standard Weights
  const weights = {
    "Venue & Catering": 0.40,
    "Decor & Styling": 0.20,
    "Photography": 0.15,
    "Attire & Makeup": 0.15,
    "Music & Entertainment": 0.05,
    "Miscellaneous": 0.05
  };

  // Recalculate whenever the budget number changes
  useEffect(() => {
    const newBreakdown = Object.keys(weights).map(category => ({
      category,
      amount: Math.round(totalBudget * weights[category]),
      percent: weights[category] * 100
    }));
    setBreakdown(newBreakdown);
  }, [totalBudget]);

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto mt-10">
      
      {/* HEADER */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
          <Calculator size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Smart Budget Allocator</h2>
          <p className="text-sm text-gray-500">Enter your limit, we'll do the math.</p>
        </div>
      </div>

      {/* INPUT FIELD */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">Total Event Budget (₹)</label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-3 text-gray-400" size={20} />
          <input 
            type="number" 
            value={totalBudget}
            onChange={(e) => setTotalBudget(Number(e.target.value))}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg text-lg font-semibold focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          />
        </div>
      </div>

      {/* DYNAMIC RESULTS */}
      <div className="space-y-4">
        {breakdown.map((item, index) => (
          <div key={index} className="flex flex-col">
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-gray-700">{item.category}</span>
              <span className="font-bold text-gray-900">₹{item.amount.toLocaleString()}</span>
            </div>
            {/* Animated Bar */}
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${item.percent}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-400 mt-1 text-right">{item.percent}% allocation</p>
          </div>
        ))}
      </div>

      <button className="w-full mt-8 bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition flex items-center justify-center">
        Save This Budget Plan <ArrowRight size={18} className="ml-2" />
      </button>
    </div>
  );
};

export default BudgetOptimizer;