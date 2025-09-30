const express = require("express");
const cors = require("cors")
require("dotenv").config()
const authRouter = require("./router/auth.routes");
const productsRouters = require('./router/products.routes');





const PORT = process.env.PORT || 4001


const app = express()
app.use(cors())
app.use(express.json())


//////router////
app.use(authRouter)
app.use(productsRouters)




app.listen(PORT, () => {
  console.log("server is runing: " + PORT)
}
)




