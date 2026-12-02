import { TryCatch } from "../middlewares/error.js";
import { Coupon } from "../models/coupon.js";
import ErrorHandler from "../utils/utility-class.js";

export const newCuopon = TryCatch(async (req, res, next) => {
    const { coupon, amount } = req.body;

    if (!coupon || !amount) {
        return next(
            new ErrorHandler(
                "Please enter both coupon and amount",
                400
            )
        );
    }

    await Coupon.create({
        code: coupon,
        amount,
    });

    return res.status(201).json({
        success: true,
        message: `Coupon ${coupon} created successfully`,
    });
});


export const applydiscount = TryCatch(async (req, res, next) => {
    const { coupon } = req.query;

    const discount = await Coupon.findOne({
        coupon
    });

    if (!discount) {
        return next(new ErrorHandler("Invalid Coupon Code", 404));
    }

    return res.status(200).json({
        success: true,
        discount: discount.amount
    });
});

export const getAllCoupon = TryCatch(async (req, res) => {
    const coupon = await Coupon.find({});

    return res.status(200).json({
        success : true,
        coupon
    })
})


export const deleteCoupon = TryCatch(async (req, res, next) => {
    const { id } = req.params;

    const coupon = await Coupon.findByIdAndDelete(id);

    if(!coupon) {
        return next (new ErrorHandler("Invalid Coupon id", 404))
    }

    return res.status(200).json({
        success : true,
        message : "Coupon Deleted Successfully"
    })
})

