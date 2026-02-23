const express=require('express')
const router=express.Router()

const {registerAdmin,loginAdmin,updateProfile,
  changePassword,}=require('../controllers/authController')

  const authMiddleware=require('../midlleware/authMiddleware')
router.post('/register',registerAdmin);
router.post('/login',loginAdmin)
router.patch("/profile", authMiddleware, updateProfile);
router.patch("/change-password", authMiddleware, changePassword);

module.exports=router;