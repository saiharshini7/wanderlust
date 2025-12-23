
import React from 'react';

export const COLORS = {
  primary: '#0F172A',
  secondary: '#3B82F6',
  accent: '#F59E0B',
  background: '#F8FAFC',
};

export const DESTINATIONS = [
  {
    id: '1',
    name: 'Santorini, Greece',
    location: 'Cyclades, Greece',
    description: 'Iconic white-washed buildings and stunning sunset views over the Aegean Sea.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=800',
    price: 1200,
    rating: 4.9,
    category: 'Beach'
  },
  {
    id: '2',
    name: 'Kyoto, Japan',
    location: 'Kansai, Japan',
    description: 'Ancient temples, traditional tea houses, and beautiful cherry blossom gardens.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    price: 1500,
    rating: 4.8,
    category: 'Cultural'
  },
  {
    id: '3',
    name: 'Swiss Alps',
    location: 'Zermatt, Switzerland',
    description: 'Breathtaking mountain peaks, world-class skiing, and luxury alpine resorts.',
    image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=800',
    price: 2200,
    rating: 4.9,
    category: 'Adventure'
  },
  {
    id: '4',
    name: 'Bali, Indonesia',
    location: 'Ubud, Indonesia',
    description: 'Tropical paradise with lush jungles, rice terraces, and spiritual retreats.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    price: 850,
    rating: 4.7,
    category: 'Tropical'
  }
];

export const PACKAGES = [
  {
    id: 'p1',
    title: 'European Grand Tour',
    duration: '14 Days',
    cost: 4500,
    includes: ['Flight', '4-Star Hotels', 'Breakfast', 'City Tours'],
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Japanese Heritage Journey',
    duration: '10 Days',
    cost: 3200,
    includes: ['JR Pass', 'Ryokan Stays', 'Cultural Workshops', 'Guides'],
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800'
  }
];
