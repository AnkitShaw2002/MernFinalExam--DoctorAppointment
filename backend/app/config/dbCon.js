const mongoose = require("mongoose");

const migrateAppointmentSlotIndex = async () => {
  const appointments = mongoose.connection.collection("appointments");
  let indexes = [];
  try {
    indexes = await appointments.indexes();
  } catch (error) {
    if (error.codeName !== "NamespaceNotFound" && error.code !== 26) throw error;
  }

  const slotKey = { doctorId: 1, date: 1, time: 1 };
  const slotIndex = indexes.find((index) =>
    JSON.stringify(index.key) === JSON.stringify(slotKey) && index.unique,
  );

  if (slotIndex && !slotIndex.partialFilterExpression) {
    await appointments.dropIndex(slotIndex.name);
  }

  await appointments.createIndex(slotKey, {
    unique: true,
    partialFilterExpression: { status: "booked" },
  });
};

const connectDB = async () => {
  if (!process.env.MONGO_URL) throw new Error("MONGO_URL is not configured");
  const connection = await mongoose.connect(process.env.MONGO_URL);
  await migrateAppointmentSlotIndex();
  console.log("MongoDB connected: " + connection.connection.host);
  return connection;
};

module.exports = connectDB;
