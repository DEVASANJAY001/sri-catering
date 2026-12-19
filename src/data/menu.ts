import { MenuItem, MenuPackage } from '../types/menu';

export interface ComplimentaryOfferTier {
  memberLimit: number;
  memberLabel: string;
  title: string;
  tamilTitle: string;
  items: string[];
  description: string;
  tagline: string;
  badge: string;
}

export const COMPLIMENTARY_OFFERS = {
  header: 'Make Your Event More Special with Our Complimentary Offers',
  tamilHeader: 'எல்லோர்க்கும் எல்லாம் — உங்கள் நிகழ்வை மேலும் சிறப்பாக்கும் இலவச சலுகைகள்',
  subheading: 'Premium Catering • Professional Service • Memorable Celebrations',
  tagline: "Let's Make Your Celebration Unforgettable",
  flyerImageSrc: '/assets/images/complimentary-event-offers.png',
  tiers: [
    {
      memberLimit: 100,
      memberLabel: 'Upto 100 Members',
      title: 'Ice Cream Scoops',
      tamilTitle: 'சுவையான ஐஸ்கிரீம் ஸ்கூப்ஸ்',
      items: ['Rich Assorted Ice Cream Scoops'],
      description: 'Chilled premium ice cream scoops served to delight all your dining guests.',
      tagline: 'Sweet finale for your guests',
      badge: 'Starter Tier',
    },
    {
      memberLimit: 300,
      memberLabel: 'Upto 300 Members',
      title: 'Welcome Drinks',
      tamilTitle: 'குளிர்ச்சியான வெல்கம் டிரிங்க்ஸ்',
      items: ['Refreshing Welcome Drinks Bar', 'Plus Ice Cream Scoops'],
      description: 'Chilled mocktails & fresh welcome drinks station to greet guests upon arrival.',
      tagline: 'Warm royal welcome',
      badge: 'Popular Tier',
    },
    {
      memberLimit: 500,
      memberLabel: 'Upto 500 Members',
      title: 'Pop Corn & Cotton Candy',
      tamilTitle: 'பாப்கார்ன் & பஞ்சுமிட்டாய் லைவ் ஸ்டால்',
      items: ['Hot Buttered Pop Corn Live Machine', 'Fluffy Pink Cotton Candy Live Stall', 'Welcome Drinks', 'Ice Cream Scoops'],
      description: 'Interactive live fun stalls spinning fresh cotton candy & popping hot popcorn for kids and families.',
      tagline: 'Fun carnival experience',
      badge: 'Celebration Special',
    },
    {
      memberLimit: 800,
      memberLabel: 'Upto 800 Members',
      title: 'Fruits & Beeda',
      tamilTitle: 'பழங்கள் & பாரம்பரிய இனிப்பு பீடா',
      items: ['Exquisite Fresh Cut Fruit Display', 'Traditional Sweet Beeda (Paan) Counter', 'Pop Corn Live Machine', 'Cotton Candy Live Stall', 'Welcome Drinks', 'Ice Cream Scoops'],
      description: 'Grand carved fruit buffet presentation with authentic digestif sweet beeda counter for a royal feast send-off.',
      tagline: 'Grand royal hospitality',
      badge: 'Grand Royal Tier',
    },
  ],
};

