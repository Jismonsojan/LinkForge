import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    try {
        const mongoURL = process.env.MONGO_URL;

        if (!mongoURL) {
            throw new Error("MONGO_URL is missing from environment variables");
        }

        const connection = await mongoose.connect(mongoURL);
        console.log(`MongoDB connected : ${connection.connection.host}`);

    } catch (error:unknown) {

       if(error instanceof Error) {
        console.error("MongoDB connection failed:", error.message);
       } else {
        console.error("Unknown MongoDB error:", error);
       }
       
        process.exit(1);
    }
}

export default connectDB;