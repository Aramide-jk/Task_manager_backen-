const express = require("express");
const router = new express.Router();
const User = require("../model/user");
const Task = require("../model/task");
const multer = require("multer");
const sharp = require("sharp");
// require("dotenv").config();
const sendMail = require("../emails/account");

// const { sendEmail, resend } = require("../emails/account");

const auth = require("../middleware/auth");
const { send } = require("process");

// Post routes for creating users and tasks
router.post("/users", async (req, res) => {
  const user = new User(req.body);
  try {
    await user.save();
    await sendMail(
      user.email, // <-- dynamic email from signup
      "Welcome to My App",
      `Hello ${user.name}, thanks for signing up!`
    );
    const token = await user.generateAuthToken();
    res.status(201).send({ user, token });
    res.status(201).send(user);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).send({ error: "Email already in use" });
    }
    res.status(400).send(error);
  }
});

// email sending example
// Post route for user registration
// router.post("/users", async (req, res) => {
//   const user = new User(req.body);

//   try {
//     await user.save();
//     sendWelcomeEmail(user.email, user.name);
//     const token = await user.generateAuthToken();
//     res.status(201).send({ user, token });
//   } catch (e) {
//     res.status(400).send(e);
//   }
// });
// Post route for user login
router.post("/users/login", async (req, res) => {
  try {
    const user = await User.findByCredentials(
      req.body.email,
      req.body.password
    );
    // console.log(user);
    const token = await user.generateAuthToken();
    res.send({ user, token });
  } catch (error) {
    res
      .status(400)
      .send({ error: "Login failed! Check your email or password" });
  }
});

// Post route for user logout
router.post("/users/logout", auth, async (req, res) => {
  try {
    // Remove the token from the user's tokens array
    req.user.tokens = req.user.tokens.filter(
      (token) => token.token !== req.token
    );
    await req.user.save();
    res.send();
  } catch (error) {
    res.status(500).send();
  }
});

// Post route for user logout from all sessions
router.post("/users/logoutAll", auth, async (req, res) => {
  try {
    // Clear all tokens for the user
    req.user.tokens = [];
    await req.user.save();
    res.send();
  } catch (error) {
    res.status(500).send();
  }
});

// Get routes for fetching users and tasks
router.get("/users/me", auth, async (req, res) => {
  res.send(req.user);
  // try {
  //   const users = await User.find({});
  //   res.status(200).send(users);
  // } catch (error) {
  //   res.status(500).send(error);
  // }
});

// Patch route for updating user information
router.patch("/users/me", auth, async (req, res) => {
  const allowedUpdates = ["name", "email", "age", "password"];
  const updates = Object.keys(req.body);
  const isValidOperation = updates.every((update) =>
    allowedUpdates.includes(update)
  );
  if (!isValidOperation) {
    return res.status(400).send({ error: "Invalid updates!" });
  }

  try {
    // Find the user by ID and update the fields
    const user = await req.user;
    updates.forEach((update) => (user[update] = req.body[update]));
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Delete route for users
router.delete("/users/me", auth, async (req, res) => {
  try {
    await Task.deleteMany({ owner: req.user._id });
    await User.deleteOne();

    res.send({ message: "User and their tasks deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Internal Server Error" });
  }
});

// Upload profle picture
const upload = multer({
  limits: {
    fileSize: 1000000, // Limit file size to 1MB
  },
  fileFilter(req, file, cb) {
    if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
      return cb(new Error("Please upload an image"));
    }
    cb(undefined, true);
  },
});

// Post route for uploading files
router.post(
  "/users/me/avatar",
  auth,
  upload.single("avatar"),
  async (req, res) => {
    // Use sharp to resize and convert the image
    const buffer = await sharp(req.file.buffer)
      .resize({ width: 250, height: 250 })
      .png()
      .toBuffer();
    req.user.avatar = buffer; // Store the processed image in the user's avatar field
    await req.user.save();
    res.send();
  },
  (error, req, res, next) => {
    res.status(400).send({ error: error.message });
  }
);

router.delete("/users/me/avatar", auth, async (req, res) => {
  try {
    req.user.avatar = undefined; // Clear the avatar field
    await req.user.save();
    res.send();
  } catch (error) {
    res.status(500).send(error);
  }
});

router.get("/users/:id/avatar", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || !user.avatar) {
      throw new Error("User or avatar not found");
    }
    res.set("Content-Type", "image/png");
    res.send(user.avatar);
  } catch (error) {
    res.status(404).send({ error: "User not found" });
  }
});

module.exports = router;
