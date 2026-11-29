import { siteConfig } from '../config/siteConfig';

export interface WhatsAppMessageOptions {
  /** Optional custom intro message text */
  customText?: string;
  /** Name of the item/package/service/flyer */
  itemName?: string;
  /** Category or type: e.g. 'Package' | 'Service' | 'Offer' | 'Flyer' | 'Dish' */
  itemCategory?: string;
  /** Price tag: e.g. '₹350 / Leaf', '₹250 / Leaf' */
  itemPrice?: string;
  /** Specific page or product URL path (e.g. '/menu?package=pkg-mutton-biryani') */
  pageUrl?: string;
  /** Page or context title */
  pageTitle?: string;
  /** Enquiry ID or Reference */
  enquiryId?: string;
}

/**
 * Builds a formatted WhatsApp URL containing the specific item details and the active page/product link,
 * enabling the admin to instantly see exactly what the user was looking at.
 */
export function getWhatsAppUrl(options: WhatsAppMessageOptions = {}): string {
  const number = siteConfig.whatsappNumber || '918608188101';

  // Resolve absolute page link
  let fullUrl = '';
  if (options.pageUrl) {
    if (options.pageUrl.startsWith('http')) {
      fullUrl = options.pageUrl;
    } else if (typeof window !== 'undefined') {
      fullUrl = `${window.location.origin}${options.pageUrl.startsWith('/') ? '' : '/'}${options.pageUrl}`;
    } else {
      fullUrl = `https://sricaterers.in${options.pageUrl.startsWith('/') ? '' : '/'}${options.pageUrl}`;
    }
  } else if (typeof window !== 'undefined' && window.location.href) {
    fullUrl = window.location.href;
  } else {
    fullUrl = 'https://sricaterers.in';
  }

  // Construct message lines
  const lines: string[] = ['Hello Sri Caterers! 👋'];

  if (options.enquiryId) {
    lines.push('', `I just submitted an enquiry (Ref: #${options.enquiryId}).`);
    if (options.customText) {
      lines.push(options.customText);
    }
  } else if (options.customText) {
    lines.push('', options.customText);
  } else if (options.itemName) {
    const category = options.itemCategory || 'Package';
    const price = options.itemPrice ? ` (${options.itemPrice})` : '';
    lines.push(
      '',
      'I would like to enquire about:',
      `📌 ${category}: ${options.itemName}${price}`
    );
  } else {
    lines.push('', 'I would like to enquire about catering services for my event.');
  }

  // Add the exact page or product link so admin can identify it instantly
  if (fullUrl) {
    const linkLabel = options.itemName ? 'Product Link' : 'Page Link';
    lines.push('', `🔗 ${linkLabel}:`, fullUrl);
  }

  const message = lines.join('\n');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Click handler that dynamically evaluates the current browser URL on click,
 * preventing stale URLs in single-page apps.
 */
export function openWhatsAppWithContext(
  options: WhatsAppMessageOptions = {},
  target: string = '_blank'
): void {
  const url = getWhatsAppUrl(options);
  if (typeof window !== 'undefined') {
    window.open(url, target, 'noopener,noreferrer');
  }
}
