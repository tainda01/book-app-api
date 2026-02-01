import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    order_id:{
        type:Number
    },
    username:{
        type:String
    },
    phone:{
        type:Number
    },
    address:{
        type:String
    },
    total:{
        type:Number
    },
    cart:{
        type:Object
    }
  },
  {timestamps:true, versionKey:false}

)

export default mongoose.model("Order",orderSchema);