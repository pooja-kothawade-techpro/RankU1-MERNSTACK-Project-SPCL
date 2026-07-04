# Files That Can Be Deleted

## Documentation Files (Optional - Can be deleted if not needed)

These are documentation files I created. You can keep or delete them based on your needs:

1. **`HOW_TO_TEST.md`** - Testing guide for Vercel deployment
2. **`TEST_SERIES_REGISTRATION_FLOW.md`** - Registration flow documentation
3. **`TEST_DEPLOYED_APP.md`** - Testing guide for deployed app
4. **`CRITICAL_FIXES_SUMMARY.md`** - Summary of fixes
5. **`DEPLOY_INSTRUCTIONS.md`** - Deployment instructions
6. **`DEPLOYMENT_STEPS.md`** - Deployment steps
7. **`FILES_TO_DELETE.md`** - This file (delete after reading)

## Root Level Files (Optional)

1. **`deploy-backend.bat`** - Windows batch file for deployment (if you don't use it)
2. **`package-lock.json`** (root level) - If not needed
3. **`package.json`** (root level) - If not needed

## IMPORTANT: Do NOT Delete These Files

### Backend (Required):
- ✅ `server/src/models/pendingRegistrationModel.js` - NEW: MongoDB model for pending registrations
- ✅ `server/src/utils/tempRegistration.js` - UPDATED: Now uses MongoDB
- ✅ `server/src/controllers/authController.js` - UPDATED: Async operations for registration
- ✅ `server/src/config/db.js` - UPDATED: Fixed MongoDB connection for Vercel
- ✅ `server/src/app.js` - UPDATED: CORS configuration
- ✅ `server/api/index.js` - Vercel serverless entry point

### Frontend (Required):
- ✅ `testSeries/src/pages/Register/Register.jsx` - UPDATED: Redirect to login after verification
- ✅ `testSeries/.env.production` - Backend API URL configuration

### Configuration Files (Required):
- ✅ All `.env` files
- ✅ All `vercel.json` files
- ✅ All `package.json` files in subdirectories
- ✅ All configuration files

## Summary

**Safe to Delete:**
- All `.md` documentation files in root (except README if you have one)
- `deploy-backend.bat` (if not used)
- Root level `package.json` and `package-lock.json` (if not needed)

**Must Keep:**
- All source code files (especially the ones I modified)
- All configuration files
- All environment files

## Recent Critical Fixes Applied:

1. ✅ **MongoDB Connection Fixed** - Changed `bufferCommands: false` and added timeouts
2. ✅ **CORS Configuration** - Added all Vercel domains to allowed origins
3. ✅ **Registration Flow** - Now uses MongoDB for temporary storage (works on Vercel)
4. ✅ **Admin Login** - NOT MODIFIED (uses separate OTP flow as before)

## Next Steps:

1. **Redeploy Backend** on Vercel with the fixed database connection
2. **Test Registration** - Should now work without timeout errors
3. **Delete unnecessary files** from the list above if desired

The MongoDB connection fix should resolve the "buffering timed out" error you were seeing.