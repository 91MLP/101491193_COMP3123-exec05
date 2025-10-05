// routes/users.js
const express = require("express");
const fs = require("fs");
const path = require("path");

// Create an isolated router to keep routes modular and testable
const router = express.Router();

/**
 * GET /home
 * Serve a static HTML page containing:
 *   <h1>Welcome to ExpressJs Tutorial</h1>
 */
router.get("/home", (req, res, next) => {
  const filePath = path.join(__dirname, "..", "home.html");
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) return next(err); // Forward to error handler if file is missing
    res.sendFile(filePath);
  });
});

/**
 * GET /profile
 * Return the entire user object from user.json as JSON.
 */
router.get("/profile", (req, res, next) => {
  const filePath = path.join(__dirname, "..", "user.json");
  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) return next(err);
    try {
      const user = JSON.parse(data);
      res.json(user);
    } catch (e) {
      next(e);
    }
  });
});

/**
 * POST /login
 * Accepts JSON body: { "username": "...", "password": "..." }
 * Validates against user.json and returns one of the required responses:
 *  - { status: true,  message: "User Is valid" }
 *  - { status: false, message: "User Name is invalid" }
 *  - { status: false, message: "Password is invalid" }
 */
router.post("/login", (req, res, next) => {
  const { username, password } = req.body || {};
  const filePath = path.join(__dirname, "..", "user.json");

  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) return next(err);
    try {
      const saved = JSON.parse(data); // e.g., username "bret", password "bret@123"
      if (username !== saved.username) {
        return res.json({ status: false, message: "User Name is invalid" });
      }
      if (password !== saved.password) {
        return res.json({ status: false, message: "Password is invalid" });
      }
      return res.json({ status: true, message: "User Is valid" });
    } catch (e) {
      next(e);
    }
  });
});

/**
 * GET /logout/:username
 * Return HTML: <b>{username} successfully logged out.<b>
 */
router.get("/logout/:username", (req, res) => {
  const { username } = req.params;
  res.send(`<b>${username} successfully logged out.<b>`);
});

/**
 * Router-level error handler.
 * Responds with HTTP 500 and the message "Server Error".
 * This satisfies the assignment's error handling requirement.
 */
router.use((err, req, res, next) => {
  console.error("[Router Error]", err);
  res.status(500).send("Server Error");
});

module.exports = router;
