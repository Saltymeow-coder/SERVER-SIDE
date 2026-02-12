import { Package } from '../types';

export const packages: Package[] = [
  // Hotels
  {
    id: 'h1',
    name: 'Le Morne Luxury Resort',
    category: 'hotel',
    description: 'Experience ultimate luxury at the foot of Le Morne Brabant mountain. Our 5-star resort offers world-class amenities, private beach access, and breathtaking ocean views.',
    price: 450,
    duration: 'Per Night',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    rating: 4.9,
    location: 'Le Morne',
    features: ['Private Beach', 'Spa & Wellness', 'Infinity Pool', 'Fine Dining', 'Ocean View Rooms'],
    available: true
  },
  {
    id: 'h2',
    name: 'Grand Baie Boutique Hotel',
    category: 'hotel',
    description: 'Charming boutique hotel in the heart of Grand Baie. Perfect for couples and families seeking a blend of comfort and adventure.',
    price: 220,
    duration: 'Per Night',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    rating: 4.5,
    location: 'Grand Baie',
    features: ['Rooftop Bar', 'Pool', 'Restaurant', 'Free WiFi', 'City Center Location'],
    available: true
  },
  {
    id: 'h3',
    name: 'Flic en Flac Beach Resort',
    category: 'hotel',
    description: 'Beachfront resort offering stunning sunset views and direct access to one of Mauritius\'s most beautiful beaches.',
    price: 320,
    duration: 'Per Night',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    rating: 4.7,
    location: 'Flic en Flac',
    features: ['Beachfront', 'Water Sports', 'Kids Club', 'Multiple Restaurants', 'Gym'],
    available: true
  },

  // Restaurants
  {
    id: 'r1',
    name: 'Ocean\'s Edge Fine Dining',
    category: 'restaurant',
    description: 'Award-winning seafood restaurant with panoramic ocean views. Fresh catch prepared by Michelin-starred chefs.',
    price: 150,
    duration: 'Per Person',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    rating: 4.8,
    location: 'Port Louis',
    features: ['Ocean View', 'Fresh Seafood', 'Wine Pairing', 'Private Dining', 'Sunset Terrace'],
    available: true
  },
  {
    id: 'r2',
    name: 'Chamarel Gourmet Experience',
    category: 'restaurant',
    description: 'Authentic Mauritian cuisine in a colonial-style setting. Enjoy local flavors with a modern twist.',
    price: 85,
    duration: 'Per Person',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    rating: 4.6,
    location: 'Chamarel',
    features: ['Local Cuisine', 'Garden Setting', 'Rum Tasting', 'Live Music', 'Vegetarian Options'],
    available: true
  },
  {
    id: 'r3',
    name: 'Blue Marlin Beach Club',
    category: 'restaurant',
    description: 'Casual beachside dining with your feet in the sand. Perfect for a relaxed lunch or romantic dinner.',
    price: 65,
    duration: 'Per Person',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    rating: 4.4,
    location: 'Belle Mare',
    features: ['Beach Dining', 'BBQ Nights', 'Cocktails', 'Live Entertainment', 'Family Friendly'],
    available: true
  },

  // Airport Transfers
  {
    id: 't1',
    name: 'Luxury Airport Transfer',
    category: 'transfer',
    description: 'Travel in style with our premium Mercedes fleet. Includes meet and greet, luggage assistance, and complimentary refreshments.',
    price: 85,
    duration: 'One Way',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    rating: 4.9,
    location: 'Island Wide',
    features: ['Mercedes Fleet', 'Meet & Greet', 'Luggage Assistance', 'WiFi', 'Refreshments'],
    available: true
  },
  {
    id: 't2',
    name: 'Standard Airport Shuttle',
    category: 'transfer',
    description: 'Comfortable and affordable airport transfer. Air-conditioned vehicles with professional drivers.',
    price: 35,
    duration: 'One Way',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
    rating: 4.3,
    location: 'Island Wide',
    features: ['Air Conditioned', 'Professional Driver', 'Flight Tracking', '24/7 Service', 'Luggage Space'],
    available: true
  },
  {
    id: 't3',
    name: 'Private Helicopter Transfer',
    category: 'transfer',
    description: 'The ultimate arrival experience. Fly over the stunning coastline and arrive at your resort in minutes.',
    price: 650,
    duration: 'One Way',
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80',
    rating: 5.0,
    location: 'Major Resorts',
    features: ['Scenic Flight', 'VIP Service', 'Direct to Resort', 'Champagne Welcome', 'Photography'],
    available: true
  },

  // Excursions
  {
    id: 'e1',
    name: 'Seven Colored Earth & Chamarel',
    category: 'excursion',
    description: 'Visit the famous colored earth geological formation, Chamarel waterfall, and rum distillery. Full day adventure with lunch included.',
    price: 120,
    duration: 'Full Day',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80',
    rating: 4.7,
    location: 'South Mauritius',
    features: ['Guided Tour', 'Lunch Included', 'Rum Tasting', 'Photo Stops', 'AC Transport'],
    available: true
  },
  {
    id: 'e2',
    name: 'Black River Gorges Trek',
    category: 'excursion',
    description: 'Explore the lush tropical forest of Black River Gorges National Park. Spot endemic birds and enjoy stunning viewpoints.',
    price: 95,
    duration: 'Half Day',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&q=80',
    rating: 4.6,
    location: 'Black River',
    features: ['Expert Guide', 'Nature Walk', 'Bird Watching', 'Scenic Views', 'Small Groups'],
    available: true
  },
  {
    id: 'e3',
    name: 'Port Louis City & Market Tour',
    category: 'excursion',
    description: 'Discover the vibrant capital city. Visit Central Market, Caudan Waterfront, and historic landmarks.',
    price: 55,
    duration: 'Half Day',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    rating: 4.4,
    location: 'Port Louis',
    features: ['Walking Tour', 'Market Visit', 'Local Guide', 'Street Food', 'Cultural Experience'],
    available: true
  },
  {
    id: 'e4',
    name: 'Ile aux Cerfs Island Day Trip',
    category: 'excursion',
    description: 'Paradise island experience with white sandy beaches and crystal-clear waters. Includes boat trip, BBQ lunch, and water activities.',
    price: 140,
    duration: 'Full Day',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
    rating: 4.8,
    location: 'East Coast',
    features: ['Boat Trip', 'BBQ Lunch', 'Beach Activities', 'Snorkeling', 'Free Time'],
    available: true
  },

  // Sea Activities
  {
    id: 's1',
    name: 'Dolphin Watching & Snorkeling',
    category: 'sea-activity',
    description: 'Swim with wild dolphins in their natural habitat. Includes snorkeling at crystal-clear reef sites.',
    price: 95,
    duration: '4 Hours',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    rating: 4.9,
    location: 'Tamarin Bay',
    features: ['Wild Dolphins', 'Snorkeling Gear', 'Expert Guide', 'Breakfast', 'Small Groups'],
    available: true
  },
  {
    id: 's2',
    name: 'Catamaran Sunset Cruise',
    category: 'sea-activity',
    description: 'Sail along the west coast on a luxury catamaran. Watch the spectacular Mauritian sunset with champagne and canapés.',
    price: 110,
    duration: '3 Hours',
    image: 'https://images.unsplash.com/photo-1500930287596-c1ecaa373bb2?w=800&q=80',
    rating: 4.8,
    location: 'Grand Baie',
    features: ['Luxury Catamaran', 'Open Bar', 'Canapés', 'Music', 'Photo Opportunities'],
    available: true
  },
  {
    id: 's3',
    name: 'Scuba Diving Adventure',
    category: 'sea-activity',
    description: 'Explore vibrant coral reefs and underwater caves. Suitable for beginners and certified divers.',
    price: 85,
    duration: '3 Hours',
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800&q=80',
    rating: 4.7,
    location: 'Flic en Flac',
    features: ['Equipment Included', 'PADI Instructors', 'Marine Life', 'Photos Available', 'All Levels'],
    available: true
  },
  {
    id: 's4',
    name: 'Deep Sea Fishing',
    category: 'sea-activity',
    description: 'Chase the big game fish of Mauritius. Target marlin, tuna, and wahoo with experienced captains.',
    price: 450,
    duration: 'Full Day',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80',
    rating: 4.6,
    location: 'Black River',
    features: ['Professional Crew', 'All Equipment', 'Lunch & Drinks', 'Fish to Keep', 'Private Charter'],
    available: true
  },
  {
    id: 's5',
    name: 'Submarine Underwater Safari',
    category: 'sea-activity',
    description: 'Descend 35 meters in a real submarine. Witness shipwrecks and marine life without getting wet.',
    price: 120,
    duration: '2 Hours',
    image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&q=80',
    rating: 4.5,
    location: 'Grand Baie',
    features: ['Real Submarine', 'Shipwreck Sites', 'Marine Life', 'Air Conditioned', 'Family Friendly'],
    available: true
  }
];
