const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Adoption = require("../models/Adoption");
const Cattle = require("../models/Cattle");
const router = express.Router();

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(400).json({ msg: "Admin not found" });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.status(400).json({ msg: "Incorrect password" });

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  res.json({ token });
});

// ADMIN DASHBOARD STATS
router.get("/stats", async (req, res) => {
  const totalCattle = await Cattle.countDocuments();
  const totalAdoptions = await Adoption.countDocuments();

  const totalRevenue = await Adoption.aggregate([
    { $match: { status: "approved" } },
    { $group: { _id: null, total: { $sum: "$amount" } } }
  ]);

  const revenue = totalRevenue[0]?.total || 0;
  const developerCut = revenue * 0.10;
  const shelterRevenue = revenue * 0.90;

  res.json({
    totalCattle,
    totalAdoptions,
    revenue,
    developerCut,
    shelterRevenue
  });
});

// GET ALL ADOPTION REQUESTS
router.get("/adoptions", async (req, res) => {
  const list = await Adoption.find().populate("cow");
  res.json(list);
});

// APPROVE
router.post("/approve/:id", async (req, res) => {
  await Adoption.findByIdAndUpdate(req.params.id, { status: "approved" });
  res.json({ msg: "Approved" });
});

// REJECT
router.post("/reject/:id", async (req, res) => {
  await Adoption.findByIdAndUpdate(req.params.id, { status: "rejected" });
  res.json({ msg: "Rejected" });
});

module.exports = router;
