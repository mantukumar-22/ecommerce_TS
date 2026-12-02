import { TryCatch } from "../middlewares/error.js";
import { Order } from "../models/order.js";
import { invalidateCache, reduceStock } from "../utils/features.js";
import ErrorHandler from "../utils/utility-class.js";
import { myCache } from "../app.js";
// export const newOrder = TryCatch(async (req : Request<{}, {}, NewOrderRequestBody>, res, next) => {
//     const { shoppingInfo, user, subtotal, tax, orderItems, total,discount,shoppingCharges} = req.body;
//     if (
//         !shoppingInfo ||
//         !user ||
//         !subtotal ||
//         !tax ||
//         !orderItems ||
//         !total
//     ) {
//         return next(new ErrorHandler("Please Enter all fields", 400));
//     }
//     await Order.create({
//         shoppingInfo, 
//         user, 
//         subtotal, 
//         tax, 
//         orderItems, 
//         total,
//         shoppingCharges,
//         discount
//     })
//     await reduceStock(orderItems);
//     await invalidateCache({ 
//         product : true, 
//         order : true, 
//         admin : true, 
//         userId : user ,
//         orderId :[String(order._id)]
//     });
//     return res.status(201).json({ 
//         success : true,
//         message : "Order Placed Successfully"
//     })
// }) 
export const newOrder = TryCatch(async (req, res, next) => {
    const { shoppingInfo, user, subtotal, tax, orderItems, total, discount, shoppingCharges } = req.body;
    if (!shoppingInfo ||
        !user ||
        subtotal === undefined ||
        tax === undefined ||
        !orderItems ||
        total === undefined) {
        return next(new ErrorHandler("Please Enter all fields", 400));
    }
    // Create order and store it
    const order = await Order.create({
        shoppingInfo,
        user,
        subtotal,
        tax,
        orderItems,
        total,
        shoppingCharges,
        discount
    });
    // Reduce product stock
    await reduceStock(orderItems);
    // Clear cache
    await invalidateCache({
        product: true,
        order: true,
        admin: true,
        userId: user,
        // orderId: [String(order._id)]
    });
    return res.status(201).json({
        success: true,
        message: "Order Placed Successfully"
    });
});
export const myOrder = TryCatch(async (req, res, next) => {
    const { id: user } = req.params;
    const key = `my-orders-${user}`;
    let orders;
    if (myCache.has(key)) {
        orders = JSON.parse(myCache.get(key));
    }
    else {
        orders = await Order.find({ user });
        myCache.set(key, JSON.stringify(orders));
    }
    return res.status(200).json({
        success: true,
        orders
    });
});
export const allOrder = TryCatch(async (req, res, next) => {
    const key = `all-orders`;
    let orders;
    if (myCache.has(key)) {
        orders = JSON.parse(myCache.get(key));
    }
    else {
        orders = await Order.find().populate("user", "name");
        myCache.set(key, JSON.stringify(orders));
    }
    return res.status(200).json({
        success: true,
        orders
    });
});
export const getSingleOrder = TryCatch(async (req, res, next) => {
    const { id } = req.params;
    const key = `orders-${id}`;
    let order;
    if (myCache.has(key)) {
        order = JSON.parse(myCache.get(key));
    }
    else {
        order = await Order.findById(id).populate('user', 'name');
        if (!order) {
            return next(new ErrorHandler("order Not found", 404));
        }
        myCache.set(key, JSON.stringify(order));
    }
    return res.status(200).json({
        success: true,
        order
    });
});
export const processOrder = TryCatch(async (req, res, next) => {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order) {
        return next(new ErrorHandler("Oder not found", 404));
    }
    switch (order.status) {
        case "Proccessing":
            order.status = "Shipped";
            break;
        case "Shipped":
            order.status = "Delivered";
            break;
        default:
            order.status = "Delivered";
            break;
    }
    await order.save();
    await invalidateCache({ product: false, order: true, admin: true, });
    return res.status(200).json({
        success: true,
        message: "Order Process Successfully"
    });
});
export const deleteOrder = TryCatch(async (req, res, next) => {
    const { id } = req.params;
    const order = await Order.findById(id);
    if (!order) {
        return next(new ErrorHandler("Oder not found", 404));
    }
    await order.deleteOne();
    await invalidateCache({ product: false, order: true, admin: true, orderId: order.id });
    return res.status(200).json({
        success: true,
        message: "Order Deleted Successfully"
    });
});
//# sourceMappingURL=order.js.map