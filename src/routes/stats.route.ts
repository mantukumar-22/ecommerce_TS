
import express from 'express';
import { adminOnly } from '../middlewares/auth.js' 
import { getbarChart, getDashboardStats, getLineChart, getPieChart } from '../controller/stats.js';
const app = express.Router();



app.get('/stats1', adminOnly, getDashboardStats);

app.get('/pie' ,adminOnly, getPieChart)

app.get('/bar', adminOnly, getbarChart);

app.get('/line',  adminOnly, getLineChart)



export default app;