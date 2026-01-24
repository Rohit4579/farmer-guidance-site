const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Schema
const AushadhiSchema = new mongoose.Schema({
  section: String,
  name: String,
  img: String,
  short: String,
  crops: String,
  dosage: String,
  application: String,
  benefits: String
});

const Aushadhi = mongoose.model("Aushadhi", AushadhiSchema);

// API Routes
app.get("/api/aushadhi", async (req, res) => {
  const data = await Aushadhi.find();
  res.json(data);
});

app.post("/api/aushadhi", async (req, res) => {
  const newItem = new Aushadhi(req.body);
  await newItem.save();
  res.json({ message: "Added Successfully" });
});

app.put("/api/aushadhi/:id", async (req, res) => {
  await Aushadhi.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated Successfully" });
});

app.delete("/api/aushadhi/:id", async (req, res) => {
  await Aushadhi.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted Successfully" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
