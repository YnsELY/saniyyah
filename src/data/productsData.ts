import { Product } from '../types';

/**
 * Sample products data for the shop
 */

export const productsData: Product[] = [
  {
    id: 'p1',
    name: {
      fr: 'Musc Blanc Pur',
      en: 'Pure White Musk',
    },
    description: {
      fr: 'Musc blanc de haute qualité, parfum délicat et naturel. Parfait pour un usage quotidien. Composition 100% naturelle sans alcool.',
      en: 'High quality white musk, delicate and natural fragrance. Perfect for daily use. 100% natural composition without alcohol.',
    },
    price: 29.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/006400/FFD700?text=White+Musk',
    category: 'musc',
    inStock: true,
    quantity: 50,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 'p2',
    name: {
      fr: 'Musc Noir Premium',
      en: 'Premium Black Musk',
    },
    description: {
      fr: 'Musc noir intense et élégant. Senteur profonde et durable. Idéal pour les occasions spéciales.',
      en: 'Intense and elegant black musk. Deep and lasting scent. Ideal for special occasions.',
    },
    price: 39.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/000000/D4AF37?text=Black+Musk',
    category: 'musc',
    inStock: true,
    quantity: 30,
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 'p3',
    name: {
      fr: 'Huile de Musc Doré',
      en: 'Golden Musk Oil',
    },
    description: {
      fr: 'Huile de musc doré concentrée. Application facile, senteur longue durée. Format roll-on pratique.',
      en: 'Concentrated golden musk oil. Easy application, long-lasting scent. Practical roll-on format.',
    },
    price: 24.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/FFD700/006400?text=Golden+Musk',
    category: 'musc',
    inStock: true,
    quantity: 75,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 'p4',
    name: {
      fr: 'Coffret Musc Collection',
      en: 'Musk Collection Set',
    },
    description: {
      fr: 'Coffret premium contenant 3 types de musc : blanc, noir et doré. Parfait comme cadeau.',
      en: 'Premium set containing 3 types of musk: white, black and golden. Perfect as a gift.',
    },
    price: 79.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/2E8B57/D4AF37?text=Musk+Set',
    category: 'musc',
    inStock: true,
    quantity: 20,
    rating: 5.0,
    reviews: 45,
  },
  {
    id: 'p5',
    name: {
      fr: 'Tapis de Prière Premium',
      en: 'Premium Prayer Mat',
    },
    description: {
      fr: 'Tapis de prière de luxe en velours épais. Motifs islamiques élégants. Dimensions: 120x70cm.',
      en: 'Luxury prayer mat in thick velvet. Elegant Islamic patterns. Size: 120x70cm.',
    },
    price: 49.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/006400/D4AF37?text=Prayer+Mat',
    category: 'prayer-items',
    inStock: true,
    quantity: 40,
    rating: 4.8,
    reviews: 78,
  },
  {
    id: 'p6',
    name: {
      fr: 'Chapelet Tasbih 99 Grains',
      en: 'Tasbih Prayer Beads 99',
    },
    description: {
      fr: 'Chapelet en bois naturel, 99 grains. Finition artisanale de haute qualité.',
      en: 'Natural wood prayer beads, 99 beads. High quality artisanal finish.',
    },
    price: 19.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/2E8B57/FFD700?text=Tasbih',
    category: 'prayer-items',
    inStock: true,
    quantity: 100,
    rating: 4.6,
    reviews: 203,
  },
  {
    id: 'p7',
    name: {
      fr: 'Le Saint Coran - Edition Bilingue',
      en: 'The Holy Quran - Bilingual Edition',
    },
    description: {
      fr: 'Coran avec traduction française et translittération. Couverture en cuir vert, dorures.',
      en: 'Quran with French translation and transliteration. Green leather cover, gold edges.',
    },
    price: 34.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/006400/FFD700?text=Quran',
    category: 'books',
    inStock: true,
    quantity: 60,
    rating: 5.0,
    reviews: 312,
  },
  {
    id: 'p8',
    name: {
      fr: 'Forteresse du Musulman',
      en: 'Fortress of the Muslim',
    },
    description: {
      fr: 'Recueil d\'invocations authentiques du quotidien. Format de poche pratique.',
      en: 'Collection of authentic daily supplications. Practical pocket format.',
    },
    price: 12.99,
    currency: '€',
    imageUrl: 'https://via.placeholder.com/400x400/228B22/D4AF37?text=Fortress',
    category: 'books',
    inStock: true,
    quantity: 150,
    rating: 4.9,
    reviews: 267,
  },
];
