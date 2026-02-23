const mongoose=require('mongoose');

const employeeSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String
    },
    department:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Department",
        required:true
    },
    role:{
        type:String
    },
     status: {
      type: String,
      enum: ["Active", "Inactive", "On Leave"],
      default: "Active",
    },

    joinDate: Date,
    avatar:String,
}  ,{ timestamps: true }
);

module.exports=mongoose.model("Employee",employeeSchema)