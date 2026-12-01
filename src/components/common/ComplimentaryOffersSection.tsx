import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  CalendarCheck,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Modal } from './Modal';
import { getWhatsAppUrl, openWhatsAppWithContext } from '../../utils/whatsapp';

export interface ComplimentaryOffersSectionProps {
  onPreviewImage?: (src: string, title: string) => void;
  className?: string;
  compact?: boolean;
}

interface FlyerCardItem {
  id: string;
  title: string;
  tamilTitle: string;
  badgeType: 'maroon' | 'gold' | 'turmeric' | 'leaf';
  priceTag: string;
  imageSrc: string;
  alt: string;
  description: string;
  items: string[];
  enquiryParam: string;
  whatsappText: string;
}

const FLYER_ITEMS: FlyerCardItem[] = [
  {
    id: 'flyer-mutton-biryani',
    title: 'Wood-Fired Mutton Biryani',
    tamilTitle: 'விறகடுப்பு மட்டன் பிரியாணி இலை சாப்பாடு',
    badgeType: 'maroon',
    priceTag: '₹350/- Per Leaf',
    imageSrc: '/assets/images/wood-fire-mutton-biryani-350.jpeg',
    alt: 'Authentic Wood-Fired Mutton Biryani Package Flyer',
    description: 'Traditional wood-fire slow dum mutton biryani prepared with tender halal meat, aromatic seeraga samba rice, and authentic Tamil spices.',
    items: [
      'Wood-Fired Mutton Biryani',
      'Crispy Chicken 65',
      'Rich Bread Halwa',
      'Creamy Onion Raitha',
      'Traditional Brinjal Curry (Ennai Kathirikai)',
      'Fresh Banana Leaf Service',
      'Packaged Drinking Water Bottle',
      'Complimentary Ice Cream & Service for 100+ Guests',
    ],
    enquiryParam: 'pkg-mutton-biryani',
    whatsappText:
      'Hello Sri Caterers, I would like to enquire about your ₹350 Authentic Wood-Fired Mutton Biryani package.',
  },
  {
    id: 'flyer-chicken-biryani',
    title: 'Wood-Fired Chicken Biryani',
    tamilTitle: 'விறகடுப்பு சிக்கன் பிரியாணி இலை சாப்பாடு',
    badgeType: 'gold',
    priceTag: '₹250/- Per Leaf',
    imageSrc: '/assets/images/wood-fire-chicken-biryani-250.jpeg',
    alt: 'Authentic Wood-Fired Chicken Biryani Package Flyer',
    description: 'Firewood-cooked chicken biryani with succulent chicken pieces, golden ghee aroma, and authentic wedding banquet accompaniments.',
    items: [
      'Wood-Fired Chicken Biryani',
      'Crispy Chicken 65',
      'Rich Bread Halwa',
      'Creamy Onion Raitha',
      'Traditional Brinjal Curry (Ennai Kathirikai)',
      'Fresh Banana Leaf Service',
      'Packaged Drinking Water Bottle',
      'Complimentary Ice Cream & Service for 100+ Guests',
    ],
    enquiryParam: 'pkg-chicken-biryani',
    whatsappText:
      'Hello Sri Caterers, I would like to enquire about your ₹250 Authentic Wood-Fired Chicken Biryani package.',
  },
  {
    id: 'flyer-complimentary-v2',
    title: 'Complimentary Event Offers',
    tamilTitle: 'எல்லோர்க்கும் எல்லாம் — விழா சிறப்பு இலவச சலுகைகள் (100 - 800 நபர்கள்)',
    badgeType: 'turmeric',
    priceTag: '100% Free Live Setup',
    imageSrc: '/assets/images/complimentary-event-offers.png',
    alt: 'Sri Caterers - Make Your Event More Special with Our Complimentary Offers Flyer',
    description: 'Make Your Event More Special with Our Complimentary Offers. Premium Catering, Professional Service & Memorable Celebrations — free live counters scaled by your guest count.',
    items: [
      'Upto 100 Members: Ice Cream Scoops',
      'Upto 300 Members: Welcome Drinks',
      'Upto 500 Members: Pop Corn & Cotton Candy',
      'Upto 800 Members: Fruits & Beeda',
      'Premium Catering • Professional Service • Memorable Celebrations',
      'Valid for Weddings, Receptions & Grand Family Celebrations',
    ],
    enquiryParam: 'complimentary-offers',
    whatsappText:
      'Hello Sri Caterers, I would like to know how to claim your Complimentary Event Offers (Ice cream scoops, Welcome drinks, Pop corn & Cotton candy, Fruits & Beeda) for my function.',
  },
  {
    id: 'flyer-complimentary-v1',
    title: 'Celebration Privileges & Stalls',
    tamilTitle: 'எல்லோர்க்கும் எல்லாம் - பிரத்யேக விழா உபசரிப்பு',
    badgeType: 'leaf',
    priceTag: 'Free Event Privilege',
    imageSrc: '/assets/images/WhatsApp Image 2026-11-29 at 9.32.20 AM (2).jpeg',
    alt: 'Sri Caterers Celebration Privileges & Live Stalls Flyer',
    description: 'Complete royal event management perks designed to give your guests an unforgettable dining and carnival experience.',
    items: [
      'Live Ice Cream Scoops Station',
      'Fresh Mocktail Welcome Drinks',
      'Hot Butter Popcorn & Fluffy Cotton Candy',
      'Premium Fruit Counter & Sweet Beeda',
      'Full Banana Leaf Table Setting & Clean-up',
      'Courteous Uniformed Service Boys',
    ],
    enquiryParam: 'complimentary-offers',
    whatsappText:
      'Hello Sri Caterers, I would like to enquire about your Celebration Event Privileges and Live Stalls.',
  },
];

