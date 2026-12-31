import User from "../models/userModel.js";

export const userProfile = async(req,res)=>{
    try {

        const user = req.user;

        if(!user){
            return res.status(401).json({
                status:false,
                message:"Unauthorized access"
            })
        }

        const userProfile = await User.findOne({email:user.email})

        if(!userProfile){
            return res.status(404).json({
                status:false,
                message:"User not found"
            })
        }

        if(userProfile.role !== "USER"){
            return res.status(404).json({
                status:false,
                message:"User not found"
            })
        }

        return res.status(200).json({
            status:true,
            message:"User Found",
            user:{
                name:userProfile.name,
                email:userProfile.email,
                contactNo:userProfile.contactNo
            }
        })
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message:"Something went wrong"
        })
        
    }
}

export const updateUserProfile = async(req,res)=>{
    try {

        const {userInput} = req.body;
        const user = req.user;
        console.log(user);
        

        if(!userInput){
            return res.status(400).json({
                status:false,
                message:"Fields cannot be empty"
            })
        }

        let updatedUser

        

        if(userInput.includes("@")){
            updatedUser = await User.updateOne(
                {
                    email:user.email
                },
                {
                    $set:{
                        email:userInput
                    }
                },
                {
                    new:true
                }
            )
        }else{
            console.log("abc");
            
            const contactNo = Number(userInput);
            console.log(contactNo);
            
            updatedUser = await User.updateOne(
                {
                    email:user.email
                },
                {
                    $set:{
                        contactNo
                    }
                },
                {
                    new:true
                }
            )
        }

        res.status(200).json({
            status:true,
            message:"User updated successfully",
            updatedUser
        })

        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            status:false,
            message:"Something went wrong"
        })
        
    }
}