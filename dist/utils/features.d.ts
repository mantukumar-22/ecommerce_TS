import type { InvalideteCachProps, OrderItemType } from "../types/type.js";
export declare const invalidateCache: ({ product, order, admin, userId, orderId, productId }: InvalideteCachProps) => Promise<void>;
export declare const reduceStock: (orders: OrderItemType[]) => Promise<void>;
export declare const calculatePercentage: (thisMonth: number, lastMonth: number) => string | number;
//# sourceMappingURL=features.d.ts.map