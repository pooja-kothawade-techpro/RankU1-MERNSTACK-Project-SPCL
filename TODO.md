# TODO - Fix referral signup not counting (0 to 1)

## Step 1: Gather context
- [x] Located registration flow (Register.jsx + authController register/verify OTP)
- [x] Confirmed referral query param `?ref=` is not used
- [x] Confirmed `referredBy` is what drives referral stats

## Step 2: Implement referral storage
- [ ] Update `server/src/models/pendingRegistrationModel.js` to store `refCode`
- [ ] Update `server/src/utils/tempRegistration.js` to accept and persist `refCode`
- [ ] Update `server/src/controllers/authController.js`
  - accept `refCode` in register()
  - persist `refCode` in pending storage
  - on verifyRegistrationOtp(), lookup referrer by `User.referralCode === refCode`
  - set `newUser.referredBy = referrer._id` (if found and not self)

## Step 3: Implement referral capture on frontend
- [ ] Update `testSeries/src/pages/Register/Register.jsx`
  - read `ref` from URL query string
  - include it as `refCode` in `/auth/register` request body

## Step 4: Verify behavior
- [ ] Re-test by signing up from `?ref=U6NV9O` and check referral stats endpoint
- [ ] (Optional) add console logs only if needed for debugging

