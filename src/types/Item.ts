export type Sale = { price: number; percent: number };

export type Item = {
    id: number;
    name: string;
    description: string;
    /** USD, major units. Null for a cosmetic with no price set. */
    price: number | null;
    /** Null when the cosmetic is not on sale. `price` is what the buyer pays, `percent` is rounded for badges. */
    sale: Sale | null;
    createdAt: string;
    assetId: number;
    coverAssetId: number;
    /** Looping animated webp, only for cosmetics that move. */
    previewUrl?: string;
    tags: string[];
    type: string;
    productId?: string;
    variants: {
        id: number;
        name: string;
        model?: string;
        assetId: number;
        coverAssetId: number;
    }[];
};
