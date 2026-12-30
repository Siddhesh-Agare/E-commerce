import jwt from 'jsonwebtoken'

export const authorize = (req,res,next)=>{
    try {

        const user = req.user;

        if(!user){
            return res.status(400).json({
                message:"Unauthorized user"
            })
        }

        if(!(user.role === "ADMIN")){
            return res.status(403).json({
                message:"Access denied"
            })
        }

        next();
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            status:false,
            message:"Something went wrong"
        })
        
    }
}