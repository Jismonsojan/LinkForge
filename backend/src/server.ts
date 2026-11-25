// Using CommonJS
const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

import "dotenv/config";
import express from "express";
import corsConfig from "./config/cors.js";
import connectDB from "./config/db.js";
import errorMiddleware from "./middleware/error.middleware.js";


import userRoutes from "./routes/users.routes";
import urlRoutes from "./routes/url.routes";
import redirectShortUrl from "./routes/redirect.routes.js";

const app = express();

// =========================
// Middleware
// =========================
app.use(corsConfig);
app.use(express.json());
app.use(express.urlencoded({extended:true}));


// =========================
// Routes
// =========================
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to LinkForge API",
        endpoints: {
            users: "/api/users",
            urls: "/api/urls"
        },
    });
});

app.use("/api/users",userRoutes);
app.use("/api/urls",urlRoutes);

// Short URL redirect
app.use("/", redirectShortUrl);

// Global Error Handler
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

const startServer = async() : Promise<void> => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
}

startServer();
