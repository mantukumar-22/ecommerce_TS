import mongoose from 'mongoose';
export const connectDB = (uri) => {
    mongoose.connect(uri, {
        dbName: "ecommerce_26"
    }).then(c => console.log(`DB Connected to ${c.connection.host}`))
        .catch(e => console.log(e));
};
//# sourceMappingURL=db.js.map