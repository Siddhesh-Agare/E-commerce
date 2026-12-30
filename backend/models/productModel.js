import mongoose from 'mongoose';

const productSchema = mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            trim:true
        },
        price:{
            type:Number,
            required:true,
            default:0
        },
        description:{
            type:String,
            required:true,
            trim:true
        },
        category:{
            type:String,
            required:true,
            trim:true
        },
        image:{
            type:String,
            required:true,
            trim:true
        },
        rating:{
            rate:{
                type:Number,
                required:true
            },
            count:{
                type:Number,
                required:true
            }
        }
    },
    {
        timestamps:true
    }
)

export default mongoose.model('Product',productSchema);


