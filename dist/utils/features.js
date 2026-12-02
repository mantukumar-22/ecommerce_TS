import { myCache } from "../app.js";
import { TryCatch } from "../middlewares/error.js";
import { Order } from "../models/order.js";
import { Product } from "../models/product.js";
export const invalidateCache = async ({ product, order, admin, userId, orderId, productId }) => {
    if (product) {
        const productKeys = [
            "latest-product",
            "category",
            "all-products",
            `product-${productId}`
        ];
        if (typeof productId === "string")
            productKeys.push(`product-${productId}`);
        if (typeof productId === "object")
            productId.forEach((i) => productKeys.push(`product-${i}`));
        // const products = await Product.find({}).select("_id");
        // products.forEach((i) => {
        //     productKeys.push(`product-${i._id}`);
        // });
        myCache.del(productKeys);
    }
    if (order) {
        const orderKeys = [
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
export const reduceStock = async (orders) => {
    for (let i = 0; i < orders.length; i++) {
        const orderItem = orders[i];
        const product = await Product.findById(orderItem.productId);
        if (!product) {
            throw new Error("Product not found");
        }
        product.stock -= orderItem.quantity;
        await product.save();
    }
};
export const calculatePercentage = (thisMonth, lastMonth) => {
    if (lastMonth === 0) {
        return thisMonth * 100;
    }
    const percent = ((thisMonth - lastMonth) / lastMonth) * 100;
    return percent.toFixed(0);
};
//# sourceMappingURL=features.js.map