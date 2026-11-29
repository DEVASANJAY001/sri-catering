import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  Sparkles,
  Gift,
  Utensils,
  Briefcase,
  Tag,
  ChevronRight,
} from 'lucide-react';
import { MENU_PACKAGES, COMPLIMENTARY_OFFERS, MENU_ITEMS } from '../../data/menu';
import { CATERING_SERVICES } from '../../data/services';

export interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

interface SearchResultItem {
  id: string;
  category: 'package' | 'offer' | 'service' | 'dish';
  categoryLabel: string;
  title: string;
  subtitle?: string;
  priceTag?: string;
  onClick: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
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

  // Clean tokens for fuzzy matching
  const cleanTokens = useMemo(() => {
    return query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter((t) => t.length > 0);
  }, [query]);

  // Search Results
  const results = useMemo<SearchResultItem[]>(() => {
    if (cleanTokens.length === 0) return [];

    const items: SearchResultItem[] = [];

    // 1. Match Packages
    for (const pkg of MENU_PACKAGES) {
      const blob = `${pkg.name} ${pkg.tamilName || ''} ${pkg.priceTag} ${pkg.description} ${pkg.features.join(' ')}`.toLowerCase();
      if (cleanTokens.every((t) => blob.includes(t))) {
        items.push({
          id: `pkg-${pkg.id}`,
          category: 'package',
          categoryLabel: 'Package',
          title: pkg.name,
          subtitle: pkg.tamilName || pkg.highlight,
          priceTag: pkg.priceTag,
          onClick: () => {
            onClose();
            navigate(`/menu?package=${encodeURIComponent(pkg.id)}`);
          },
        });
      }
    }

    // 2. Match Complimentary Offers
    for (const tier of COMPLIMENTARY_OFFERS.tiers) {
      const blob = `${tier.title} ${tier.tamilTitle || ''} ${tier.memberLabel} ${tier.badge} ${tier.description} free complimentary stall offer`.toLowerCase();
      if (cleanTokens.every((t) => blob.includes(t))) {
        items.push({
          id: `offer-${tier.memberLimit}`,
          category: 'offer',
          categoryLabel: 'Free Offer',
          title: tier.title,
          subtitle: `${tier.memberLabel} • ${tier.badge}`,
          priceTag: '100% Free Setup',
          onClick: () => {
            onClose();
            navigate('/menu#complimentary-offers');
          },
        });
      }
    }

    // 3. Match Services
    for (const srv of CATERING_SERVICES) {
      const blob = `${srv.title} ${srv.tamilTitle || ''} ${srv.shortDescription} ${srv.fullDescription}`.toLowerCase();
      if (cleanTokens.every((t) => blob.includes(t))) {
        items.push({
          id: `srv-${srv.id}`,
          category: 'service',
          categoryLabel: 'Service',
          title: srv.title,
          subtitle: srv.tamilTitle || srv.shortDescription,
          priceTag: 'Banquet & Event',
          onClick: () => {
            onClose();
            navigate(`/services/${srv.slug}`);
          },
        });
      }
    }

    // 4. Match Dishes (cap to 4)
    let dishCount = 0;
    for (const dish of MENU_ITEMS) {
      if (dishCount >= 4) break;
      const blob = `${dish.name} ${dish.tamilName || ''} ${dish.category} ${dish.description || ''}`.toLowerCase();
      if (cleanTokens.every((t) => blob.includes(t))) {
        dishCount++;
        items.push({
          id: `dish-${dish.id}`,
          category: 'dish',
          categoryLabel: 'Dish',
          title: dish.name,
          subtitle: dish.tamilName || dish.category,
          priceTag: dish.isVegetarian ? 'Pure Veg' : 'Non-Veg',
          onClick: () => {
            onClose();
            navigate(`/menu?search=${encodeURIComponent(dish.name)}`);
          },
        });
      }
    }

    return items.slice(0, 8);
  }, [cleanTokens, navigate, onClose]);

  // Default Featured Items when query is empty
  const defaultItems = useMemo<SearchResultItem[]>(() => {
    return [
      {
        id: 'def-mutton',
        category: 'package',
        categoryLabel: 'Package',
        title: 'Authentic Wood-Fire Mutton Biryani',
        subtitle: 'விறகடுப்பு மட்டன் பிரியாணி இலை சாப்பாடு',
        priceTag: '₹350 / Leaf',
        onClick: () => {
          onClose();
          navigate('/menu?package=pkg-mutton-biryani');
        },
      },
      {
        id: 'def-chicken',
        category: 'package',
        categoryLabel: 'Package',
        title: 'Authentic Wood-Fire Chicken Biryani',
        subtitle: 'விறகடுப்பு சிக்கன் பிரியாணி இலை சாப்பாடு',
        priceTag: '₹250 / Leaf',
        onClick: () => {
          onClose();
          navigate('/menu?package=pkg-chicken-biryani');
        },
      },
      {
        id: 'def-complimentary',
        category: 'offer',
        categoryLabel: 'Free Offer',
        title: 'Complimentary Live Stalls & Perks',
        subtitle: 'Free Ice Cream, Welcome Drinks, Popcorn & Candy',
        priceTag: '100% Free Live Setup',
        onClick: () => {
          onClose();
          navigate('/menu#complimentary-offers');
        },
      },
      {
        id: 'def-veg',
        category: 'package',
        categoryLabel: 'Package',
        title: 'Royal 39-Item Wedding Feast',
        subtitle: '39 வகை ராயல் திருமண இரவு விருந்து',
        priceTag: '₹299 / Plate',
        onClick: () => {
          onClose();
          navigate('/menu?package=pkg-dinner-299');
        },
      },
    ];
  }, [navigate, onClose]);

