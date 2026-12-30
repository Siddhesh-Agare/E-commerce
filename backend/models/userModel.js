import mongoose from 'mongoose'

const userSchema = mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true
        },
        email:{
            type:String,
            required:true,
            trim:true,
            unique:true
        },
        contactNo:{
            type:Number,
            required:true,
            unique:true,
            trim:true
        },
        password:{
            type:String,
            required:true,
            select:false
        },
        role:{
            type:String,
            required:true,
            enum:["USER","ADMIN"],
            default:"USER"
        }

    }
)

export default mongoose.model("User",userSchema)