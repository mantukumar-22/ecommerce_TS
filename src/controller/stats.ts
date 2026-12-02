import { myCache } from "../app.js";
import { TryCatch } from "../middlewares/error.js";
import { Order } from "../models/order.js";
import { Product } from "../models/product.js";
import { User } from "../models/user.js";
import { calculatePercentage } from "../utils/features.js";


// export const getDashboardStats = TryCatch(async (req, res, next) => {
//     let stats = [];

//     if(myCache.has('admin-stats'))
//         stats = JSON.parse(myCache.get('admin-stats') as string)
//     else{

//         const today = new Date();

//         const thisMonth = {
//             start : new Date(today.getFullYear(), today.getMonth(), 1),
//             end : today
//         }

        
//         const lastMonth = {
//             start :new Date(today.getFullYear(), today.getMonth() - 1),
//             end : new Date(today.getFullYear(), today.getMonth(), 0)
//         }
        
//         const thisMonthProductsPromise = Product.find({
//             createdAt : {
//                 $gte : thisMonth.start,
//                 $lte : thisMonth.end
//             },

//         })

//         const lastMonthProductsPromise =  Product.find({
//             createdAt : {
//                 $gte : lastMonth.start,
//                 $lte : lastMonth.end
//             },
            
//         })


//         const thisMonthUserPromise = User.find({
//             createdAt : {
//                 $gte : thisMonth.start,
//                 $lte : thisMonth.end
//             },

//         })

//         const lastMonthUserPromise =  User.find({
//             createdAt : {
//                 $gte : lastMonth.start,
//                 $lte : lastMonth.end
//             },
            
//         })


//         const thisMonthOrdersPromise = Order.find({
//             createdAt : {
//                 $gte : thisMonth.start,
//                 $lte : thisMonth.end
//             },

//         })

//         const lastMonthOrdersPromise =  Order.find({
//             createdAt : {
//                 $gte : lastMonth.start,
//                 $lte : lastMonth.end
//             },
            
//         })


//         const [
//             thisMonthProducts, 
//             thisMonthUser, 
//             thisMonthOrders,

//             lastMonthProducts,
//             lastMonthUser,
//             lastMonthOrders
//         ] = await Promise.all({
//             thisMonthProductsPromise,
//             thisMonthUserPromise,
//             thisMonthOrdersPromise,
//             lastMonthProductsPromise,
//             lastMonthUserPromise,
//             lastMonthOrdersPromise
//         });

//         const productChangePercentage = calculatePercentage(
//             thisMonthProducts.length,
//             thisMonthProducts.length
//         )

//         const userChangePercentage = calculatePercentage(
//             thisMonthUser.length, 
//             lastMonthUser.length
//         )

//         const orderChangePercentage = calculatePercentage(
//             thisMonthOrders.length,
//             thisMonthOrders.length
//         )

//         stats = {
//             productChangePercentage,
//             userChangePercentage,
//             orderChangePercentage
//         }

//     }



//     return res.status(200).json({
//         success : true,
//         stats
//     })
// })

export const getDashboardStats = TryCatch(
    async (req, res, next) => {
        let stats;

        if (myCache.has("admin-stats")) {
            stats = JSON.parse(
                myCache.get("admin-stats") as string
            );
        } else {
            const today = new Date();

            const thisMonth = {
                start: new Date(
                    today.getFullYear(),
                    today.getMonth(),
                    1
                ),
                end: today,
            };

            const lastMonth = {
                start: new Date(
                    today.getFullYear(),
                    today.getMonth() - 1,
                    1
                ),
                end: new Date(
                    today.getFullYear(),
                    today.getMonth(),
                    0
                ),
            };

            // Products
            const thisMonthProductsPromise = Product.find({
                createdAt: {
                    $gte: thisMonth.start,
                    $lte: thisMonth.end,
                },
            });

            const lastMonthProductsPromise = Product.find({
                createdAt: {
                    $gte: lastMonth.start,
                    $lte: lastMonth.end,
                },
            });

            // Users
            const thisMonthUserPromise = User.find({
                createdAt: {
                    $gte: thisMonth.start,
                    $lte: thisMonth.end,
                },
            });

            const lastMonthUserPromise = User.find({
                createdAt: {
                    $gte: lastMonth.start,
                    $lte: lastMonth.end,
                },
            });

            // Orders
            const thisMonthOrdersPromise = Order.find({
                createdAt: {
                    $gte: thisMonth.start,
                    $lte: thisMonth.end,
                },
            });

            const lastMonthOrdersPromise = Order.find({
                createdAt: {
                    $gte: lastMonth.start,
                    $lte: lastMonth.end,
                },
            });

            const [
                thisMonthProducts,
                thisMonthUser,
                thisMonthOrders,
                lastMonthProducts,
                lastMonthUser,
                lastMonthOrders,
            ] = await Promise.all([
                thisMonthProductsPromise,
                thisMonthUserPromise,
                thisMonthOrdersPromise,
                lastMonthProductsPromise,
                lastMonthUserPromise,
                lastMonthOrdersPromise,
            ]);

            const productChangePercentage =
                calculatePercentage(
                    thisMonthProducts.length,
                    lastMonthProducts.length
                );

            const userChangePercentage =
                calculatePercentage(
                    thisMonthUser.length,
                    lastMonthUser.length
                );

            const orderChangePercentage =
                calculatePercentage(
                    thisMonthOrders.length,
                    lastMonthOrders.length
                );

            stats = {
                productChangePercentage,
                userChangePercentage,
                orderChangePercentage,

                productCount: thisMonthProducts.length,
                userCount: thisMonthUser.length,
                orderCount: thisMonthOrders.length,
            };

            // // Optional: cache for 60 seconds
            // myCache.set(
            //     "admin-stats",
            //     JSON.stringify(stats),
            //     60
            // );
        }

        return res.status(200).json({
            success: true,
            stats,
        });
    }
);


export const getbarChart = TryCatch(async (req, res, next) => {
    
})



export const getPieChart = TryCatch(async (req, res, next) => {
    
})


export const getLineChart = TryCatch(async (req, res, next) => {
    
})