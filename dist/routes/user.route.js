import { adminOnly } from './../middlewares/auth.js';
import express from 'express';
import { deleteUser, getAllUsers, getUser, userRegister } from '../controller/user.js';
const app = express.Router();
// route - /api/v1/user/new 
app.post('/new', userRegister);
app.get('/all', adminOnly, getAllUsers);
app.get('/:id', getUser);
app.delete('/:id', adminOnly, deleteUser);
export default app;
//# sourceMappingURL=user.route.js.map