const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const doctorSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      trim: true,
    },
    fees: {
      type: Number,
      required: true,
    },

    availableSlots: [
      {
        date: {
          type: Date,
          required: true
        },
        time: {
          type: String,
          required: true
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

const doctorModel = mongoose.model("doctor", doctorSchema);

module.exports = doctorModel;
