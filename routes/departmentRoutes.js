const express=require('express')
const router=express.Router()
const authMiddleware = require("../midlleware/authMiddleware");

const {createDepartment,getDepartment,updateDepartment,deleteDepartment}=require('../controllers/departmentController')


router.get("/", authMiddleware, getDepartment);
router.post("/", authMiddleware, createDepartment);
router.patch("/:id", authMiddleware, updateDepartment);
router.delete("/:id", authMiddleware, deleteDepartment);
module.exports=router;