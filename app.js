import express from "express";
import cors from "cors";

import importRoutes from "./routes/import_routes.js";
import errorMiddleware from "./middlewares/error_middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "CRM AI Backend Running 🚀"
    });
});

app.use("/api", importRoutes);

// Error handler MUST be last
app.use(errorMiddleware);

export default app;