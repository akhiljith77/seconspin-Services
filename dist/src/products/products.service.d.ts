import { PrismaService } from '../prisma/prisma.service';
import { CloudinaryService } from './cloudinary.service';
import { AiService } from '../ai/ai.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductCondition } from '@prisma/client';
export declare class ProductsService {
    private prisma;
    private cloudinaryService;
    private aiService;
    constructor(prisma: PrismaService, cloudinaryService: CloudinaryService, aiService: AiService);
    create(userId: string, dto: CreateProductDto, files: Express.Multer.File[]): Promise<{
        success: boolean;
        message: string;
        data: {
            category: {
                id: string;
                category_name: string;
                created_at: Date;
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
        };
    }>;
    findAll(query: {
        category_id?: string;
        condition?: ProductCondition;
        min_price?: string;
        max_price?: string;
        location?: string;
        search?: string;
        sort?: string;
        page?: string;
        limit?: string;
    }): Promise<{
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
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<{
        success: boolean;
        data: {
            category: {
                id: string;
                category_name: string;
                created_at: Date;
            };
            seller: {
                id: string;
                full_name: string;
                email: string;
                phone: string;
                location: string | null;
                avatar_url: string | null;
            };
            images: {
                id: string;
                created_at: Date;
                image_url: string;
                product_id: string;
            }[];
            ai_price_history: {
                id: string;
                created_at: Date;
                estimated_price: import("@prisma/client/runtime/library").Decimal;
                confidence: import("@prisma/client/runtime/library").Decimal;
                product_id: string;
            }[];
            ai_condition_reps: {
                id: string;
                confidence: import("@prisma/client/runtime/library").Decimal;
                product_id: string;
                estimated_condition: string;
                detected_damage: string;
                analyzed_at: Date;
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
        };
    }>;
    update(userId: string, id: string, data: any): Promise<{
        success: boolean;
        message: string;
        data: {
            category: {
                id: string;
                category_name: string;
                created_at: Date;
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
        };
    }>;
    delete(userId: string, id: string, role: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
