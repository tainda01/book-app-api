import User from "../models/user";
import { loginSchema, registerSchema } from "../schemas/auth";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req,res)=>{
    try {
        const {username, password, confirmPassword, email, address,phone} = req.body;
        const {error} = registerSchema.validate(req.body,{abortEarly: false});
        //Validate
        if(error){
            const messages = error.details.map((message)=> message.message); 
            return res.status(400).json({
                messages
            })
        }
        // Check exist user 
        const existUser = await User.findOne({email: email});

        if(existUser){
            return res.status(400).json({
                messages:["Email da ton tai"]
            })
        }
        //password encryption
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password,salt);
        const user = await User.create({
            username,password:hashedPassword,email,address,phone
        })
        user.password = undefined
        return res.status(201).json({
            user
        });
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}

export const signin = async (req,res)=>{
    try {
        const {username, password} = req.body;
        const {error} = loginSchema.validate(req.body,{abortEarly: false});

        if(error){
            const messages = error.details.map((message)=> message.message); 
            return res.status(400).json({
                messages
            })
        }

        const user = await User.findOne({username: username});
        if(!user){
            return res.status(404).json({message: "Wrong username"});
        }
        const validPassword = await bcryptjs.compare(
            password,user.password
        )
        if(!validPassword){
            return res.status(404).json({message: "Wrong password"});
        }
        if(user && validPassword){
            const userEdit = {
                "username":user.username,
                "email":user.email,
                "phone":user.phone,
                "address":user.address,
            }
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
            res.status(200).json({ message: 'Đăng nhập thành công', token,user:userEdit });
        }
    } catch (error) {
        res.status(500).json({message:error.message});
    }
}