export const ComplimentaryOffersSection: React.FC<ComplimentaryOffersSectionProps> = ({
  onPreviewImage,
  className = '',
}) => {
  const [selectedFlyer, setSelectedFlyer] = useState<FlyerCardItem | null>(null);

  const handleOpenDetails = (flyer: FlyerCardItem) => {
    setSelectedFlyer(flyer);
  };

  const getBadgeClasses = (type: FlyerCardItem['badgeType']) => {
    switch (type) {
      case 'maroon':
        return 'bg-maroon-900 text-white border-maroon-700';
      case 'gold':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'turmeric':
        return 'bg-turmeric-100 text-turmeric-900 border-turmeric-300';
      case 'leaf':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-300';
    }
  };

  return (
    <section id="complimentary-offers" className={`space-y-6 ${className}`}>
      {/* Clean, Subtle Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-gold/40 text-maroon-900 text-xs font-bold tracking-wide uppercase">
          <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
          <span>Featured Packages &amp; Complimentary Offers</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-stone-900">
          Official Menus &amp; Special Privileges
        </h2>
        <p className="text-xs sm:text-sm text-stone-600">
          Tap <strong>View Details</strong> on any flyer below to see full inclusions and book an enquiry.
        </p>
      </div>

      {/* Single Row of 4 Image Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {FLYER_ITEMS.map((flyer) => (
          <div
            key={flyer.id}
            className="group bg-white rounded-2xl border border-stone-200/90 hover:border-gold/60 p-3 sm:p-3.5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            {/* Flyer Image Container */}
            <div
              onClick={() => handleOpenDetails(flyer)}
              className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-stone-100 cursor-pointer mb-3 shadow-2xs group-hover:shadow transition-shadow"
            >
              <img
                src={flyer.imageSrc}
                alt={flyer.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors" />

              {/* Price / Privilege Badge Overlay */}
              <div className="absolute top-2.5 right-2.5">
                <span
                  className={`px-2.5 py-1 rounded-lg text-xs font-black shadow-xs border ${getBadgeClasses(
                    flyer.badgeType
                  )}`}
                >
                  {flyer.priceTag}
                </span>
              </div>
            </div>

            {/* Flyer Info */}
            <div className="space-y-1.5 mb-3 flex-1">
              <h3 className="font-serif font-bold text-sm sm:text-base text-stone-900 group-hover:text-maroon-800 transition-colors leading-tight">
                {flyer.title}
              </h3>
              <p className="font-tamil text-xs text-stone-500 font-medium line-clamp-1">
                {flyer.tamilTitle}
              </p>
            </div>

            {/* Simple View Details Button */}
            <button
              type="button"
              onClick={() => handleOpenDetails(flyer)}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-md active:scale-98 transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4 text-gold" />
              <span>View Details</span>
            </button>
          </div>
        ))}
      </div>

      {/* Details & Enquiry Modal */}
      {selectedFlyer && (
        <Modal
          isOpen={Boolean(selectedFlyer)}
          onClose={() => setSelectedFlyer(null)}
          title={selectedFlyer.title}
          maxWidth="2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Flyer Image */}
            <div className="md:col-span-5 space-y-2">
              <div
                onClick={() => {
                  if (onPreviewImage) {
                    onPreviewImage(selectedFlyer.imageSrc, selectedFlyer.title);
                  }
                }}
                className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 shadow-xs cursor-zoom-in group"
                title="Click to view full screen"
              >
                <img
                  src={selectedFlyer.imageSrc}
                  alt={selectedFlyer.alt}
                  className="w-full h-auto max-h-[65vh] object-contain mx-auto"
                />
                <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-bold gap-1.5">
                  <Eye className="w-4 h-4" />
                  <span>Zoom Flyer</span>
                </div>
              </div>
              <p className="text-[11px] text-stone-400 text-center">
                Click image to zoom full screen
              </p>
            </div>

            {/* Right: Package Details & Enquiry Action */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-black border ${getBadgeClasses(
                      selectedFlyer.badgeType
                    )}`}
                  >
                    {selectedFlyer.priceTag}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-black text-maroon-950">
                  {selectedFlyer.title}
                </h3>
                <p className="font-tamil text-xs sm:text-sm text-stone-600 font-medium">
                  {selectedFlyer.tamilTitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {selectedFlyer.description}
              </p>

              {/* Inclusions List */}
              <div className="space-y-2 pt-2 border-t border-stone-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Package Inclusions &amp; Highlights:
                </h4>
                <div className="space-y-1.5">
                  {selectedFlyer.items.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-stone-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons: Enquiry + WhatsApp */}
              <div className="pt-4 border-t border-stone-200 space-y-2.5">
                <Link
                  to={`/enquiry?package=${encodeURIComponent(selectedFlyer.enquiryParam)}`}
                  onClick={() => setSelectedFlyer(null)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all"
                >
                  <CalendarCheck className="w-4 h-4 text-gold" />
                  <span>Enquire for This Package</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>

                <a
                  href={getWhatsAppUrl({
                    itemName: selectedFlyer.title,
                    itemCategory: 'Flyer Package',
                    itemPrice: selectedFlyer.priceTag,
                    customText: selectedFlyer.whatsappText,
                    pageUrl: `/menu?package=${encodeURIComponent(selectedFlyer.enquiryParam)}`,
                  })}
                  onClick={(e) => {
                    e.preventDefault();
                    openWhatsAppWithContext({
                      itemName: selectedFlyer.title,
                      itemCategory: 'Flyer Package',
                      itemPrice: selectedFlyer.priceTag,
                      customText: selectedFlyer.whatsappText,
                      pageUrl: `/menu?package=${encodeURIComponent(selectedFlyer.enquiryParam)}`,
                    });
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100/70 text-emerald-800 text-xs sm:text-sm font-bold transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
