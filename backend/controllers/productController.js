const Products = require("../models/Products");
const Product = require("../models/Products");

exports.ProductRegister = async (req, res) => {
    const { productname, productprice ,productdescription,productphoto } = req.body;
    if (!productname || !productprice || !productdescription || !productphoto ) {
        return res.status(400).json({
            success: false,
            message: "pls filless the all fields properly",
        })
    }
  try {
     const product = await Products.create({
      productname,
      productprice,
      productdescription,
      productphoto,
    });
    res.status(201).json({
      success: true,
      message: "product added successfully",
      product
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


 exports.updateProduct = async(req,res)=>{
  try {
    
    const {productId} = req.params;
    const product = req.body;
    console.log("params",productId);
    

    const updateProduct = await Products.findByIdAndUpdate(productId,product,{
      runValidators:true,
      new:true
  
    });
 
     res.status(200).json({
      success:true,
      product:updateProduct,
      message:"product updated sucessfully "
    });

  } catch (error) {
      res.status(401).json({
      success: false,
      message: error.message,
       });
  }
 }

 exports.deleteProduct = async (req,res)=>{
try {
        const {productId} = req.params;
        const product = await Products.findByIdAndDelete(productId)
        if (!product) {
           return res.status(400).json({
            success: false,
            message: "product not found",
        })
        }
          res.status(200).json({
      success:true,
      product,
      message:"product deleted sucessfully "
    });
} catch (error) {
      res.status(401).json({
      success: false,
      message: error.message,
       });
}

}
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Products.find();

    res.status(200).json({
      success: true,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};