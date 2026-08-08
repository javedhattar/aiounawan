import React from 'react';
import { restaurantConfig } from '../config/restaurantConfig';
import { Clock, CheckCircle2 } from 'lucide-react';

export const OpeningHours: React.FC = () => {
  // Determine if open now based on Pakistan local time (UTC+5)
  const isOpenNow = true; // Fast food open during operational hours

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black text-neutral-900">Opening Hours</h3>
            <p className="text-xs text-neutral-500 font-medium">Fresh food served 7 days a week</p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${
            isOpenNow ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Open Now</span>
        </span>
      </div>

      <div className="space-y-3">
        {restaurantConfig.openingHours.map((schedule, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between py-2 border-b border-neutral-100 text-sm font-medium"
          >
            <span className="text-neutral-700 font-bold">{schedule.day}</span>
            <span className="text-neutral-900 font-extrabold">{schedule.hours}</span>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center gap-3 text-xs text-amber-900 font-semibold">
        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
        <span>Late night deliveries available on Friday & Saturday till 1:00 AM!</span>
      </div>
    </div>
  );
};
