export interface ImageResponse {
    id: number;
    filename: string;
    url: string;
}

export interface Category {
    id: number;
    name: string;
}

export interface Menu {
    id: number;
    name: string;
    description: string;
    price: number;
    available: boolean;
    categoryId: number;
    categoryName: string;
    image?: ImageResponse;
}

export interface MenuRequest {
    name: string;
    description: string;
    price: number;
    available: boolean;
    categoryId: number;
    imageId: number;
    imageUrl?: string;
}

export interface MenuResponse {
    id: number;
    name: string;
    description: string;
    price: number;
    available: boolean;
    categoryId: number;
    categoryName: string;
    image?: ImageResponse;
}

export interface MenuSearchRequest {
    keyword?: string;
    categoryId?: number;
    available?: boolean;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    size?: number;
    sort?: string;
    direction?: string;
}

export interface PageResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
}