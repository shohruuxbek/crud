const {Router} = require("express")
const { registor, login, addAdmin } = require("../controller/auth.ctr")
const superadminMiddlewere = require("../middlewere/superadminMiddlewere")


const authRouter = Router()


authRouter.post("/register", registor)
authRouter.post("/login", login)
authRouter.post("/add_admin", superadminMiddlewere,  addAdmin)

module.exports = authRouter