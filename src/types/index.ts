export interface PriceListItem {
    name: string;
    subtitle?: string;
    priceLabel: string;
}

export interface BillingVideoItem {
    label: string;
    badge: string;
    src: string;
}

export interface BillingFeatureItem {
    title: string;
    description: string;
}

export interface BillingDetails {
    headline: string;
    summary: string;
    featuresTitle: string;
    features: BillingFeatureItem[];
}

export interface Product {
    id: string;
    name: string;
    price: number;
    cover: string;
    coverVideo?: string;
    description: string;
    billingDetails?: BillingDetails;
    videoUrl?: string;
    rating?: number;
    comingSoon?: boolean;
    hasVariant?: boolean;
    variants?: ProductVariant[];
    isRentalPlace?: boolean;
    isBillingProduct?: boolean;
    priceLabel?: string;
    priceUnit?: string;
    locationUrl?: string;
    priceListImage?: string;
    onSitePrices?: PriceListItem[];
    takeHomePrices?: PriceListItem[];
    billingPrices?: PriceListItem[];
    billingVideos?: BillingVideoItem[];
}

export interface ProductVariant {
    id: string;
    name: string;
    price: number;
    description: string;
    videoUrl?: string;
    cover?: string;
}

export interface CartItem {
    product: Product;
    variant?: ProductVariant;
    quantity: number;
}
