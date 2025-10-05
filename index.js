// index.js
const express = require("express");
const app = express();

// Parse JSON request bodies (needed for POST /login)
app.use(express.json());

// Mount routes from routes/users.js
const userRoutes = require("./routes/users");
app.use("/", userRoutes);

// Start server on dynamic port (env) or fallback 8081
const PORT = process.env.port || 8081;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
