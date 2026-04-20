export interface Property {
  id: bigint;
  title: string;
  price: bigint;
  priceDisplay: string;
  location: string;
  propertyType: string;
  bhk: string;
  sqft: bigint;
  description: string;
  tags: string[];
  amenities: string[];
  isFeatured: boolean;
  viewingCount: bigint;
  unitsLeft: bigint;
  heroImage: string;
  galleryImages: string[];
  emiPerMonth: bigint;
}
