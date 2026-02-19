import mongoose from "mongoose";

const connectDB = async () =>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`Database Connection successfully established ${conn.connection.name}`.bgGreen.white.bold);
    } catch(error){
        console.log(`Database Connection failed: ${error.message}`.bgRed.white.bold);   
    }
}

export default connectDB