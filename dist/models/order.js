import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
    shoppingInfo: {
        address: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true
        },
        state: {
            type: String,
            required: true
        },
        country: {
            type: String,
            required: true
        },
        pinCode: {
            type: Number,
            required: true
        }
    },
    user: {
        type: String,
        ref: "User",
        requried: true
    },
    subtotal: {
        type: Number,
        required: true
    },
    tax: {
        type: Number,
        required: true
    },
    shoppingCharges: {
        type: Number,
        // required : true
    },
    discount: {
        type: Number,
        // required : true
    },
    total: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['Proccessing', "Shipped", "Delivered"],
        default: 'Proccessing'
    },
    orderItems: [{
            name: String,
            photo: String,
            price: Number,
            quantity: Number,
            productId: {
                type: mongoose.Types.ObjectId,
                ref: "Product"
            }
        }]
}, { timestamps: true });
export const Order = mongoose.model("Order", orderSchema);
//# sourceMappingURL=order.js.map