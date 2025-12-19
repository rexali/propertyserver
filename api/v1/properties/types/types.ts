
export interface Agent {
    name: string,
    email: string,
    phone: string,
    avatar: string
    experience: number,
}


export interface Coordinate {
    lat: number,
    lng: number
}

export type PropertyType = {
    id?: number,
    title: string,
    price: number,
    location: string,
    bedrooms: number;
    bathrooms: number;
    area: number;
    type: string;
    status: string;
    images: Array<string>;
    description: string,
    amenities: Array<string>;
    agent: Agent;
    isSponsored: boolean;
    isFeatured: boolean;
    UserId?: number;
    address: string;
    localGovt: string;
    state: string;
    country: string;
    coordinates?: { lat: number, lng: number };
    sku?:string;
    availability:boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface Terms {
    location?: string;
    localGovt?: string;
    state?: string;
    type?: string;
    propertyType:string;
    page?: number;
    bedrooms?: number;
    bathrooms?: number;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: 'newest' | 'price-low' | 'price-high' | 'oldest'
}
