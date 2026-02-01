import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    product_id:{
        type:String
    },
    content:{
        type:String
    }
  },
  {timestamps:true, versionKey:false}

)

export default mongoose.model("Comment",commentSchema);