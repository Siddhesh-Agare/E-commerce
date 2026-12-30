import jwt from 'jsonwebtoken'

export const auth = (req,res,next)=>{
    try {
        
        const authHeader = req.header('Authorization');

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                status:false,
                message:"Unauthorized access"
            })
        }

        const token = authHeader.split(" ")[1];

        const user = jwt.verify(token,process.env.SECRET);
        console.log(user);
        

        if(!user){
            return res.status(401).json({
                status:false,
                message:"Invalid token"
            })
        }

        req.user = user;

        next()

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message:"something went wrong in middle"
        })
        
    }
}