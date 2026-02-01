import Caregory from "../models/caregory";

export const getCategories = async (req,res)=>{
    try {
        const data = await Caregory.distinct('name')
        if(data.length < 0){
            return res.status(404).json({message: "No categories found"});
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export const addCategory = async (req,res)=>{
    try {
        const data = await Caregory(req.body).save();
        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}