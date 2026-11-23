import cors from "cors";

const corsConfig = cors({
origin: process.env.FRONTEND_URL || "http://localhost:5173",
methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
credentials: true,
});

export default corsConfig;
