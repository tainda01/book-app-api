import Comment from "../models/comment";

export const getComments = async (req,res)=>{
    try {
        const product_id = req.params.product_id;
        const data = await Comment.find({product_id: product_id});
        if(data.length < 0){
            return res.status(404).json({message: "No categories found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export const addComment = async (req,res)=>{
    try {
        const data = await Comment(req.body).save();
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}