import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Gift, ArrowRight, Eye, CheckCircle2, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import { Badge } from './Badge';
import { COMPLIMENTARY_OFFERS } from '../../data/menu';

export interface ComplimentaryOffersSectionProps {
  onPreviewImage?: (src: string, title: string) => void;
  className?: string;
  compact?: boolean;
}

export const ComplimentaryOffersSection: React.FC<ComplimentaryOffersSectionProps> = ({
  onPreviewImage,
  className = '',
  compact = false,
}) => {
  const handleOpenFlyer = () => {
    if (onPreviewImage) {
      onPreviewImage(
        COMPLIMENTARY_OFFERS.flyerImageSrc,
        'Sri Caterers - Official Complimentary Event Offers'
      );
    }
  };

  return (
    <section
      id="complimentary-offers"
      className={`rounded-3xl bg-gradient-to-br from-maroon-950 via-stone-900 to-maroon-900 text-white p-6 sm:p-10 lg:p-12 border border-gold/40 shadow-2xl relative overflow-hidden ${className}`}
    >
      {/* Background Ornamentation */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-maroon-700/20 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="relative z-10 space-y-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-bold tracking-wide uppercase">
            <Gift className="w-3.5 h-3.5 text-gold" />
            <span>Sri Caterers Event Privilege</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            Make Your Event More Special with Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-gold to-turmeric-400">
              Complimentary Offers
            </span>
          </h2>

          <p className="font-tamil text-sm sm:text-base text-amber-200/90 font-medium">
            {COMPLIMENTARY_OFFERS.tamilHeader}
          </p>

          <p className="text-xs sm:text-sm text-stone-300 max-w-2xl mx-auto leading-relaxed">
            As your celebration guest count grows, enjoy completely free live snack stalls, welcome drink bars, and dessert counters on us!
          </p>

          {/* Quick Flyer Preview Pill Button */}
          {onPreviewImage && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={handleOpenFlyer}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold/15 hover:bg-gold/25 border border-gold/40 text-amber-300 hover:text-amber-200 text-xs font-bold transition-all cursor-pointer shadow-xs"
              >
                <Eye className="w-4 h-4 text-gold" />
                <span>View Official Offers Flyer</span>
              </button>
            </div>
          )}
        </div>

        {/* 4 Tier Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {COMPLIMENTARY_OFFERS.tiers.map((tier, idx) => (
            <div
              key={tier.memberLimit}
              className="rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/50 p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden backdrop-blur-xs shadow-lg"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-gold to-turmeric-500 opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-4">
                {/* Member Badge & Step Indicator */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-lg bg-gold/20 text-gold-light border border-gold/30 text-xs font-black tracking-wide">
                    {tier.memberLabel}
                  </span>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                    Tier {idx + 1}
                  </span>
                </div>

                {/* Perk Title */}
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {tier.title}
                  </h3>
                  <p className="font-tamil text-xs text-stone-300 mt-0.5">
                    {tier.tamilTitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-300 leading-relaxed">
                  {tier.description}
                </p>

                {/* Inclusions List */}
                <div className="pt-2 border-t border-white/10 space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-amber-300 font-bold block">
                    Complimentary Inclusions:
                  </span>
                  {tier.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-xs text-stone-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tagline / Status */}
              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-amber-200/90 font-medium">
                  {tier.tagline}
                </span>
                <span className="font-bold text-emerald-400">100% Free</span>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Core Quality Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
          <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
            <Award className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs font-bold text-stone-200">Premium Catering Quality</span>
          </div>
          <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
            <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs font-bold text-stone-200">Professional Uniformed Service</span>
          </div>
          <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
            <HeartHandshake className="w-4 h-4 text-gold shrink-0" />
            <span className="text-xs font-bold text-stone-200">Memorable Celebrations Guaranteed</span>
          </div>
        </div>

        {/* Call to Action Footer */}
        <div className="text-center pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/enquiry"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl font-bold text-sm text-maroon-950 bg-gradient-to-r from-amber-300 via-gold to-turmeric-400 hover:from-amber-400 hover:to-turmeric-500 shadow-xl transition-all cursor-pointer group"
          >
            <span>Claim Complimentary Offers in Your Enquiry</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a
            href="https://wa.me/918608188101?text=Hi%20Sri%20Caterers,%20I%20would%20like%20to%20know%20more%20about%20your%20Complimentary%20Event%20Offers%20for%20my%20function."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
          >
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
