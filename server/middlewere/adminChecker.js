const jwt = require("jsonwebtoken");
const { read_file } = require("../utils/file-manager");

module.exports = function (req, res, next) {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }

  
    const [bearer, access_token] = token.split(" ");

    if (bearer !== "Bearer" || !access_token) {
      return res.status(401).json({
        message: "Bearer not found or invalid token",
      });
    }

    const decode = jwt.verify(access_token, process.env.SECRET_KEY);
    req.user = decode;

    const product = read_file("products.js")
    const foundedProduct = product.find((product) => product.id === req.params.id)
    if(!foundedProduct) {
      return res.status(404).json({
        message: "Product not found"
      })
    }

    if(foundedProduct.ownerId !== req.user.id) {
      return res.status(404).json({
        message: "You are not the owner"
      })
    
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Edded new admin",
    });
  }
};

