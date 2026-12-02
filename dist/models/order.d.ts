import mongoose from 'mongoose';
export declare const Order: mongoose.Model<{
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    shoppingInfo?: {
        address: string;
        city: string;
        state: string;
        country: string;
        pinCode: number;
    } | null;
    user?: string | null;
    subtotal: number;
    tax: number;
    shoppingCharges?: number | null;
    discount?: number | null;
    total: number;
    status: "Delivered" | "Proccessing" | "Shipped";
    orderItems: mongoose.Types.DocumentArray<{
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }, {}, {}> & {
        name?: string | null;
        photo?: string | null;
        price?: number | null;
        quantity?: number | null;
        productId?: mongoose.Types.ObjectId | null;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=order.d.ts.map