export interface Product {
  id: string;
  name: string;
  category: 'groceries' | 'electronics' | 'clothing' | 'pharmacy';
  basePrice: number;
  seasonalFactor: number;
  popularityScore: number;
}

export const products: Product[] = [
  // Electronics
  {
    id: 'ELEC001',
    name: 'Apple iPhone 15 Pro',
    category: 'electronics',
    basePrice: 999,
    seasonalFactor: 1.2,
    popularityScore: 95
  },
  {
    id: 'ELEC002',
    name: 'Samsung 65" 4K Smart TV',
    category: 'electronics',
    basePrice: 799,
    seasonalFactor: 1.4,
    popularityScore: 88
  },
  {
    id: 'ELEC003',
    name: 'Sony WH-1000XM5 Headphones',
    category: 'electronics',
    basePrice: 399,
    seasonalFactor: 1.1,
    popularityScore: 92
  },
  {
    id: 'ELEC004',
    name: 'Nintendo Switch OLED',
    category: 'electronics',
    basePrice: 349,
    seasonalFactor: 1.8,
    popularityScore: 94
  },
  {
    id: 'ELEC005',
    name: 'MacBook Air M3',
    category: 'electronics',
    basePrice: 1299,
    seasonalFactor: 1.0,
    popularityScore: 89
  },

  // Groceries
  {
    id: 'GROC001',
    name: 'Great Value Whole Milk (1 Gallon)',
    category: 'groceries',
    basePrice: 3.48,
    seasonalFactor: 1.0,
    popularityScore: 98
  },
  {
    id: 'GROC002',
    name: 'Bananas (per lb)',
    category: 'groceries',
    basePrice: 0.58,
    seasonalFactor: 0.9,
    popularityScore: 96
  },
  {
    id: 'GROC003',
    name: 'Wonder Bread Classic White',
    category: 'groceries',
    basePrice: 1.28,
    seasonalFactor: 1.0,
    popularityScore: 94
  },
  {
    id: 'GROC004',
    name: 'Coca-Cola 12-Pack Cans',
    category: 'groceries',
    basePrice: 5.98,
    seasonalFactor: 1.3,
    popularityScore: 91
  },
  {
    id: 'GROC005',
    name: 'Tide Laundry Detergent 100oz',
    category: 'groceries',
    basePrice: 11.97,
    seasonalFactor: 1.0,
    popularityScore: 87
  },

  // Clothing
  {
    id: 'CLTH001',
    name: 'Hanes Men\'s ComfortSoft T-Shirt',
    category: 'clothing',
    basePrice: 7.98,
    seasonalFactor: 1.1,
    popularityScore: 85
  },
  {
    id: 'CLTH002',
    name: 'Levi\'s 501 Original Jeans',
    category: 'clothing',
    basePrice: 59.98,
    seasonalFactor: 0.8,
    popularityScore: 82
  },
  {
    id: 'CLTH003',
    name: 'Nike Air Max 270 Sneakers',
    category: 'clothing',
    basePrice: 149.99,
    seasonalFactor: 1.2,
    popularityScore: 90
  },
  {
    id: 'CLTH004',
    name: 'Champion Powercore Sports Bra',
    category: 'clothing',
    basePrice: 19.98,
    seasonalFactor: 1.4,
    popularityScore: 78
  },
  {
    id: 'CLTH005',
    name: 'George Men\'s Cargo Shorts',
    category: 'clothing',
    basePrice: 12.98,
    seasonalFactor: 1.8,
    popularityScore: 73
  },

  // Pharmacy
  {
    id: 'PHAR001',
    name: 'Tylenol Extra Strength 100ct',
    category: 'pharmacy',
    basePrice: 8.98,
    seasonalFactor: 1.2,
    popularityScore: 93
  },
  {
    id: 'PHAR002',
    name: 'Advil Liqui-Gels 80ct',
    category: 'pharmacy',
    basePrice: 12.48,
    seasonalFactor: 1.1,
    popularityScore: 89
  },
  {
    id: 'PHAR003',
    name: 'Centrum Adult Multivitamin',
    category: 'pharmacy',
    basePrice: 15.98,
    seasonalFactor: 1.0,
    popularityScore: 84
  },
  {
    id: 'PHAR004',
    name: 'Claritin 24-Hour Allergy Relief',
    category: 'pharmacy',
    basePrice: 19.98,
    seasonalFactor: 1.5,
    popularityScore: 86
  },
  {
    id: 'PHAR005',
    name: 'Crest 3D White Toothpaste',
    category: 'pharmacy',
    basePrice: 4.98,
    seasonalFactor: 1.0,
    popularityScore: 91
  }
];

export const getProductsByCategory = (category: string) => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

// Historical data for more realistic predictions
export const getHistoricalData = (productId: string, centerId: string) => {
  const product = getProductById(productId);
  if (!product) return null;

  // Generate realistic historical sales data based on product characteristics
  const baseVolume = Math.floor(Math.random() * 500) + 100;
  const seasonalMultiplier = product.seasonalFactor;
  const popularityMultiplier = product.popularityScore / 100;

  return {
    last30Days: Math.floor(baseVolume * seasonalMultiplier * popularityMultiplier),
    last60Days: Math.floor(baseVolume * 0.9 * popularityMultiplier),
    last90Days: Math.floor(baseVolume * 0.85 * popularityMultiplier),
    averageWeekly: Math.floor((baseVolume * seasonalMultiplier * popularityMultiplier) / 4),
    peakSeason: product.category === 'electronics' ? 'November-December' : 
                product.category === 'clothing' ? 'March-April, August-September' :
                product.category === 'pharmacy' ? 'October-March' : 'Year-round',
    stockoutHistory: Math.floor(Math.random() * 5),
    returnRate: Math.random() * 0.05 + 0.01 // 1-6% return rate
  };
};