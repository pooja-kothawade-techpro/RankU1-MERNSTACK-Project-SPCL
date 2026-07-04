import mongoose from "mongoose";

const pendingRegistrationSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    mobileNumber: {
      type: String,
      trim: true
    },
    verificationOtp: {
      type: String,
      required: true
    },
    verificationOtpExpire: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

// Index for automatic cleanup of expired registrations
pendingRegistrationSchema.index({ verificationOtpExpire: 1 }, { expireAfterSeconds: 0 });

const PendingRegistration = mongoose.model("PendingRegistration", pendingRegistrationSchema);

export default PendingRegistration;