const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    productname:{
        type:String,
        required:[true,"please enter product name"],
        },
      productprice:{
        type:String,
        require:[true,"please enter product price"],
       
    },
       productdescription:{
        type:String,
        require:[true,"please enter product description"],
       
    },
       productphoto:{
        type:String,
        require:[true,"please add product photo "],
       
    },

})

const  Products = mongoose.model("Product",productSchema);
module.exports = Products;