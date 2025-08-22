const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

// Import models
const User = require("./models/user");
const Profile = require("./models/profile");
const Course = require("./models/course");

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("✅ MongoDB Connected");

    // Clear old data
    await User.deleteMany();
    await Profile.deleteMany();
    await Course.deleteMany();

    // ========================
    // Create Instructor
    // ========================
    const instructorProfile = await Profile.create({
      gender: "Male",
      dateOfBirth: "1995-08-21",
      about: "Instructor profile seeded",
      contactNumber: "9876543210",
    });

    const instructorPassword = await bcrypt.hash("123456", 10);

    const instructor = await User.create({
      firstName: "Harsh",
      lastName: "Agrawal",
      email: "harsh@example.com",
      password: instructorPassword,
      accountType: "Instructor",
       image: "https://randomuser.me/api/portraits/women/2.jpg",
      additionalDetails: instructorProfile._id, // ✅ Fix for required field
    });

    // ========================
    // Create Student
    // ========================
    const studentProfile = await Profile.create({
      gender: "Female",
      dateOfBirth: "2000-01-01",
      about: "Student profile seeded",
      contactNumber: "9123456789",
    });

    const studentPassword = await bcrypt.hash("654321", 10);

    const student = await User.create({
      firstName: "Ananya",
      lastName: "Sharma",
      email: "ananya@example.com",
      password: studentPassword,
      accountType: "Student",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
      additionalDetails: studentProfile._id,
    });

    // ========================
    // Create Course by Instructor
    // ========================
    const course = await Course.create({
      title: "Fullstack MERN Bootcamp",
      description: "Learn MERN Stack with StudyNotion",
      price: 499,
      instructor: instructor._id,
      whatYouWillLearn: "MongoDB, Express, React, Node.js",
    });

    console.log("✅ Data Seeded Successfully!");
    console.log("👉 Instructor:", instructor.email);
    console.log("👉 Student:", student.email);
    console.log("👉 Course:", course.title);

    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedData();
