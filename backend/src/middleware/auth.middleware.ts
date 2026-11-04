import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler";
import AppError from "../utils/AppError";

// JWT configuration
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from environment variables");
}

export type AuthRole = "user" | "guest";

// Matches exactly what loginUser / guestUser put in jwt.sign()
export interface AuthPayload extends JwtPayload {
    id: string;
    role: AuthRole;
}

//Declaration Merging - merge user details in the req.user property
declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}

const isAuthPayload = (value: unknown): value is AuthPayload => {
    if (typeof value !== "object" || value === null) return false;
    const { id, role } = value as Record<string, unknown>;
    return typeof id === "string" && (role === "user" || role === "guest");
};

// Accepts both registered users and guests
const authMiddleware = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            throw new AppError("Authorization token is required", 401);
        }

        const [scheme, token] = authHeader.split(" ");

        if (scheme !== "Bearer" || !token) {
            throw new AppError("Invalid authorization format", 401);
        }

        let decoded: string | JwtPayload;

        try {
            decoded = jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
        } catch (err) {
            if (err instanceof jwt.TokenExpiredError) {
                throw new AppError("Token has expired", 401);
            }
            throw new AppError("Invalid token", 401);
        }

        if (!isAuthPayload(decoded)) {
            throw new AppError("Invalid token payload", 401);
        }

        req.user = decoded;
        next();
    }
);

export default authMiddleware;

// Use AFTER authMiddleware on routes that need a registered account
export const requireUser = (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== "user") {
        throw new AppError("Please log in to access this resource", 403);
    }
    next();
};

