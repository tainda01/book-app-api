import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    category_id:{
        type:Number
    },
    name:{
        type:String
    }
  },
  {timestamps:true, versionKey:false}

)

export default mongoose.model("Category",categorySchema);