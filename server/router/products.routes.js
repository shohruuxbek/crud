const {Router} = require('express');
const { getProduct, addProduct, updateProduct, deleteProduct } = require('../controller/products.ctr');
const adminChecker = require('../middlewere/adminChecker');
const authorizationMiddlewere = require('../middlewere/authorization.middlewere');


const productRouter = Router()


productRouter.get("/get_all_products", getProduct)
productRouter.post("/add_product", addProduct)
productRouter.put("/update_product/:id", updateProduct)
productRouter.delete("/delete_product/:id", deleteProduct)

module.exports = productRouter