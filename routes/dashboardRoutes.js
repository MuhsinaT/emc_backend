const express=require('express');
const router=express.Router();


const middleware=require('../midlleware/authMiddleware')
const {getDashboardStats}=require('../controllers/dashboardController')

router.get('/stats',middleware,getDashboardStats);

module.exports=router