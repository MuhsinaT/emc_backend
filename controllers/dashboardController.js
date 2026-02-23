const employee = require("../models/employeeModal");
const department = require("../models/departmentModel");

exports.getDashboardStats = async (req,res) => {
  try {
    const totalEmployees = await employee.countDocuments();
    const activeEmployees = await employee.countDocuments({ status: "Active" });
    const onleaveEmployee = await employee.countDocuments({
      status: "On Leave",
    });
    const totaldepartment = await employee.countDocuments();

    return res
      .status(200)
      .json({totalEmployees, activeEmployees, onleaveEmployee, totaldepartment});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
