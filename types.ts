
export type CategoryType = 'Men' | 'Women' | 'Children';
export type SubCategoryType = 'Boy' | 'Girl' | 'None';

export type MaisonType = 
  | 'Louis Vuitton' | 'Dior' | 'Fendi' | 'Gucci' | 'Prada' | 'Balenciaga' | 'Stella McCartney'
  | 'DEOLA SAGOE LIMITED' | 'Veekee James' | 'Oríré' | 'Lagos Space Programme' | 'ATAFO' | 'Orange Culture'
  | 'Issey Miyake' | 'Alexander McQueen' | 'Marques\'Almeida' | 'Maison ARTC' | 'Dice Kayek';

export type GarmentType = 
  | 'Agbada' | 'Kaftan' | 'Buba & Soro' | 'Dashiki' | 'Iro & Buba' | 'Senator Wear'
  | 'Tailored Suit' | 'Evening Gown' | 'Minimalist Shirt' | 'Trench Coat' | 'Bias Cut Dress' 
  | 'Utility Parka' | 'Wrap Top' | 'Buba & Wrapper' | 'Mini Kaftan' | 'Onesie' | 'Party Dress' | 'Blouse & Skirt'
  // Corrected 'Draped Column' to 'Column Gown' to resolve type mismatch in constants.tsx
  | 'Shift Dress' | 'Tunic Set' | 'Cocoon Coat' | 'Sack Dress' | 'Corset Bodice' | 'Column Gown' 
  | 'Architectural Cape' | 'Pleated Midi' | 'Double-Breasted Blazer' | 'Bustier Top'
  | 'Tuxedo' | 'Biker Jacket' | 'Field Jacket' | 'Oversized Hoodie' | 'Workwear Jacket' 
  | 'Safari Jacket' | 'Deconstructed Blazer' | 'Slip Dress' | 'Ball Gown' | 'Cocktail Mini' 
  | 'Capelet' | 'Palazzo Jumpsuit' | 'Hourglass Blazer' | 'Peplum Top' | 'Couture Bodysuit'
  | 'Opera Coat' | 'Bomber Jacket' | 'Asymmetric Poncho' | 'Military Greatcoat';

export type LowerBodyType = 'None' | 'Matching Trousers' | 'Slim Fit Pants' | 'Wide Leg Skirt' | 'Wrap Skirt' | 'Shorts' | 'Sokoto (Traditional)' | 'Cigarette Trousers' | 'Palazzo Pants' | 'Culottes';

export type FabricType = string; 

export type InprintType = 'None' | 'Ankara (Wax Print)' | 'Adire (Indigo)' | 'Kente' | 'Dashiki Pattern' | 'Floral' | 'Geometric' | 'Batik' | 'Houndstooth' | 'Prince of Wales' | 'Herringbone' | 'Pinstripe';

export type FitType = 'Slim' | 'Oversized' | 'Structural' | 'Relaxed' | 'Tailored' | 'Bias' | 'Compression' | 'Boxy' | 'A-Line' | 'Cocoon';

export type EmbroideryType = 'None' | 'Geometric' | 'Filigree' | 'Minimalist Piping' | 'Heavy Traditional' | 'Abstract Modern' | 'Chain Stitch' | 'Royal Crest' | 'Intricate Floral' | 'V-Neck Accent' | 'Gold Bullion' | 'Hand-beaded Crystals' | 'Appliqué Work';

export type HardwareType = 
  | 'None' | 'Palladium Zipper' | 'Mother of Pearl Buttons' | 'Horn Toggle' | 'Matte Carbon Studs' 
  | 'Gold Leaf Fasteners' | 'Concealed Magnetic' | 'Recycled Brass' | 'Swarovski Crystal' 
  | 'PVD Coated Steel' | 'Ruthenium Finish' | 'Polished Nickel' | 'Engraved Logo Studs' 
  | 'Hand-painted Enamel' | 'Exotic Leather Trim' | 'Braided Cord' | 'Velvet Ribbon' | 'Gunmetal eyelets';

export type HeadwearType = 'None' | 'Fila (Kufi)' | 'Abeti Aja' | 'Senator Cap' | 'Fez' | 'Gele (Headtie)' | 'Architectural Veil' | 'Bespoke Turban';

export type PlacementType = 'Neckline' | 'Chest' | 'Pockets' | 'Cuffs' | 'Hemline' | 'Shoulders' | 'Back Panel' | 'Sleeve Caps';

export interface DesignDNA {
  silhouette: string;
  materialMarkers: string;
  constructionLogic: string;
  aestheticEra: string;
  complexity: 'Low' | 'Medium' | 'High' | 'Avant-Garde';
  heritageReference?: string;
}

export interface DigitalTwinData {
  dppId: string;
  auraTxHash?: string;
  carbonScore: number; // CO2e kg
  waterUsage: number; // Liters
  circularityIndex: number; // 0-100
  estimatedWeight: number; // Grams
  structuralIntegrity: number; // 0-100
  lifeCycleWashes?: number; // Functional washes for tech fabrics
  compositionMap?: { material: string, percentage: number }[];
  complianceStatus: 'Pending' | 'Verified' | 'Flagged';
}

export interface SavedDesign {
  id: string;
  type: 'sketch' | 'render' | 'specimen';
  url: string;
  name: string;
  timestamp: number;
  dna?: DesignDNA;
  config?: GarmentConfig;
  twinData?: DigitalTwinData;
}

export interface GarmentConfig {
  maison: MaisonType;
  category: CategoryType;
  subCategory: SubCategoryType;
  type: GarmentType;
  lowerBodyPiece: LowerBodyType;
  fabric: FabricType;
  inprint: InprintType;
  fit: FitType;
  color: string;
  sleeve: string;
  length: string;
  neckline: string;
  embroidery: EmbroideryType;
  hardware: HardwareType;
  headwear: HeadwearType;
  selectedPatternId?: string;
  customPatternUrl?: string;
  patternPlacements: PlacementType[];
  batchId: string;
  originCountry: string;
}

export interface SustainableSupplier extends Supplier {
  sustainabilityScore: number;
  contact: string;
  website: string;
  location: string;
  co2PerKg: number;
  waterPerKg: number;
}

export interface Supplier {
  id: string;
  name: string;
  material: string;
  leadTime: string;
  rating: number;
}

export interface FashionHouse {
  id: string;
  name: string;
  location: string;
  country: string;
  specialty: string[];
  contact: {
    email: string;
    phone: string;
    website: string;
  };
  social: {
    instagram: string;
    twitter?: string;
  };
  image: string;
}

export type OrderStatus = 'Draft' | 'Sampling' | 'Production' | 'Shipped';

export interface ProductionOrder {
  id: string;
  client: string;
  item: string;
  status: OrderStatus;
  date: string;
  priority: 'High' | 'Medium' | 'Low';
}
