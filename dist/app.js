import express from 'express';
import { connectDB } from './config/db.js';
import { errorMiddleware } from './middlewares/error.js';
import NodeCache from 'node-cache';
import { config } from 'dotenv';
import morgan from 'morgan';
// iimport routes 
import userRoutes from './routes/user.route.js';
import productRoute from './routes/product.route.js';
import orderRoute from './routes/order.route.js';
import paymentRoute from './routes/payment.route.js';
import statsRoute from './routes/stats.route.js';
const app = express();
config({
    path: "./.env",
});
// console.log(process.env.PORT)
const port = process.env.PORT || 4000;
const mongoURI = process.env.MONGO_URI;
connectDB(mongoURI);
export const myCache = new NodeCache();
app.use(express.json());
app.use(morgan("dev"));
app.use(errorMiddleware);
// using routes
app.use("/api/v1/user", userRoutes);
app.use('/api/v2/product', productRoute);
app.use('/api/v3/order', orderRoute);
app.use('/api/v4/payment', paymentRoute);
app.use('/api/v5/stats', statsRoute);
app.use('/upload', express.static('upload'));
app.get('/', (req, res) => {
    res.send("Api working with ecommerce");
});
app.listen(port, () => {
    console.log(`Server is working on http://localhost: ${port}`);
});
//# sourceMappingURL=app.js.map