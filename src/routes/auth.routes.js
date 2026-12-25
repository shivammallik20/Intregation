const express = require("express");
const passport = require("passport");

const router = express.Router();

// Google Login
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"]
  })
);

// Google Callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login"
  }),

  (req, res) => {
    res.redirect("/profile");
  }
);

// Profile
router.get("/profile", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).send("Please Login First");
  }

  res.json({
    message: "Login Successful",
    user: req.user
  });
});

// Logout
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    res.redirect("/");
  });
});

module.exports = router;