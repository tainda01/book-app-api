import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title:{
        type:String
    },
    image:{
        type:String
    },
    price:{
        type:Number
    },
    description:{
        type:String
    },
    author:{
        type:String
    },
    category_id:{
        type:Number
    },
    rating_star:{
        type:Number
    }
  },
  {timestamps:true, versionKey:false}

)

export default mongoose.model("Product",productSchema);