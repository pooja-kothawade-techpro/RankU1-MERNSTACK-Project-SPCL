import express from "express";
import {getReferralStats} from "../controllers/rewardController.js";
//import { validateCoupon, createCoupon, getAllCoupons, updateCoupon, deleteCoupon, toggleCouponStatus } from "../controllers/rewardController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

//router.post("/validate", protect, validateCoupon);
router.get("/referral-stats", protect, getReferralStats);
//router.post("/admin/create", protect, admin, createCoupon);
//router.get("/admin/coupons", protect, admin, getAllCoupons);
//router.put("/admin/coupons/:id", protect, admin, updateCoupon);
//router.delete("/admin/coupons/:id", protect, admin, deleteCoupon);
//router.patch("/admin/coupons/:id/toggle", protect, admin, toggleCouponStatus);

export default router;
