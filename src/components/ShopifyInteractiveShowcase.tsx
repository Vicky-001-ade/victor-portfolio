import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Zap, Sparkles, TrendingUp, DollarSign, Percent, Check, ArrowRight } from 'lucide-react';

export const ShopifyInteractiveShowcase: React.FC = () => {
  const [monthlyTraffic, setMonthlyTraffic] = useState<number>(50000);
  const [currentAov, setCurrentAov] = useState<number>(120);
  const [currentConversion, setCurrentConversion] = useState<number>(1.8);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'cart-drawer',
    'speed-boost',
    'bundle-builder',
  ]);

  const shopifyFeaturesList = [
    {
      id: 'cart-drawer',
      name: 'Dynamic Slide-Out Cart Drawer',
      boost: '+28% AOV Lift',
      desc: 'Free shipping progress bar, instant upsell recommendations, and 1-click checkout.',
    },
    {
      id: 'speed-boost',
      name: 'Sub-Second Liquid Speed Engine',
      boost: '+35% Conversion Lift',
      desc: 'Optimization achieving 95+ Mobile Google PageSpeed Index.',
    },
    {
      id: 'bundle-builder',
      name: 'Custom Product Bundle & Saver',
      boost: '+$42 Avg Order Value',
      desc: 'Interactive mix & match bundle configurator with tier discounts.',
    },
    {
      id: 'subscription-ui',
      name: 'Recharge & Skio Subscription UI',
      boost: '+180% Recurring LTV',
      desc: 'Frictionless subscription onboarding with custom frequency selectors.',
    },
  ];

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  // Calculation Logic
  const currentMonthlyRevenue = (monthlyTraffic * (currentConversion / 100)) * currentAov;
  const estimatedConversionLift = 0.8 + selectedFeatures.length * 0.35; // e.g. +1.2% conversion
  const newConversion = currentConversion + estimatedConversionLift;
  const newAov = currentAov + selectedFeatures.length * 15;
  const projectedMonthlyRevenue = (monthlyTraffic * (newConversion / 100)) * newAov;
  const monthlyRevenueLift = Math.max(0, projectedMonthlyRevenue - currentMonthlyRevenue);
  const annualRevenueLift = monthlyRevenueLift * 12;

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
      <div className="rounded-3xl p-8 md:p-14 glass-panel border border-[var(--border-color)] relative overflow-hidden bg-[var(--bg-secondary)] shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent-1)]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-3 font-sora text-xs uppercase tracking-widest text-[var(--accent-1)] font-semibold mb-4">
          <Sparkles className="w-4 h-4 text-[var(--accent-1)]" />
          <span>SHOPIFY REVENUE CALCULATOR</span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-clash text-xl sm:text-2xl md:text-3xl font-bold uppercase text-[var(--text-primary)] mb-4"
        >
          CALCULATE YOUR <span className="gradient-text-futuristic">SHOPIFY GROWTH.</span>
        </motion.h2>

        <p className="font-sans text-sm md:text-base text-[var(--text-secondary)] max-w-2xl mb-12">
          Select Victor's signature bespoke Shopify architectural features to see estimated conversion and annual revenue projection for your brand.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Input Sliders */}
            <div className="space-y-6 p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)]">
              {/* Traffic Slider */}
              <div>
                <div className="flex justify-between items-center mb-2 font-sora text-xs">
                  <span className="text-[var(--text-secondary)] uppercase">Monthly Visitors</span>
                  <span className="font-bold text-[var(--accent-1)] font-clash text-base">
                    {monthlyTraffic.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="250000"
                  step="5000"
                  value={monthlyTraffic}
                  onChange={(e) => setMonthlyTraffic(Number(e.target.value))}
                  className="w-full h-2 bg-[var(--bg-secondary)] rounded-lg appearance-none cursor-pointer accent-[var(--accent-1)]"
                />
              </div>

              {/* Current AOV Slider */}
              <div>
                <div className="flex justify-between items-center mb-2 font-sora text-xs">
                  <span className="text-[var(--text-secondary)] uppercase">Current Average Order Value (AOV)</span>
                  <span className="font-bold text-[var(--accent-1)] font-clash text-base">
                    ${currentAov}
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="5"
                  value={currentAov}
                  onChange={(e) => setCurrentAov(Number(e.target.value))}
                  className="w-full h-2 bg-[var(--bg-secondary)] rounded-lg appearance-none cursor-pointer accent-[var(--accent-1)]"
                />
              </div>

              {/* Current Conversion Rate Slider */}
              <div>
                <div className="flex justify-between items-center mb-2 font-sora text-xs">
                  <span className="text-[var(--text-secondary)] uppercase">Current Conversion Rate</span>
                  <span className="font-bold text-[var(--accent-1)] font-clash text-base">
                    {currentConversion}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.1"
                  value={currentConversion}
                  onChange={(e) => setCurrentConversion(Number(e.target.value))}
                  className="w-full h-2 bg-[var(--bg-secondary)] rounded-lg appearance-none cursor-pointer accent-[var(--accent-1)]"
                />
              </div>
            </div>

            {/* Features Selection List */}
            <div>
              <p className="font-sora text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] mb-4">
                SELECT BESPOKE SHOPIFY FEATURES:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {shopifyFeaturesList.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      data-cursor="OPEN"
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isChecked
                          ? 'bg-[var(--accent-1)]/10 border-[var(--accent-1)] shadow-md'
                          : 'bg-[var(--bg-primary)] border-[var(--border-color)] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-clash font-bold text-xs uppercase text-[var(--text-primary)]">
                          {feat.name}
                        </span>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                            isChecked
                              ? 'bg-[var(--accent-1)] border-[var(--accent-1)] text-[#08090d] font-bold'
                              : 'border-[var(--border-color)]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                      <span className="font-sora text-[10px] font-bold text-[var(--accent-1)] uppercase">
                        {feat.boost}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Projection Card */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] shadow-2xl flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2 mb-6 text-[var(--accent-1)]">
                <TrendingUp className="w-5 h-5" />
                <span className="font-sora text-xs font-bold uppercase tracking-widest">
                  PROJECTED ANNUAL LIFT
                </span>
              </div>

              <div className="mb-8">
                <span className="font-sora text-xs text-[var(--text-secondary)] uppercase block mb-1">
                  ESTIMATED ADDITIONAL ANNUAL REVENUE:
                </span>
                <span className="font-clash text-4xl sm:text-5xl font-bold text-[var(--accent-1)] block">
                  +${Math.round(annualRevenueLift).toLocaleString()}
                </span>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--border-color)] text-xs font-sora">
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Estimated New Conversion:</span>
                  <span className="font-bold text-[var(--text-primary)]">{newConversion.toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Estimated New AOV:</span>
                  <span className="font-bold text-[var(--text-primary)]">${Math.round(newAov)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-secondary)]">Monthly Revenue Lift:</span>
                  <span className="font-bold text-[var(--accent-1)]">+${Math.round(monthlyRevenueLift).toLocaleString()}/mo</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              data-cursor="OPEN"
              className="mt-8 w-full py-4 rounded-xl bg-[var(--accent-1)] text-[var(--bg-primary)] font-sora font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <span>CLAIM THIS SHOPIFY GROWTH</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
