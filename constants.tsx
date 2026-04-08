
import React from 'react';
import { GarmentType, GarmentConfig, CategoryType, MaisonType } from './types';

export const CATEGORIES = ['Men', 'Women', 'Children'] as const;

export const MAISONS: MaisonType[] = [
  'Louis Vuitton', 'Dior', 'Fendi', 'Gucci', 'Prada', 'Balenciaga', 'Stella McCartney',
  'DEOLA SAGOE LIMITED', 'Veekee James', 'Oríré', 'Lagos Space Programme', 'ATAFO', 'Orange Culture',
  'Issey Miyake', 'Alexander McQueen', 'Marques\'Almeida', 'Maison ARTC', 'Dice Kayek'
];

export const MAISONS_BY_COUNTRY: Record<string, MaisonType[]> = {
  France: ['Louis Vuitton', 'Dior', 'Balenciaga'],
  Italy: ['Gucci', 'Prada', 'Fendi'],
  'United Kingdom': ['Stella McCartney', 'Alexander McQueen'],
  Nigeria: ['DEOLA SAGOE LIMITED', 'Veekee James', 'Oríré', 'Lagos Space Programme', 'ATAFO', 'Orange Culture'],
  Japan: ['Issey Miyake'],
  Portugal: ['Marques\'Almeida'],
  Morocco: ['Maison ARTC'],
  Turkey: ['Dice Kayek']
};

export const ORIGIN_COUNTRIES = [
  'Italy', 'France', 'Nigeria', 'Japan', 'United Kingdom', 'Portugal', 'Morocco', 'Turkey'
];

export const GARMENT_TYPES_BY_CATEGORY: Record<string, Record<string, GarmentType[]>> = {
  Men: {
    None: [
      'Tailored Suit', 'Tuxedo', 'Double-Breasted Blazer', 'Deconstructed Blazer', 
      'Trench Coat', 'Military Greatcoat', 'Opera Coat', 'Utility Parka', 'Field Jacket', 
      'Bomber Jacket', 'Biker Jacket', 'Safari Jacket', 'Workwear Jacket', 'Agbada', 
      'Kaftan', 'Senator Wear', 'Dashiki', 'Buba & Soro', 'Minimalist Shirt', 'Oversized Hoodie'
    ]
  },
  Women: {
    None: [
      'Evening Gown', 'Ball Gown', 'Column Gown', 'Slip Dress', 'Bias Cut Dress', 
      'Sack Dress', 'Shift Dress', 'Cocktail Mini', 'Hourglass Blazer', 'Double-Breasted Blazer', 
      'Trench Coat', 'Opera Coat', 'Cocoon Coat', 'Architectural Cape', 'Capelet', 
      'Palazzo Jumpsuit', 'Corset Bodice', 'Bustier Top', 'Peplum Top', 'Couture Bodysuit', 
      'Wrap Top', 'Pleated Midi', 'Blouse & Skirt', 'Iro & Buba', 'Buba & Wrapper', 'Kaftan', 
      'Asymmetric Poncho'
    ]
  },
  Children: {
    Boy: ['Mini Kaftan', 'Dashiki', 'Agbada', 'Minimalist Shirt', 'Tunic Set', 'Onesie', 'Bomber Jacket'],
    Girl: ['Party Dress', 'Mini Kaftan', 'Shift Dress', 'Blouse & Skirt', 'Buba & Wrapper', 'Onesie', 'Capelet']
  }
};

export const FABRICS = [
  'Silk Charmeuse', 'Heavy Silk Crepe', 'Egyptian Cotton', 'Belgian Linen', 'Super 150s Wool', 'Vicuna', 
  'Cashmere', 'Aso Oke (Traditional)', 'Adire (Hand-dyed)', 'Tussar Silk', 'Organza', 'Velvet', 
  'Senator Twill', 'Atiku Premium', 'Technical Nylon', 'Gabardine', 'Tweed', 'Seersucker', 'Double Satin',
  'Zibeline Silk', 'Recycled Parachute', 'Pure Tech (Carbon Capturing)', 'Mycelium Leather', 'Double-faced Wool', 
  'Guipure Lace', 'Tulle', 'Jacquard (Archive)', 'Reflective Mesh', 'Neoprene Luxe', 'Cupro'
];

export interface Preset {
  id: string;
  name: string;
  description: string;
  config: Partial<GarmentConfig>;
}

