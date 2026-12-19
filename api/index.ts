// Vercel serverless entry for the root deployment (see vercel.json).
// Vercel compiles this TypeScript itself; the app lives in artifacts/api-server.
import app from "../artifacts/api-server/src/app.js";

export default app;
