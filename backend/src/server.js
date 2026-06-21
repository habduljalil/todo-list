const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./app/auth/routes");
const todoRoutes = require("./app/todo/routes");
const listRoutes = require("./app/list/routes");
const logger = require("./middleware/logger");
const invalidJsonFormat = require("./utils/invalidJsonFormat");
const { initializeDatabase } = require("./database");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use("/api/auth", authRoutes);
app.use("/api/lists", listRoutes);
app.use("/api/todos", todoRoutes);

app.use((req, res) => {
    res.status(404).json({ success: false, message: "Route not found" });
});

app.use(invalidJsonFormat);

const PORT = process.env.PORT || 3000;

initializeDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Failed to initialize database:", err);
        process.exit(1);
    });
