import Product from "../models/product";
import Category from "../models/caregory"
export const getProducts = async (req,res)=>{
    try {
        const limit = Number(req.query.limit) || 0;
        const sort = req.query.sort == 'desc' ? -1 : 1;

        const data = await Product.find().limit(limit).sort({ updatedAt: sort });
        if(data.length < 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export const getProductByCategory = async (req,res)=>{
    try {

	    const limit = Number(req.query.limit) || 0;
	    const sort = req.query.sort == 'desc' ? -1 : 1;
        const category_ = await Category.findOne({name: req.params.category});
        const category_id=category_.category_id;

	    const data = await Product.find({category_id,}).select(['-_id']).limit(limit).sort({ id: sort })
        if(data.length < 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export const getProductById = async (req,res)=>{
    try {
        const data = await Product.findOne({_id: req.params.id});
        if(data.length < 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export const addProduct = async (req,res)=>{
    try {
        const data = await Product(req.body).save();
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}
export const deleteProduct = async (req,res)=>{
    try {
        const data = await Product.findByIdAndDelete({_id: req.params.id});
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
        const data = await Product.findByIdAndUpdate({_id: req.params.id},req.body,{new : true});
        if(data.length < 0){
            return res.status(404).json({message: "No products found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}