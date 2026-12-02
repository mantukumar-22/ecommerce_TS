import { deleteProduct, getAdminProduct, getAllCategories, getLatestProduct, getSearchAllProduct, getSingleProduct, newProduct, updateProduct } from '../controller/product.js';
import { singleUpload } from '../middlewares/multer.js';
import { adminOnly } from './../middlewares/auth.js';
import express from 'express';
const app = express.Router();
app.post('/new', adminOnly, singleUpload, newProduct);
app.get('/latest', getLatestProduct);
app.get('/category', getAllCategories);
app.get('/admin-product', adminOnly, getAdminProduct);
app.get('/all', getSearchAllProduct);
app
    .route('/:id')
    .get(getSingleProduct)
    .put(adminOnly, singleUpload, updateProduct)
    .delete(adminOnly, deleteProduct);
export default app;
//# sourceMappingURL=product.route.js.map