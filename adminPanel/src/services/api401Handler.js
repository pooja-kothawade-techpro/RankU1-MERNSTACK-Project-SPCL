// Helper to centralize 401 handling for adminPanel
export const handleAdminUnauthorized = () => {
  try {
    localStorage.removeItem("adminToken");
  } catch (e) {
    // ignore
  }

  // Hard redirect so route guards re-evaluate immediately
  window.location.href = "/login";
};

