const express = require("express");
const router = express.Router();

const midlleWare = require("../midlleware/authMiddleware");
const {
  createEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeeById,
} = require("../controllers/employeeController");
const middleWare = require("../midlleware/authMiddleware");

router.post("/", midlleWare, createEmployee);
router.get("/", midlleWare, getEmployee);
router.get("/:id", middleWare, getEmployeeById);

router.patch("/:id", midlleWare, updateEmployee);
router.delete("/:id", midlleWare, deleteEmployee);

module.exports = router;
