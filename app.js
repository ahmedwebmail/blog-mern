import express from "express";
import cors from "cors";
import helmet from "helmet";
import router from "./routes/api.js";
import { connectDB, rateLimiter, startLocalServer } from "./app/config/helper.js";
import { MAX_JSON_SIZE, URL_ENCODE, WEB_CACHE } from "./app/config/settings.js";

/**
 * --------------------------------------------------------
 * Express Application Instance
 * --------------------------------------------------------
 * Creates and initializes the Express application object
 * which serves as the central middleware and routing hub
 * for handling incoming HTTP requests and responses.
 * --------------------------------------------------------
 */
const app = express();

/**
 * --------------------------------------------------------
 * Global Middleware Configuration
 * --------------------------------------------------------
 * Applies application-wide middleware to enhance security,
 * performance, and request handling:
 *
 * - CORS: Allows cross-origin requests
 * - JSON & URL Encoded Parsers: Handles request payloads
 *   with size limits to prevent large payload attacks
 * - Helmet: Adds multiple security-related HTTP headers
 * --------------------------------------------------------
 */
app.use(cors());
app.use(express.json({ limit: MAX_JSON_SIZE }));
app.use(express.urlencoded({ extended: URL_ENCODE }));
app.use(helmet());

/*
 * --------------------------------------------------------
 * API Rate Limiting
 * --------------------------------------------------------
 */

app.use(rateLimiter);

/**
 * --------------------------------------------------------
 * HTTP Cache Configuration
 * --------------------------------------------------------
 * Enables or disables ETag-based caching for HTTP responses.
 * This improves performance by reducing redundant data
 * transfer when resources remain unchanged.
 * --------------------------------------------------------
 */
app.set('etag', WEB_CACHE);

/**
 * --------------------------------------------------------
 * MongoDB Database Connection
 * --------------------------------------------------------
 */

connectDB();

/**
 * --------------------------------------------------------
 * API Routing
 * --------------------------------------------------------
 * Registers the main API router and prefixes all routes
 * with `/api` to maintain a clean and modular route structure.
 * --------------------------------------------------------
 */

app.use("/api", router);

/**
 * --------------------------------------------------------
 * Server Initialization
 * --------------------------------------------------------
 */

startLocalServer()