import User from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


export const registerUser = async(req,res)=>{
    try {

        let {name,email,contactNo,password} = req.body;

        if(!(name.trim()) || !(email.trim())){
            return res.status(400).json({
                status:false,
                message:"Fields cannot be empty"
            })
        }
       
        if(!(typeof contactNo == "number") || !(contactNo.toString().length == 10)){
            return res.status(400).json({
                status:false,
                message:"Please Enter right contact number"
            })
            
        }

        if(!email.includes("@") || !email.includes(".")){
            return res.status(400).json({
                status:false,
                message:"Invalid email"
            })
        }
        

        const isEmailExist = await User.findOne({email});

        if(isEmailExist){
            return res.status(400).json({
                status:false,
                message:"Email is already exist"
            })
        }

        const isContactNoExist = await User.findOne({contactNo});

        if(isContactNoExist){
            return res.status(400).json({
                status:false,
                message:"Contact No is already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)
        console.log(hashedPassword);
        


        await User.insertOne({name,email,contactNo,password:hashedPassword})

        res.status(201).json({
            status:true,
            message:"User registered successfully",
            user:{
                name,
                email
            }
        })
        
    } catch (error) {
        console.log(error.message);
        res.status(500).josn({
            message:"Something went wrong"
        })
        
    }
}

export const loginUser = async(req,res)=>{
    try {

        const {userInput,password} = req.body;
        let user;

        // console.log(userInput);
        

        if(!userInput || !password){
            return res.status(400).json({
                status:false,
                message:"Fields cannot be empty"
            })
        }

        const contactNo = Number(userInput)

        if(userInput.includes("@")){
            user = await User.findOne({
                    email:userInput       
            }).select("+password")
        }else{
            user = await User.findOne({
               contactNo:contactNo   
            }).select("+password")
        }


        if(!user){
            return res.status(401).json({
                status:false,
                message:"Invalid credentials"
            })
        }

        const isPasswordValid = await bcrypt.compare(password,user.password)
        
        if(!isPasswordValid){
            return res.status(400).json({
                message:"Invalid password"
            })
        }

        const payload = {
            name:user.name,
            email:user.email,
            role:user.role
        }

        const token = jwt.sign(
            payload,
            process.env.SECRET,
            {expiresIn:'1h'}
        )
        

        res.status(200).json({
            status:true,
            message:"Login successfully",
            token,
            user:{
                name:user.name,
                email:user.email,
                contactNo:user.contactNo
            }
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message:"Something went wrong in login"
        })
    }
}