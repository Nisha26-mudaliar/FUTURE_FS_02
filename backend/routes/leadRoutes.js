const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");


// CREATE Lead
router.post("/", async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.status(201).json(lead);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// GET All Leads
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// UPDATE Lead Status
router.put("/:id", async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
  req.params.id,
  req.body,
  { returnDocument: 'after' }
);
    res.json(updatedLead);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// DELETE Lead
router.delete("/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Lead deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;