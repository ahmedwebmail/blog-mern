import express from "express";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";
import { DB_CONNECTION, PORT, REQUEST_NUM, REQUEST_TIME } from "./settings.js";

const app = express();

export const connectDB = async () =>{
    mongoose.connect(DB_CONNECTION, {autoIndex: true}).then(()=>{
    console.log("Database connected successfully");
    }).then((err)=>{
        console.log("Database connection failed: "+ err);
    });
}

/*
 * --------------------------------------------------------
 * API Rate Limiting
 * --------------------------------------------------------
 * Configures request rate limiting to mitigate abuse,
 * brute-force attacks, and denial-of-service attempts.
 *
 * - windowMs: Time window for rate limit
 * - max: Maximum number of requests allowed per IP
 * --------------------------------------------------------
 */

export const rateLimiter = async () =>{
    rateLimit({
        windowMs: REQUEST_TIME,
        max: REQUEST_NUM
    })
}

/**
 * --------------------------------------------------------
 * Server Initialization
 * --------------------------------------------------------
 * Starts the Express server on the configured port and
 * listens for incoming client requests.
 *
 * Logs server status to confirm successful startup.
 * --------------------------------------------------------
 */
export const startLocalServer = async () =>{
    app.listen(PORT, () =>{
        console.log(`Server is running on ${PORT} port`)
    })
}