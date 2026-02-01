import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim: true,
        lowercase:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        minlenght:6
    },
    address:{
        type:String
    },
    phone:{
        type:Number
    }
  },
  {timestamps:true, versionKey:false}

)
userSchema.index({username:1, email:1});
export default mongoose.model("User",userSchema);