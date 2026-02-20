require("dotenv").config()
const app = require("./src/app");
const connectDB = require("./src/db/db")
const Product = require("./src/models/product.model")

async function seedProducts() {
    const count = await Product.countDocuments();
    if (count === 0) {
        await Product.create([
            { name: "Red T-Shirt", description: "Comfortable cotton tee", price: 19.99, image: "/shop/images/tshirt-red.jpg", stock: 10 },
            { name: "Blue Jeans", description: "Stylish denim", price: 49.99, image: "/shop/images/jeans-blue.jpg", stock: 5 },
            { name: "Sneakers", description: "Lightweight sneakers", price: 69.99, image: "/shop/images/sneakers.jpg", stock: 8 }
        ]);
        console.log("Seeded sample products");
    }
}

async function start() {
    await connectDB();
    try {
        await seedProducts();
    } catch (e) {
        console.warn("Seeding failed:", e.message);
    }
    app.listen(3000, ()=>{
        console.log("Server Started Successfully on port 3000")
    })
}

start()