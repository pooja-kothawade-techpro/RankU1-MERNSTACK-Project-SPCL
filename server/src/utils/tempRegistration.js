// Temporary storage for pending registrations
// This stores registration data until OTP is verified

class TempRegistrationStore {
  constructor() {
    // Store pending registrations with expiry
    this.pendingRegistrations = new Map();
    
    // Clean up expired registrations every 5 minutes
    setInterval(() => this.cleanupExpired(), 5 * 60 * 1000);
  }

  // Store registration data temporarily
  storeRegistration(email, registrationData) {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes expiry

    this.pendingRegistrations.set(email.toLowerCase().trim(), {
      ...registrationData,
      verificationOtp: otp,
      verificationOtpExpire: expiresAt,
      createdAt: Date.now()
    });

    return otp;
  }

  // Get registration data by email
  getRegistration(email) {
    const registration = this.pendingRegistrations.get(email.toLowerCase().trim());
    
    if (!registration) {
      return null;
    }

    // Check if expired
    if (Date.now() > registration.verificationOtpExpire) {
      this.pendingRegistrations.delete(email.toLowerCase().trim());
      return null;
    }

    return registration;
  }

  // Verify OTP and return registration data if valid
  verifyOtp(email, otp) {
    const registration = this.getRegistration(email);
    
    if (!registration) {
      return { success: false, message: "No pending registration found or registration expired" };
    }

    if (registration.verificationOtp !== otp) {
      return { success: false, message: "Invalid OTP" };
    }

    // OTP is valid - return the data and remove from temporary storage
    const registrationData = {
      name: registration.name,
      email: registration.email,
      password: registration.password,
      mobileNumber: registration.mobileNumber
    };

    this.pendingRegistrations.delete(email.toLowerCase().trim());
    
    return { success: true, data: registrationData };
  }

  // Resend OTP for existing pending registration
  resendOtp(email) {
    const registration = this.getRegistration(email);
    
    if (!registration) {
      return { success: false, message: "No pending registration found or registration expired" };
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    registration.verificationOtp = newOtp;
    registration.verificationOtpExpire = Date.now() + 10 * 60 * 1000;

    return { success: true, otp: newOtp };
  }

  // Clean up expired registrations
  cleanupExpired() {
    const now = Date.now();
    for (const [email, registration] of this.pendingRegistrations.entries()) {
      if (now > registration.verificationOtpExpire) {
        this.pendingRegistrations.delete(email);
      }
    }
  }

  // Check if email has pending registration
  hasPendingRegistration(email) {
    return this.getRegistration(email) !== null;
  }
}

// Export singleton instance
export default new TempRegistrationStore();