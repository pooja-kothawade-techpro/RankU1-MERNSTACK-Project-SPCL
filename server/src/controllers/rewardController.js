//import Coupon from "../models/couponModel.js";
import User from "../models/userModel.js";

// VALIDATE COUPON
// export const validateCoupon = async (req, res) => {
//   try {
//     const { code } = req.body;
//     const coupon = await Coupon.findOne({ 
//       code: code.toUpperCase(), 
//       isActive: true,
//       expiryDate: { $gt: new Date() }
//     });

//     if (!coupon) {
//       return res.status(404).json({ message: "Invalid or expired coupon code" });
//     }

//     res.json({
//       success: true,
//       discountPercentage: coupon.discountPercentage,
//       code: coupon.code
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// GET REFERRAL STATS
export const getReferralStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const referredUsers = await User.find({ referredBy: userId }).select("name createdAt");
    
    res.json({
      referralCode: req.user.referralCode,
      rewardPoints: req.user.rewardPoints || 0,
      totalReferred: referredUsers.length,
      referredUsers
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN: CREATE COUPON
// export const createCoupon = async (req, res) => {
//   try {
//     const { code, discountPercentage, expiryDate, description } = req.body;
//     const coupon = await Coupon.create({
//       code,
//       discountPercentage,
//       expiryDate,
//       description
//     });
//     res.status(201).json(coupon);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// ADMIN: GET ALL COUPONS
// export const getAllCoupons = async (req, res) => {
//   try {
//     const coupons = await Coupon.find().sort({ createdAt: -1 });
//     res.json(coupons);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// ADMIN: UPDATE COUPON
// export const updateCoupon = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { code, discountPercentage, expiryDate, description } = req.body;
    
//     const coupon = await Coupon.findByIdAndUpdate(
//       id,
//       { code, discountPercentage, expiryDate, description },
//       { new: true }
//     );
    
//     if (!coupon) {
//       return res.status(404).json({ message: "Coupon not found" });
//     }
    
//     res.json(coupon);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// ADMIN: DELETE COUPON
// export const deleteCoupon = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const coupon = await Coupon.findByIdAndDelete(id);
    
//     if (!coupon) {
//       return res.status(404).json({ message: "Coupon not found" });
//     }
    
//     res.json({ message: "Coupon deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// ADMIN: TOGGLE COUPON STATUS
// export const toggleCouponStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { isActive } = req.body;
    
//     const coupon = await Coupon.findByIdAndUpdate(
//       id,
//       { isActive },
//       { new: true }
//     );
    
//     if (!coupon) {
//       return res.status(404).json({ message: "Coupon not found" });
//     }
    
//     res.json(coupon);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
