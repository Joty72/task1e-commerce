const express = require("express");
const multer = require("multer")
const uploadFile = require("./services/storage.service")
const postModel = require("./models/postModel.model")
const cors = require("cors")
const app = express()
app.use(cors())
app.use(express.json())
const path = require('path')
const productsRouter = require('./routes/products.routes')
const ordersRouter = require('./routes/orders.routes')
const upload = multer({storage: multer.memoryStorage()})
app.post("/create-post", upload.single("image"), async (req, res)=>{
    // console.log(req.body)
    // console.log(req.file)
    const result = await uploadFile(req.file.buffer)
   const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
   res.status(201).json({
    message: "Post Created Succussfully",
    post
   })
})
app.use('/api/products', productsRouter)
app.use('/api/orders', ordersRouter)
app.use(express.static(path.join(__dirname, '../public')))
app.get("/posts", async (req, res)=>{
    const posts  = await postModel.find();

    res.status(200).json({
        message: "Post feched Succussfuly",
        posts
    })
})
module.exports = app;