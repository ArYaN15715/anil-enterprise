import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Property {
    id: bigint;
    bhk: string;
    galleryImages: Array<string>;
    title: string;
    propertyType: string;
    sqft: bigint;
    tags: Array<string>;
    description: string;
    amenities: Array<string>;
    viewingCount: bigint;
    heroImage: string;
    isFeatured: boolean;
    priceDisplay: string;
    emiPerMonth: bigint;
    price: bigint;
    unitsLeft: bigint;
    location: string;
}
export interface backendInterface {
    getAllProperties(): Promise<Array<Property>>;
    getFeaturedProperties(): Promise<Array<Property>>;
    getPropertyById(id: bigint): Promise<Property | null>;
}
