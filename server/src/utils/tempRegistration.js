// MongoDB-based temporary storage for pending registrations
// This works on Vercel because it uses persistent database storage

class TempRegistrationStore {
  // Get PendingRegistration model (lazy import to avoid crash on Vercel)
  getModel() {
    return require("../models/pendingRegistrationModel.js").default;
  }

  // Store registration data in MongoDB
  async storeRegistration(email, registrationData) {
    const PendingRegistration = this.getModel();
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes expiry

    // Delete any existing pending registration for this email
    await PendingRegistration.deleteOne({ email: email.toLowerCase().trim() });

    // Create new pending registration
    await PendingRegistration.create({
      email: email.toLowerCase().trim(),
      name: registrationData.name,
      password: registrationData.password,
      mobileNumber: registrationData.mobileNumber,
      verificationOtp: otp,
      verificationOtpExpire: new Date(expiresAt)
    });

    return otp;
  }

  // Get registration data by email
  async getRegistration(email) {
    const PendingRegistration = this.getModel();
    const registration = await PendingRegistration.findOne({
      email: email.toLowerCase().trim(),
      verificationOtpExpire: { $gt: Date.now() }
    });

    return registration;
  }

  // Verify OTP and return registration data if valid
  async verifyOtp(email, otp) {
    const PendingRegistration = this.getModel();
    const registration = await this.getRegistration(email);

    if (!registration) {
      return { success: false, message: "No pending registration found or registration expired" };
    }

    if (registration.verificationOtp !== otp) {
      return { success: false, message: "Invalid OTP" };
    }

    // OTP is valid - return the data
    const registrationData = {
      name: registration.name,
      email: registration.email,
      password: registration.password,
      mobileNumber: registration.mobileNumber
    };

    // Delete the pending registration
    await PendingRegistration.deleteOne({ email: email.toLowerCase().trim() });

    return { success: true, data: registrationData };
  }

  // Resend OTP for existing pending registration
  async resendOtp(email) {
    const PendingRegistration = this.getModel();
    const registration = await this.getRegistration(email);

    if (!registration) {
      return { success: false, message: "No pending registration found or registration expired" };
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const newExpiry = Date.now() + 10 * 60 * 1000;

    await PendingRegistration.updateOne(
      { email: email.toLowerCase().trim() },
      {
        verificationOtp: newOtp,
        verificationOtpExpire: new Date(newExpiry)
      }
    );

    return { success: true, otp: newOtp };
  }

  // Check if email has pending registration
  async hasPendingRegistration(email) {
    const registration = await this.getRegistration(email);
    return registration !== null;
  }

  // Clean up expired registrations (called periodically)
  async cleanupExpired() {
    const PendingRegistration = this.getModel();
    await PendingRegistration.deleteMany({
      verificationOtpExpire: { $lt: Date.now() }
    });
  }
}

// Export singleton instance
export default new TempRegistrationStore();