export const MENU_PACKAGES: MenuPackage[] = [
  {
    id: 'pkg-chicken-biryani',
    name: 'Authentic Wood-Fired Chicken Biryani Package',
    tamilName: 'விறகடுப்பு சிக்கன் பிரியாணி இலை சாப்பாடு (₹250/-)',
    priceTag: '₹250 / Leaf',
    perLeafPrice: 250,
    highlight: 'Traditional Taste • Rich Aroma • Royal Feast',
    description: 'Authentic Tamil wood-fired chicken dum biryani cooked over real firewood with pure country ghee and fragrant spices. Complete banana leaf feast served with Crispy Chicken 65, Bread Halwa, Onion Raitha, Brinjal Curry, and Water Bottle.',
    category: 'leaf-meal',
    dietaryNorm: 'halal-non-veg',
    features: [
      'Wood-Fired Chicken Dum Biryani',
      'Crispy Chicken 65 (Included)',
      'Rich Bread Halwa with fried cashews',
      'Chilled Creamy Onion Raitha',
      'Traditional Brinjal Curry (Ennai Kathirikai)',
      'Fresh Banana Leaf Service',
      'Packaged Drinking Water Bottle',
      'Eligible for Tiered Complimentary Live Stalls (100 - 800+ guests)'
    ],
    imageSrc: '/assets/images/packages/pkg-chicken-biryani.jpg',
    flyerImageSrc: '/assets/images/wood-fire-chicken-biryani-250.jpeg',
    badge: 'Popular Feast'
  },
  {
    id: 'pkg-mutton-biryani',
    name: 'Authentic Wood-Fired Mutton Biryani Package',
    tamilName: 'விறகடுப்பு மட்டன் பிரியாணி இலை சாப்பாடு (₹350/-)',
    priceTag: '₹350 / Leaf',
    perLeafPrice: 350,
    highlight: 'Traditional Taste • Rich Aroma • Royal Feast',
    description: 'Our crown jewel. Tender goat meat slow-cooked with aromatic Seeraga Samba rice over real firewood and country ghee. Served on banana leaf with Crispy Chicken 65, Bread Halwa, Onion Raitha, Brinjal Curry, and Water Bottle.',
    category: 'leaf-meal',
    dietaryNorm: 'halal-non-veg',
    features: [
      'Wood-Fired Mutton Dum Biryani (Seeraga Samba rice)',
      'Crispy Chicken 65 (Included)',
      'Sweet Bread Halwa with fried cashews',
      'Chilled Creamy Onion Raitha',
      'Ennai Kathirikai (Brinjal Curry)',
      'Fresh Banana Leaf Service',
      'Packaged Drinking Water Bottle',
      'Eligible for Tiered Complimentary Live Stalls (100 - 800+ guests)'
    ],
    imageSrc: '/assets/images/packages/pkg-mutton-biryani.jpg',
    flyerImageSrc: '/assets/images/wood-fire-mutton-biryani-350.jpeg',
    badge: 'Best Seller'
  },
  {
    id: 'pkg-wedding-royal-175k',
    name: 'Grand Royal Wedding & Event Package',
    tamilName: 'ராயல் திருமண விருந்து முழுமையான பேக்கேஜ் (₹1,75,000/-)',
    priceTag: '₹1,75,000 Complete',
    highlight: '100% Halal Certified Complete Celebration',
    description: 'All-inclusive wedding catering package featuring interactive live counters, authentic wood-fire mutton biryani, and multi-course vegetarian feasts.',
    category: 'wedding-grand',
    dietaryNorm: 'all',
    features: [
      'Live Stalls: Tea & Coffee machine live, Mojito counter live, Fruit Salad bar, Ice cream (Mukkani), Hot Beeda stall',
      'Wood-Fire Mutton Biryani Counter: Mutton biryani, Chicken 65, Chicken gravy, Idiyappam, Meetha khana, Firni, Naan, Brinjal, Raitha',
      'Grand Veg Menu: Jamun, Chapathi, Paneer Butter Masala, Mini Thattu Idly, Mini Uthappam, Sambar, Veg Kuruma, Curd Rice, Bisibelebath, Bhagalabath, Rice, Rasam, Appalam, Pickle',
      'Complete Service Staff: Uniformed service boys, banana leaves, roll paper, bottled water (300ml)'
    ],
    imageSrc: '/assets/images/WhatsApp Image 2026-10-07 at 9.30.46 PM.jpeg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-07 at 9.30.46 PM.jpeg',
    badge: 'Grand Wedding Special'
  },

  {
    id: 'pkg-mega-600pax-198k',
    name: 'Mega Wedding Celebration Package (600 Guests)',
    tamilName: 'மெகா திருமண & வரவேற்பு பேக்கேஜ் (600 நபர்கள் - ₹1.98 லட்சம்)',
    priceTag: '₹1.98 Lakhs Only',
    highlight: 'Full Catering + Complete Event Management',
    description: 'Complete event management and catering for 600 members across Chennai (Villivakkam, Perambur and all surrounding areas).',
    category: 'event-management',
    dietaryNorm: 'all',
    features: [
      'Dinner for 600 Members (Authentic Veg & Non-Veg feasts)',
      'Professional Photography & Videography team',
      'DJ Music with sound & PA system',
      'Live Popcorn & Cotton Candy spinning machines',
      'Welcome Juice & Welcome Girls',
      'Ice Cream & Beeda Counters',
      'Bridal HD Makeup, Saree Draping & Mehandi artist',
      'Reception Jothika Malai Garlands (2 Nos)',
      'Live Traditional Chenda Melam (6 Artists)',
      'Special Dining Table & Hall Decoration with Roll Paper'
    ],
    imageSrc: '/assets/images/packages/pkg-mega-600pax-198k.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-11 at 1.23.00 PM (1).jpeg',
    flyerImages: [
      '/assets/images/WhatsApp Image 2026-10-11 at 1.23.00 PM (1).jpeg',
      '/assets/images/WhatsApp Image 2026-10-11 at 1.23.00 PM.jpeg'
    ],
    badge: 'All-In-One Mega Package'
  },
  {
    id: 'pkg-traditional-4tier-leaf',
    name: 'Traditional 4-Tier Catering Tariff Card',
    tamilName: 'பாரம்பரிய கேட்டரிங் மெனு கார்டுகள் (காலை, மதியம், இரவு)',
    priceTag: 'Per Leaf Tariff Sets',
    highlight: '3 Complete Menu Sets: Dinner ₹280-₹290, Lunch ₹160-₹180, Snacks ₹180',
    description: 'Our authentic South Indian multi-tier catering menu cards featuring full multi-course meals: Royal Dinner (₹280/₹290), Traditional Lunch Feast (₹160/₹180), and Evening Snacks (₹180).',
    category: 'tariff-card',
    dietaryNorm: 'pure-veg',
    features: [
      'Menu Card 1 (Dinner ₹290 / Lunch ₹180 / B/F ₹160): Gulab Jamun, Veg Briyani, Chapathi, Vatha Kuzhambu, 3 Chutneys, Siruparupu Payasam & Leaf Meals',
      'Menu Card 2 (Dinner ₹280 / Lunch ₹160 / B/F ₹160 / Snacks ₹160): Malai Chum Chum, Romali Roti, Paneer Butter Masala, Mushroom Briyani & Evening Bonda',
      'Menu Card 3 (Snacks ₹180 / Drinks ₹90 / B/F ₹160): Hot Filter Coffee, Paniyaram, Medu Vada, Onion Pakoda, Jigarthanda & Horlicks/Boost Counters'
    ],
    imageSrc: '/assets/images/packages/pkg-traditional-4tier-leaf.jpg',
    flyerImageSrc: '/assets/images/catlog1.png',
    flyerImages: [
      '/assets/images/catlog1.png',
      '/assets/images/catlog2.png',
      '/assets/images/catlog3.png'
    ],
    badge: '3 Traditional Menu Cards'
  },
  {
    id: 'pkg-dinner-299',
    name: 'Grand 39-Item Royal Dinner Banquet (₹299/Plate)',
    tamilName: 'பிரமாண்ட 39 வகை ராயல் இரவு விருந்து (₹299/-)',
    priceTag: '₹299 / Plate',
    perLeafPrice: 299,
    highlight: '39 Items: Rasamalai, Biryani, Rumali Roti, 5 Live Counters & 2 Welcome Girls',
    description: 'Our most popular per-plate royal dinner feast with 39 delicacies including authentic sweets, Palakkai biryani, Rumali roti, Paneer butter masala, Thattu idli, 5 live counters, uniformed service boys, and 2 welcome hostesses.',
    category: 'tariff-card',
    dietaryNorm: 'pure-veg',
    features: [
      'Sweets & Desserts: Rasamalai, Malai Roll, Tender Coconut (Elaneer) Payasam, Vanilla Ice Cream, Sweet Beeda, Fresh Cut Fruits, Popcorn, Cotton Candy',
      'Starters & Soups: Senai Chops, American Manchurian, Veg Roll, Parveen Paneer, Veg Soup, Potato Chips',
      'Hot Tiffin & Breads: Rumali Roti, Paneer Butter Masala, Thattu Idli with spicy Vadacurry, Soft Idiyappam with Kurma, Veg Noodles',
      'Signature Biryani Course: Palakkai (Jackfruit) Dum Biryani with Onion Raitha',
      'Traditional Plantain Leaf Course: Hot Steamed Rice, Sambar Sadham, Vatha Kuzhambu, Paruppu Rasam, Curd Rice, Thayir Pachadi, Pickle, Neat Appalam, Veg Vanjaram Fish',
      'Hospitality & Amenities: Welcome Drink, Kumbakonam Filter Coffee, 300ml Bottled Water, Table Cloth & Paper Roll, Uniformed Service Boys, 2 Welcome Girls'
    ],
    imageSrc: '/assets/images/packages/pkg-dinner-299.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.41 PM.jpeg',
    badge: 'Best Value Dinner ₹299'
  },
  {
    id: 'pkg-tiffen-160',
    name: 'Auspicious Muhurtham Tiffen Package (₹160/Plate)',
    tamilName: 'சுப முகூர்த்த டிபன் பேக்கேஜ் (₹160/-)',
    priceTag: '₹160 / Plate',
    perLeafPrice: 160,
    highlight: '14 Items: Carrot Halwa, Thattu Idli, Ghee Pongal, Poori & Filter Coffee',
    description: 'Traditional South Indian auspicious morning tiffin course featuring 14 items prepared with pure ghee and served hot on fresh plantain leaves.',
    category: 'tariff-card',
    dietaryNorm: 'pure-veg',
    features: [
      'Carrot Halwa slow-cooked in pure ghee with roasted cashews',
      'Melt-in-mouth Thattu Idli with Crispy Medu Vadai',
      'Authentic Ghee Ven Pongal with whole cashews & cracked pepper',
      'Crispy Puffed Poori with Potato Masala',
      'Fluffy Idiyappam with spicy South Indian Vadacurry',
      'Traditional Drumstick & Shallot Sambar, Coconut Chutney & Spicy Kara Chutney',
      'Fresh Plantain Leaf Service, 300ml Bottled Water & Degree Filter Coffee'
    ],
    imageSrc: '/assets/images/packages/pkg-tiffen-160.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.41 PM.jpeg',
    badge: 'Morning Muhurtham ₹160'
  },
  {
    id: 'pkg-reception-live-stalls',
    name: 'Grand Reception Feast & 13 Live Stall Counters',
    tamilName: 'பிரமாண்ட வரவேற்பு விருந்து & 13 நேரடி ஸ்டால்கள்',
    priceTag: 'Premium Banquet Special',
    highlight: '21 Dinner Courses + 13 Live Stalls (Fruit Stall, Ice Cream, DJ, Carving)',
    description: 'A lavish reception experience combining a 21-item banquet dinner with 13 live counters: fresh fruit stall, hot carrot halwa, vanilla & butterscotch ice creams, sweet beeda, popcorn, cotton candy, Aarathi plates (25), vegetable carving, juices, filter coffee, and DJ sound setup.',
    category: 'wedding-grand',
    dietaryNorm: 'all',
    features: [
      '13 Live Counters & Amenities: Fresh Fruit Stall, Hot Carrot Halwa counter, Vanilla & Butterscotch Ice Cream, Hill Banana, Sweet Beeda, Popcorn machine, Cotton Candy spinner, 25 Decorated Aarathi Thattu, Vegetable Carving art, Fresh Fruit Juice, Kumbakonam Filter Coffee, Professional DJ Sound System',
      'Banquet Delicacies: Rasamalai, Kaju Pista Roll, Elaneer Payasam, Cauliflower 65, Chapati with Paneer Butter Masala, Mini Uthappam with Kara Chutney',
      'Main Course: Dum Biryani with Onion Raitha, Sambar Sadham with Potato Oil Roast, National Poriyal, Potato Chips, Appalam, Paruppu Rasam, Curd Rice with Mango Thokku & Mor Milagai',
      'Optional Afternoon Lunch Addon: Steamed Rice, Sambar, Rasam, Poriyal, Mor, Appalam, Pickle, Payasam, Masal Vadai, Bottled Water'
    ],
    imageSrc: '/assets/images/packages/pkg-reception-live-stalls.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.40 PM.jpeg',
    flyerImages: [
      '/assets/images/WhatsApp Image 2026-10-16 at 8.07.40 PM.jpeg',
      '/assets/images/complimentary-event-offers.png',
    ],
    badge: '13 Live Stalls & DJ'
  },
  {
    id: 'pkg-baby-shower-feasts',
    name: 'Seemantham & Valakaapu 3-Tier Variety Feasts (Menus 1, 2, 3)',
    tamilName: 'சீமந்தம் & வளைகாப்பு 3 அடுக்கு கலவை சாத விருந்து',
    priceTag: '3-Tier Custom Packages',
    highlight: '5 to 11 Auspicious Variety Rices, Dahi Vada & Traditional Payasam',
    description: 'Specially crafted 3-tier traditional menus for Seemantham, Valakaapu, and Baby Shower ceremonies featuring auspicious variety rices (Puli, Lemon, Coconut, Mango, Beetroot, Capsicum Basmati, Gobi), Dahi Vada, fresh thuvaiyal, and paruppu payasam.',
    category: 'leaf-meal',
    dietaryNorm: 'pure-veg',
    features: [
      'Menu 1 (Auspicious 5-Rice): Sweet, Dahi Vada (Curd Vadai), Pudina Thuvaiyal, Veg Biryani with Onion Raitha, Bisibelebath, Curd Rice, Puli Sadham, Lemon Sadham, Coconut Rice, White Rice, Rasam, Potato Pea Varuval, Poriyal, Appalam, Milk Payasam, Pickle, 300ml Bottled Water',
      'Menu 2 (Deluxe 7-Rice): Sweet, Pudina Thuvaiyal, Veg Biryani with Onion Raitha, Puli Sadham, Lemon Sadham, Curry Leaf (Karuveppilai) Sadham, Coconut Rice, Beetroot Sadham, Mango Rice (Seasonal), White Rice, Sambar, Vathakozhambu, Rasam, Mor, Potato Pea Varuval, Tri-Colour Poriyal, Kootu, Appalam, Dahi Vada, Arasi Payasam, 300ml Water',
      'Menu 3 (Royal 11-Rice Mega Feast): 2 Sweets, Pudina Thuvaiyal, Dahi Vada, Mushroom Biryani with Onion Raitha, Sambar Sadham, Curd Rice, Puli Sadham, Lemon Sadham, Curry Leaf Sadham, Beetroot Sadham, Capsicum Basmati Rice, Gobi Rice, Mango Sadham, Pudina Sadham, Carrot Sadham, Karunai Mochai Chops, Beans Usili, Aviyal, Cabbage Kootu, Appalam, Pickle, Paruppu Payasam, 300ml Water'
    ],
    imageSrc: '/assets/images/packages/pkg-baby-shower-feasts.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.42 PM (2).jpeg',
    badge: 'Auspicious Seemantham'
  },
  {
    id: 'pkg-raj-banquet-seemantham',
    name: 'Raj Banquet Hall Seemantham Saapadu Special',
    tamilName: 'ராஜ் பேங்க்வட் ஹால் சீமந்த சாப்பாடு ஸ்பெஷல்',
    priceTag: 'Banquet Special Quote',
    highlight: 'Pot Elaneer Payasam, Malai Roll, Jackfruit Biryani & Cassata Dessert',
    description: 'Exclusive banquet hall baby shower menu featuring pot-served tender coconut payasam, Malai roll, Veg prawn, Stuffed parotta, Kadai paneer, Palakkai biryani, and 6 variety rices with Cassata ice cream.',
    category: 'leaf-meal',
    dietaryNorm: 'pure-veg',
    features: [
      'Starters & Sweets: Malai Roll, Elaneer Payasam served in Clay Pot, Dahi Vada (Thayir Vadai), Veg Prawn (வெஜ் இறா)',
      'Tiffin Course: Stuffed Parotta with Kadai Paneer',
      'Biryani Course: Palakkai (Jackfruit) Dum Biryani with Thayir Pachadi',
      '6 Auspicious Variety Rices: Mango Sadham, Puli Sadham, Sambar Sadham, Curd Rice, Coconut Rice, Rasambath',
      'Accompaniments: Traditional Kerala Aviyal, Potato Varuval, Crispy Chips, Appalam, Pickle, 300ml Bottled Water',
      'Dessert & Beverage: Cassata Ice Cream, Sweet Beeda, Kumbakonam Filter Coffee'
    ],
    imageSrc: '/assets/images/packages/pkg-raj-banquet-seemantham.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.13.20 PM.jpeg',
    badge: 'Clay Pot Payasam Special'
  },
  {
    id: 'pkg-total-or-labour-contract',
    name: 'Traditional Tamil Feast (Total Contract or Labour-Only)',
    tamilName: 'சைவ உணவுகள் மொத்த காண்ட்ராக்ட் / லேபர் (கூலி) காண்ட்ராக்ட்',
    priceTag: 'Total / Labour Contract',
    highlight: 'Flexible Total Contract (வித் மெட்டீரியல்) or Labour-Only (கூலி) Options',
    description: 'Authentic pure vegetarian catering available under both Total Contract (all groceries and ingredients provided) and Labour/Coolie Contract (skilled master chefs and uniformed service staff only).',
    category: 'tariff-card',
    dietaryNorm: 'pure-veg',
    features: [
      'Chettinad Auspicious Sweets: Kavuni Arisi Pongal (Black rice pongal), Sakkara Pongal, Kalkandu Sadham, Kada Prasadam, Aval Pongal',
      'Special Biryanis: Mushroom Biryani, Mealmaker Biryani, Veg Biryani, Ghee Jeera Rice, Ghee Kashmiri Pulao',
      '10 Traditional Variety Rices: Puli Sadham, Lemon Sadham, Tomato Sadham, Pudina Sadham, Coriander (Malli) Sadham, Curry Leaf Sadham, Coconut Rice, Mango Sadham, Paruppu Podi Ghee Rice, Curd Rice',
      'Curries & Gravies: Chettinad Kathirikkai Pulimandi, Kadamba Puli Kootu, Urulai Kizhangu Masal, Thakkali Thokku, Veg Kurma, Ghee Sambar, Pudina Thuvaiyal, Vathal Vadagam, Mavadu, Ma-Inji & Onion Pickles',
      'Booking Modes: Total Contract (All materials included) or Labour/Coolie Contract (Preparation & service only)'
    ],
    imageSrc: '/assets/images/packages/pkg-total-or-labour-contract.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.41 PM (1).jpeg',
    badge: 'Total / Labour Contract'
  },
  {
    id: 'pkg-tiffin-combos-1-to-9',
    name: '9 Curated Special Tiffin Combos (Menus 1 to 9)',
    tamilName: 'ஸ்பெஷல் டிபன் மெனு காம்போக்கள் (1 முதல் 9 வரை)',
    priceTag: '9 Curated Sets',
    highlight: 'Madurai Jigarthanda, Badam Basundi, Shahi Tukda, Bun Parotta, Kothu Parotta',
    description: 'Nine distinctive evening tiffin and dinner sets curated for wedding receptions, engagement ceremonies, and private family parties.',
    category: 'tariff-card',
    dietaryNorm: 'pure-veg',
    features: [
      'Menu 1: Badam Basundi, Peas Parotta, Kurma, Curd Onion, Mini Podi Idli (5), Veg Uthappam (2), Sambar, 2 Chutneys, Hot Badam Milk',
      'Menu 2: Shahi Tukda, Spring Roll, Curd Onion, Tomato Sauce, Mushroom Fried Rice, Rumali Roti, Paneer Butter Masala, Thattu Idli, Garlic Kuzhambu, Boost',
      'Menu 3: Gulab Jamun, Chilli Parotta, Chapati (3), Mushroom Kurma, Idli (2), Sambar, 2 Chutneys, Curd Rice with Pickle, Panangkarkandu Milk',
      'Menu 4: Rasamalai, Sweet Ghee Paniyaram, Rangoon Arisi Puttu, Idiyappam Brinji, Pudina Idli, Masal Dosa, Sambar, 2 Chutneys, Special Madurai Jigarthanda',
      'Menu 5: Cashew Wheat Halwa, Cutlet, Mushroom Biryani, Mini Bun Parotta, Kurma, Idiyappam with Nellai Sodhi, Curd Onion, Chutney, Hot Pepper Milk',
      'Menu 6: Pista Sweets, Paneer Tikka, Chilli Parotta, Cauliflower Kurma, Idli (2), Pesarattu Dosa, Sambar, 2 Chutneys, Masala Milk',
      'Menu 7: Carrot Halwa, Babycorn 65, Kothu Parotta, Mushroom Semi-gravy, Rava Dosa, Sambar, 2 Chutneys, Bagala Bath, Ma-Inji Pickle, Dum Tea',
      'Menu 8: Samba Kali, Paneer, Paneer Noodles, Tomato Sauce, Mushroom Masal Dosa, Mini Sambar Idli, Sambar, 2 Chutneys, Kalkandu Milk',
      'Menu 9: Cashew Barfi, Kara Paniyaram, Semiya Kichadi, Idli, Podi Dosa, Sambar, 2 Chutneys, Kumbakonam Filter Coffee'
    ],
    imageSrc: '/assets/images/packages/pkg-tiffin-combos-1-to-9.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.42 PM.jpeg',
    badge: '9 Distinct Combos'
  },
  {
    id: 'pkg-2day-wedding-schedule',
    name: '2-Day Grand Wedding Celebration & Event Management',
    tamilName: '2 நாள் திருமண நிகழ்வு & முழு விருந்து பேக்கேஜ்',
    priceTag: '2-Day Complete Package',
    highlight: 'Welcome, Evening Snacks, Live Counters, Royal Dinner, Muhurtham Breakfast & DJ/Melam',
    description: 'Comprehensive 2-day celebration package covering welcoming hospitality, high-tea snacks, dessert counters, 30-item royal dinner banquet, Muhurtham breakfast, and complete entertainment & staging.',
    category: 'event-management',
    dietaryNorm: 'pure-veg',
    features: [
      'Welcome & Hospitality: Watermelon & Grape fresh juices, Mushroom Soup, Welcome Hostesses, Thamboolam bags',
      'Evening Snacks: Kumbakonam Filter Coffee, Hot Carrot Halwa, Crisp Bonda with Chutney, 300ml Bottled Water',
      'Live Dessert Counters: Popcorn machine, Cotton Candy spinner, Chocolate Ice Cream, Fruit Salad, Sweet Beeda',
      'Grand Royal Dinner Banquet: Rasamalai, Mango Roll, Elaneer Payasam, Rumali Roti, Kadai Paneer Pepper Fry, Heart Podi Idli, Onion Uthappam, Veg Fish Fry, Stick Eral 65, Veg Mutton Biryani with Raitha, Veg Nethili Kuzhambu, Pepper Rasam, Senai Chops, Chips, Appalam Poo, Lemon Pickle, Mor Milagai',
      'Muhurtham Breakfast: Pineapple Kesari, Mini Sambar Idli, Poori with Potato Masala, Ghee Podi Dosa, Medu Vadai, Sambar, Coconut & Kara Chutney, Filter Coffee',
      'Complete Event Management: DJ Music, Couple Grand Entry, Professional Dancers, Pyro & Fog Special Effects, Mickey Mouse Mascot, Traditional Mangala Vaathiyam, Kerala Chenda Melam'
    ],
    imageSrc: '/assets/images/packages/pkg-2day-wedding-schedule.jpg',
    flyerImageSrc: '/assets/images/WhatsApp Image 2026-10-16 at 8.07.41 PM (2).jpeg',
    badge: '2-Day Wedding Special'
  }
];

