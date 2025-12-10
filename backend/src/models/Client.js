import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Client name is required"],
      trim: true,
      maxlength: 120,
    },
    designation: {
      type: String,
      required: [true, "Client designation is required"],
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      required: [true, "Client feedback / description is required"],
      trim: true,
      maxlength: 1000,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Client = mongoose.model("Client", clientSchema);
