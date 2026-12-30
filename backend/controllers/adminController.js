import Product from "../models/productModel.js";

const url = "https://fakestoreapi.com/products";

export const importProducts = async(req,res)=>{
    
    let products = await Product.find();

    if(products.length < 1){

        const response = await fetch(url);

        const data = await response.json();

        products = await Product.insertMany(data);

    }

    res.status(200).json({
        success:true,
        "Product Count":products.length,
        products
    })
}

export const getAllProducts = async(req,res)=>{
    try {
        
        const search = req.query.search;
        const category = req.query.category;

        let query = {}

        if(search){

            query = {title:{$regex:search,$options:'i'},...query};
            console.log(query);
        }

        if(category){
            query = {category, ...query};
            console.log(query);
        }

        const products = await Product.find(query);

        if(products.length < 1){
            return res.status(404).json({
                status:false,
                message:"Products not found",
                products
            })
        }

        res.status(200).json({
            message:"All products fetch successfully",
            totalProduct:products.length,
            products

        })

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message:"Something went wrong"
        })
        
    }
}

export const getProductById = async(req,res)=>{
    try {

        const {id} = req.params;
        

        const product = await Product.findById(id);
        
        

        if(!product){
            return res.status(404).json({
                status:false,
                message:"Product not found"
            })
        }

        res.status(200).json({
            status:true,
            message:`Product found successfully`,
            product
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message:"Something went wrong"
        })
        
    }
}

export const addProduct = async(req,res)=>{
    try {

        const product = req.body
        
        const isExistProduct = await Product.findOne({title:product.title})

        if(isExistProduct){
           return res.status(400).json({
            status:false,
            message:"Product is exist with this title"
           }) 
        }

        await Product.insertOne(product)

        res.status(201).json({
            message:"Product added successfully"
        })
        
    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message:"Something went wrong"
        })
    }
}

export const deleteProduct = async(req,res)=>{
    try {
        
        const {id} = req.params;

        const isExist = await Product.findOne({_id:id});

        if(!isExist){
            return res.status(404).json({
                status:false,
                message:"Product not exist"
            })
        }

        await Product.deleteOne({_id:id});

        res.status(200).json({
            status:true,
            message:"Product Deleted successfully"
        })

    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            status:false,
            message:"something went wrong"
        })
        
    }
}

export const updateProductValues = async(req,res)=>{
    try {

        const id = req.params.id;
        const product = req.body

        const isExist = await Product.findOne({_id:id});

        if(!isExist){
            return res.status(404).json({
                status:false,
                message:`Product does not exist with this ${id} Id `
            })
        }


        const UpdatedProduct = await Product.findByIdAndUpdate(
            id,
            product,
            {
                new:true
            }
        );

        console.log(UpdatedProduct);

        res.status(200).json({
            status:true,
            message:"Product updated successfully",
            UpdatedProduct
        })
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message:"Something went wrong"
        })
        
    }
}

export const updateProduct = async(req,res)=>{
    try {

        const id = req.params.id;
        const product = req.body

        const isExist = await Product.findOne({_id:id});

        if(!isExist){
            return res.status(404).json({
                status:false,
                message:"Product does not exist with Id"
            })
        }


        const UpdatedProduct = await Product.findByIdAndUpdate(
            id,
            product,
            {
                new:true
            }
        );

        console.log(UpdatedProduct);

        res.status(200).json({
            status:true,
            message:"Product updated successfully",
            UpdatedProduct
        })
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            message:"Something went wrong"
        })
        
    }
}

