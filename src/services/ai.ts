import { PackingItem } from '../types';

export const generatePackingList = async (destination: string): Promise<PackingItem[]> => {
  await new Promise(resolve => setTimeout(resolve, 1500));

  const baseItems = [
    'Passport',
    'Phone charger',
    'Toothbrush',
    'Toothpaste',
    'Underwear',
    'Socks',
    'T-shirts',
    'Pants',
    'Shoes',
    'Jacket',
    'Sunglasses',
    'Medications',
    'Wallet',
    'Keys',
  ];

  const destinationLower = destination.toLowerCase();
  const additionalItems: string[] = [];

  if (destinationLower.includes('beach') || destinationLower.includes('hawaii') || destinationLower.includes('tropical')) {
    additionalItems.push('Swimsuit', 'Sunscreen', 'Beach towel', 'Flip flops', 'Hat');
  }

  if (destinationLower.includes('ski') || destinationLower.includes('snow') || destinationLower.includes('cold')) {
    additionalItems.push('Winter coat', 'Gloves', 'Scarf', 'Boots', 'Thermal underwear');
  }

  if (destinationLower.includes('business') || destinationLower.includes('work') || destinationLower.includes('conference')) {
    additionalItems.push('Laptop', 'Business cards', 'Dress shoes', 'Suit', 'Tie');
  }

  const allItems = [...baseItems, ...additionalItems];

  return allItems.map((name, index) => ({
    id: `item-${index}-${Date.now()}`,
    name,
    checked: false,
  }));
};
