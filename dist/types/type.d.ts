import type { NextFunction, Request, Response } from "express";
export interface NewUserRequestBody {
    name: string;
    email: string;
    photo: string;
    gender: "male" | "female";
    _id: string;
    dob: Date;
}
export interface NewProductRequestBody {
    name: string;
    category: string;
    price: number;
    stock: number;
    id: string;
}
export type ControllerType = (req: Request<any>, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
export type SearchRequestQuery = {
    search?: string;
    price?: string;
    category?: string;
    sort?: string;
    page?: string;
};
export interface BaseQuery {
    name?: {
        $regex: string;
        $options: string;
    };
    price?: {
        $lte: number;
    };
    category?: string;
}
export type InvalideteCachProps = {
    product?: boolean;
    order?: boolean;
    admin?: boolean;
    userId?: string;
    orderId?: string;
    productId?: string | string[];
};
export type OrderItemType = {
    name: string;
    photo: string;
    price: number;
    quantity: number;
    productId: string;
};
export type shoppingInfoType = {
    address: string;
    city: string;
    state: string;
    country: string;
    pinCode: number;
};
export interface NewOrderRequestBody {
    shoppingInfo: shoppingInfoType;
    user: string;
    subtotal: number;
    tax: number;
    shoppingCharges: number;
    discount: number;
    total: number;
    orderItems: OrderItemType[];
}
//# sourceMappingURL=type.d.ts.map