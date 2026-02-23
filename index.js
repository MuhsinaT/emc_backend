const express=require('express')
const cors=require('cors')

require('dotenv').config()

const CONNECT_DB=require('./connection/db')

const app=express()
CONNECT_DB();

app.use(cors())
app.use(express.json())


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/departments",require("./routes/departmentRoutes"));
app.use("/api/employees",require("./routes/employeeRoutes"));
app.use("/api/totalsummary",require("./routes/dashboardRoutes"))


app.get('',(req,res)=>{
    res.send("ems api running")
})

const PORT=process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
})