const express = require("express");

const { ProductRegister, getAllProducts, deleteProduct, updateProduct } = require("../controllers/productController");
const { userAuthenticate, userAuthorize } = require("../middlewares/auth");
const  router=express.Router();


router.route('/products').post(userAuthenticate,userAuthorize("seller","admin"),ProductRegister);

router.route('/all').get(getAllProducts);

router.route('/edit/:productId').put(updateProduct)
router.route('/delete/:productId').delete(deleteProduct)

module.exports = router;