export const MENU_CATEGORIES = [
  'All',
  'Welcome Drinks & Stalls',
  'Non-Veg & Biryani',
  'Traditional Veg Meals',
  'Breakfast Specials',
  'Rice Varieties',
  'Sweets & Desserts',
  'Snacks & Tiffins'
];

export const MENU_ITEMS: MenuItem[] = [
  // Welcome Drinks & Stalls
  {
    id: 'm-1',
    name: 'Live Mojito Bar (Virgin Mint & Citrus)',
    tamilName: 'லைவ் மொஜித்தோ பார்',
    category: 'Welcome Drinks & Stalls',
    description: 'Refreshing crush of fresh garden mint, lime wedges, crushed ice, and bubbly soda served fresh to incoming guests.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Mega Celebration', 'Complete Wedding Lineup']
  },
  {
    id: 'm-2',
    name: 'Live Filter Coffee & Tea Dispenser',
    tamilName: 'கும்பகோணம் டிகிரி காபி & டீ',
    category: 'Welcome Drinks & Stalls',
    description: 'Authentic South Indian chicory-rich degree filter coffee and aromatic cardamom tea brewed hot on demand.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Traditional 4-Tier Tariff', 'Complete Wedding Lineup']
  },
  {
    id: 'm-3',
    name: 'Ice Cream Mukkani Stall (Maa, Pala, Vazhai)',
    tamilName: 'முக்கனி ஐஸ்கிரீம் ஸ்டால்',
    category: 'Welcome Drinks & Stalls',
    description: 'Creamy artisanal scoops featuring traditional Tamil flavours: Mango (Maa), Jackfruit (Pala), and Banana (Vazhai).',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Mega Celebration', 'Complete Wedding Lineup']
  },
  {
    id: 'm-4',
    name: 'Sweet Beeda / Agra Paan Counter',
    tamilName: 'இனிப்பு பீடா / ஆக்ரா பான்',
    category: 'Welcome Drinks & Stalls',
    description: 'Digestive betel leaf rolled with gulkand, sweetened fennel, coconut flakes, and aromatic spices.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    packageAssociation: ['Grand Royal Wedding', 'Mega Celebration', 'Complete Wedding Lineup']
  },
  {
    id: 'm-5',
    name: 'Live Cotton Candy & Butter Popcorn',
    tamilName: 'பஞ்சு மிட்டாய் & பாப்கார்ன்',
    category: 'Welcome Drinks & Stalls',
    description: 'Hot salted & buttered popcorn machine alongside colourful spun cotton candy for kids and joyous guests.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    packageAssociation: ['Mega Celebration 600 Pax', 'Birthday Packages']
  },
  {
    id: 'm-fruit-salad',
    name: 'Fresh Exotic Fruit Salad Counter',
    tamilName: 'பிரெஷ் பழக்கலவை ஸ்டால்',
    category: 'Welcome Drinks & Stalls',
    description: 'Chilled medley of seasonal tropical fruits (papaya, apple, pineapple, pomegranate) with honey drizzle.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },

  // Non-Veg & Biryani
  {
    id: 'm-17',
    name: 'Wood-Fire Mutton Dum Biryani',
    tamilName: 'விறகடுப்பு மட்டன் பிரியாணி',
    category: 'Non-Veg & Biryani',
    description: 'Our crown jewel. Short-grain Seeraga samba rice dum cooked over real firewood with tender goat meat, country ghee, and freshly ground Tamil spices.',
    isVegetarian: false,
    dietaryNorm: 'halal-non-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    isChefSpecial: true,
    packageAssociation: ['₹350 Mutton Biryani Leaf Meal', 'Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-18',
    name: 'Tamil Dum Chicken Biryani',
    tamilName: 'கல்யாண சிக்கன் பிரியாணி',
    category: 'Non-Veg & Biryani',
    description: 'Fragrant and flavour-packed dum biryani with marinated bone-in chicken pieces, mint, caramelized onions, and saffron aroma.',
    isVegetarian: false,
    dietaryNorm: 'halal-non-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    packageAssociation: ['₹250 Chicken Biryani Leaf Meal', 'Grand Royal Wedding', 'Mega Celebration']
  },
  {
    id: 'm-19',
    name: 'Crispy Chicken 65',
    tamilName: 'சிக்கன் 65',
    category: 'Non-Veg & Biryani',
    description: 'Crunchy deep-fried boneless chicken cubes tossed with curry leaves, ginger garlic paste, and crushed peppercorns (Included in ₹250 & ₹350 Biryani Packages).',
    isVegetarian: false,
    dietaryNorm: 'halal-non-veg',
    servingNorm: 'buffet',
    isPopular: true,
    packageAssociation: ['₹250 Chicken Biryani Leaf Meal', '₹350 Mutton Biryani Leaf Meal', 'Grand Royal Wedding', 'Complete Wedding Lineup', 'Add-on Leaf Meal']
  },
  {
    id: 'm-chk-gravy',
    name: 'Traditional Chicken Curry / Gravy',
    tamilName: 'நாட்டுக் கோழி சிக்கன் கிரேவி',
    category: 'Non-Veg & Biryani',
    description: 'Rich, thick spiced chicken gravy simmered with shallots, tomatoes, and freshly ground coriander-cumin masala.',
    isVegetarian: false,
    dietaryNorm: 'halal-non-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-20',
    name: 'Mutton Kola Urundai (Chettinad Meatballs)',
    tamilName: 'மட்டன் கோலா உருண்டை',
    category: 'Non-Veg & Biryani',
    description: 'Chettinad spiced minced mutton balls crisp on the outside, succulent and melt-in-mouth inside.',
    isVegetarian: false,
    dietaryNorm: 'halal-non-veg',
    servingNorm: 'buffet',
    isChefSpecial: true,
    packageAssociation: ['Reception Services', 'Non-Veg Wedding Banquets']
  },
  {
    id: 'm-21',
    name: 'Vanjaram / Seer Fish Tawa Fry',
    tamilName: 'வஞ்சரம் மீன் வறுவல்',
    category: 'Non-Veg & Biryani',
    description: 'Fresh King fish steaks marinated in spicy red chilli-garlic masala and shallow fried crisp on iron tawa.',
    isVegetarian: false,
    dietaryNorm: 'halal-non-veg',
    servingNorm: 'buffet',
    packageAssociation: ['Reception Services', 'VIP Banquet Lineup']
  },
  {
    id: 'm-brinjal-curry',
    name: 'Ennai Kathirikai (Special Brinjal Gravy for Biryani)',
    tamilName: 'எண்ணெய் கத்திரிக்காய் பிரியாணி கிரேவி',
    category: 'Non-Veg & Biryani',
    description: 'Tender baby brinjals roasted in sesame oil with roasted peanuts, sesame seeds, tamarind, and aromatic biryani spices.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    packageAssociation: ['₹250 Chicken Biryani', '₹350 Mutton Biryani', 'Grand Royal Wedding']
  },

  // Traditional Veg Meals
  {
    id: 'm-paneer-butter',
    name: 'Royal Paneer Butter Masala',
    tamilName: 'பன்னீர் பட்டர் மசாலா',
    category: 'Traditional Veg Meals',
    description: 'Soft cottage cheese cubes simmered in a creamy, velvety tomato, butter, and cashew nut gravy.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup', 'Reception Events']
  },
  {
    id: 'm-veg-kuruma',
    name: 'Kalyana Veg Kuruma (Coconut Gravy)',
    tamilName: 'கல்யாண வெஜ் குருமா',
    category: 'Traditional Veg Meals',
    description: 'Traditional Tamil Nadu wedding kuruma prepared with fresh diced vegetables, poppy seeds, cashews, and coconut paste.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Grand Royal Wedding', 'Traditional 4-Tier Tariff']
  },
  {
    id: 'm-11',
    name: 'Elaneer Payasam (Tender Coconut Kheer)',
    tamilName: 'இளநீர் பாயாசம்',
    category: 'Traditional Veg Meals',
    description: 'Our signature dessert prepared from fresh tender coconut pulp, coconut water, cardamom-scented condensed milk, and cashews.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    isChefSpecial: true,
    packageAssociation: ['Muhurtham Banana Leaf Feast', 'Grand Wedding Banquet']
  },
  {
    id: 'm-12',
    name: 'Chettinad Vatha Kuzhambu',
    tamilName: 'செட்டிநாடு வத்தக்குழம்பு',
    category: 'Traditional Veg Meals',
    description: 'Tangy, spicy tamarind gravy simmered with sundakkai / manathakkali vatral and toasted sesame oil.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    packageAssociation: ['Traditional 4-Tier Tariff', 'Housewarming Feast']
  },
  {
    id: 'm-13',
    name: 'Kalyana Murungakkai Sambar',
    tamilName: 'கல்யாண முருங்கைக்காய் சாம்பார்',
    category: 'Traditional Veg Meals',
    description: 'Aromatic wedding feast sambar made with freshly roasted spices, toor dal, and tender drumsticks.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Grand Royal Wedding', 'Traditional 4-Tier Tariff']
  },
  {
    id: 'm-14',
    name: 'Pineapple Rasam',
    tamilName: 'அன்னாசி ரசம்',
    category: 'Traditional Veg Meals',
    description: 'Digestive clear broth infused with sweet-sour fresh pineapple chunks, black pepper, and coriander leaves.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isChefSpecial: true,
    packageAssociation: ['Grand Royal Wedding', 'Traditional 4-Tier Tariff']
  },
  {
    id: 'm-15',
    name: 'Fresh Poriyal & Vazhaipoo Kootu',
    tamilName: 'பொரியல் & கூட்டு வகைகள்',
    category: 'Traditional Veg Meals',
    description: 'Fresh carrot-beans poriyal with freshly grated coconut alongside nutritious banana flower dal kootu.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Traditional 4-Tier Tariff', 'Family Function Feasts']
  },
  {
    id: 'm-16',
    name: 'Seeraga Appalam & More Milagai',
    tamilName: 'சீரக அப்பளம் & மோர் மிளகாய்',
    category: 'Traditional Veg Meals',
    description: 'Crisp cumin-flecked papad and sun-dried buttermilk salted chillies.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Grand Royal Wedding', 'Traditional 4-Tier Tariff']
  },

  // Breakfast Specials
  {
    id: 'm-6',
    name: 'Ghee Pongal with Cashews',
    tamilName: 'நெய் பொங்கல்',
    category: 'Breakfast Specials',
    description: 'Slow-cooked raw rice and yellow moong dal tempered in pure country ghee with crushed black peppercorns, cumin, and fried cashews.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    isChefSpecial: true,
    packageAssociation: ['Traditional 4-Tier Tariff', 'Housewarming Ceremony']
  },
  {
    id: 'm-7',
    name: 'Mini Thatu Idly with Podi & Ghee',
    tamilName: 'மினி தட்டு இட்லி',
    category: 'Breakfast Specials',
    description: 'Steamed fluffy button idlis smeared with aromatic idli podi and drizzled with piping hot ghee.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup', 'Traditional 4-Tier Tariff']
  },
  {
    id: 'm-mini-uthappam',
    name: 'Mini Onion & Tomato Uthappam',
    tamilName: 'மினி ஊத்தப்பம்',
    category: 'Breakfast Specials',
    description: 'Soft, golden pan-griddled mini uthappams topped with finely chopped onions, tomatoes, and coriander leaves.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-8',
    name: 'Crispy Medu Vada',
    tamilName: 'மெது வடை',
    category: 'Breakfast Specials',
    description: 'Crispy golden urad dal fritters studded with onions, green chillies, ginger, and curry leaves.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Traditional 4-Tier Tariff', 'Housewarming Ceremony']
  },
  {
    id: 'm-9',
    name: 'Handcrafted Idiyappam with Coconut Milk & Kuruma',
    tamilName: 'இடியாப்பம் & தேங்காய்ப்பால்',
    category: 'Breakfast Specials',
    description: 'Handcrafted delicate string hoppers served with sweet cardamom coconut milk and spicy veg kuruma.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Grand Royal Wedding', 'Traditional 4-Tier Tariff', 'Complete Wedding Lineup']
  },
  {
    id: 'm-10',
    name: 'Hot Poori with Potato Masala',
    tamilName: 'பூரி கிழங்கு மசாலா',
    category: 'Breakfast Specials',
    description: 'Puffed whole wheat pooris served with mild spiced onion-potato masala.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Traditional 4-Tier Tariff']
  },
  {
    id: 'm-chapathi',
    name: 'Soft Whole Wheat Chapathi & Phulka',
    tamilName: 'மென்மையான சப்பாத்தி',
    category: 'Breakfast Specials',
    description: 'Soft roasted whole-wheat flatbreads served with paneer butter masala or rich vegetable kuruma.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-naan-roti',
    name: 'Tandoori Butter Naan & Rumali Roti',
    tamilName: 'பட்டர் நான் & ருமாலி ரொட்டி',
    category: 'Breakfast Specials',
    description: 'Fluffy tandoori butter naans and handkerchief-thin rumali rotis served fresh with curries.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },

  // Rice Varieties
  {
    id: 'm-23',
    name: 'Traditional Bisibelebath with Boondi',
    tamilName: 'பிசிபேளேபாத்',
    category: 'Rice Varieties',
    description: 'Hearty spiced rice and dal melange with garden vegetables, garnished with golden fried cashews and crispy boondi.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-24',
    name: 'Bhagalabath (Creamy Temple Curd Rice)',
    tamilName: 'பகளாபாத் / தயிர் சாதம்',
    category: 'Rice Varieties',
    description: 'Creamy homemade curd rice seasoned with mustard seeds, ginger, green chillies, and pomegranate pearls.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup', 'Traditional 4-Tier Tariff']
  },
  {
    id: 'm-puliyodharai',
    name: 'Kovil Puliyodharai (Temple Tamarind Rice)',
    tamilName: 'கோவில் புளியோதரை',
    category: 'Rice Varieties',
    description: 'Authentic temple style spicy tamarind rice seasoned in sesame oil with roasted peanuts and curry leaves.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    packageAssociation: ['Temple Annadhanam', 'Seemantham 5-Variety Rice']
  },
  {
    id: 'm-lemon-rice',
    name: 'Zesty Lemon Rice with Cashews',
    tamilName: 'எலுமிச்சை சாதம்',
    category: 'Rice Varieties',
    description: 'Fragrant turmeric-tinted rice flavoured with fresh lemon juice, mustard seeds, green chillies, and roasted cashews.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Seemantham 5-Variety Rice', 'Traditional Family Functions']
  },

  // Sweets & Desserts
  {
    id: 'm-gulab-jamun',
    name: 'Kalyana Gulab Jamun (Soft Khoya Balls in Syrup)',
    tamilName: 'குலாப் ஜாமுன்',
    category: 'Sweets & Desserts',
    description: 'Warm, soft khoya dumplings soaked in fragrant cardamom and saffron rose-sugar syrup.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    isPopular: true,
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-27',
    name: 'Royal Bread Halwa with Cashews',
    tamilName: 'பிரெட் அல்வா',
    category: 'Sweets & Desserts',
    description: 'Rich, caramelized bread pudding made with ghee, reduced milk, cardamom, and fried cashews.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isPopular: true,
    packageAssociation: ['₹250 Chicken Biryani', '₹350 Mutton Biryani', 'Grand Royal Wedding']
  },
  {
    id: 'm-firni',
    name: 'Traditional Royal Firni in Clay Cup',
    tamilName: 'சுவையான பிர்னி',
    category: 'Sweets & Desserts',
    description: 'Creamy slow-cooked ground rice pudding flavored with saffron, cardamom, and sliced pistachios.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-meetha-khana',
    name: 'Meetha Khana (Sweet Saffron Rice)',
    tamilName: 'மீத்தா கானா',
    category: 'Sweets & Desserts',
    description: 'Aromatic sweet rice infused with saffron, ghee, cloves, and rich dry fruits.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['Grand Royal Wedding', 'Complete Wedding Lineup']
  },
  {
    id: 'm-sakkarai-pongal',
    name: 'Traditional Sakkarai Pongal with Pure Ghee',
    tamilName: 'சர்க்கரை பொங்கல்',
    category: 'Sweets & Desserts',
    description: 'Classic Tamil festival sweet cooked with jaggery syrup, country ghee, raisins, and roasted cashews.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isChefSpecial: true,
    packageAssociation: ['Festival Feast', 'Housewarming Breakfast', 'Temple Annadhanam']
  },
  {
    id: 'm-26',
    name: 'Tirunelveli Style Kasi Halwa',
    tamilName: 'காசி அல்வா',
    category: 'Sweets & Desserts',
    description: 'Glistening white pumpkin halwa slow-cooked in pure ghee with saffron strands and roasted melon seeds.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Traditional 4-Tier Tariff', 'Muhurtham Feast']
  },

  // Snacks & Tiffins
  {
    id: 'm-30',
    name: 'Madras Masal Vadai',
    tamilName: 'மசால் வடை',
    category: 'Snacks & Tiffins',
    description: 'Crunchy Bengal gram patties blended with fennel seeds, shallots, and dry red chillies.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    packageAssociation: ['Evening High-Tea Tariff']
  },
  {
    id: 'm-31',
    name: 'Mysore Bonda with White Chutney',
    tamilName: 'மைசூர் போண்டா & சட்னி',
    category: 'Snacks & Tiffins',
    description: 'Crispy fried dumplings with soft, spongy centers served with fresh coconut chutney.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isPopular: true,
    packageAssociation: ['Traditional 4-Tier Tariff', 'High-Tea Counter']
  },
  {
    id: 'm-hot-bajji',
    name: 'Live Vazhaikkai & Onion Bajji Counter',
    tamilName: 'நேரடி பஜ்ஜி ஸ்டால்',
    category: 'Snacks & Tiffins',
    description: 'Piping hot raw banana, onion, and chilli bajjis fried live in front of guests and served with mint chutney.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    packageAssociation: ['Live Stalls Packages', 'Birthday Parties']
  },
  {
    id: 'm-kavuni-pongal',
    name: 'Chettinad Kavuni Arisi Pongal',
    tamilName: 'கவுனி அரிசி பொங்கல்',
    category: 'Sweets & Desserts',
    description: 'Royal Chettinad black rice delicacy cooked slowly in pure country ghee, cardamom, and jaggery.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isChefSpecial: true,
    packageAssociation: ['Traditional Tamil Feast (Total / Labour Contract)', 'Muhurtham Feast']
  },
  {
    id: 'm-elaneer-payasam-pot',
    name: 'Clay Pot Elaneer Payasam (Tender Coconut)',
    tamilName: 'மண்பானை இளநீர் பாயாசம்',
    category: 'Sweets & Desserts',
    description: 'Chilled tender coconut water and tender pulp blended with creamy milk and served in rustic earthen clay pots.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    isChefSpecial: true,
    isPopular: true,
    packageAssociation: ['Raj Banquet Hall Seemantham', 'Dinner ₹299 Banquet', '2-Day Wedding Schedule']
  },
  {
    id: 'm-badam-basundi',
    name: 'Rich Badam Basundi with Pistachios',
    tamilName: 'பாதாம் பாசந்தி',
    category: 'Sweets & Desserts',
    description: 'Thickened creamy milk dessert infused with crushed almonds, pistachios, and saffron strands.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['9 Curated Tiffin Combos', 'Reception Special']
  },
  {
    id: 'm-shahi-tukda',
    name: 'Royal Shahi Tukda with Rabri',
    tamilName: 'ராயல் சாய் துக்கடா',
    category: 'Sweets & Desserts',
    description: 'Crisp ghee-fried bread triangles soaked in fragrant sugar syrup and topped with thick malai rabri.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['9 Curated Tiffin Combos']
  },
  {
    id: 'm-kalkandu-sadham',
    name: 'Traditional Kalkandu Sadham',
    tamilName: 'கல்கண்டு சாதம்',
    category: 'Sweets & Desserts',
    description: 'Auspicious temple-style sweet rice cooked with sugar crystals (kalkandu), rich ghee, and dry fruits.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Traditional Tamil Feast (Total / Labour Contract)']
  },
  {
    id: 'm-palakkai-biryani',
    name: 'Royal Palakkai (Jackfruit) Dum Biryani',
    tamilName: 'பலாக்காய் தம் பிரியாணி',
    category: 'Rice Varieties',
    description: 'Tender baby jackfruit cooked in traditional dum style with long grain Basmati rice and rich aromatic spices.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isChefSpecial: true,
    isPopular: true,
    packageAssociation: ['Dinner ₹299 Banquet', 'Raj Banquet Hall Seemantham']
  },
  {
    id: 'm-veg-mutton-biryani',
    name: 'Special Veg Mutton Biryani',
    tamilName: 'ஸ்பெஷல் வெஜ் மட்டன் பிரியாணி',
    category: 'Rice Varieties',
    description: 'Delicious plant-based texture-crafted dum biryani with the full depth of traditional Tamil biryani spices.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['2-Day Wedding Schedule', 'Dinner ₹299 Banquet']
  },
  {
    id: 'm-mushroom-biryani',
    name: 'Fresh Button Mushroom Dum Biryani',
    tamilName: 'காளான் தம் பிரியாணி',
    category: 'Rice Varieties',
    description: 'Fresh farm button mushrooms sautéed in mint and coriander paste, slow-cooked in dum with Seeraga Samba rice.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Baby Shower 3-Tier Feasts', 'Traditional Tamil Feast (Total / Labour Contract)', '9 Curated Tiffin Combos']
  },
  {
    id: 'm-capsicum-basmati',
    name: 'Capsicum Basmati Pulav',
    tamilName: 'குடைமிளகாய் பாஸ்மதி சாதம்',
    category: 'Rice Varieties',
    description: 'Fragrant Basmati rice tossed with crunchy bell peppers, mild spices, and ghee.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Baby Shower 3-Tier Feasts']
  },
  {
    id: 'm-beetroot-sadham',
    name: 'Auspicious Beetroot Sadham',
    tamilName: 'பீட்ரூட் சாதம்',
    category: 'Rice Varieties',
    description: 'Vibrant and mildly spiced tempered beetroot rice, a traditional highlight in Tamil baby shower and Valakaapu feasts.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Baby Shower 3-Tier Feasts']
  },
  {
    id: 'm-paruppu-podi-ghee',
    name: 'Paruppu Podi & Ghee Sadham',
    tamilName: 'பருப்பு பொடி நெய் சாதம்',
    category: 'Rice Varieties',
    description: 'Steamed rice mixed with freshly roasted lentil spice powder and a generous pour of warm cow ghee.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Traditional Tamil Feast (Total / Labour Contract)']
  },
  {
    id: 'm-kathirikkai-pulimandi',
    name: 'Chettinad Kathirikkai Pulimandi',
    tamilName: 'செட்டிநாடு கத்திரிக்காய் புளிமண்டி',
    category: 'Traditional Veg Meals',
    description: 'Authentic Chettinad tangy brinjal delicacy prepared using rice starch water (arisi mandi) and tamarind.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isChefSpecial: true,
    packageAssociation: ['Traditional Tamil Feast (Total / Labour Contract)']
  },
  {
    id: 'm-nellai-sodhi',
    name: 'Tirunelveli Sodhi with Idiyappam',
    tamilName: 'திருநெல்வேலி சொதி & இடியாப்பம்',
    category: 'Traditional Veg Meals',
    description: 'Royal Tirunelveli coconut-milk stew with drumsticks and potatoes, paired perfectly with soft steamed Idiyappam.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    isChefSpecial: true,
    packageAssociation: ['9 Curated Tiffin Combos']
  },
  {
    id: 'm-senai-chops',
    name: 'Spicy Senai Kizhangu Chops',
    tamilName: 'சேனை கிழங்கு சாப்ஸ்',
    category: 'Traditional Veg Meals',
    description: 'Crispy pan-roasted elephant yam slices marinated in Chettinad roasted masala.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Dinner ₹299 Banquet', '2-Day Wedding Schedule']
  },
  {
    id: 'm-karunai-mochai-chops',
    name: 'Karunai Kizhangu & Mochai Chops',
    tamilName: 'கருணை மொச்சை சாப்ஸ்',
    category: 'Traditional Veg Meals',
    description: 'Traditional village-style yam and field beans slow-cooked with roasted spices, garlic, and curry leaves.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Baby Shower 3-Tier Feasts']
  },
  {
    id: 'm-beans-usili',
    name: 'Traditional Beans Paruppu Usili',
    tamilName: 'பீன்ஸ் பருப்பு உசிலி',
    category: 'Traditional Veg Meals',
    description: 'Steamed coarse lentil crumble tossed with finely chopped French beans and tempered with mustard and curry leaves.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Baby Shower 3-Tier Feasts']
  },
  {
    id: 'm-dahi-vada',
    name: 'Madras Thayir Vadai (Dahi Vada)',
    tamilName: 'சென்னை தயிர் வடை',
    category: 'Snacks & Tiffins',
    description: 'Crispy lentil vadas soaked in chilled seasoned yogurt, garnished with boondi, grated carrots, and fresh coriander.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    isPopular: true,
    packageAssociation: ['Baby Shower 3-Tier Feasts', 'Raj Banquet Hall Seemantham']
  },
  {
    id: 'm-veg-eral-65',
    name: 'Stick Veg Eral 65',
    tamilName: 'ஸ்டிக் வெஜ் இறால் 65',
    category: 'Snacks & Tiffins',
    description: 'Crispy plant-based snack crafted with prawn texture and coated in spicy Chennai 65 batter on skewers.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['2-Day Wedding Schedule', 'Raj Banquet Hall Seemantham']
  },
  {
    id: 'm-veg-vanjaram-fish',
    name: 'Crispy Veg Vanjaram Fish Fry',
    tamilName: 'வெஜ் வஞ்சரம் மீன் வறுவல்',
    category: 'Snacks & Tiffins',
    description: 'Golden shallow-fried plant-based fillets seasoned with traditional seashore fish-fry masala.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'banana-leaf',
    packageAssociation: ['Dinner ₹299 Banquet']
  },
  {
    id: 'm-kothu-parotta',
    name: 'Live Stalls Veg Kothu Parotta',
    tamilName: 'நேரடி கொத்து புரோட்டா',
    category: 'Snacks & Tiffins',
    description: 'Flaky shredded parottas beaten on iron tawa with spiced vegetables, curry leaves, and rich salna.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isPopular: true,
    packageAssociation: ['9 Curated Tiffin Combos']
  },
  {
    id: 'm-bun-parotta',
    name: 'Madurai Mini Bun Parotta',
    tamilName: 'மதுரை மினி பன் புரோட்டா',
    category: 'Snacks & Tiffins',
    description: 'Round, fluffy, golden-crisp layered bun parottas served piping hot with vegetable kurma.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['9 Curated Tiffin Combos']
  },
  {
    id: 'm-madurai-jigarthanda',
    name: 'Madurai Special Jigarthanda',
    tamilName: 'மதுரை ஸ்பெஷல் ஜிகர்தண்டா',
    category: 'Welcome Drinks & Stalls',
    description: 'Famous Madurai chilled beverage crafted with almond gum (badam pisin), nannari syrup, reduced basundi milk, and ice cream.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'live-stall',
    isChefSpecial: true,
    isPopular: true,
    packageAssociation: ['9 Curated Tiffin Combos']
  },
  {
    id: 'm-panangkarkandu-milk',
    name: 'Panangkarkandu Paal (Palm Candy Herbal Milk)',
    tamilName: 'பனங்கற்கண்டு பால்',
    category: 'Welcome Drinks & Stalls',
    description: 'Warm wellness drink made with country palm jaggery candy, fresh milk, crushed black pepper, and dry ginger.',
    isVegetarian: true,
    dietaryNorm: 'pure-veg',
    servingNorm: 'buffet',
    packageAssociation: ['9 Curated Tiffin Combos']
  }
];
