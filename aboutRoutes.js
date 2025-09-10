import express from "express";
import About from "../models/About.js";

const router = express.Router();

// Get About Info
router.get("/", async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create / Replace About Info
router.post("/", async (req, res) => {
  try {
    await About.deleteMany(); // keep only one
    const about = new About(req.body);
    await about.save();
    res.json(about);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update About Info (PUT)
router.put("/", async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = new About(req.body);
    } else {
      about.name = req.body.name || about.name;
      about.bio = req.body.bio || about.bio;
      about.profileImage = req.body.profileImage || about.profileImage;
    }
    await about.save();
    res.json(about);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
