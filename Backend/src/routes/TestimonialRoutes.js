const express = require("express");
const Testimonial = require("../models/Testimonial");

const router = express.Router();

// 👉 Get all testimonials
router.get("/", async (req, res) => {
  try {
    const testimonials = await Testimonial.find();
    console.log("Fetched testimonials:", testimonials); // Debug
    res.json(testimonials);
  } catch (error) {
    console.error("Full error:", error);
    res.status(500).json({ message: "Server error while fetching testimonials", error: error.message });
  }
});


// 👉 Add new testimonial
router.post("/", async (req, res) => {
  try {
    const { name, review, rating, imageUrl } = req.body;
    const newTestimonial = new Testimonial({ name, review, rating, imageUrl });
    await newTestimonial.save();
    res.status(201).json(newTestimonial);
  } catch (error) {
    res.status(500).json({ message: "Failed to add testimonial" });
  }
});

// 👉 Update testimonial
router.put("/:id", async (req, res) => {
  try {
    const { name, review, rating, imageUrl } = req.body;
    const updated = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { name, review, rating, imageUrl },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update testimonial" });
  }
});

// 👉 Delete testimonial
router.delete("/:id", async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete testimonial" });
  }
});

// ✅ Export properly
module.exports = router;
