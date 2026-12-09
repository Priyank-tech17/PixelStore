const dotenv = require('dotenv')



dotenv.config()

const express = require('express')

const DB = require('./database/db')

const userroutes = require('./routes/user')
const productroutes = require('./routes/product')
const inquiryroutes = require('./routes/inquiry')
const AddressRoute = require('./routes/addressRoute')
const paymentRoute = require ("./routes/paymentRoute.js")

const cors = require('cors') //used to allows a frontend and backend to communicate



const app = express()

DB()

app.use(cors())

app.use(express.json())

app.use('/',userroutes);

app.use('/',productroutes);

app.use('/',inquiryroutes);

app.use('/',AddressRoute)

app.use("/api/payment", paymentRoute);

app.use("/uploads", express.static("uploads"));







const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})