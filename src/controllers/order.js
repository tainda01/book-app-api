import Order from "../models/order";

export const getOdrer = async (req,res)=>{
    try {
        const data = await Order.finOne({order_id: req.params.id});
        if(data.length < 0){
            return res.status(404).json({message: "No categories found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export const addOrder = async (req,res)=>{
    try {
        const data = await Order(req.body).save();
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export const deleteOrder = async (req,res)=>{
    try {
        const data = await Order.findByIdAndDelete({order_id: req.params.id});
        if(data.length < 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export const updateProduct = async (req,res)=>{
    try {
        const data = await Product.findByIdAndUpdate({order_id: req.params.id},req.body,{new : true});
        if(data.length < 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}