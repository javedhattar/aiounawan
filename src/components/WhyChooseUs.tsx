import React from 'react';
import { Leaf, Award, DollarSign, Zap, ShieldCheck, MessageSquareCode } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: '100% fresh and carefully selected high-quality ingredients sourced daily.',
      color: 'bg-emerald-500/10 text-emerald-600',
    },
    {
      icon: Award,
      title: 'Great Taste',
      description: 'Authentic Pakistani fast food recipes prepared with mouthwatering flavor.',
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      icon: DollarSign,
      title: 'Affordable Prices',
      description: 'Premium quality fast food offered at pocket-friendly student and family prices.',
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      icon: Zap,
      title: 'Fast Service',
      description: 'Rapid food preparation and quick home delivery right to your door step.',
      color: 'bg-red-500/10 text-red-600',
    },
    {
      icon: ShieldCheck,
      title: 'Hygienic Preparation',
      description: 'Prepared in a clean, sanitized kitchen adhering to strict health standards.',
      color: 'bg-purple-500/10 text-purple-600',
    },
    {
      icon: MessageSquareCode,
      title: 'Easy WhatsApp Ordering',
      description: 'Place your order in seconds with auto-formatted messages on WhatsApp.',
      color: 'bg-emerald-600/10 text-emerald-600',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-white scroll-mt-12 border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-red-600 bg-red-100 px-3 py-1 rounded-full">
            OUR COMMITMENT
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 tracking-tight">
            Why Choose AIOUNAWAN?
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base font-medium">
            We take pride in bringing you hot, delicious, and hygienic fast food made with real care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-50 p-8 rounded-3xl border border-neutral-100 hover:border-red-200 hover:shadow-lg transition-all duration-300 space-y-4 group"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform`}
                >
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-neutral-900 group-hover:text-red-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
