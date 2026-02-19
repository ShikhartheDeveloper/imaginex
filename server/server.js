import express from 'express'
import dotenv from 'dotenv'
import colors from 'colors'
import connectDB from './config/dbConfig.js'



dotenv.config()

const PORT = process.env.PORT || 3000
connectDB()

const app = express()

app.get("/",(req,res)=>{
    res.json({
        message: "Hello World"
    })
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`.bgBlue.white.bold)
})