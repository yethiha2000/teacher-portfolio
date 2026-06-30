import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => console.error('MongoDB Connection Error:', err));

const EducationSchema = new mongoose.Schema({
  degree: String,
  university: String,
  year: String
});

const Education = mongoose.model('Education', EducationSchema);

app.get('/api/education', async (req, res) => {
  try {
    const educations = await Education.find();
    res.json(educations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/education', async (req, res) => {
  const newEdu = new Education({
    degree: req.body.degree,
    university: req.body.university,
    year: req.body.year
  });
  try {
    const savedEdu = await newEdu.save();
    res.status(201).json(savedEdu);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
