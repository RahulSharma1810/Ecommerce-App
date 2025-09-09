import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoute.js'
import categoryRoute from './routes/categoryRoute.js'
import productRoute from './routes/productRoute.js'
import cors from 'cors'
//configure env
dotenv.config();

// database config
connectDB();
//rest Object

const app = express();

//middlewares
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

//routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin/category",categoryRoute);
app.use("/api/v1/admin/product", productRoute)

//rest api
app.get('/', (req, res)=>{
    res.send({
        message:  `Welcome to Ecommerce app "Rahul"`
});
});


//PORT
const PORT = process.env.PORT || 8080 ;
//run listen
app.listen(PORT, ()=> {
    console.log(`Server running on ${process.env.DEV_MODE} mode on port ${PORT}`)
})