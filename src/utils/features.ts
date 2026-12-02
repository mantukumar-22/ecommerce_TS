
import { myCache } from "../app.js";
import { TryCatch } from "../middlewares/error.js";
import { Order } from "../models/order.js";
import { Product } from "../models/product.js";
import type { InvalideteCachProps, OrderItemType } from "../types/type.js";


export const invalidateCache = async ({
    product,
    order,
    admin,
    userId,
    orderId,
    productId
}: InvalideteCachProps) => {

    if (product) {
        const productKeys: string[] = [
            "latest-product",
            "category",
            "all-products",
            `product-${productId}`
        ];

        if(typeof productId === "string") productKeys.push(`product-${productId}`);

        if(typeof productId === "object") 
            productId.forEach((i) => productKeys.push(`product-${i}`));

        // const products = await Product.find({}).select("_id");

        // products.forEach((i) => {
        //     productKeys.push(`product-${i._id}`);
        // });

        myCache.del(productKeys);
    }

    if (order) {
        const orderKeys: string[] = [
            "all-orders",
            `orders-${orderId}`,
            `my-orders-${userId}`

        ];

        // Only invalidate this user's orders if userId exists
        // if (userId) {
        //     orderKeys.push();
        // }

        const orders = await Order.find({}).select("_id");

        // orders.forEach((i) => {
        //     orderKeys.push();
        // });

        myCache.del(orderKeys);
    }

    if (admin) {
        // Admin cache invalidation
    }
};



export const reduceStock = async (orders: OrderItemType[]) => {
    for (let i = 0; i < orders.length; i++) {
        const OrderItemType = orders[i];

        const product = await Product.findById(OrderItemType.productId);

        if (!product) {
            throw new Error("Product not found");
        }

        product.stock -= OrderItemType.quantity;

        await product.save();
    }
}

export const calculatePercentage = (thisMonth : number, lastMonth : number) => {

    if(lastMonth === 0){
        return thisMonth * 100;
    }
    const percent = ((thisMonth - lastMonth) / lastMonth) * 100;

    return percent.toFixed(0)
}