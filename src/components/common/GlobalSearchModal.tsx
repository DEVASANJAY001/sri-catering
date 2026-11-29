import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Sparkles,
  Gift,
  Utensils,
  Briefcase,
  Eye,
  Tag,
  CheckCircle2,
  Flame,
  Leaf,
  Drumstick,
  CalendarCheck,
  ChevronRight,
} from 'lucide-react';
import { MENU_PACKAGES, COMPLIMENTARY_OFFERS, MENU_ITEMS } from '../../data/menu';
import { CATERING_SERVICES } from '../../data/services';
import { MenuPackage, MenuItem } from '../../types/menu';
import { CateringServiceItem } from '../../types/service';
import { ComplimentaryOfferTier } from '../../data/menu';

export interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
  onPreviewFlyer?: (src: string, title: string) => void;
}

type SearchCategoryTab = 'all' | 'packages' | 'offers' | 'services' | 'dishes';

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = '',
  onPreviewFlyer,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<SearchCategoryTab>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, initialQuery]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when search modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Clean, fast fuzzy/token search helper
  const cleanTokens = useMemo(() => {
    return query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 0);
  }, [query]);

  // 1. Search Packages
  const matchedPackages = useMemo(() => {
    if (cleanTokens.length === 0) return MENU_PACKAGES.slice(0, 4);

    return MENU_PACKAGES.filter((pkg) => {
      const searchBlob = `${pkg.name} ${pkg.tamilName || ''} ${pkg.description} ${pkg.badge || ''} ${pkg.category || ''} ${pkg.priceTag} ${pkg.features.join(' ')} ${pkg.highlight}`.toLowerCase();
      return cleanTokens.every((token) => searchBlob.includes(token));
    });
  }, [cleanTokens]);

  // 2. Search Complimentary Offers
  const matchedOffers = useMemo(() => {
    if (cleanTokens.length === 0) return COMPLIMENTARY_OFFERS.tiers;

    return COMPLIMENTARY_OFFERS.tiers.filter((tier) => {
      const searchBlob = `${tier.title} ${tier.tamilTitle || ''} ${tier.description} ${tier.memberLabel} ${tier.badge} ${tier.tagline} ${tier.items.join(' ')} complimentary free`.toLowerCase();
      return cleanTokens.every((token) => searchBlob.includes(token));
    });
  }, [cleanTokens]);

  // 3. Search Catering Services
  const matchedServices = useMemo(() => {
    if (cleanTokens.length === 0) return CATERING_SERVICES.slice(0, 4);

    return CATERING_SERVICES.filter((srv) => {
      const searchBlob = `${srv.title} ${srv.tamilTitle || ''} ${srv.shortDescription} ${srv.fullDescription} ${srv.eventTypesSupported.join(' ')} ${srv.popularAddons.join(' ')} ${srv.badgeText || ''}`.toLowerCase();
      return cleanTokens.every((token) => searchBlob.includes(token));
    });
  }, [cleanTokens]);

  // 4. Search Dishes / Menu Items
  const matchedDishes = useMemo(() => {
    if (cleanTokens.length === 0) return MENU_ITEMS.slice(0, 8);

    return MENU_ITEMS.filter((dish) => {
      const searchBlob = `${dish.name} ${dish.tamilName || ''} ${dish.category} ${dish.description || ''} ${dish.dietaryNorm || ''} ${dish.servingNorm || ''} ${dish.isVegetarian ? 'veg vegetarian' : 'non-veg nonveg'}`.toLowerCase();
      return cleanTokens.every((token) => searchBlob.includes(token));
    }).slice(0, 16); // Cap dishes for fast rendering
  }, [cleanTokens]);

  // Total results count
  const totalResultsCount =
    (activeTab === 'all' || activeTab === 'packages' ? matchedPackages.length : 0) +
    (activeTab === 'all' || activeTab === 'offers' ? matchedOffers.length : 0) +
    (activeTab === 'all' || activeTab === 'services' ? matchedServices.length : 0) +
    (activeTab === 'all' || activeTab === 'dishes' ? matchedDishes.length : 0);

  // Navigation handlers
  const handleSelectPackage = (pkg: MenuPackage) => {
    onClose();
    navigate(`/menu?package=${encodeURIComponent(pkg.id)}`);
  };

  const handleSelectOffer = () => {
    onClose();
    navigate('/menu#complimentary-offers');
  };

  const handleSelectService = (srv: CateringServiceItem) => {
    onClose();
    navigate(`/services/${srv.slug}`);
  };

  const handleSelectDish = (dish: MenuItem) => {
    onClose();
    navigate(`/menu?search=${encodeURIComponent(dish.name)}`);
  };

  const handleQuickTagClick = (tag: string) => {
    setQuery(tag);
    inputRef.current?.focus();
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100000] overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24 animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Search Palette Container */}
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl border border-stone-200/90 w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
        {/* Top Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50/50 flex items-center gap-3">
          <div className="relative flex-1 flex items-center">
            <Search className="w-5 h-5 text-maroon-800 shrink-0 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search biryani (₹250/₹350), complimentary offers, dishes, services..."
              className="w-full bg-transparent text-sm sm:text-base text-stone-900 placeholder:text-stone-400 font-medium focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors"
                title="Clear input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span className="hidden sm:inline">ESC</span>
            <X className="w-4 h-4 sm:hidden" />
          </button>
        </div>

        {/* Category Filter Pills Bar */}
        <div className="px-4 py-2.5 border-b border-stone-200/80 bg-white flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1 rounded-lg font-bold transition-all shrink-0 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-maroon-800 text-white shadow-2xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            All Results
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('packages')}
            className={`px-3 py-1 rounded-lg font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'packages'
                ? 'bg-maroon-800 text-white shadow-2xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Utensils className="w-3 h-3 text-gold" />
            <span>Packages ({matchedPackages.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('offers')}
            className={`px-3 py-1 rounded-lg font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'offers'
                ? 'bg-maroon-800 text-white shadow-2xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Gift className="w-3 h-3 text-amber-500" />
            <span>Complimentary ({matchedOffers.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('services')}
            className={`px-3 py-1 rounded-lg font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'services'
                ? 'bg-maroon-800 text-white shadow-2xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Briefcase className="w-3 h-3 text-emerald-600" />
            <span>Services ({matchedServices.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dishes')}
            className={`px-3 py-1 rounded-lg font-bold transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
              activeTab === 'dishes'
                ? 'bg-maroon-800 text-white shadow-2xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Tag className="w-3 h-3 text-amber-600" />
            <span>Dishes ({matchedDishes.length})</span>
          </button>
        </div>

        {/* Quick Suggestion Chips (when query is short or empty) */}
        {!query && (
          <div className="px-4 py-3 bg-amber-50/50 border-b border-amber-100 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
            <span className="text-[11px] font-bold text-amber-800 shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-gold-dark" />
              Popular:
            </span>
            <button
              onClick={() => handleQuickTagClick('Mutton Biryani 350')}
              className="px-2.5 py-1 rounded-md bg-white border border-amber-200 text-stone-700 hover:border-gold hover:text-maroon-800 font-medium transition-all shrink-0 cursor-pointer"
            >
              Mutton Biryani ₹350
            </button>
            <button
              onClick={() => handleQuickTagClick('Chicken Biryani 250')}
              className="px-2.5 py-1 rounded-md bg-white border border-amber-200 text-stone-700 hover:border-gold hover:text-maroon-800 font-medium transition-all shrink-0 cursor-pointer"
            >
              Chicken Biryani ₹250
            </button>
            <button
              onClick={() => handleQuickTagClick('Complimentary')}
              className="px-2.5 py-1 rounded-md bg-white border border-amber-200 text-stone-700 hover:border-gold hover:text-maroon-800 font-medium transition-all shrink-0 cursor-pointer"
            >
              Complimentary Offers
            </button>
            <button
              onClick={() => handleQuickTagClick('Chicken 65')}
              className="px-2.5 py-1 rounded-md bg-white border border-amber-200 text-stone-700 hover:border-gold hover:text-maroon-800 font-medium transition-all shrink-0 cursor-pointer"
            >
              Chicken 65
            </button>
            <button
              onClick={() => handleQuickTagClick('Wedding')}
              className="px-2.5 py-1 rounded-md bg-white border border-amber-200 text-stone-700 hover:border-gold hover:text-maroon-800 font-medium transition-all shrink-0 cursor-pointer"
            >
              Wedding Packages
            </button>
          </div>
        )}

        {/* Results List Section */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6">
          {totalResultsCount === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Search className="w-10 h-10 text-stone-300 mx-auto" />
              <p className="text-sm font-bold text-stone-700">
                No matching results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try searching with simpler terms like &ldquo;Biryani&rdquo;, &ldquo;Chicken 65&rdquo;, &ldquo;₹250&rdquo;, &ldquo;Ice Cream&rdquo;, or &ldquo;Wedding&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {/* SECTION 1: PACKAGES & BANQUETS */}
              {(activeTab === 'all' || activeTab === 'packages') && matchedPackages.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-maroon-800" />
                      Catering Packages &amp; Leaf Feasts ({matchedPackages.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate('/menu');
                      }}
                      className="text-xs font-bold text-maroon-800 hover:underline flex items-center gap-0.5"
                    >
                      <span>View All in Menu</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {matchedPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        onClick={() => handleSelectPackage(pkg)}
                        className="p-3.5 rounded-2xl border border-stone-200 hover:border-gold hover:bg-amber-50/30 transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group bg-white shadow-2xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-serif font-bold text-sm sm:text-base text-stone-900 group-hover:text-maroon-800 transition-colors">
                              {pkg.name}
                            </span>
                            {pkg.badge && (
                              <span className="px-2 py-0.5 rounded-md bg-gold/15 text-gold-dark text-[10px] font-bold border border-gold/30">
                                {pkg.badge}
                              </span>
                            )}
                            {pkg.flyerImageSrc && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold flex items-center gap-1 border border-emerald-200">
                                <Eye className="w-2.5 h-2.5" />
                                <span>Official Flyer</span>
                              </span>
                            )}
                          </div>

                          {pkg.tamilName && (
                            <p className="font-tamil text-xs text-stone-500 font-medium">
                              {pkg.tamilName}
                            </p>
                          )}

                          <p className="text-xs text-stone-600 line-clamp-1">
                            {pkg.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                          <div className="text-right">
                            <div className="font-black text-maroon-900 text-sm sm:text-base">
                              {pkg.priceTag}
                            </div>
                            <div className="text-[10px] text-stone-500 font-semibold">
                              {pkg.category === 'leaf-meal' ? 'Leaf Meal' : 'Package'}
                            </div>
                          </div>

                          <span className="w-8 h-8 rounded-xl bg-stone-100 group-hover:bg-maroon-800 group-hover:text-white flex items-center justify-center transition-colors text-stone-600">
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 2: COMPLIMENTARY OFFERS */}
              {(activeTab === 'all' || activeTab === 'offers') && matchedOffers.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5 text-amber-500" />
                      Complimentary Event Offers &amp; Perks ({matchedOffers.length})
                    </span>
                    <button
                      type="button"
                      onClick={handleSelectOffer}
                      className="text-xs font-bold text-maroon-800 hover:underline flex items-center gap-0.5"
                    >
                      <span>Showcase Section</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedOffers.map((tier) => (
                      <div
                        key={tier.memberLimit}
                        onClick={handleSelectOffer}
                        className="p-3.5 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/60 to-orange-50/40 hover:border-gold hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between group"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 rounded-md bg-maroon-900 text-amber-200 text-[10px] font-black tracking-wide">
                              {tier.memberLabel}
                            </span>
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-100/80 px-1.5 py-0.5 rounded">
                              {tier.badge}
                            </span>
                          </div>

                          <h4 className="font-serif font-bold text-sm text-stone-900 group-hover:text-maroon-800 transition-colors">
                            {tier.title}
                          </h4>

                          {tier.tamilTitle && (
                            <p className="font-tamil text-xs text-stone-500">
                              {tier.tamilTitle}
                            </p>
                          )}

                          <p className="text-xs text-stone-600 line-clamp-2">
                            {tier.description}
                          </p>
                        </div>

                        <div className="pt-2 flex items-center justify-between border-t border-amber-200/40 mt-2 text-[11px] font-bold text-maroon-800">
                          <span>100% Free Live Setup</span>
                          <span className="flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                            <span>View Perks</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 3: CATERING SERVICES */}
              {(activeTab === 'all' || activeTab === 'services') && matchedServices.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                      Catering &amp; Event Management Services ({matchedServices.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate('/services');
                      }}
                      className="text-xs font-bold text-maroon-800 hover:underline flex items-center gap-0.5"
                    >
                      <span>All Services</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {matchedServices.map((srv) => (
                      <div
                        key={srv.id}
                        onClick={() => handleSelectService(srv)}
                        className="p-3.5 rounded-2xl border border-stone-200 hover:border-emerald-600/50 hover:bg-emerald-50/20 transition-all cursor-pointer flex items-center justify-between gap-3 group bg-white shadow-2xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-serif font-bold text-sm text-stone-900 group-hover:text-emerald-800 transition-colors">
                              {srv.title}
                            </span>
                            {srv.badgeText && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                                {srv.badgeText}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-600 line-clamp-1">
                            {srv.shortDescription}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-stone-400 font-medium">
                            <span>Capacity: {srv.guestCountRange}</span>
                            <span>•</span>
                            <span>{srv.eventTypesSupported.slice(0, 2).join(', ')}</span>
                          </div>
                        </div>

                        <span className="w-8 h-8 rounded-xl bg-stone-100 group-hover:bg-emerald-700 group-hover:text-white flex items-center justify-center transition-colors text-stone-600 shrink-0">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 4: DISHES & MENU ITEMS */}
              {(activeTab === 'all' || activeTab === 'dishes') && matchedDishes.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-amber-600" />
                      Individual Dishes &amp; Specialties ({matchedDishes.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate(`/menu?search=${encodeURIComponent(query)}`);
                      }}
                      className="text-xs font-bold text-maroon-800 hover:underline flex items-center gap-0.5"
                    >
                      <span>Filter Menu Page</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchedDishes.map((dish) => (
                      <div
                        key={dish.id}
                        onClick={() => handleSelectDish(dish)}
                        className="p-3 rounded-xl border border-stone-200 hover:border-gold hover:bg-stone-50 transition-all cursor-pointer flex items-center justify-between gap-2 group bg-white shadow-2xs"
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          {/* Veg / Non-Veg Indicator Icon */}
                          <div
                            className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                              dish.isVegetarian
                                ? 'border-emerald-600 bg-white'
                                : 'border-rose-700 bg-white'
                            }`}
                            title={dish.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
                          >
                            <div
                              className={`w-2 h-2 rounded-full ${
                                dish.isVegetarian ? 'bg-emerald-600' : 'bg-rose-700'
                              }`}
                            />
                          </div>

                          <div className="truncate">
                            <span className="font-medium text-xs sm:text-sm text-stone-800 group-hover:text-maroon-800 transition-colors truncate block">
                              {dish.name}
                            </span>
                            {dish.tamilName && (
                              <span className="font-tamil text-[10px] text-stone-400 block truncate">
                                {dish.tamilName}
                              </span>
                            )}
                          </div>
                        </div>

                        <span className="text-[10px] px-2 py-0.5 rounded bg-stone-100 text-stone-600 font-semibold shrink-0">
                          {dish.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Info & Shortcuts */}
        <div className="p-3 sm:p-4 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Instant Search • Sri Caterers Chennai
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono text-stone-400">
            <span>Press ESC to close</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
