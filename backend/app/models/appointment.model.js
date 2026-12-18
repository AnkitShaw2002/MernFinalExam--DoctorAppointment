const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "doctor", required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true, trim: true },
  status: { type: String, enum: ["booked", "cancelled"], default: "booked" },
}, {
  timestamps: true,
  // dbCon installs this partial unique index after migrating legacy indexes.
  autoIndex: false,
});

schema.index(
  { doctorId: 1, date: 1, time: 1 },
  { unique: true, partialFilterExpression: { status: "booked" } },
);

module.exports = mongoose.model("appointment", schema);
