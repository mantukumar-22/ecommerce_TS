


import type { Request } from "express";
import { TryCatch } from "../middlewares/error.js";
import type { BaseQuery, NewProductRequestBody, SearchRequestQuery } from "../types/type.js";
import { Product } from "../models/product.js";
import ErrorHandler from "../utils/utility-class.js";
import { rm } from 'fs';
import { myCache } from "../app.js";
import { invalidateCache } from "../utils/features.js";

// export const newProduct = TryCatch (async (req : Request<{}, {}, NewProductRequestBody>, res, next) => {
//     const { name, price, category, stock } = req.body;

//     const photo = req.file;

//     if(!photo) {
//         return next(new ErrorHandler("Please add Photo", 404))
//     }

//     if(!name || !price || !category || !stock) {

//         rm(photo.path, () => {
//             console.log("Deleted");
//         })
//         return next(new ErrorHandler("Please enter all fields", 400))
//     }

//     const product = await Product.create({
//         name, 
//         price, 
//         category : category.toLowerCase(), 
//         stock, 
//         photo : photo?.path
//     });

//     return res.status(201).json({
//         success : true,
//         message : 'Product Created Successfully',
//         product
//     })
// })

// Revalidate on new update ,Delete, product & new Order
export const getLatestProduct = TryCatch (async (req : Request<{}, {}, NewProductRequestBody>, res, next) => {
    
    let product;

    if(myCache.has('latest-product')) 
        product = JSON.parse(myCache.get('latest-product') as string);
    else {
        product = await Product.find({}).sort({ createdAt : -1 }).limit(5);

        myCache.set('latest-product', JSON.stringify(product));
    }
    

    return res.status(201).json({
        success : true,
        product
        
    })
})

// Revalidate on new update ,Delete, product & new Order
export const getAllCategories = TryCatch (async (req : Request<{}, {}, NewProductRequestBody>, res, next) => {
    
    let categories;
    if(myCache.has('category'))
        categories = JSON.parse(myCache.get("catetgory") as string);
    else {
        categories = await Product.distinct('category');
        myCache.set('categories', JSON.stringify(categories));
    }
    

    return res.status(201).json({ 
        success : true,
        categories
        
    })
})

// Revalidate on new update ,Delete, product & new Order
export const getAdminProduct = TryCatch (async (req : Request<{}, {}, NewProductRequestBody>, res, next) => {
    

    let product;
    if(myCache.has('all-products')) 
        product= JSON.parse(myCache.get('all-product') as string);
    else {
        product = await Product.find({});
        myCache.set("all-product", JSON.stringify(product))
    }

    return res.status(201).json({
        success : true,
        product
        
    })
})


export const getSingleProduct = TryCatch (async (req : Request<{id : string}, {}, NewProductRequestBody>, res, next) => {
    
    let product;
    const { id } = req.params;

    if(myCache.has(`product-${id}`)) 
        product = JSON.parse(myCache.get(`product-${id}`) as string);

    else {
        
        const product = await Product.findById( id );
        if(!product) {
            return next(new ErrorHandler('Invalid add Product id', 404))
        }

        myCache.set(`product-${id}`,JSON.stringify(product))
    }
    return res.status(201).json({
        success : true,
        product
        
    })
})

export const newProduct = TryCatch (async (req : Request<{}, {}, NewProductRequestBody>, res, next) => {
    const { name, price, category, stock } = req.body;

    const photo = req.file;

    if(!photo) {
        return next(new ErrorHandler("Please add Photo", 404))
    }

    if(!name || !price || !category || !stock) {

        rm(photo.path, () => {
            console.log("Deleted");
        })
        return next(new ErrorHandler("Please enter all fields", 400))
    }

    const product = await Product.create({
        name, 
        price, 
        category : category.toLowerCase(), 
        stock, 
        photo : photo?.path
    });

    await invalidateCache({ product : true});

    return res.status(201).json({
        success : true,
        message : 'Product Created Successfully',
        product
    })
})

export const updateProduct = TryCatch (async (req : Request<{ id : string }, {}, NewProductRequestBody>, res, next) => {
    const { id } = req.params;
    const { name, price, category, stock } = req.body;
    const photo = req.file;

    const products = await Product.findById(id);
    if(!products) {
        return next(new ErrorHandler('Invalid add Product id', 404))
    }

    if(photo) {
        rm(products.photo!, () => {
            console.log("old photo Deleted");
        })

        products.photo = photo.path;
    }

    if(name) products.name = name;
    if(price) products.price = price;
    if(stock) products.stock = stock;
    if(category) products.category = category;

    await products.save();

    await invalidateCache({ product : true});

    return res.status(201).json({
        success : true,
        message : 'Product updated Successfully',
        products
    })
})




export const deleteProduct = TryCatch (async (req : Request<{ id : string }, {}, NewProductRequestBody>, res, next) => {
    
    const product = await Product.findById(req.params.id);
     if(!product) {
        return next(new ErrorHandler('Invalid add Product id', 404))
    }

    rm(product.photo!, () => {
        console.log('Product photo Deleted');
    })

    await Product.deleteOne();
    await invalidateCache({ product : true});
    return res.status(201).json({
        success : true,
        message : "Product deleted Successfully"
        
    })
})


export const getSearchAllProduct = TryCatch (async (req : Request<{}, {}, NewProductRequestBody, SearchRequestQuery>, res, next) => {

    const { search, sort, category, price } = req.query; 
    const page = Number(req.query.page) ||  1;  

    const limit = Number(process.env.PRODUCT_PER_PAGE) || 8;
    const skip = (page - 1) * limit;
    
    const baseQuery : BaseQuery = {
        
        // price : {
        //     $lte : Number(price);
        // },
        // category
    }

    if(search) 
        baseQuery.name = {
            $regex : search, 
            $options : "i"    
        }

    if(price)
        baseQuery.price = {
            $lte : Number(price)
        };

    if(category) baseQuery.category = category;

    const productPromise = Product.find(baseQuery)
        .sort(sort ? { price : sort === 'asc' ? 1 : -1 } : undefined)
        .limit(limit)
        .skip(skip)

    const [ product, filteredOnlyProduct ] = await Promise.all([
        productPromise,
        Product.find(baseQuery),
    ])

    

        const totalPage = Math.ceil(filteredOnlyProduct.length/ limit);


    return res.status(201).json({
        success : true,
        product,
        totalPage
        
    })
})