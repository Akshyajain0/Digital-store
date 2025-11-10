require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const cookieParser = require("cookie-parser");
const connectDatabase = require("./config/db");
const swaggerDocs = require("./swaggerConfig");
const adminRoutes = require("./routes/adminRoutes");
const testimonialRoutes = require("./routes/TestimonialRoutes");
const userRoutes = require('./routes/userRoutes');

// Initialize app
const app = express();

// ----------------- Middlewares -----------------
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(mongoSanitize());

// ----------------- Swagger Setup -----------------
swaggerDocs(app);

// ----------------- Rate Limiting -----------------
// Uncomment if needed
// const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
// app.use(limiter);

// ----------------- CORS -----------------
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || ["http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Set-Cookie"],
  })
);

// ----------------- Database -----------------
connectDatabase();

// ----------------- Routes -----------------
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/users", require("./routes/customerRoutes"));
app.use("/api/seller", require("./routes/sellerRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/payments", require("./routes/paymentRoutes"));
app.use("/api/wallet", require("./routes/walletRoutes"));
app.use("/api/admin", adminRoutes); // ✅ Admin routes (includes /payouts)
app.use("/api/testimonials", testimonialRoutes); // ✅ Testimonials

// ----------------- Default Route -----------------
app.get("/", (req, res) => res.send("Secure E-Commerce API Running..."));

// ----------------- Error Handling -----------------
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.status = 404;
  next(error);
});

app.use((err, req, res, next) => {
  console.error(`Error: ${err.message}`);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal Server Error" });
});

// ----------------- Server Start -----------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
