
import { myCache } from "../app.js";
import { Order } from "../models/order.js";
import { Product } from "../models/product.js";
import type { InvalideteCachProps } from "../types/type.js";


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


export const reduceStock = async ( orderItems : OrderItemType[]) => {
    for(let i = 0; i < orderItems.length; i++){
        const order = orderItems[i];
        const product = await Product.findById(order.productId);
        if(!product) {
            throw new Error("product not founds");
        }

        product.stock -= order.quantity;

        await product.save();

    }
};