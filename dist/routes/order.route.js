import express from 'express';
import { adminOnly } from './../middlewares/auth.js';
import { newOrder, myOrder, allOrder, getSingleOrder, processOrder, deleteOrder } from '../controller/order.js';
const app = express.Router();
app.post('/new', newOrder);
app.get('/my', myOrder);
app.use('/all', adminOnly, allOrder);
app.route('/:id').get(getSingleOrder)
    .put(adminOnly, processOrder)
    .delete(adminOnly, deleteOrder);
export default app;
//# sourceMappingURL=order.route.js.map