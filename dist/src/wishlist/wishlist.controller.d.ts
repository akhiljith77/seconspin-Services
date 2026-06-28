import { WishlistService } from './wishlist.service';
export declare class WishlistController {
    private wishlistService;
    constructor(wishlistService: WishlistService);
    toggleWishlist(user: any, productId: string): Promise<{
        success: boolean;
        message: string;
        data: {
            wishlisted: boolean;
        };
    }>;
    getWishlist(user: any): Promise<{
        success: boolean;
        data: ({
            category: {
                id: string;
                category_name: string;
                created_at: Date;
            };
            seller: {
                id: string;
                full_name: string;
                email: string;
                avatar_url: string | null;
            };
            images: {
                id: string;
                created_at: Date;
                image_url: string;
                product_id: string;
            }[];
        } & {
            id: string;
            created_at: Date;
            location: string;
            updated_at: Date;
            condition: import(".prisma/client").$Enums.ProductCondition;
            description: string;
            title: string;
            category_id: string;
            selling_price: import("@prisma/client/runtime/library").Decimal;
            original_price: import("@prisma/client/runtime/library").Decimal | null;
            status: import(".prisma/client").$Enums.ProductStatus;
            ai_estimated_price: import("@prisma/client/runtime/library").Decimal | null;
            ai_condition: string | null;
            seller_id: string;
        })[];
    }>;
    checkWishlistStatus(user: any, productId: string): Promise<{
        success: boolean;
        data: {
            wishlisted: boolean;
        };
    }>;
}
