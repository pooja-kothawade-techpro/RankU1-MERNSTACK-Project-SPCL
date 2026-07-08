// import mongoose from "mongoose";

// const couponSchema = new mongoose.Schema(
//   {
//     code: {
//       type: String,
//       required: true,
//       unique: true,
//       uppercase: true,
//       trim: true,
//     },
//     discountPercentage: {
//       type: Number,
//       required: true,
//       min: 0,
//       max: 100,
//     },
//     expiryDate: {
//       type: Date,
//       required: true,
//     },
//     isActive: {
//       type: Boolean,
//       default: true,
//     },
//     description: {
//       type: String,
//     }
//   },
//   {
//     timestamps: true,
//   }
// );

// const Coupon = mongoose.model("Coupon", couponSchema);

// export default Coupon;
