// Using CommonJS
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

import dotenv from "dotenv";
import express from "express";
import corsConfig from "./config/cors.js";
import connectDB from "./config/db.js";
import { promises } from "node:dns";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(corsConfig);

// Endpoint
app.get("/", (req, res) => {
res.json({ message: "LinkForge API Running" });
});

const PORT = process.env.PORT || 3000;

const startServer = async() : Promise<void> => {
    try {
        await connectDB();
       app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
