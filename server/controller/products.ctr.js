


const { read_file, write_file } = require("../utils/file-manager")
const { v4 } = require("uuid")


const addProduct = async (req, res) => {
    try {
        const { title, price } = req.body

        

        const fileData = read_file("products.json")

        fileData.push({
            id: v4(),
            title,
            price,
           
        })

        write_file("products.json", fileData)
        res.status(201).json({
            message: "Added new product"
        })

    } catch (error) {
        console.log(error.message)
    }
}


const getProduct = async (req, res) => {
    try {
        const fileData = read_file("products.json")
        res.status(200).json(fileData)

    } catch (error) {
        console.log(error.message)
    }
}




const updateProduct = async (req, res) => {
    try {
        const { title, price } = req.bady
        const { id } = req.params

        const fileData = read_file("products.json")

        const foundProduct = fileData.find((item) => item.id === id)
        if (!foundProduct) {
            return res.status(400).json({
                message: "Product not found"
            })
        }



        fileData.forEach((item) => {
            if (item.id === id) {
                item.title = title ? title : item.title
                item.price = price ? price : item.price
            }
        })
        write_file("products.json", fileData)
        res.status(201).json({
            message: "Updated new product"
        })





    } catch (error) {
        console.log(error.message)
    }
}



const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params

        const fileData = read_file("products.json")

        const foundProduct = fileData.find((item) => item.id === id)
        if (!foundProduct) {
            return res.status(400).json({
                message: "Products not found"
            })
        }



        fileData.forEach((item, idx) => {
            if (item.id === id) {
                fileData.splice(idx, 1)
            }
        })
        write_file("products.json", fileData)
        res.status(201).json({
            message: "Deleted new products"
        })

    } catch (error) {
        console.log(error.message)
    }
}

module.exports = {
    addProduct,
    getProduct,
    updateProduct,
    deleteProduct

}

