import dotenv from "dotenv";
dotenv.config();

import doctorModel from "./models/doctorModel.js";
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGODB_URI;   // if your .env uses MONGODB_URI


const specialities = [
  "General physician",
  "Gynecologist",
  "Dermatologist",
  "Pediatricians",
  "Neurologist",
  "Gastroenterologist"
];

const names = [
  "Dr. Rahul Sharma", "Dr. Priya Mehta", "Dr. Amit Verma",
  "Dr. Kavita Sinha", "Dr. Arjun Rao", "Dr. Sneha Kapoor"
];

const randomImage = () =>
  `https://randomuser.me/api/portraits/med/${Math.random() > 0.5 ? "men" : "women"}/${Math.floor(Math.random() * 100)}.jpg`;

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("DB Connected");

    const fakeDoctors = [];

    for (let i = 0; i < 20; i++) {
     fakeDoctors.push({
  name: names[Math.floor(Math.random() * names.length)],
  email: `doctor${i}@example.com`,
  password: "12345678",
  image: randomImage(),
  speciality: specialities[Math.floor(Math.random() * specialities.length)],
  degree: "MBBS, MD",
  experience: Math.floor(Math.random() * 20) + 1,
  about: "Experienced doctor providing quality care.",
  fees: Math.floor(Math.random() * 500) + 300,
  address: {
    line1: "Clinic Road",
    line2: "City Center",
  },
  date: Date.now()   // ⭐ REQUIRED FIELD FIX
});

    }

    await doctorModel.insertMany(fakeDoctors);

    console.log("Random doctors added successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
