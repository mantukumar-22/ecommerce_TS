import express from 'express';

import { adminOnly } from '../middlewares/auth.js';
import { applydiscount, deleteCoupon, getAllCoupon, newCuopon } from '../controller/payment.js';

const app = express.Router();



app.post('/coupon',adminOnly, newCuopon);

app.get('/discount', applydiscount)

app.get('/allCoupon', adminOnly, getAllCoupon);
app.delete('/coupon/:id', adminOnly, deleteCoupon);
    



export default app;