export const GARMENT_PRESETS: Record<CategoryType, Partial<Record<GarmentType, Preset[]>>> = {
  Men: {
    'Agbada': [
      { id: 'm-agb-01', name: 'Royal Monarch', description: 'Traditional heavy-weight prestige with gold accents.', config: { fabric: 'Aso Oke (Traditional)', color: '#927C5A', fit: 'Structural', neckline: 'Mandarin', embroidery: 'Royal Crest' } },
      { id: 'm-agb-02', name: 'Lagos Minimalist', description: 'Clean lines in structural cotton for modern events.', config: { fabric: 'Egyptian Cotton', color: '#121212', fit: 'Tailored', neckline: 'Mandarin', embroidery: 'None' } }
    ],
    'Kaftan': [
      { id: 'm-kaf-01', name: 'Sahara Breeze', description: 'Lightweight linen cut for desert-inspired ease.', config: { fabric: 'Belgian Linen', color: '#F5F5F0', fit: 'Relaxed', sleeve: 'Short', length: 'Midi' } },
      { id: 'm-kaf-02', name: 'Midnight Silk', description: 'Formal kaftan in deep-tone silk for evening galas.', config: { fabric: 'Silk Charmeuse', color: '#002147', fit: 'Slim', sleeve: 'Long', length: 'Longline' } }
    ],
    'Tailored Suit': [
      { id: 'm-suit-01', name: 'Savile Row', description: 'Traditional double-breasted heritage wool.', config: { fabric: 'Super 150s Wool', fit: 'Tailored', neckline: 'Lapel', color: '#121212' } },
      { id: 'm-suit-02', name: 'Milanese Slim', description: 'Modern, slim-cut silhouette with sharp lines.', config: { fabric: 'Gabardine', fit: 'Slim', neckline: 'Lapel', color: '#36454F' } }
    ],
    'Senator Wear': [
      { id: 'm-sen-01', name: 'Imperial Senator', description: 'Structural prestige in traditional Atiku fabric.', config: { fabric: 'Atiku Premium', color: '#2D3E4E', fit: 'Structural', neckline: 'Mandarin' } }
    ]
  },
  Women: {
    'Evening Gown': [
      { id: 'w-gown-01', name: 'Stardust Muse', description: 'Ethereal silk with high-drama structural ruffles.', config: { fabric: 'Silk Charmeuse', color: '#F7E7CE', fit: 'Bias', length: 'Floor', neckline: 'Sweetheart' } },
      { id: 'w-gown-02', name: 'Vanguard Noir', description: 'Avant-garde architectural form in heavy satin.', config: { fabric: 'Double Satin', color: '#121212', fit: 'Structural', length: 'Floor', neckline: 'Boat Neck' } }
    ],
    'Iro & Buba': [
      { id: 'w-iro-01', name: 'Heritage Adire', description: 'Classic indigo-inspired wrap with modern proportions.', config: { fabric: 'Adire (Hand-dyed)', color: '#003153', fit: 'Relaxed', neckline: 'Crew' } }
    ],
    'Kaftan': [
      { id: 'w-kaf-01', name: 'Desert Rose', description: 'Flowing chiffon kaftan with delicate embroidery.', config: { fabric: 'Heavy Silk Crepe', color: '#A65D46', fit: 'Relaxed', length: 'Maxi', embroidery: 'Intricate Floral' } }
    ]
  },
  Children: {
    'Mini Kaftan': [
      { id: 'c-kaf-01', name: 'Junior Royal', description: 'Small-scale structural kaftan for formal occasions.', config: { fabric: 'Atiku Premium', color: '#927C5A', fit: 'Tailored' } }
    ],
    'Party Dress': [
      { id: 'c-dress-01', name: 'Floral Echo', description: 'Whimsical tulle layers with organic patterns.', config: { fabric: 'Organza', color: '#F7E7CE', fit: 'Oversized', length: 'Mini' } }
    ]
  }
};

export const FITS = ['Slim', 'Oversized', 'Structural', 'Relaxed', 'Tailored', 'Bias', 'Compression', 'Boxy', 'A-Line', 'Cocoon'];
export const SLEEVES = ['Long', 'Short', 'Cuffed', 'Sleeveless', 'Puffed', 'Bishop', 'Raglan', 'Lantern', 'Kimono', 'Cap Sleeve'];
export const NECKLINES = ['Mandarin', 'Crew', 'V-Neck', 'Lapel', 'Turtleneck', 'Boat Neck', 'Sweetheart', 'Asymmetric', 'Halter', 'Cowl Neck', 'Mock Neck'];
export const LENGTHS = ['Micro', 'Mini', 'Knee', 'Midi', 'Maxi', 'Floor', 'Cropped', 'Longline', 'Pool Length', 'Ankle Length'];
export const EMBROIDERY = ['None', 'Geometric', 'Filigree', 'Minimalist Piping', 'Heavy Traditional', 'Abstract Modern', 'Chain Stitch', 'Gold Bullion', 'Hand-beaded Crystals', 'Appliqué Work'];

export const HEADWEAR_BY_CATEGORY: Record<string, string[]> = {
  Men: ['None', 'Fila (Kufi)', 'Abeti Aja', 'Senator Cap', 'Fez'],
  Women: ['None', 'Gele (Headtie)', 'Fez', 'Architectural Veil', 'Bespoke Turban'],
  Children: ['None', 'Fila (Kufi)', 'Gele (Headtie)']
};

export const EMBROIDERY_PATTERNS = [
  { id: 'P01', name: 'Geometric Yoruba', category: 'heritage', preview: 'https://picsum.photos/seed/e1/100/100' },
  { id: 'P02', name: 'Filigree Gold', category: 'royal', preview: 'https://picsum.photos/seed/e2/100/100' },
  { id: 'P03', name: 'Chain Stitch', category: 'modern', preview: 'https://picsum.photos/seed/e3/100/100' },
  { id: 'P04', name: 'Abstract Flow', category: 'minimal', preview: 'https://picsum.photos/seed/e4/100/100' },
  { id: 'P05', name: 'Royal Crest', category: 'royal', preview: 'https://picsum.photos/seed/e5/100/100' },
  { id: 'P06', name: 'Lagos Skyline', category: 'modern', preview: 'https://picsum.photos/seed/e6/100/100' },
];
