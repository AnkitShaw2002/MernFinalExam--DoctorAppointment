const mongoose = require("mongoose");
const Doctor = require("../app/models/doctor.model");
require("dotenv").config();

const seedDoctors = [
  { name: "Dr. Asha Mehta", specialization: "Cardiology", fees: 800 },
  { name: "Dr. Kabir Shah", specialization: "Dermatology", fees: 650 },
  { name: "Dr. Nisha Rao", specialization: "Pediatrics", fees: 600 },
  { name: "Dr. Arjun Das", specialization: "Orthopedics", fees: 750 },
  { name: "Dr. Mira Iyer", specialization: "Neurology", fees: 900 },
];

const makeSlots = () => {
  const slots = [];
  for (let offset = 1; offset <= 3; offset += 1) {
    const date = new Date();
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCDate(date.getUTCDate() + offset);
    for (const time of ["09:00", "10:00", "11:00"]) slots.push({ date, time });
  }
  return slots;
};

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    const availableSlots = makeSlots();
    await Doctor.bulkWrite(seedDoctors.map((doctor) => ({
      updateOne: {
        filter: { name: doctor.name, specialization: doctor.specialization },
        update: { $set: { ...doctor, availableSlots } },
        upsert: true,
      },
    })));
    console.log(`${seedDoctors.length} sample doctors are ready.`);
  } catch (error) {
    console.error("Doctor seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();