  const getCategoryIcon = (category: SearchResultItem['category']) => {
    switch (category) {
      case 'package':
        return <Utensils className="w-4 h-4 text-maroon-800" />;
      case 'offer':
        return <Gift className="w-4 h-4 text-amber-600" />;
      case 'service':
        return <Briefcase className="w-4 h-4 text-emerald-700" />;
      case 'dish':
        return <Tag className="w-4 h-4 text-stone-600" />;
    }
  };

  const getCategoryBadge = (category: SearchResultItem['category']) => {
    switch (category) {
      case 'package':
        return 'bg-maroon-50 text-maroon-800 border-maroon-200';
      case 'offer':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'service':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'dish':
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  };

  if (!isOpen) return null;

  const displayList = query ? results : defaultItems;

  return createPortal(
    <div className="fixed inset-0 z-[100000] overflow-y-auto bg-stone-950/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24 animate-in fade-in duration-150">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Clean & Focused Search Dialog */}
      <div className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 sm:px-5 py-3.5 border-b border-stone-200 bg-white gap-3">
          <Search className="w-5 h-5 text-maroon-800 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search menus, biryani, offers, dishes..."
            className="w-full bg-transparent text-sm sm:text-base text-stone-900 placeholder:text-stone-400 font-medium focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-stone-400 bg-stone-100 border border-stone-200 rounded">
              ESC
            </kbd>
          )}
          <button
            type="button"
            onClick={onClose}
            className="sm:hidden p-1 text-stone-400 hover:text-stone-700"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Chips (when empty) */}
        {!query && (
          <div className="px-4 py-2.5 bg-stone-50/80 border-b border-stone-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
            <span className="text-[11px] font-bold text-stone-400 shrink-0 flex items-center gap-1 mr-1">
              <Sparkles className="w-3 h-3 text-gold-dark" />
              Quick:
            </span>
            {['Mutton Biryani', 'Chicken Biryani', 'Complimentary Offers', 'Wedding Feast'].map(
              (tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setQuery(tag);
                    inputRef.current?.focus();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 hover:border-gold hover:text-maroon-800 text-stone-600 text-xs font-medium transition-all shrink-0 cursor-pointer shadow-2xs"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        )}

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 sm:p-3 divide-y divide-stone-100">
          {query && results.length === 0 ? (
            <div className="text-center py-10 px-4 space-y-2">
              <Search className="w-8 h-8 text-stone-300 mx-auto" />
              <p className="text-sm font-bold text-stone-700">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-stone-400">
                Try searching &ldquo;Biryani&rdquo;, &ldquo;₹350&rdquo;, &ldquo;Ice Cream&rdquo;, or &ldquo;Wedding&rdquo;.
              </p>
            </div>
          ) : (
            <div>
              <div className="px-3 py-1.5 text-[11px] font-bold tracking-wider uppercase text-stone-400">
                {query ? `Search Results (${results.length})` : 'Popular Menus & Privileges'}
              </div>

              <div className="space-y-1 mt-1">
                {displayList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className="w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl hover:bg-stone-50 border border-transparent hover:border-stone-200/80 transition-all text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1 mr-3">
                      <div className="w-9 h-9 rounded-xl bg-stone-100 group-hover:bg-maroon-50 flex items-center justify-center shrink-0 transition-colors">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-stone-900 group-hover:text-maroon-900 text-sm truncate">
                            {item.title}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.2 rounded border shrink-0 ${getCategoryBadge(
                              item.category
                            )}`}
                          >
                            {item.categoryLabel}
                          </span>
                        </div>
                        {item.subtitle && (
                          <p className="text-xs text-stone-500 font-medium truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.priceTag && (
                        <span className="text-xs font-bold text-stone-800 group-hover:text-maroon-800 transition-colors">
                          {item.priceTag}
                        </span>
                      )}
                      <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-maroon-800 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Minimal Footer */}
        <div className="px-4 py-2.5 border-t border-stone-100 bg-stone-50 flex items-center justify-between text-xs text-stone-400">
          <span className="font-medium">Sri Caterers • Chennai</span>
          <span className="hidden sm:inline font-mono text-[11px]">Press ESC to close</span>
        </div>
      </div>
    </div>,
    document.body
  );
};
